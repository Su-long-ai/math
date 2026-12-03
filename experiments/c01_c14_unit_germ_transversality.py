#!/usr/bin/env python3
"""Exact symbolic c14 transversality regression for the C01 two-edge unit germ."""

import sympy as sp

B1,L1,B2,L2=sp.symbols("B1 L1 B2 L2")
x=sp.symbols("x")
K=sp.Integer(1)
Dc=sp.Integer(0)

def coeffs(B,L,maxm=14):
    alpha=B+1
    A1=sp.expand((L+alpha)**2-L**2-1)
    A2=sp.expand((L+alpha)**3-L**3-1)
    d={m:sp.Integer(0) for m in range(-10,2)}
    for n in range(maxm-1):
        s2=sp.Integer(0)
        for i in range(2,n):
            j=n+1-i
            if j>=2:
                s2 += d.get(i,0)*d.get(j,0)
        s3=sp.Integer(0)
        for i in range(2,n-3):
            for j in range(2,n-i-1):
                k=n-i-j
                if k>=2:
                    s3 += d.get(i,0)*d.get(j,0)*d.get(k,0)
        rhs=3*K if n==0 else 0
        d[n+2]=sp.cancel(
            (rhs-3*B*Dc*d.get(n,0)-3*A1*s2-A2*s3)/(3*B)
        )
    return d

d1=coeffs(B1,L1)
d2=coeffs(B2,L2)

u=sum(d1[m]*x**(m+1) for m in range(2,15))

def composite_coeff(k):
    out=d1[k]
    for m in range(2,k+1):
        need=k-m
        poly=sp.Integer(0)
        for q in range(need//3+1):
            poly += sp.binomial(-m,q)*sp.expand(u**q)
        out += d2[m]*sp.expand(poly).coeff(x,need)
    return sp.cancel(out)

cs={k:composite_coeff(k) for k in (2,5,8,11,14)}
vars_=(B1,L1,B2,L2)

J4=sp.Matrix([[sp.diff(cs[k],v) for v in vars_] for k in (2,5,8,11)])
num4,_=sp.fraction(sp.cancel(J4.det()))
factors=sp.factor_list(num4)[1]

# The degree-16 irreducible live factor is the largest factor.
R=max((f for f,e in factors), key=lambda f: sp.Poly(f,*vars_).total_degree())
assert sp.Poly(R,*vars_).total_degree()==16

J14=sp.Matrix([[sp.diff(cs[k],v) for v in vars_] for k in (2,5,8,14)])
num14,_=sp.fraction(sp.cancel(J14.det()))

g=sp.gcd(sp.Poly(R,*vars_),sp.Poly(num14,*vars_))
assert g.total_degree()==0

print("PASS")
print("deg(R)=",sp.Poly(R,*vars_).total_degree())
print("gcd(R,num Delta14)=",g.as_expr())
