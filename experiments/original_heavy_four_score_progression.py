"""Actual ordered pair/four-score stock; independent finite chart checks."""
from collections import Counter,defaultdict
from itertools import combinations
from math import gcd,ceil
def vp(x,p):
    if not x:return 10**6
    e=0
    while x%p==0:e+=1;x//=p
    return e

def local(A,B,C,p,h):
    M=p**h;I=B*B-3*A*C
    q=lambda y:A*y**3+B*y*y+C*y
    d=lambda y:3*A*y*y+2*B*y+C
    bad=6*A*I%p==0
    cp=0 if not bad else 2+vp(6*A,p)+vp(2*I,p)
    groups=defaultdict(list)
    for y in range(M):
        e=min(vp(d(y),p),(h+1)//2); groups[e,y%(p**max(0,e-cp))].append(y)
    for e in {x[0] for x in groups}:assert sum(a==e for a,b in groups)<=2
    deepest=0
    for (e,cl),ys in groups.items():
        ell=max(0,min(h,2*e-2*cp)); g=p**max(0,(ell+1)//2-cp)
        vals={q(y)%(p**ell) for y in ys};assert len(vals)==1
        out=defaultdict(set)
        for x in range(M):out[q(x)%(p**ell)].add(x%g)
        assert max(map(len,out.values()))<=3
        u=p**(max(0,e-cp) if e==(h+1)//2 else h-e)
        inn=defaultdict(set)
        for y in ys:inn[q(y)%M].add(y%u)
        assert max(map(len,inn.values()))<=3
        if not bad:assert g*u>=M
        deepest=max(deepest,e)
    return len(groups),deepest

def chart(x,y,b,q,powers):
    d=1
    for p,h in powers:d*=p**min(vp(x,p),vp(y,p),(h+2)//3)
    x//=d;y//=d;common=gcd(q,d**3);q0=q//common
    assert b%common==0
    if q0==1:return d,1,1,1,False
    b0=(b//common)*pow(d**3//common,-1,q0)%q0
    ex=ey=False;g=u=1
    for p,H in powers:
        h=vp(q0,p)
        if not h:continue
        assert not (x%p==0 and y%p==0)
        ex|=x%p==0;ey|=y%p==0
        e=min(vp(y,p),(h+2)//3);l=min(3*e,h)
        g*=p**l;u*=p**(h-l+e)
        if l:assert x%p!=0 and (x**3-b0)%p**l==0
        assert (x**3+y**3-b0)%p**h==0
    assert g*u>=q0
    return d,q0,g,u,ex and ey

def raw():
    A=sorted(set(list(range(-24,26))+[7*25,7*27,-7*25,7*54,14*25,7*125]))
    q=27*25*343;Off=(7*25)**3+(7*27)**3
    zs=[(x,y,chart(x,y,Off,q,[(3,3),(5,2),(7,3)])) for x in A for y in A if x*y and (x**3+y**3-Off)%q==0]
    assert any(k[0]>=7 and k[-1] for _,_,k in zs)
    assert any(k[1]>1 and k[2]*k[3]>=k[1] for _,_,k in zs)
    print('arbitrary composite pure step',q, 'actual pairs',len(zs),'opposite-unit common-dilation',[z for z in zs if z[2][-1]][:2])

def stock(A,B,C):
    roots=range(-10,13)
    F=lambda x:A*x**3+B*x*x+C*x
    b=Counter(F(x)+F(y) for x in roots for y in roots)
    r=Counter()
    for x,n in b.items():
        for y,m in b.items():r[x+y]+=n*m
    # A true chosen dyad on a union of two APs, with full original multiplicity.
    hist=defaultdict(set)
    for s,k in r.items():hist[k.bit_length()].add(s)
    h=max(hist,key=lambda h:sum(r[s]**2 for s in hist[h]))
    qs=(8,27);rows=[(q,Counter(s%q for s in hist[h]).most_common(1)[0][0]) for q in qs]
    S={s for s in hist[h] if any((s-a)%q==0 for q,a in rows)}
    assert S
    parts=[]
    for q,a in rows:
        v=sorted(s for s in S if (s-a)%q==0)
        if v:parts.append((min(v),q,(max(v)-min(v))//q+1))
    S0=set().union(*(set(b0+q*i for i in range(w)) for b0,q,w in parts));assert S<=S0
    mass=sum(r[s]**2 for s in S);words=sum(r[s] for s in S)
    unfold=sum(n*m for x,n in b.items() for y,m in b.items() if x+y in S)
    cover=sum(n*m for x,n in b.items() for y,m in b.items() if x+y in S0)
    assert words==unfold<=cover and words>=len(S)*2**(h-1)
    print('true four-score dyad',A,B,C,'S',len(S),'R',2**(h-1),'mass',mass,'terms',sum(w for _,_,w in parts),'all quartets',sum(r.values()))

if __name__=='__main__':
    checks=0
    for a,b,c in ((1,0,1),(1,0,-3),(2,3,-5),(1,0,75)):
        for p,h in ((2,9),(3,6),(5,4),(7,3),(11,2)):
            k,e=local(a,b,c,p,h);checks+=k
        stock(a,b,c)
    raw();stock(1,0,0);print('prime power charts',checks)
    q=5*7*11*13;Y=[q//p for p in (5,7,11,13)]
    score=sum(y**3 for y in Y);rel=q//gcd(q,score)
    reduced=[q//gcd(q,gcd(y,z)**3) for y,z in combinations(Y,2)]
    assert rel==q and max(reduced)**2>=rel and max(reduced)<q and min(reduced)**2<rel
    print('true pure composite quartet',Y,'score',score,'q',q,'six effective suffix periods',reduced)
    for q in (2**8*3**3,3**3*5**2*7,5**4*7**2):
        N=0
        for Y in combinations(range(-9,15),4):
            rel=q//gcd(q,sum(y**3 for y in Y))
            eff=max(q//gcd(q,gcd(y,z)**3) for y,z in combinations(Y,2))
            assert eff*eff>=rel
            N+=1
        print('four-slot effective-period checks',q,N)
