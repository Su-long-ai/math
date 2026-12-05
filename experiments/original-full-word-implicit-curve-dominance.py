"""Genuine equal-level tests for dominance, full V, and source-rational predictions."""
from itertools import product
def rank(rows,p):
    piv={}
    for row in rows:
        r=[v%p for v in row]
        for i in range(len(r)):
            if not r[i]:continue
            if i not in piv:
                piv[i]=[v*pow(r[i],-1,p)%p for v in r]
                break
            q=r[i]
            r=[(v-q*w)%p for v,w in zip(r,piv[i])]
    return len(piv)
def run(k,t,E,E2,E3,p):
    f=lambda x:x**3+k*x
    def level(W):
        x,y,u,v=W
        return f(x)-f(y)-f(u)+f(v)
    assert all(level(w)==t for w in [E,E2,E3])
    dot=lambda A,w:sum(i*j for i,j in zip(A,w))
    dd=[z-w for z,w in zip(E2,E)]
    for abcd in product(range(-4,5),repeat=4):
        if abcd[-1] and dot(abcd,dd)==0 and len(set(v*s for v,s in zip(abcd,[1,-1,-1,1])))==4:break
    else:raise ValueError("missing normal")
    planes=[('full',None,0),('same',abcd,dot(abcd,E)),('other',(4,7,11,13),dot((4,7,11,13),E3))]
    iv=lambda x:pow(x%p,-1,p)
    Q=lambda x,y:x*x+x*y+y*y+k
    def phi(a,b,c,d):
        den=((c-a)*Q(d,b)-(d-b)*Q(c,a))%p
        if not den:return None
        return (f(c)-f(a))*((a-b)*Q(c,d)-(c-d)*Q(a,b))*iv(den)%p
    buckets={}
    for x in range(p):buckets.setdefault(f(x)%p,[]).append(x)
    x,y,u,v=E;j=x-y;l=u-v;g=f(x)-f(y)
    unary=phi(x,y,u,v)
    if not unary:return []
    results=[]
    for tag,A,off in planes:
        image=set();on=set();tested=0
        for X,Y,U in product(range(p),repeat=3):
            opts=buckets.get((t-f(X)+f(Y)+f(U))%p,[])
            for V in opts:
                F=(X,Y,U,V)
                if A and (dot(A,F)-off)%p:continue
                r,s=(X-Y)%p,(U-V)%p;G=f(X)-f(Y);D=(g-G)%p
                if not (j-r)%p or not (l-s)%p or not r or not s:continue
                h=D*(j*l-r*s)*iv(j-r)*iv(l-s)%p
                assert (s*(r*D-h*(j-r))-l*(j*D-h*(j-r)))%p==0
                a,b,z=phi(x,y,X,Y),phi(u,v,U,V),phi(*F)
                if a is None or not b or not z:continue
                w=a*b*iv(z*unary)%p
                if X==x%p and not w:on.add(h)
                if w:image.add((h,w))
                tested+=1
        if tested:
            m=rank([[1,h,w,h*h,h*w,w*w,h**3,h*h*w,h*w*w,w**3] for h,w in image],p)
            results.append((tag,m,len(on),len(image)))
    return results
ret=[]
for k,t,E,E2,E3 in [(0,-1,(9,7,8,5),(26,20,57,56),(33,25,49,46)),(7,-2,(12,9,10,3),(47,29,65,58),(146,27,193,160))]:
    for p in (23,29,31,37):
        ret.extend(run(k,t,E,E2,E3,p))
for tag in ('full','same','other'):
    rec=[v for v in ret if v[0]==tag]
    assert any(m==10 and h>=2 for _,m,h,N in rec)
    print(tag, 'tests',len(rec),'max private-divisor H values',max(v[2] for v in rec),'max image',max(v[3] for v in rec),'degree<=3 rank',max(v[1] for v in rec))
