"""Literal same-head regression, and a true physical cross-head Haar test.

Standard library only. The imported companion builds actual cubic rows and
preserves one native prime per ordered original record.
"""
from cmath import exp, pi
from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import product
from math import gcd, lcm
from pathlib import Path
from runpy import run_path


def literal(E,F,p,f):
    ex,ey,eu,ev=E[:4]
    x,y,u,v=F[:4]
    dx,dy,du,dv=(a-b for a,b in zip(E[:4],F[:4]))
    C=f(ex)-f(ey)-f(eu)+f(ev)
    j,r,k,s=ex-ey,eu-ev,x-y,u-v
    D=(dx-du)*(dy-dv)%p
    assert D
    h=((dx*dy-du*dv)*(f(ex)-f(x)-f(eu)+f(u)))%p
    i=C*(j-r)*k*s*(k-s)*(j*k-r*s)%p
    return h*pow(D,-1,p)%p,i


def check_shared_head():
    E=(58,50,46,30)
    F=(8,2,9,1)
    T=(8,2,12,10)
    f=lambda x:x**3
    raw=set(E+F+T)
    assert len(raw)==10
    for form in (lambda x:x,f):
        assert len({min(form(x)%113,(-form(x))%113) for x in raw})==10
    G=lambda row:f(row[0])-f(row[1])
    C=lambda row:G(row)-f(row[2])+f(row[3])
    assert C(E)==C(F)==C(T)==-224
    assert G(E)-G(F)==G(E)-G(T)==69608==616*113
    assert (G(E)-G(F))%11==0
    assert [literal(E,row,113,f) for row in (F,T)]==[(88,64),(88,29)]
    assert [literal(E,row,11,f) for row in (F,T)]==[(7,9),(7,2)]
    assert pow(10,112,113)==1 and all(pow(10,112//d,113)!=1 for d in (2,7))
    assert literal(E,F,113,f)[1]*pow(literal(E,T,113,f)[1],-1,113)%113==10


def check_two_primes(companion):
    row=companion["row"]
    src=companion["planted_shared_tame_star"]()
    rows=[row(t) for t in range(1,331)]+[row(t) for t in src]
    p,q=1061,1697
    L=lcm(p-1,q-1)
    LOG=companion["LOG"]
    REV={r:{j:i for i,j in LOG[r].items()} for r in (p,q)}
    edge,f=companion["edge"],companion["f"]
    assigned=defaultdict(list)
    for i,E in enumerate(rows):
        for j,F in enumerate(rows):
            for r in companion["PRIMES"]:
                v=edge(E,F,r)
                if v:
                    if r in (p,q):
                        assert literal(E,F,r,f)==(v[1],REV[r][v[2]])
                        assigned[i].append((j,*v))
                    break
    assert assigned
    freqs=Counter()
    triples=0
    diags=0
    bypair=Counter()
    radial=0
    @lru_cache(None)
    def phase(a):
        return exp(2j*pi*(a%L)/L)
    def coeff(i,j):
        return (1+j%4)*(-1 if (i+j)%2 else 1)
    groups=defaultdict(list)
    for i,edges in assigned.items():
        for j,r,h,b in edges:
            groups[(i,r,h)].append((j,b))
    for (i,r,h),arcs in groups.items():
        for (j,b),(k,c) in product(arcs,repeat=2):
            if j!=k and (set(rows[j][:4])&set(rows[k][:4])):
                continue
            a=(b-c)*L//(r-1)%L
            mom=(1+i%3)*coeff(i,j)*coeff(i,k)
            freqs[a]+=mom
            triples+=1
            if j==k:
                diags+=mom
                continue
            kj,sj=rows[j][4:6]
            kk,sk=rows[k][4:6]
            lam=REV[r][(b-c)%(r-1)]
            if (kj*sk-kk*sj)%r:
                assert (rows[i][4]*kj-rows[i][5]*sj)%r
                bypair[(r,j,k,lam)]+=1
            else:
                radial+=1
                assert pow(kj*pow(kk,-1,r)%r,4,r)==lam
    assert triples>0 and all(v<=63 for v in bypair.values())
    assert freqs[9*L//106] and freqs[-9*L//106%L]
    def value(A):
        return sum(v*phase(k*A) for k,v in freqs.items())
    def direct(A):
        acc=0
        for (i,r,h),arcs in groups.items():
            for (j,b),(k,c) in product(arcs,repeat=2):
                if j!=k and (set(rows[j][:4])&set(rows[k][:4])):
                    continue
                acc+=(1+i%3)*coeff(i,j)*coeff(i,k)*phase((b-c)*L//(r-1)*A)
        return acc
    for s in (0,1,11,105,204,L-1):
        assert abs(value(s)-direct(s))<1e-7
    for D in (8,100,105,106,500):
        high={a:v for a,v in freqs.items() if L//gcd(a,L)>D}
        pred=sum(v*v for v in high.values())
        exact=sum(abs(sum(v*phase(a*b) for a,v in high.items()))**2 for b in range(L))/L
        assert abs(exact-pred)<1e-7*max(1,pred)

    # Exact convolution for an indefinite true mask: remove the physical
    # self and keep genuine cross-head off-diagonals with their fixed signs.
    centered=freqs.copy()
    centered[0]-=diags
    for j in tuple(centered):
        if not centered[j]:
            del centered[j]
    conv=Counter({0:1})
    for k in range(1,4):
        nxt=Counter()
        for (a,x),(d,y) in product(conv.items(),centered.items()):
            nxt[(a+d)%L]+=x*y
        conv=nxt
        exact_moment=sum(x*x for x in conv.values())
        numeric_moment=sum(abs(sum(x*phase(a*b) for a,x in centered.items()))**(2*k)
                           for b in range(L))/L
        assert abs(numeric_moment-exact_moment)<1e-7*max(1,exact_moment)
    print("actual edges, ordered alias triples, weighted physical self, radial offdiag",sum(map(len,assigned.values())),triples,diags,radial)
    print("two-prime shared tau and coeff",Fraction(9,106),freqs[9*L//106], "complete common b period", L)


if __name__=="__main__":
    check_shared_head()
    check_two_primes(run_path(str(Path(__file__).with_name("check_support_pooled_two_indices_gcd.py"))))
