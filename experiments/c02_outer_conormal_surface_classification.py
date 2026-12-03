#!/usr/bin/env python3
"""Exact checks for C02 outer-conormal surface classification."""

import sympy as sp

x,y,A,q,k=sp.symbols("x y A q k")
j=x-y

def P(u):
    return u**3+k*u

def Q(a,b):
    return a*a+a*b+b*b+k

zeta=sp.cancel((P(x)-P(y)-P(A)+P(A-q))*q/(j-q))
lam=Q(A,A-q)/Q(x,y)-q/j
mu=Q(A-q,y)/Q(A,x)-(A-q-y)/(A-x)
theta=sp.factor(sp.cancel(lam/mu))

num,den=map(sp.factor,sp.fraction(theta))
Np=sp.Poly(num,q)
Dp=sp.Poly(den,q)
assert Np.degree()==2
assert Dp.degree()==2

# Degree-zero limit in q.
limit_inf=sp.factor(Np.LC()/Dp.LC())
assert sp.factor(limit_inf-Q(x,A)/Q(x,y))==0

# Theta is generically regular at the voltage pole q=j.
num_j=sp.factor(num.subs(q,j))
den_j=sp.factor(den.subs(q,j))
assert den_j != 0

# Its q derivative is genuinely nonzero; record the leading quadratic factor.
dnum=sp.factor(sp.together(sp.diff(theta,q)).as_numer_denom()[0])
expected_pref=(x-A)*(y-A)*Q(x,A)
assert sp.factor(dnum/expected_pref).is_polynomial(q)
R=sp.Poly(sp.factor(dnum/expected_pref),q)
assert R.degree()==2
assert sp.factor(R.LC()-(k+x**2+2*x*y+2*A*(x-y)))==0

# Voltage genuinely has a simple pole at q=j as a rational function in A,q.
zn,zd=map(sp.factor,sp.fraction(zeta))
assert sp.factor(zd/(j-q)).is_polynomial(q)
res_num=sp.factor(zn.subs(q,j))
assert sp.Poly(res_num,A).degree() >= 1

print("PASS: theta pole/growth/derivative and voltage-pole identities verified")
