"""Finite orthogonality checks for paired horizontal labels (not an upper-bound proof)."""
from collections import Counter
from itertools import product


def fixed_pair_factors():
    a,b,c,d=2,-7,3,13
    P=lambda x:a*x**3+b*x*x+c*x+d
    A=[1,2,3,7,10,23,31,52]
    pairs=Counter()
    checked=0
    for x,y,z,w in product(A,repeat=4):
        if x+y!=z+w:
            continue
        s=x+y
        V=P(x)+P(y)-P(z)-P(w)
        assert V==-(3*a*s+2*b)*(x-z)*(s-x-z)
        pairs[V]+=1
        checked+=1
    assert pairs[0]>=len(A)**2
    return checked


def two_anchor_labels():
    A=[1,4,8,9,13,19]
    P=lambda x:2*x**3-7*x*x+3*x+13
    i0,i1=A[1],A[3]
    coeffs=((1,0),(0,1),(1,i0),(1,i1),(1,-3),(-2,1))
    Q=(lambda x:x,lambda x:x*x,lambda x:2*x+3,lambda x:x**3-x,lambda x:x*x+x,lambda x:x)
    sign=(1,-1,1,-1,1,-1)
    p=101
    for i in range(0,6,2):
        (a,b),(c,d)=coeffs[i:i+2]
        assert (a*d-b*c)%p
        pair={(a*t+b*u)%p+p*((c*t+d*u)%p) for t,u in product(range(p),repeat=2)}
        assert len(pair)==p*p
    r=Counter()
    for roots in product(A,repeat=6):
        V=sum(s*P(x) for s,x in zip(sign,roots))
        B=tuple(sum(u[j]*q(x) for u,q,x in zip(coeffs,Q,roots)) for j in (0,1))
        r[(V,*B)]+=1
    assert sum(r.values())==len(A)**6
    return len(r),max(r.values())


if __name__=='__main__':
    print("ordinary-equality factorizations, exact joint labels/max multiplicity:",
          fixed_pair_factors(),two_anchor_labels())
