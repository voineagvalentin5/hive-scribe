"""Build Spanish interlinear glosses from the English STEPBible (TAHOT/TAGNT) word glosses.
Method: manual table (manual.tsv, hand-written) first; otherwise the gloss is split into
grammatical markers and plain text, plain text is machine-translated offline with
Helsinki-NLP opus-mt-en-es (CC BY 4.0, via CTranslate2), and markers are re-attached."""
import re, json, gzip, glob, pickle, collections, sys, os
REPO='/workspace/struggles-build/hive-scribe'
NB='\u00a0'
def load_manual(p):
    M={}
    if os.path.exists(p):
        for ln in open(p,encoding='utf-8'):
            ln=ln.rstrip('\n')
            if not ln or ln.startswith('#') or '\t' not in ln: continue
            a,b=ln.split('\t',1); M[a]=b
    return M
MAN=load_manual('manual-es.tsv')
MARK=load_manual('markers-es.tsv')   # contents of [..] / <..> markers
PL=re.compile(r'(\w+)(\[s\]|<s>|\[es\]|<es>)')
def plural_stem(w,suf):
    if suf in('[es]','<es>'):
        if w.endswith('i'): return w[:-1]+'y'
        return w
    return w
SEG=re.compile(r'(\[[^\]]*\]|<[^>]*>)')
def split_core(g):
    """returns (lead, andp, core, trail)"""
    m=re.match(r'^([\W_]*?)(.*?)([,.;:!?·\u0387]*)$',g,re.S)
    lead,core,trail=m.group(1),m.group(2),m.group(3)
    if lead and not re.match(r'^[\[<(]',lead+core[:1]): pass
    # don't treat '[' or '<' as lead punctuation
    if lead and lead[-1:] in '[<': core=lead+core; lead=''
    if re.match(r'^[\[<]',lead): core=lead+core; lead=''
    andp=''
    mm=re.match(r'^(and|And) (.+)$',core)
    if mm: andp=mm.group(1); core=mm.group(2)
    return lead,andp,core,trail
def units(core):
    """Split core into parts: ('txt',english,info) or ('mk',bracket,content).
    [the]/<the> directly before text are merged into the text as 'the' with art flag."""
    parts=[]; plural=[]
    def pl(m):
        stem=plural_stem(m.group(1),m.group(2)); plural.append((stem,m.group(2))); return stem
    core2=PL.sub(pl,core)
    toks=[t for t in SEG.split(core2) if t!='']
    out=[]; art=None
    for t in toks:
        if SEG.fullmatch(t):
            inner=t[1:-1]; br=t[0]+t[-1]
            if inner.lower()=='the':
                art=br; continue
            if art: out.append(('mk','[]' if art=='[]' else '<>','the')); art=None
            out.append(('mk',br,inner))
        else:
            s=t.strip()
            if not s: continue
            if art and s.split()[0].lower() in ('it','him','her','them','me','you','us','he','she','they','which','who','that','this','these','those','all','not','and','to','of','in'):
                out.append(('mk','[]' if art=='[]' else '<>','the')); art=None; out.append(('txt',s,None))
            elif art: out.append(('txt','the '+s,art)); art=None
            else: out.append(('txt',s,None))
    if art: out.append(('mk',art,'the'))
    return out,plural
ARTS=r"(les|le|la|l'|l’)"
def wrap_article(fr,br):
    m=re.match(r"^(\s*)(los|las|el|la|lo)\b(\s+)(.*)$",fr,re.I)
    if m: return f"{m.group(1)}{br[0]}{m.group(2)}{br[1]}{m.group(3)}{m.group(4)}"
    m=re.match(r"^(\s*)(del|al)\b(\s+)(.*)$",fr,re.I)
    if m: return f"{m.group(1)}{m.group(2)[0:-1] if False else m.group(2)}{m.group(3)}{m.group(4)}"
    return fr
def clean(en,fr):
    fr=fr.strip().strip('"“”«»').strip()
    fr=fr.replace(" ' ","'")
    fr=re.sub(r"\s*[.:;]+$","",fr) if not re.search(r"[.:;]$",en) else fr
    fr=re.sub(r"\s*[!?]+$","",fr) if not re.search(r"[!?]$",en) else fr
    if (en[:1].islower() or re.match(r"^I\b",en)) and fr[:1].isupper() and not re.match(r"^(Dios|Señor|Jehová|Jesús|Cristo|Espíritu|Israel|[A-ZÁÉÍÓÚ][a-záéíóúñ]+$)",fr): fr=fr[:1].lower()+fr[1:]
    if en[:1].isupper() and not re.match(r"^I\b",en) and fr[:1].islower(): fr=fr[:1].upper()+fr[1:]
    return fr
PRE=[(r'\bYahweh\b','Jehovah'),(r'\bLORD\b','Jehovah')]
def prep(s):
    for a,b in PRE: s=re.sub(a,b,s)
    s=re.sub(r'\bthe Jehovah\b','Jehovah',s)
    return s
POST=[(r"\bJehov[aá]h?\b","Jehová"),(r"\bYahvé\b","Jehová"),(r"\bDios mío\b","Dios")]

NAME_FIX=load_manual('names-es.tsv')
def build_names():
    gl=set()
    for L in 'HG':
        lx=json.load(gzip.open(f'{REPO}/data/lex/{L}.json.gz'))
        for k,e in lx.items():
            if str(e[2]).startswith('N:') and e[3] and re.fullmatch(r"[A-Z][a-z]+(?:[- ][A-Z][a-z]+)?",e[3].strip()): gl.add(e[3].strip())
    gl|=set(NAME_FIX)
    todo=[g for g in gl if g not in NAME_FIX and ('NAME|'+g) not in CACHE]
    if todo:
        from mt import mt
        for i in range(0,len(todo),2000):
            ch=todo[i:i+2000]; r=mt([f"His name was {g}." for g in ch])
            for g,o in zip(ch,r): CACHE['NAME|'+g]=o
        json.dump(CACHE,open(CACHE_P,'w'),ensure_ascii=False)
    for g in gl:
        if g in NAME_FIX: NAMES[g]=NAME_FIX[g]; continue
        o=CACHE.get('NAME|'+g,'')
        m=re.search(r"(?:se llamaba|nombre era|nombre es|era|es)\s+(.+?)\.?$",o)
        n=m.group(1).strip() if m else g
        if len(n.split())>3 or not n[:1].isupper(): n=g
        NAMES[g]=n
    print('names',len(NAMES),flush=True)
def collect():
    S={'H':collections.Counter(),'G':collections.Counter()}
    for f in glob.glob(REPO+'/data/ch/*.json.gz'):
        d=json.load(gzip.open(f))
        for wit,L in (('heb','H'),('grk','G'),('byz','G')):
            for v,o in (d.get(wit) or {}).items():
                for w in o.get('w',[]):
                    if len(w)>2 and w[2]: S[L][w[2]]+=1
    for L in 'HG':
        lx=json.load(gzip.open(f'{REPO}/data/lex/{L}.json.gz'))
        for k,e in lx.items():
            if len(e)>3 and e[3]: S[L][e[3].strip()]+=0
    return S
CACHE_P='mtcache-es.json'
CACHE=json.load(open(CACHE_P)) if os.path.exists(CACHE_P) else {}
POSS={'my':('mi','mi','mis','mis'),'your':('tu','tu','tus','tus'),'his':('su','su','sus','sus'),'her':('su','su','sus','sus'),'its':('su','su','sus','sus'),'our':('nuestro','nuestra','nuestros','nuestras'),'their':('su','su','sus','sus')}
POSS_RE=re.compile(r"^((?:according to|in|to|from|with|for|on|by|before|after|over|under|upon|into|against|like|as) )?([A-Za-z][A-Za-z' -]*?) (my|your|his|her|its|our|their)$")
PPFR={'according to':'según','in':'en','to':'a','from':'de','with':'con','for':'para','on':'sobre','by':'por','before':'delante de','after':'después de','over':'sobre','under':'debajo de','upon':'sobre','into':'en','against':'contra','like':'como','as':'como'}
def poss(core):
    m=POSS_RE.match(core)
    if not m: return None
    pre=(m.group(1) or '').strip(); noun,p=m.group(2),m.group(3)
    if pre: return noun,p,pre
    if noun.split()[0].lower() in ('the','a','an','to','in','for','with','from','on','of','by','at','he','she','they','we','i','you','it','who','which','that','not','and','all'): return None
    return noun,p,''
def poss_fr(noun,p,pre=''):
    r=_poss_fr(noun,p)
    return (PPFR[pre]+' '+r) if pre else r
def _poss_fr(noun,p):
    f=T('the '+noun)
    m=re.match(r"^(los|las|el|la|lo)\s+(.*)$",f,re.I)
    if not m: return POSS[p][0]+' '+T(noun)
    a=m.group(1).lower(); rest=m.group(2)
    pp=POSS[p][{'el':0,'lo':0,'la':1,'los':2,'las':3}[a]]
    return pp+' '+rest
def need(g,acc):
    if g in MAN: return
    lead,andp,core,trail=split_core(g)
    if core in MAN: return
    ps=poss(core)
    if ps: acc.add(prep('the '+ps[0])); acc.add(prep(ps[0])); return
    us,plural=units(core)
    for u in us:
        if u[0]=='txt': acc.add(key(u[1])[0]); acc.add(prep(u[1]))
        elif u[2]!='the' and u[2] not in MARK: acc.add(prep(u[2]))
    for stem,_ in plural: acc.add(prep(stem))
OBJ={'him':'him','it':'it','her':'her','them':'them','he':'him','she':'her','they':'them','we':'us','you':'you'}
LET=re.compile(r"^(?:that |so that )?let (him|it|her|them) ([a-z][a-z ]*)$")
MAY=re.compile(r"^(?:that |so that )?(he|she|it|they|we|you) (?:may|might|should) ([a-z][a-z ]*)$")
LETUS=re.compile(r"^let us ([a-z][a-z ]*)$")
LETME=re.compile(r"^let me ([a-z][a-z ]*)$")
OFNAME=re.compile(r"^(of|to|in|from|by|with|for|on|against|before) ([A-Z][a-z]+(?: [A-Z][a-z]+)?)$")
PREPFR={'of':'de','to':'a','in':'en','from':'de','by':'por','with':'con','for':'para','on':'sobre','against':'contra','before':'delante de'}
NAMES={}
def key(en):
    """MT input for a plain English unit, and how to read the result."""
    m=LET.match(en) or MAY.match(en)
    if m: return (f"I want {OBJ[m.group(1)]} to {m.group(2)}.", 'want')
    m=LETUS.match(en)
    if m: return (f"I want us to {m.group(1)}.", 'want')
    m=LETME.match(en)
    if m: return (f"Let me {m.group(1)}.", 'plain')
    return (prep(en),'plain')
def T(en):
    if en in MAN: return MAN[en]
    if en in NAMES: return NAMES[en]
    m=OFNAME.match(en)
    if m and m.group(2) in NAMES:
        p=PREPFR[m.group(1)]; n=NAMES[m.group(2)]
        return p+' '+n
    k,how=key(en)
    out=CACHE.get(k)
    if out is None: return clean(en,post(CACHE.get(prep(en),en)))
    if how=='want':
        mm=re.search(r"(?:[Qq]uiero|[Qq]ueremos|[Qq]uiere)\s+(que.*)$",out)
        if not mm: return clean(en,post(CACHE.get(prep(en),en)))
        out=mm.group(1)
    out=re.sub(r"\s*[!.]+$","",out)
    return clean(en,post(out))
def post(s):
    for a,b in POST: s=re.sub(a,b,s)
    return s
def build(g):
    if g in MAN: return MAN[g]
    lead,andp,core,trail=split_core(g)
    ps=None if core in MAN else poss(core)
    if core in MAN: fr=MAN[core]
    elif ps: fr=poss_fr(*ps)
    else:
        us,plural=units(core); out=[]
        for u in us:
            if u[0]=='txt':
                f=T(u[1])
                if u[2]: f=wrap_article(f,u[2])
                out.append(f)
            else:
                br,inner=u[1],u[2]
                c=MARK.get(inner) if inner in MARK else ('el' if inner=='the' else T(inner))
                out.append(br[0]+c+br[1])
        fr=' '.join(out)
        for stem,suf in plural:
            f=T(stem).lower()
            mk='<s>' if suf in('<s>','<es>') else '[s]'
            if re.search(r'[^aeiouáéíóú]$',f): mk=mk[0]+'es'+mk[-1]
            if re.search(r'[sxz]$',f): continue
            m=re.search(r'(?i)(?<![\w’])'+re.escape(f)+r'(?!\w)',fr)
            if m: fr=fr[:m.end()]+mk+fr[m.end():]
            elif ' ' not in fr.strip(): fr=fr+mk
    if andp:
        fr=('Y ' if andp=='And' else 'y ')+(fr[:1].lower()+fr[1:] if fr[:1].isupper() and not re.match(r"^(Dios|Señor|Jehová|Jesús|Cristo|Espíritu|Israel|[A-ZÁÉÍÓÚ][a-záéíóúñ]+$)",fr) and andp=='and' else fr)
    t=trail

    return lead+fr+t
if __name__=='__main__':
    S=collect() if '--collect' in sys.argv else pickle.load(open('S.pkl','rb'))
    build_names()
    acc=set()
    for L in 'HG':
        for g in S[L]: need(g,acc)
    todo=sorted(x for x in acc if x not in CACHE)
    print('units',len(acc),'todo',len(todo),flush=True)
    if todo:
        from mt import mt
        for i in range(0,len(todo),4000):
            ch=todo[i:i+4000]; r=mt(ch)
            CACHE.update(zip(ch,r)); json.dump(CACHE,open(CACHE_P,'w'),ensure_ascii=False)
            print(i+len(ch),flush=True)
    os.makedirs('out',exist_ok=True)
    for L in 'HG':
        D={g:build(g) for g in S[L]}
        json.dump(D,open(f'out/{L}.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
        print(L,len(D))
