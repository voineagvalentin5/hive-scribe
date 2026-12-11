#!/usr/bin/env python3
"""Build struggles/*.json from tools/struggles/topics/*.py and check every reference against the app's bundled data.
Run from anywhere:  python3 tools/struggles/build.py  (extra topic ids can be passed as arguments).
Verse text is NOT stored in the output; the app reads it from data/kjv (or data/rvr1909) at display time.
Checks: every ref resolves in KJV and RVR 1909, canonical order, Strong's keys exist in the lexicon, each key word appears in the study,
echoes point at passages in the study. Cross-reference links come from data/ch/*.json.gz (OpenBible.info) among the study's own passages."""
import json,gzip,re,os,sys,importlib.util
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import kjv
HERE=os.path.dirname(os.path.abspath(__file__)); R=os.path.abspath(os.path.join(HERE,'..','..'))
OUT=R+'/struggles'
ORDER=['fear','anxiety','grief','forgiveness','anger','loneliness','money','marriage','temptation','doubt']+sys.argv[1:]  # extra topics appended via argv
ORDER=[t for t in dict.fromkeys(ORDER) if os.path.exists(f'{HERE}/topics/{t}.py')]
ix=json.load(open(R+'/data/index.json'))
BOOKS=[b['id'] for b in ix['books']]
NT={b['id'] for b in ix['books'] if b['nt']}
# canonical order = index order for the 66 books
def bpos(b): return BOOKS.index(b)
chc={}
def chap(b,c):
    k=(b,c)
    if k not in chc: chc[k]=json.load(gzip.open(f'{R}/data/ch/{b}.{c}.json.gz'))
    return chc[k]
def base(s): return int(re.sub(r'\D','',s[1:]))
def strongs_in(b,c,v):
    d=chap(b,c); out=set()
    wits=['grk','byz'] if b in NT else ['heb']
    for w in wits:
        e=(d.get(w) or {}).get(str(v))
        if e:
            for a in e['w']:
                for m in re.finditer(r'([HG])0*(\d+)',a[3] or ''): out.add(m.group(1)+m.group(2))
            if out or w=='grk' and False: break
    return out
def xrefs(b,c,v):
    return (chap(b,c).get('x') or {}).get(str(v),[])
def expand(ref):
    b,c,v1,v2=kjv.parse(ref); return [(b,int(c),v) for v in range(v1,v2+1)]
def refkey(ref):
    b,c,v1,v2=kjv.parse(ref); return (bpos(b),int(c),v1)
def xr_cover(xref):
    # OpenBible ref "Rom.8.28" or "John.10.27-John.10.30" -> set of (b,c,v)
    a,_,z=xref.partition('-'); pa=a.split('.'); 
    b,c,v=pa[0],int(pa[1]),int(pa[2])
    if not z: return {(b,c,v)}
    pz=z.split('.')
    if pz[0]==b and int(pz[1])==c: return {(b,c,x) for x in range(v,int(pz[2])+1)}
    return {(b,c,v)}
errs=[]; warns=[]
index=[]
os.makedirs(OUT,exist_ok=True)
for tid in ORDER:
    spec=importlib.util.spec_from_file_location(tid,f'{HERE}/topics/{tid}.py'); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m); T=m.TOPIC
    assert T['id']==tid
    words=[w['strong'] for w in T['words']]
    # lexicon check
    for w in words:
        L=json.load(gzip.open(f"{R}/data/lex/{w[0]}.json.gz")) if w[0] not in globals().get('_L',{}) else None
    LX={t:json.load(gzip.open(f"{R}/data/lex/{t}.json.gz")) for t in 'HG'}
    for w in words:
        if not any(k.startswith(w[0]+str(base(w)).zfill(4)) for k in LX[w[0]]): errs.append(f'{tid}: lexicon missing {w}')
    allrefs=[]; secs=[]; used=set(); prev=None
    wordhits={w:0 for w in words}
    for s in T['sections']:
        vs=[]
        for ref in s['verses']:
            try:
                kt=kjv.text(ref); rt=kjv.text(ref,'rvr1909')
            except Exception as e:
                errs.append(f'{tid}: {ref} unresolved {e!r}'); continue
            if not kt.strip(): errs.append(f'{tid}: {ref} empty KJV')
            if not rt.strip(): warns.append(f'{tid}: {ref} empty RVR')
            k=refkey(ref)
            if prev and k<=prev: errs.append(f'{tid}: {ref} out of canonical order after {prev}')
            prev=k
            if ref in used: errs.append(f'{tid}: duplicate {ref}')
            used.add(ref); allrefs.append(ref)
            st=set()
            for (b,c,v) in expand(ref): st|=strongs_in(b,c,v)
            hl=[w for w in words if str(base(w)) and w[0]+str(base(w)) in st]
            for w in hl: wordhits[w]+=1
            vs.append({'ref':ref,'s':hl})
        secs.append({'era':s['era'],'title':s['title'],'prose':s['prose'],'verses':vs})
    for w,n in wordhits.items():
        if n==0: warns.append(f'{tid}: word {w} never appears in the topic verses')
    # links via OpenBible, inside the set
    cover={}
    for ref in allrefs:
        for t in expand(ref): cover[t]=ref
    links={}
    for ref in allrefs:
        for (b,c,v) in expand(ref):
            for xr,votes in xrefs(b,c,v):
                for t in xr_cover(xr):
                    o=cover.get(t)
                    if o and o!=ref:
                        key=tuple(sorted([ref,o],key=refkey)); links[key]=max(links.get(key,0),votes)
    L=[{'a':a,'b':b,'votes':v} for (a,b),v in sorted(links.items(),key=lambda x:(refkey(x[0][0]),refkey(x[0][1])))]
    ech=[]
    for a,b,note in T['echoes']:
        for r in (a,b):
            if r not in used: errs.append(f'{tid}: echo ref {r} not among topic verses')
        if refkey(a)>=refkey(b): errs.append(f'{tid}: echo {a} / {b} not canonical')
        ech.append({'a':a,'b':b,'note':note})
    data={'id':tid,'title':T['title'],'es_title':T['es_title'],'fr_title':T.get('fr_title',''),'tagline':T['tagline'],'es_tagline':T['es_tagline'],'fr_tagline':T.get('fr_tagline',''),
      'intro':T['intro'],'sections':secs,'words':T['words'],'echoes':ech,'links':L,'apply':T['apply'],'questions':T['questions']}
    json.dump(data,open(f'{OUT}/{tid}.json','w'),ensure_ascii=False,indent=1)
    nv=len(allrefs); nverses=sum(len(expand(r)) for r in allrefs)
    obt=sum(1 for r in allrefs if 'Gen'==r.split('.')[0] or r.split('.')[0] in NT)
    index.append({'id':tid,'title':T['title'],'es_title':T['es_title'],'fr_title':T.get('fr_title',''),'tagline':T['tagline'],'es_tagline':T['es_tagline'],'fr_tagline':T.get('fr_tagline',''),'icon':T.get('icon',''),'parts':len(secs),'passages':nv,'words':len(words)})
    ot=sum(1 for r in allrefs if kjv.parse(r)[0] not in NT); nt=nv-ot
    print(f'{tid}: {len(secs)} parts, {nv} passages ({nverses} verses; OT {ot} / NT {nt}), {len(words)} words, {len(L)} openbible links, {len(ech)} echoes; deg: max links/node={max([sum(1 for l in L if r in (l["a"],l["b"])) for r in allrefs] or [0])}')
SOON=[('anger','Anger','Ira'),('loneliness','Loneliness','Soledad'),('money','Money','Dinero'),('marriage','Marriage','Matrimonio'),('temptation','Temptation','Tentación'),('doubt','Doubt','Duda')]
done={t['id'] for t in index}
json.dump({'topics':index,'soon':[{'id':i,'title':t,'es_title':e} for i,t,e in SOON if i not in done]},open(f'{OUT}/index.json','w'),ensure_ascii=False,indent=1)
for e in errs: print('ERROR',e)
for w in warns: print('warn',w)
sys.exit(1 if errs else 0)
