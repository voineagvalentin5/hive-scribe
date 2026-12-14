"""UBS Dictionary of the Greek NT (v1.1) and UBS Hebrew Dictionary (v0.9.4), French and Spanish (CC BY-SA 4.0)
-> per-Strong's short definitions for Hive Scribe: data/lexi18n/<lang>-<H|G>.json.gz  {"H7225":["text",ai],...}"""
import json,gzip,re,os,collections,sys
OUT=sys.argv[1]
OSIS='Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split()
ERA={'fr':{'BCE':'av. J.-C.','CE':'apr. J.-C.'},'es':{'BCE':'a. C.','CE':'d. C.'}}
def clean(t,lang):
    t=re.sub(r'\{L:([^<}]*)(?:<[^>]*>)?\}',r'\1',t)
    t=re.sub(r'\s*\{N:[^}]*\}','',t)
    t=re.sub(r'\{A:([^}]*)\}',lambda m:ERA[lang].get(m.group(1),m.group(1)),t)
    t=re.sub(r'\{D:([^}]*)\}',r'LN \1',t)
    def sref(m):
        d=m.group(1); b,c,v=int(d[0:3]),int(d[3:6]),int(d[6:9])
        return f'\u27e6{OSIS[b-1]}.{c}.{v}\u27e7' if 1<=b<=66 and c and v else ''
    t=re.sub(r'\{S:([\d ]+)\}',lambda m:', '.join(x for x in (sref(re.match(r'(\d+)',y)) for y in m.group(1).split()) if x),t)
    t=re.sub(r'\{([^{}:]+)\}',r'\1',t)
    t=re.sub(r'</?sup>','',t)
    t=re.sub(r'<[A-Z]+:[^>]*>','',t)
    return re.sub(r'\s{2,}',' ',t).strip()
def norm(c):
    m=re.match(r'^([HGA])0*(\d+)',c or '')
    if not m: return None
    L=m.group(1); return (('H' if L=='A' else L)+m.group(2).zfill(4), L=='A')
for lang in ('fr','es'):
    for L in ('H','G'):
        d=json.load(open(f'{L}-{lang}.json'))
        acc=collections.OrderedDict(); ai=collections.Counter(); aram={}
        for e in d:
            senses=[]; anyai=False
            for bf in e.get('BaseForms') or []:
                for m in bf.get('LEXMeanings') or []:
                    for s in m.get('LEXSenses') or []:
                        if s.get('LanguageCode')!=lang: continue
                        gl=[clean(g,lang) for g in (s.get('Glosses') or []) if g and g.strip()]
                        df=clean((s.get('DefinitionShort') or '').strip().lstrip('=').strip(),lang)
                        if not gl and not df: continue
                        anyai |= bool(s.get('AIGenerated'))
                        t=(', '.join(gl[:4]))
                        if df: t=(t+' — ' if t else '')+df
                        if t not in senses: senses.append(t)
            if not senses: continue
            txt=' · '.join(f'{i+1}) {t}' if len(senses)>1 else t for i,t in enumerate(senses[:8]))
            if len(senses)>8: txt+=' · …'
            head=e.get('Lemma','')
            for c in e.get('StrongCodes') or []:
                n=norm(c)
                if not n: continue
                k,isA=n
                if k in acc and isA and not aram.get(k): continue   # prefer the Hebrew entry over an Aramaic one with the same number
                if k in acc and not isA and not aram.get(k):
                    acc[k][0]+= ' ‖ '+head+' : '+txt if head else ' ‖ '+txt; continue
                acc[k]=[ (head+' : '+txt) if False else txt, 1 if anyai else 0]; aram[k]=isA
        os.makedirs(OUT,exist_ok=True)
        b=json.dumps(acc,ensure_ascii=False,separators=(',',':')).encode()
        p=f'{OUT}/{lang}-{L}.json.gz'
        with open(p,'wb') as fh:
            with gzip.GzipFile(fileobj=fh,mode='wb',compresslevel=9,mtime=0,filename='') as g: g.write(b)
        print(lang,L,len(acc),sum(v[1] for v in acc.values()),os.path.getsize(p))
