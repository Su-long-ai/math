#!/usr/bin/env python3
"""Exact A05 rooted-star regression for the sum-of-three-cubes identity."""

def triple(s):
    A = 9*s**4
    B = 9*s**4 - 3*s
    C = 9*s**3 - 1
    return A,B,C

def check(T=30, X=2):
    seen=set()
    hs=[]; qs=[]; Rs=[]
    t0=X**3+1
    for s in range(1,T+1):
        A,B,C=triple(s)
        assert A**3-B**3-C**3 == 1
        assert len({A,B,C,X}) == 4
        for v in (A,B,C):
            assert v not in seen
            seen.add(v)
        assert X**3-B**3-C**3+A**3 == t0
        h=X-B-C+A
        q=X**2-B**2-C**2+A**2
        R=(X-B)*(X-C)*(A-B)*(A-C)
        assert h == X-9*s**3+3*s+1
        assert q == X**2-81*s**6+54*s**5+18*s**3-9*s**2-1
        assert R == 3*s*(-X+9*s**3-1)*(-X+9*s**4-3*s)*(9*s**4-9*s**3+1)
        hs.append(h); qs.append(q); Rs.append(R)
    assert len(seen)==3*T
    # Eventually all three label polynomials are injective; in this tested range
    # they already are.
    assert len(set(hs))==T
    assert len(set(qs))==T
    assert len(set(Rs))==T
    print("records",T,"ambient core",3*T+1,"scalar level",t0)
    print("distinct h/q/R",len(set(hs)),len(set(qs)),len(set(Rs)))

if __name__=="__main__":
    check()
