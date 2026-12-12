"""True exact cubic-shift bins and the uniform completed-square identity."""
from collections import Counter, defaultdict
from itertools import product

A = (-7,-5,-2,0,1,3,4,8)
CUBICS = ((1,0,0,0), (3,2,-4,7), (-2,5,1,-3))
for a,b,c,e in CUBICS:
    f=lambda x:a*x**3+b*x**2+c*x+e
    by_score=defaultdict(list)
    for P in product(A,repeat=4):
        by_score[sum(map(f,P))].append(P)
    bins=Counter()
    zero_counts=Counter()
    split_counts=Counter()
    for X in by_score.values():
        for P,Q in product(X,repeat=2):
            D=[y-x for x,y in zip(P,Q)]
            Z=[6*a*x+3*a*d+2*b for x,d in zip(P,D)]
            k=sum(d**3 for d in D)
            target=-3*a*a*k-(12*a*c-4*b*b)*sum(D)
            assert sum(d*z*z for d,z in zip(D,Z))==target
            for x,y,d,z in zip(P,Q,D,Z):
                assert 12*a*(f(y)-f(x))==d*z*z+3*a*a*d**3+(12*a*c-4*b*b)*d
            bins[k]+=1
            if k==0:
                zero_counts[D.count(0)]+=1
                # Depression can be checked directly without relying on a change of units:
                assert sum((a*3*x*y+b*(x+y)+c)*(y-x) for x,y in zip(P,Q))==0
            if all(D):
                split_counts["residual_zero" if D[0]*Z[0]**2+D[1]*Z[1]**2==target else "residual_nonzero"]+=1
    assert zero_counts[4] == len(A)**4
    assert sum(bins.values())==sum(len(X)**2 for X in by_score.values())
    print((a,b,c,e),"T8",sum(bins.values()),"k labels",len(bins),
          "infinity/zero-shift strata",sorted(zero_counts.items()),"binary residual",dict(split_counts))

# Uniform norm input must cover split, definite, real Pell, and zero RHS.
forms=((1,-9,16),(2,3,35),(1,-2,1),(3,-3,0))
for a,b,c in forms:
    vals=[(x,y) for x,y in product(range(-40,41),repeat=2) if a*x*x+b*y*y==c]
    assert vals
    if c==0:
        assert all(sum(x==i for x,y in vals)<=2 for i in range(-40,41))
    print("binary fixture", (a,b,c), len(vals))
