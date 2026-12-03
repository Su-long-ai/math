#!/usr/bin/env python3
"""Exact symbolic regression for C04 checkpoint 69.

Verifies the same-gap relative-voltage identity and both Laurent tests for
the physical B09 quotient phase in midpoint-gap coordinates.
"""

import sympy as sp

m1,m2,j,r,u,k = sp.symbols("m1 m2 j r u k")

def G(m,j):
    return sp.expand(j*(3*m**2+j**2/4+k))

def numden(m,j,u,r):
    n1=(-j-2*m+r+2*u)
    n2=(-j**2*r+4*j*k+j*r**2+12*j*u**2-4*k*r-12*m**2*r)
    n3=(j**2+4*j*m+j*r+2*j*u+4*k+4*m**2+2*m*r+4*m*u+r**2+4*r*u+4*u**2)
    den=2*j*(j**2+4*k+12*m**2)*(
        -j**3-4*j*k+4*j*m**2-8*j*m*u-8*j*u**2
        +4*k*r+8*m**2*r+8*m*r*u+r**3-4*r*u**2
    )
    return sp.Poly(sp.expand(n1*n2*n3),u), sp.Poly(sp.expand(den),u)

# Equal source score iff equal/signed-reflected midpoint.
assert sp.factor(G(m1,j)-G(m2,j)) == 3*j*(m1-m2)*(m1+m2)

# Generic infinity coefficient.
N,D=numden(m1,j,u,r)
n5,n4=N.coeff_monomial(u**5),N.coeff_monomial(u**4)
d2,d1=D.coeff_monomial(u**2),D.coeff_monomial(u)
c1=sp.factor(n4/n5-d1/d2)
expected=(-4*j*m1+6*j*r+4*m1*r+3*r**2)/(2*(2*j+r))
assert sp.factor(c1-expected)==0

c1m=lambda m:(-4*j*m+6*j*r+4*m*r+3*r**2)/(2*(2*j+r))
assert sp.factor(
    (c1m(m2)-c1m(m1))
    -2*(r-j)*(m2-m1)/(2*j+r)
)==0

# Exceptional target gap r=-2j.
Ne,De=numden(m1,j,u,-2*j)
assert De.degree()==1
n5,n4,n3=[Ne.coeff_monomial(u**i) for i in (5,4,3)]
d1,d0=De.coeff_monomial(u),De.coeff_monomial(1)

c1e=sp.factor(n4/n5-d0/d1)
expected1=-(3*j**2+24*j*m1+4*k+4*m1**2)/(8*m1)
assert sp.factor(c1e-expected1)==0

c2e=sp.factor(n3/n5+(d0/d1)**2-(n4/n5)*(d0/d1))
expected2=(
    9*j**4+72*j**3*m1+24*j**2*k+248*j**2*m1**2
    +96*j*k*m1+96*j*m1**3+16*k**2+160*k*m1**2+144*m1**4
)/(64*m1**2)
assert sp.factor(c2e-expected2)==0

c1fun=lambda m:-(3*j**2+24*j*m+4*k+4*m**2)/(8*m)
assert sp.factor(
    c1fun(m2)-c1fun(m1)
    +(m1-m2)*(3*j**2+4*k-4*m1*m2)/(8*m1*m2)
)==0

c2fun=lambda m:(
    9*j**4+72*j**3*m+24*j**2*k+248*j**2*m**2
    +96*j*k*m+96*j*m**3+16*k**2+160*k*m**2+144*m**4
)/(64*m**2)

relation=(4*m1*m2-3*j**2)/4
assert sp.factor(
    (c2fun(m2)-c2fun(m1)).subs(k,relation)
    +2*(m1-m2)*(m1+m2)
)==0

print("PASS: same-gap relative fibre Laurent identities")
