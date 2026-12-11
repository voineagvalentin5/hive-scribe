#!/usr/bin/env python3
"""Build studies/<id>.json for a course from tools/courses/<module>.py and check it against the app's bundled data.
Verse text is NOT stored: the app reads it from data/kjv (or data/rvr1909). Checks: every ref resolves in KJV and RVR 1909,
no duplicate refs, Strong's keys exist in the lexicon, each key word appears in at least one verse; adds per-verse theme-word hits (s).
Usage: python3 tools/courses/build.py daniel_70_weeks"""
import json,gzip,re,os,sys,importlib.util
HERE=os.path.dirname(os.path.abspath(__file__)); R=os.path.abspath(os.path.join(HERE,'..','..'))
sys.path.insert(0,os.path.join(HERE,'..','struggles')); import kjv
mods=sys.argv[1:] or ['daniel_70_weeks']
ix=json.load(open(R+'/data/index.json')); NT={b['id'] for b in ix['books'] if b['nt']}
chc={}
def chap(b,c):
    if (b,c) not in chc: chc[(b,c)]=json.load(gzip.open(f'{R}/data/ch/{b}.{c}.json.gz'))
    return chc[(b,c)]
def base(s): return int(re.sub(r'\D','',s[1:]))
def strongs_in(b,c,v):
    d=chap(b,c); out=set()
    for w in (['grk','byz'] if b in NT else ['heb']):
        e=(d.get(w) or {}).get(str(v))
        if e:
            for a in e['w']:
                for m in re.finditer(r'([HG])0*(\d+)',a[3] or ''): out.add(m.group(1)+m.group(2))
            if out: break
    return out
LX={t:json.load(gzip.open(f'{R}/data/lex/{t}.json.gz')) for t in 'HG'}
def lexentry(w):
    for k,e in LX[w[0]].items():
        if k.startswith(w[0]+str(base(w)).zfill(4)): return k,e
errs=[]; warns=[]
for mod in mods:
    spec=importlib.util.spec_from_file_location(mod,f'{HERE}/{mod}.py'); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m); C=m.COURSE
    words=[w['strong'] for w in C['words']]
    for w in words:
        if not lexentry(w): errs.append(f'lexicon missing {w}')
    hits={w:[] for w in words}; used=set(); lessons=[]
    for L in C['lessons']:
        vs=[]
        for ref,note in L['verses']:
            try: kt=kjv.text(ref); rt=kjv.text(ref,'rvr1909')
            except Exception as e: errs.append(f'{ref} unresolved {e!r}'); continue
            if not kt.strip(): errs.append(f'{ref} empty KJV')
            if not rt.strip(): warns.append(f'{ref} empty RVR')
            if ref in used: errs.append(f'duplicate {ref}')
            used.add(ref)
            b,c,v1,v2=kjv.parse(ref); st=set()
            for v in range(v1,v2+1): st|=strongs_in(b,int(c),v)
            hl=[w for w in words if w[0]+str(base(w)) in st]
            for w in hl: hits[w].append(ref)
            wit='grk' if b in NT else 'heb'
            vs.append({'ref':ref,'note':note,'s':hl,'highlight':[{'wit':wit,'strong':w,'label':(lexentry(w)[1][1] or '')} for w in hl]})
        d=dict(id=L['id'],chapter=L['chapter'],era=L['era'],title=L['title'],summary=L['summary'],prose=L['prose'],verses=vs,questions=L['questions'])
        for k in ('blocks','visual','quote','quoteRef','quoteFrag','more'):
            if L.get(k): d[k]=L[k]
        if L.get('quoteRef'):
            # the hero quote must be an exact excerpt of the bundled KJV (EN), RVR 1909 (ES) and Louis Segond 1910 (FR) text
            for frag,ver in zip(L['quoteFrag'],(None,'rvr1909','lsg')):
                full=kjv.text(L['quoteRef'],ver) if ver else kjv.text(L['quoteRef'])
                if frag.lower() not in full.lower(): errs.append(f"quote excerpt not in {ver or 'kjv'} {L['quoteRef']}: {frag!r}")
        lessons.append(d)
    def pack_ref(ref,note,track=False):
        try: kt=kjv.text(ref); rt=kjv.text(ref,'rvr1909')
        except Exception as e:
            errs.append(f'{ref} unresolved {e!r}'); return None
        if not kt.strip(): errs.append(f'{ref} empty KJV')
        if not rt.strip(): warns.append(f'{ref} empty RVR')
        b,c,v1,v2=kjv.parse(ref); st=set()
        for v in range(v1,v2+1): st|=strongs_in(b,int(c),v)
        hl=[w for w in words if w[0]+str(base(w)) in st]
        if track:
            for w in hl: hits[w].append(ref)
        wit='grk' if b in NT else 'heb'
        return {'ref':ref,'note':note,'s':hl,'highlight':[{'wit':wit,'strong':w,'label':(lexentry(w)[1][1] or '')} for w in hl]}
    purposes=[]
    for P in C.get('purposes') or []:
        vs=[]
        for ref,note in P['verses']:
            o=pack_ref(ref,note,track=ref not in used)
            if o: vs.append(o)
        purposes.append({k:P[k] for k in P if k!='verses'}|{'verses':vs})
    quiz=[]
    for Q in C.get('quiz') or []:
        if not (0<=Q['answer']<len(Q['choices'])): errs.append('quiz answer oob: '+Q['q'][:40])
        if Q.get('ref'):
            try: kjv.text(Q['ref']); kjv.text(Q['ref'],'rvr1909')
            except Exception as e: errs.append(f"quiz ref {Q['ref']} {e!r}")
        quiz.append(Q)
    for w,h in hits.items():
        if not h: warns.append(f'word {w} never appears in the verses')
    out={k:C[k] for k in ['id','title','es_title','fr_title','subtitle','blurb','es_blurb','fr_blurb','author','work','publisher','year','viewpoint','disclaimer','intro'] if k in C}
    out['format']='course'; out['credit']={'text':C['credit_text'],'url':C['credit_url']}
    out['lessons']=lessons; out['words']=C['words']; out['kids']=C['kids']; out['questions']=C['questions']
    if purposes: out['purposes']=purposes
    if quiz: out['quiz']=quiz
    ap=HERE+'/art_focal.json'   # per-image focal points + faces, written by art_build.py
    if os.path.exists(ap) and C['id']=='daniel-70-weeks': out['art']=json.load(open(ap))
    json.dump(out,open(f"{R}/studies/{C['id']}.json",'w'),ensure_ascii=False,indent=1)
    # index entry
    ixp=R+'/studies/index.json'; sx=json.load(open(ixp)); e={'id':C['id'],'title':C['title'],'es_title':C['es_title'],'fr_title':C.get('fr_title',''),'author':C['author'],'work':C['work'],'publisher':C['publisher'],'year':C['year'],'lessons':len(lessons),'format':'course','blurb':C['blurb'],'es_blurb':C['es_blurb'],'fr_blurb':C.get('fr_blurb',''),'file':C['id']+'.json'}
    sx['studies']=[x for x in sx['studies'] if x['id']!=C['id']]+[e]; json.dump(sx,open(ixp,'w'),ensure_ascii=False,indent=2)
    nverses=sum(kjv.parse(r)[3]-kjv.parse(r)[2]+1 for r in used)
    print(f"{C['id']}: {len(lessons)} lessons, {len(used)} passages ({nverses} verses), {len(words)} words")
    for w,h in hits.items(): print('  ',w,lexentry(w)[1][1],h)
for w in warns: print('WARN',w)
for e in errs: print('ERROR',e)
sys.exit(1 if errs else 0)
