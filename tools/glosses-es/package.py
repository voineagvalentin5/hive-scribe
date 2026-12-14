import json,gzip,re,sys,os
OUT=sys.argv[1]
def fix(en,es):
    if not en.lstrip().startswith('¿') and re.match(r'^\s*¿',es):
        es=re.sub(r'^\s*¿\s*','',es); es=re.sub(r'\?(\s*)$',r'\1',es) if not en.rstrip().endswith('?') else es
        if en[:1].islower() or en.startswith('I '): es=es[:1].lower()+es[1:]
    m=re.match(r'^(\s*¿\s*)([A-ZÁÉÍÓÚ])(.*)$',es)
    if m and en.lstrip().startswith('¿') and not re.match(r'^(Dios|Señor|Jehová|Jesús|Cristo|Espíritu|Israel)',m.group(2)+m.group(3)): es=m.group(1)+m.group(2).lower()+m.group(3)
    if (en[:1].islower() or re.match(r'^I\b',en)) and es[:1].isupper() and not re.match(r'^(Dios|Señor|Jehová|Jesús|Cristo|Espíritu|Israel|Él\b)',es): es=es[:1].lower()+es[1:]
    if es.rstrip().endswith('!') and '¡' not in es: es=re.sub(r'^(\s*(?:y |Y )?)',r'\1¡',es,count=1)
    # lemma-style glosses 'a/b: c': drop repeated parts
    if '/' in es:
        parts=re.split(r'(/|: )',es); seen=[]; out=[]
        for t in parts[::2]:
            k=t.strip().lower()
            if k and k not in seen: seen.append(k); out.append(t.strip())
        if len(out)<len(parts[::2]): es='/'.join(out)
    return es
os.makedirs(OUT,exist_ok=True)
for L in 'HG':
    D=json.load(open(f'out/{L}.json',encoding='utf-8'))
    D={k:fix(k,v) for k,v in D.items()}
    D={k:v for k,v in D.items() if k!=v}
    b=json.dumps(D,ensure_ascii=False,separators=(',',':')).encode()
    with open(f'{OUT}/{L}.json.gz','wb') as fh:
        with gzip.GzipFile(fileobj=fh,mode='wb',compresslevel=9,mtime=0,filename='') as g: g.write(b)
    print(L,len(D),os.path.getsize(f'{OUT}/{L}.json.gz'))
    for k in ['what weariness!','do permit','¿ will he maintain','I will pay','we wish']:
        if k in D: print('  ',k,'→',D[k])
