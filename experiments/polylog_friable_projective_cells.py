"""Finite regressions of the primitive and translated inverse, not power bounds."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from math import gcd

cutoff=19

def factors(n):
    p=2
    while p*p<=n:
        while n%p==0:
            yield p
            n//=p
        p+=1
    if n>1:
        yield n

def prefix(n,L):
    l=1
    for p in factors(n):
        if l>=L:
            break
        l*=p
    assert n%l==0 and L<=l<=cutoff*L
    return l

def smooth(a,b):
    return [x for x in range(a,b+1) if max(factors(x),default=1)<=cutoff]

stats=Counter()
for P,Q in [(44,44),(96,49),(125,16),(200,12)]:
    for m,W in product([1,2,5,7,11,17,23,39,59,103,127],[1,2,3,7]):
        R=m*W
        L=max(1,min(P,P*Q//(4*R)))
        edges=defaultdict(list)
        for x,y in product(smooth(P,2*P),smooth(Q,2*Q)):
            if gcd(x,y)>1 or gcd(x*y,m)>1:
                continue
            a=x*pow(y,-1,m)%m
            r=x*Q*W//(P*y)
            l=prefix(x,L)
            edges[a,r,l].append((x//l,y))
        for (a,r,l),row in edges.items():
            for (u,y),(v,z) in product(row,repeat=2):
                if (u,y)==(v,z):
                    continue
                delta=u*z-v*y
                assert delta and delta%m==0
                assert abs(delta)*L*W <=4*P*Q
                assert l%m==a*y*pow(u,-1,m)%m
                # The original real bin locates l in a short actual interval.
                low=F(r*P*y,Q*W*u)
                high=F((r+1)*P*y,Q*W*u)
                assert low<=l<high and high-low<=2*cutoff*L/W
                stats["projective_pairs"]+=1
                if L>R: stats["multiple_lift_range"]+=1
                if R*R>P*Q: stats["above_crossover"]+=1

# In the translated case a zero determinant would be possible without
# primitivity.  Keep genuine signs and verify the affine residue explicitly.
for m in [23,35,47,68,97]:
    S=48
    for a in [1,3,7]:
        if gcd(a,m)>1:
            continue
        edges=defaultdict(list)
        for x,y in product(smooth(S,2*S),repeat=2):
            if gcd(x,y)>1 or gcd(x,m)>1:
                continue
            l=prefix(x,9)
            d=(x-a*y)%m
            edges[d,l].append((x//l,y))
        for (d,l),row in edges.items():
            for (u,y),(v,z) in product(row,repeat=2):
                if (u,y)==(v,z): continue
                delta=u*z-v*y
                assert delta and (a*delta-d*(v-u))%m==0
                assert l%m==(a*y+d)*pow(u,-1,m)%m
                stats["translated_pairs"]+=1

# Check forced contents of any cyclic index-B lattice in a small box.
for B in range(2,50):
    for A,C in product(range(1,12),repeat=2):
        if gcd(A,C,B)>1:
            continue
        gx,gy=gcd(C,B),gcd(A,B)
        m=B//(gx*gy)
        assert gcd(gx,gy)==1 and gcd((A//gy)*(C//gx),m)==1
        for x,y in product(range(1,24),repeat=2):
            if gcd(x,y)>1 or (A*x+C*y)%B:
                continue
            assert x%gx==0 and y%gy==0 and gcd(x//gx*y//gy,m)==1
            assert (A//gy*(x//gx)+C//gx*(y//gy))%m==0
            stats["lattice_pairs"]+=1
            if m==1: stats["fully_peeled"]+=1

for eps in [F(1,10**k) for k in range(1,8)]:
    theta=F(1,3)-eps
    b=eps/11
    assert theta+7*b < (1-b)/3
    om_low=F(1,7)
    om_high=(F(1,2)+1/(1+3*theta))/2
    t=min(F(1,16),(1-om_high)/2,
          (F(1,3)-(theta+F(1,3))*om_high)/(2*(theta+F(2,3))),
          eps*om_low/(2*(theta+F(1,3))))
    for om in [om_low,(1-t)/2,F(1,2),om_high]:
        l=1-om-t
        gain=2*(1-om)/3 - (l/3+t+theta*(om+t)+max(F(0),l-om)/3)
        assert gain>0

assert len(stats)==6 and min(stats.values())>0
print(dict(sorted(stats.items())))
print("All checks passed.")
