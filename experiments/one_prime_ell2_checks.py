"""Integer and exact-rational checks for role-disjoint first conditioning."""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product

tests = 0
for P in (lambda x:x**3, lambda x:x**3-7*x, lambda x:-3*x**3+5*x*x+x-2):
    A=tuple(range(1,19))
    A1=set(A[::2]); A2=set(A[1::2])
    raw=Counter(P(x)-P(y)-P(z)+P(w)
                for x,y,z,w in product(A,repeat=4) if len({x,y,z,w})==4)
    L=17
    for p in (7,13,17,23,31,37,53,61):
        bins=Counter(P(x)%p for x in A)
        A1p=[x for x in A1 if bins[P(x)%p]==1]
        A2p=[y for y in A2 if bins[P(y)%p]==1]
        rows=defaultdict(list)
        for x,y in product(A1p,A2p):
            g=P(x)-P(y)
            assert g%p
            rows[g%p].append((x,y,g))
        masses=defaultdict(Q)
        for row in rows.values():
            den=len(A)**2*len(row)
            for (x,y,g),(z,w,h) in product(row,repeat=2):
                t=g-h
                if not t:
                    continue
                assert t%p==0 and len({x,y,z,w})==4
                assert len({P(r)%p for r in (x,y,z,w)})==4
                if raw[t]<=L:
                    masses[t]+=Q(1,den)
        assert sum(masses.values())<=1
        assert max(masses.values(),default=Q(0))<=Q(L,len(A)**2)
        assert sum(x*x for x in masses.values())<=Q(L,len(A)**2)
        tests+=1
print(f"PASS: {tests} exact role-disjoint / prime-weight / Parseval fixtures")
