#!/usr/bin/env python3
"""Mixed tensor on two Fermat cubics; test the pure degree-three-collapse model."""
from sympy import QQ, Poly, expand, groebner, hessian, symbols

u0,u1,u2,v1,v2,a,c,d,k=symbols('u0 u1 u2 v1 v2 a c d k')
F=u0**3+u1**3+u2**3
assert expand(hessian(F,(u0,u1,u2)).det())==216*u0*u1*u2

R=groebner([u2**3+u1**3+1,v2**3+v1**3+1],u2,v2,u1,v1,
           domain=QQ.frac_field(a,c,d,k))
z=a*u1*v1+c
w=-a*u2*v2+d
f=lambda x:x**3+k*x
res=Poly(expand(R.reduce(expand(f(z)+f(w)))[1]),u2,v2,u1,v1)
assert res.coeff_monomial(u1**2*v1**2)==3*c*a**2
assert res.coeff_monomial(u2**2*v2**2)==3*d*a**2
assert expand(res.coeff_monomial(u1*v1)-a*(3*c*c+k))==0
assert expand(res.coeff_monomial(u2*v2)+a*(3*d*d+k))==0
assert expand(res.as_expr().subs({c:0,d:0,k:0})+a**3*(1+u1**3+v1**3))==0

aa,bb,cc,ell,h=symbols('aa bb cc ell h')
R1=groebner([u2**3+u1**3+1],u2,u1,domain=QQ.frac_field(aa,bb,cc,ell,h))
Q=Poly(R1.reduce(expand((aa*u1+bb*u2+cc)**3-ell*u1**3-h))[1],u2,u1)
assert Q.coeff_monomial(u1**2*u2)==3*aa**2*bb
assert Q.coeff_monomial(u1**2)==3*aa**2*cc
assert Q.coeff_monomial(u2**2)==3*bb**2*cc
assert Q.coeff_monomial(u1**3)==aa**3-bb**3-ell
assert Q.coeff_monomial(1)==cc**3-bb**3-h

# The formal pure bilinear model x=u1,y=v1,z=u1*v1,w=-u2*v2
# obeys C=-1 but is not birational from the product: Kummer conjugation
# u2 -> omega*u2, v2 -> omega^2*v2 preserves its true four functions.
omega=symbols('omega')
assert Poly(omega**3-1,omega).rem(Poly(omega**2+omega+1,omega)).is_zero
assert R.reduce(u1**3+v1**3+(u1*v1)**3+(-u2*v2)**3+1)[1]==0
print("PASS: Fermat Hessian, exact bilateral mixed tensor, pure collapsed model")
