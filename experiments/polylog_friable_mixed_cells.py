"""Small exact checks of the mixed-cell identities, not of the analytic input."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from math import gcd, isqrt

# No specific quantitative nonzero-gap saving is assumed in the note.
# Test a range of formal input exponents and the complete interval of omega.
for theta in [F(1,3)-F(1,10**k) for k in range(1,9)]:
    limit = 1/(1+3*theta)
    top = (limit + F(1,2))/2
    t = min((1-top)/2,(F(1,3)-(theta+F(1,3))*top)/(2*(F(2,3)+theta)),F(1,16))
    start=(1-t)/2
    assert 0 < t < 1-top and start < F(1,2) < top < limit
    for omega in [start,F(1,2),top]:
        L = 1-omega-t
        assert 0 < L <= omega
        gain2 = 2*(1-omega)/3 - (L/3 + t + theta*(omega+t))
        assert gain2 == F(1,3)-(theta+F(1,3))*omega-(F(2,3)+theta)*t > 0
        assert L/3 < (1-omega)/3
print("formal power margins: passed")


def factors(n):
    p=2
    while p*p<=n:
        while n%p==0:
            yield p
            n//=p
        p+=1
    if n>1:
        yield n


def prefix(n, target):
    assert n >= target >= 1
    l=1
    for p in factors(n):
        if l >= target:
            break
        l*=p
    assert n%l==0 and target<=l<=cutoff*target
    return l


cutoff=23
tested=Counter()
for V in [400,1536,4096,10000]:
    stock = [x for x in range(V,2*V+1) if max(factors(x),default=1)<=cutoff]
    for m,W in product([1,2,5,7,11,14,25,37,71,101,121],[1,2,3,5,9,13,22,41,77,101]):
        R=m*W
        if R>V:
            continue
        cells=defaultdict(list)
        for n in stock:
            cells[n%m,(n*W)//V].append(n)
        # Actual equal-cell pairs keep the same gcd; the real bin survives.
        for (a,b), members in cells.items():
            g=gcd(a,m)
            for n in members:
                assert gcd(n,m)==g and gcd(n//g,m//g)==1
                assert (n//g*W*g)//V==b
            tested["equal_cell_pairs"]+=len(members)**2
        if 4*R*R<V:
            continue
        L=max(1, V//(4*R))
        assert L<=R
        for (a,b), members in cells.items():
            if gcd(a,m)>1:
                continue
            marked=defaultdict(list)
            for n in members:
                l=prefix(n,L)
                marked[l].append(n//l)
            actual=0
            gap_pairs=Counter()
            for l,vs in marked.items():
                for v,v1 in product(vs,repeat=2):
                    if v==v1:
                        continue
                    actual+=1
                    assert (v-v1)%m==0 and abs(v-v1)*W*L<=V
                    assert v*L<=2*V and v1*L<=2*V
                    assert l%m == (a*pow(v,-1,m))%m
                    gap_pairs[v,v1]+=1
            for count in gap_pairs.values():
                assert count<=1+cutoff*L//R
            M=len(members)
            assert sum(len(z)*(len(z)-1) for z in marked.values())==actual
            assert M*M<=len(marked)*(M+actual)
            tested["unit_cells"]+=1
            tested["marked_off_diagonals"]+=actual
            if m==1:
                tested["pure_real_marked_off_diagonals"]+=actual
            if W==1:
                tested["pure_modular_marked_off_diagonals"]+=actual
            if R*R>V:
                tested["above_sqrt_marked_off_diagonals"]+=actual

# Test the mixed short graph degree via the actual product parametrization.
V=4096
side=isqrt(V)
for m,W in product([1,3,7,11,17],[1,2,4,8,11]):
    if m*W>=side:
        continue
    for a in range(m):
        if gcd(a,m)>1:
            continue
        for i in range(W):
            left,right=defaultdict(set),defaultdict(set)
            for u,v in product(range(side,2*side),repeat=2):
                n=u*v
                if n%m!=a or not (V*(W+i)<=n*W<V*(W+i+1)):
                    continue
                c,d=(u%m,u*W//side),(v%m,v*W//side)
                left[c].add(d)
                right[d].add(c)
            for graph in [left,right]:
                for nbrs in graph.values():
                    assert len({w[0] for w in nbrs})==1 and len(nbrs)<=5
                    tested["product_cells"]+=1
assert len(tested)==7 and min(tested.values())>0
print(dict(sorted(tested.items())))
print("All checks passed.")
