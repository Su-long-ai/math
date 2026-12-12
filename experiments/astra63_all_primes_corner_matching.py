"""Exhaustive split-prime two-corner source-tag books."""
from collections import Counter
from itertools import product, combinations


def audit(p,k,b,t,s,affine):
    # All three infinity ratios are in F_p for this previously untreated case.
    inf=[pow(r,k,p) for r in range(p) if r**3%p==p-1]
    assert len(set(inf))==3
    assert t*s%p and (27*t*t+16*b**3)%p and (27*s*s+16*b**3)%p
    g=lambda z:(z**3+b*z)%p
    ET=[(x,y) for x,y in product(range(p),repeat=2) if (g(x)+g(y))%p==t]
    ES=[(x,y) for x,y in product(range(p),repeat=2) if (g(x)+g(y))%p==s]
    steps=list((((i,j),(u,v)) for (i,j),(u,v) in combinations(product(range(3),repeat=2),2) if i!=u and j!=v))
    assert len(steps)==18
    books={step:Counter() for step in steps}
    loose={step:Counter() for step in steps}
    kept=0
    for P,Q in product(ET,ES):
        w=tuple((a*x+c)%p for (a,c),x in zip(affine,P+Q))
        left=[(w[0]+r*w[1])%p for r in inf]
        right=[(w[2]+r*w[3])%p for r in inf]
        assert (0 not in left)==((w[0]**3+(-1)**k*w[1]**3)%p!=0)
        assert (0 not in right)==((w[2]**3+(-1)**k*w[3]**3)%p!=0)
        if not all(left) or not all(right):
            continue
        gate = ((P[0]*Q[1])**3-(P[1]*Q[0])**3)%p and ((P[0]*Q[0])**3-(P[1]*Q[1])**3)%p
        for step in steps:
            tag=tuple(left[i]*pow(right[j],-1,p)%p for (i,j) in step)
            loose[step][tag]+=1
            if gate:
                books[step][tag]+=1
        kept+=bool(gate)
    assert kept>0
    max_after=max((max(h.values(),default=0) for h in books.values()), default=0)
    max_before=max((max(h.values(),default=0) for h in loose.values()), default=0)
    assert max_after<=9
    return kept, max_before, max_after


cases=0
large_prior=False
for p,k,b,(t,s),a in product((13,19,31),(1,2,4,5),(0,2),((1,8),(2,3)),
    (((1,0),)*4, ((1,2),(2,1),(3,4),(4,3)))):
    if not (27*t*t+16*b**3)%p or not (27*s*s+16*b**3)%p:
        continue
    n,old,new=audit(p,k,b,t,s,a)
    cases+=1
    large_prior |= old>9
assert large_prior and cases>=75
print("split-prime cases, visible ungated excess:",cases,large_prior)
