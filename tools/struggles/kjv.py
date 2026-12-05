import gzip,json,sys,os,re
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','data')
_c={}
def book(d,b):
    k=(d,b)
    if k not in _c: _c[k]=json.load(gzip.open(f'{D}/{d}/{b}.json.gz'))
    return _c[k]
def parse(ref):
    # Book.c.v  or Book.c.v1-v2
    m=re.fullmatch(r'(\w+)\.(\d+)\.(\d+)(?:-(\d+))?',ref)
    if not m: raise ValueError(ref)
    b,c,v1,v2=m.group(1),m.group(2),int(m.group(3)),int(m.group(4) or m.group(3))
    return b,c,v1,v2
def text(ref,d='kjv'):
    b,c,v1,v2=parse(ref); ch=book(d,b)[c]
    return ' '.join(ch[str(v)] for v in range(v1,v2+1))
if __name__=='__main__':
    for r in sys.argv[1:]:
        try: print(f'{r:16} {text(r)}')
        except Exception as e: print(f'{r:16} !!! {e!r}')
