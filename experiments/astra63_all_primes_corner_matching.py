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
    max_after=max((max(h.values(),default=0) for h in books.values()), default=0)
    max_before=max((max(h.values(),default=0) for h in loose.values()), default=0)
    assert max_after<=9
    return kept, max_before, max_after


cases=0
nonempty=0
large_prior=False
for p,k,b,(t,s),a in product((13,19,31),(1,2,4,5),(0,2),((1,8),(2,3)),
    (((1,0),)*4, ((1,2),(2,1),(3,4),(4,3)))):
    if not (27*t*t+16*b**3)%p or not (27*s*s+16*b**3)%p:
        continue
    n,old,new=audit(p,k,b,t,s,a)
    cases+=1
    nonempty+=bool(n)
    large_prior |= old>9
print("split-prime cases, nonempty and visible ungated excess:",cases,nonempty,large_prior)
assert large_prior and cases>=45 and nonempty>=20


# For these split primes all the power-map roots of unity are rational, so
# checking all raw F_p fibres also tests the geometric uniqueness gate.
def power_audit(p,k,t,s):
    b=2
    inf=[pow(r,k,p) for r in range(p) if r**3%p==p-1]
    assert len(set(inf))==3 and (p-1)%4==0
    g=lambda z:(z**3+b*z)%p
    two=lambda x,y:(((x-1)**2+3)%p,((y-2)**4+5)%p)
    one=lambda S:[P for P in product(range(p),repeat=2) if sum(map(g,P))%p==S]
    ET,ES=one(t),one(s)
    ct,cs=Counter(two(*P) for P in ET),Counter(two(*P) for P in ES)
    D=list((((i,j),(u,v)) for (i,j),(u,v) in combinations(product(range(3),repeat=2),2) if i!=u and j!=v))
    ledger={step:Counter() for step in D}
    keep=0
    for P,Q in product(ET,ES):
        a,b0=two(*P)
        c,d=two(*Q)
        if ct[(a,b0)]!=1 or cs[(c,d)]!=1:
            continue
        if not ((P[0]*Q[1])**3-(P[1]*Q[0])**3)%p or not ((P[0]*Q[0])**3-(P[1]*Q[1])**3)%p:
            continue
        L=[(a+r*b0)%p for r in inf]
        R=[(c+r*d)%p for r in inf]
        if not all(L) or not all(R):
            continue
        keep+=1
        for step in D:
            val=tuple(L[i]*pow(R[j],-1,p)%p for i,j in step)
            ledger[step][val]+=1
    bound=max(max(d.values(),default=0) for d in ledger.values())
    # Degree <= 3*4 for each image. On the gated roster raw lifts are unique.
    assert bound<=144
    return keep,bound

powered=[power_audit(p,k,t,s) for p,k,(t,s) in product((13,37),(2,4),((2,3),(1,8)))]
assert sum(a for a,b in powered)>0
print("power-weight split-prime gated ledgers:",powered)
