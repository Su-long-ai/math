"""Physical endpoint marginals, two-column completion multiplicities, and adaptive prime gates."""
from itertools import product
from collections import defaultdict,Counter
from math import gcd
f=lambda x:x**3+x
A=range(1,13)
# Keep repeats for the sharp marginal Gram identity; the distinct subroster is used separately for binary completions.
for sig in ((1,1,1,1),(1,1,-1,-1)):
    lev=defaultdict(list); tri=Counter()
    for X in product(A,repeat=4):
        lev[sum(s*f(x) for s,x in zip(sig,X))].append(X)
    for V in product(A,repeat=3):
        tri[sum(s*f(x) for s,x in zip(sig[1:],V))]+=1
    full=sum(sum(v*v for v in Counter(X[0] for X in Xs).values()) for Xs in lev.values())
    assert full==len(A)*sum(v*v for v in tri.values())
    E=sum(len(Xs)**2 for Xs in lev.values())
    ones=0; two=0; maxhit=0
    for t,Xs in lev.items():
        q=next((p for p in (11,13,17,19,23,29,31) if t%p==0),None)
        if not q:continue
        Xs=[X for X in Xs if len(set(X))==4 and len({f(x)%q for x in X})==4]
        if not Xs:continue
        ones+=len(Xs);pair=Counter((X[0]%q,X[1]%q) for X in Xs)
        # Exact identity for the projection pull-back even for repeated residues across raw endpoints.
        assert sum(v*v for v in pair.values())==sum(pair[X[0]%q,X[1]%q] for X in Xs)
        maxhit=max(maxhit,max(pair.values()));two+=sum(pair.values())
    assert ones==two and ones>0
    print(sig,'T',E,'endpoint Gram',full,'variable old-prime filtered quads',ones,'largest physical two-tag bin',maxhit)
