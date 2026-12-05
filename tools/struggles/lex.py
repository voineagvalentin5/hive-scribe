import gzip,json,sys,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','data','lex')
L={'H':json.load(gzip.open(D+'/H.json.gz')),'G':json.load(gzip.open(D+'/G.json.gz'))}
for k in sys.argv[1:]:
    t=k[0]; hits=[x for x in L[t] if x[1:5].startswith(k[1:].zfill(4)) and not x[5:6].isdigit() ] if True else []
    hits=[x for x in L[t] if x.startswith(t+k[1:].zfill(4))]
    for h in hits: e=L[t][h]; print(h,e[0],e[1],'|',e[3],'|',e[5], '|', e[4][:70])
    if not hits: print(k,'NONE')
