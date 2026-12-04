#!/usr/bin/env python3
"""Actual shared small two-moment marks with different own ordinary primes."""
from math import isqrt
f=lambda x:x**3
rows=((175,296,280,286),(160,201,270,166))
p=(23,29)
ell=5
Q=413759
A=rows[0]+rows[1]
def ch(a,b):
    return (a-b,a*a-b*b,f(a)-f(b))
def t(E):
    a,b,x,y=E
    return f(a)-f(b)-f(x)+f(y)
def g(E):
    a,b,*_=E
    return f(a)-f(b)
def signed(x,P,F):
    return min(F(x)%P,-F(x)%P)
assert len(set(A))==8 and max(A)<2*min(A)
assert all(all(q%d for d in range(2,isqrt(q)+1)) for q in (*p,ell,Q))
assert t(rows[0])==t(rows[1])==-19133305 and t(rows[0])%ell==0
assert (g(rows[0])-g(rows[1]))%Q==0 and g(rows[0])!=g(rows[1])
assert t(rows[0])%Q
for FF in (f,lambda x:x):
    assert len({signed(x,Q,FF) for x in A})==8
for j,(E,P) in enumerate(zip(rows,p)):
    a,b,x,y=E
    d,e=ch(a,b),ch(x,y)
    m=d[0]-e[0]
    assert m==(-115,-145)[j] and m%P==m%ell==0
    assert t(E)%P and (d[1]-e[1])%ell==0
    assert a%ell==x%ell and b%ell==y%ell  # actual cross-chord matching
    for FF in (f,lambda x:x):
        for u in E:
            assert signed(u,P,FF)!=0
            assert all(x0==u or signed(x0,P,FF)!=signed(u,P,FF) for x0 in A)
# Verify the raw two-moment implication over arbitrary small residue pairs.
for L in (5,7,11):
    cells={}
    for a in range(L):
        for b in range(L):
            d,q,g=ch(a,b)
            bucket=cells.setdefault((d%L,q%L),[])
            for x,y in bucket:
                assert (g-f(x)+f(y))%L==0
                assert sorted((a,y))==sorted((b,x))
            bucket.append((a,b))
print("True shared small two-moment mark and distinct own ordinary marks passed")
