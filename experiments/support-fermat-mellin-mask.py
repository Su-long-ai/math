#!/usr/bin/env python3
"""Exact Hessian factorization, then numerical Mellin singular values."""
from cmath import exp, pi
from math import isqrt, sqrt

for q in (5, 11, 17, 29, 47, 101, 191):
    assert q % 3 == 2 and all(q % d for d in range(2,isqrt(q)+1))
    one, zero, w, w2 = (1,0),(0,0),(0,1),(q-1,q-1)
    def mul(a,b):
        x,y=a; z,u=b
        return ((x*z-y*u)%q,(x*u+y*z-y*u)%q)
    def power(a,n):
        out=one
        while n:
            if n%2: out=mul(out,a)
            a=mul(a,a)
            n//=2
        return out
    def div(a,b):
        assert b != zero
        return mul(a,power(b,q*q-2))
    def neg(a):
        return (-a[0]%q,-a[1]%q)
    def chi(a):
        return power(a,(q*q-1)//3)
    def g(t):
        return chi(div((t%q,-1%q),((t+1)%q,1)))
    def h(r,k):
        N = (r*k*(r+k)+1)%q
        D = (r*r*k*k+r+k)%q
        assert N or D
        return chi(div(div((N,-D%q),((N+D)%q,D)),neg(w)))
    const = chi(neg(w))
    gv={t:g(t) for t in range(1,q)}
    checks=0
    for r in range(2,q):  # r**3=1 iff r=1 on inert q
        for k in range(1,q):
            assert h(r,k) == mul(const,div(gv[r*k%q],mul(gv[r],gv[k])))
            checks+=1
    roots={one:1,w:exp(2j*pi/3),w2:exp(4j*pi/3)}
    found=next(r for r in range(1,q) if len({pow(r,a,q) for a in range(q-1)})==q-1)
    gl=[roots[gv[pow(found,a,q)]] for a in range(q-1)]
    values=[sum(ga*exp(2j*pi*j*a/(q-1)) for a,ga in enumerate(gl)) for j in range(q-1)]
    assert max(map(abs,values)) <= 2*sqrt(q)+1e-9
    # Verify the Mellin-Parseval normalization of the unweighted Hankel matrix.
    assert abs(sum(abs(u)**2 for u in values)-(q-1)**2) < q**2*1e-9
    print(q, checks, "max Mellin / sqrt(q):",round(max(map(abs,values))/sqrt(q),6))
print("ok: factorization exact; operator thresholds numerical checks only")
