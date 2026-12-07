#!/usr/bin/env python3
"""Check actual paired alternate fold coefficients, including pure cubic unfolding."""
from sympy import I, diff, factor, simplify, symbols, sqrt, exp, pi
from cmath import exp as cexp
b,x,y,X,U,V,Y,c,d,h0,rho,kappa=symbols("b x y X U V Y c d h0 rho kappa")
A=rho*b-c
B=b-d
R=A*A*B*B*b*d
C0=-h0+(3*y*y+kappa)*b
H=C0*(c/A+b/B)
J=(-(3*y*y+kappa)+h0*(rho/c+1/d))/(c*c*d**3)
assert simplify(diff(H,b).subs(b,0)-diff(R,b).subs(b,0)*J)==0

# In the pure fold V_i(U) has no linear term.
Jp=J.subs({c:X-U,h0:X**3-U**3,kappa:0})
assert simplify(diff(Jp,U).subs(U,0)-(-6*y*y/X**3+3*rho/X+2/d)/d**3)==0

p1,p2=symbols("p1 p2")
z=symbols("z")
h=-z**3+p1*z
assert factor(h.subs(z,sqrt(p1/3))-h.subs(z,-sqrt(p1/3)))!=0
for (X0,Y0,Cscore) in [(4,3,37),(7,3,316)]:
    roots=[Cscore**(1/3)*cexp(1j*(2*i+1)*3.141592653589793/3) for i in range(3)]
    ds=[Y0-w for w in roots]
    slopes=[(-3+X0**3*(0.25/X0+1/w))/(X0*X0*w**3) for w in ds]
    derives=[(-6/X0**3+0.75/X0+2/w)/w**3 for w in ds]
    assert min(map(abs,derives))>1e-6
    assert min(abs(a-b) for i,a in enumerate(slopes) for b in slopes[i+1:])>1e-6
print("paired alternate literal boundary and both pure simple-fold branches verified")
