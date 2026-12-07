"""Actual nonpure shallow pooled (H',I), shared gcd periods and order filters."""
from cmath import exp, pi
from collections import Counter, defaultdict
from itertools import combinations, product
from math import gcd, lcm, sqrt
from random import Random

PRIMES = (1061,1697,41,43,47,53,59,61,67,71,73,79,83,89,97,101)
C = 220
def f(x): return x**3-111*x

def row(t):
    x=140*t*t+118*t+17
    y=140*t*t+108*t+17
    u=70*t*t+59*t+10
    v=70*t*t+19*t-10
    assert f(x)-f(y)-f(u)+f(v)==C
    return x,y,u,v,x-y,u-v,f(x)-f(y)

def logs(p):
    for g in range(2,p):
        d={pow(g,i,p):i for i in range(p-1)}
        if len(d)==p-1:
            return d
    raise ArithmeticError("missing primitive root")

LOG={p:logs(p) for p in PRIMES}
# A different legitimate generator, not independent frequency per prime:
# primitive 41st power makes the two special ratios carry ±9/106.
LOG[1697]={x:j*pow(41,-1,1696)%1696 for x,j in LOG[1697].items()}
TAME=lcm(*(p-1 for p in PRIMES))


def edge(E,F,p):
    x,y,u,v,j,r,G=E
    X,Y,U,V,k,s,N=F
    if G==N or (G-N)%p:
        return
    raw={min(a%p,(-a)%p) for a in (x,y,u,v,X,Y,U,V)}
    if len(raw)!=8 or 0 in raw:
        return
    a,b,c,d=x-X,y-Y,u-U,v-V
    den=(a-c)*(b-d)%p
    hn=(a*b-c*d)*(f(x)-f(X)-f(u)+f(U))%p
    i=C*(j-r)*k*s*(k-s)*(j*k-r*s)%p
    if not den*hn*i:
        return
    return p,hn*pow(den,-1,p)%p,LOG[p][i]


def source_arcs(rows):
    edges=[]
    for E in rows:
        layer=[]
        for F in rows:
            for p in PRIMES:
                r=edge(E,F,p)
                if r is not None:
                    layer.append(r)
                    break # one actual prime name for each ordered record
        edges.append(layer)
    return edges


def pair_frequency(e,e2):
    p,h,i=e
    q,H,j=e2
    tame=(i*(TAME//(p-1))+j*(TAME//(q-1)))%TAME
    if p==q:
        a=(h+H)%p
        return (((p,a),) if a else ()),tame
    return tuple(sorted(((p,h),(q,H)))),tame


def check_haar(edges):
    m4=nontriv=shared_paths=multiplicity=0
    for layer in edges:
        if len(layer)<8:
            continue
        count=Counter(layer)
        multiplicity=max(multiplicity,max(count.values()))
        buckets=defaultdict(list)
        for p,h,i in layer:
            buckets[p].append((p,h,i))
        v={}
        p4=0
        for p,group in buckets.items():
            vc=Counter((i-j)%(p-1) for _,h,i in group for _,H,j in group if h==H)
            v[p]=vc
            p4+=sum(x*x for x in Counter(pair_frequency(e,f) for e,f in product(group,repeat=2)).values())
            assert max(vc.values())<=vc[0] # unique grouped phase match
        live=sum(n*n for n in Counter(pair_frequency(e,f) for e,f in product(layer,repeat=2)).values())
        predicted=p4
        for p,q in combinations(buckets,2):
            a,b=p-1,q-1
            g=gcd(a,b)
            direct=sum(v[p][i]*v[q][j] for i,j in product(v[p],v[q])
                       if (i*b-j*a)%(a*b)==0)
            same=sum(v[p][(a//g)*t]*v[q][(b//g)*t] for t in range(g))
            assert direct==same<=g*v[p][0]*v[q][0]
            nontriv+=same-v[p][0]*v[q][0]
            shared_paths+=1
            # In |S|^4 the two positive slots at the same p cannot
            # give a negative pair at another q unless their additive
            # frequencies both vanish. That possible contribution is
            # nonnegative here (unit weights), below the 2 layout cap.
            predicted+=4*same
        assert predicted<=live<=p4+6*sum(
            gcd(p-1,q-1)*v[p][0]*v[q][0]
            for p,q in combinations(buckets,2)
        )
        m4+=live
    assert nontriv>0, "fixture must exercise genuinely shared nonzero tame frequencies"
    return m4,shared_paths,nontriv,multiplicity


def selected_high_orders(edges):
    n=sum(map(len,edges))
    physical_diag=sum(sqrt(len(row)) for row in edges)
    rng=Random(411227)
    def test(A,b):
        bad={p for p in PRIMES if A%p==0 or (p-1)//gcd(p-1,b)<=sqrt(p)}
        tbl={(p,h,i):exp(2j*pi*((A*h%p)/p+(b*i%(p-1))/(p-1)))
             for row in edges for p,h,i in row if p not in bad}
        W=sum(sum(p not in bad for p,_,_ in row) for row in edges)
        X=sum(abs(sum(tbl[e] for e in row if e in tbl)) for row in edges)
        return bad,W,X
    # A completely nonactive sample really deletes every marked edge.
    assert test(lcm(*PRIMES),TAME)[1]==0
    # A shared index can be good on almost all weight and still delete
    # actual prime components with a prohibited order or additive index.
    for attempt in range(1,201):
        A,b=[rng.randrange(1,10**10) for _ in range(2)]
        bad,W,X=test(A,b)
        if bad and W>=0.90*n and X>=0.4*physical_diag:
            for p in PRIMES:
                if p not in bad:
                    assert A%p and (p-1)//gcd(p-1,b)>sqrt(p)
            return attempt,A,b,sorted(bad),W,X,physical_diag
    raise ArithmeticError("no same-selected active weighted fixture")


def planted_shared_tame_star():
    p,q=1061,1697
    def crt(x,y):
        return (x+(y-x)*pow(p,-1,q)*p)%(p*q)
    E=crt(29,353)+10*p*q
    avoid=next(t for t in range(p) if row(t)[-1]%p!=row(E)[-1]%p)
    fs=[crt(116,0),crt(879,0),crt(avoid,55),crt(avoid,123)]
    ts=[t+10**(j+2)*p*q for j,t in enumerate(fs)]
    roots=[a for t in [E]+ts for a in row(t)[:4]]
    assert len(set(roots))==20
    a,b=[edge(row(E),row(t),p) for t in ts[:2]]
    c,d=[edge(row(E),row(t),q) for t in ts[2:]]
    assert a[1]==b[1] and c[1]==d[1]
    u=(a[2]-b[2])%(p-1)
    v=(c[2]-d[2])%(q-1)
    assert u and v and min(u,p-1-u)*(q-1)==min(v,q-1-v)*(p-1)
    assert min(u,p-1-u)*106==9*(p-1)
    return [E]+ts


if __name__=='__main__':
    rows=[row(t) for t in list(range(1,331))+planted_shared_tame_star()]
    assert len({r[-1] for r in rows})==len(rows)
    arcs=source_arcs(rows)
    print("true physical rows/edges",len(rows),sum(map(len,arcs)))
    print("exact fourth moment/shared-prime pairs/nonconstant shared-tame contribution/max original phase multiplicity",check_haar(arcs))
    print("one jointly selected active common-index sample",selected_high_orders(arcs))
