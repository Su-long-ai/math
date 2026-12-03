#!/usr/bin/env python3
"""Symbolic regression for fixed-source fixed-boundary B09 quotient phase."""

import sympy as sp

x,y,z,w,kappa=sp.symbols("x y z w kappa")

def P(a):
    return a**3+kappa*a

def Q(a,b):
    return a**2+a*b+b**2+kappa

j=x-y
kgap=z-w
g=P(x)-P(y)
h=P(z)-P(w)
rho=P(z)-P(x)

lam=sp.factor((j/kgap)*(h/g)-kgap/j)
ell=z-x
m=w-y
mu=sp.factor((ell/m)*((P(w)-P(y))/rho)-m/ell)
theta=sp.factor(lam/mu)
num,den=sp.together(theta).as_numer_denom()

N=sp.Poly(sp.expand(num/((x-z)*Q(x,z))),w)
D=sp.Poly(sp.expand(den/((x-y)*Q(x,y))),w)

n=[sp.factor(N.coeff_monomial(w**i)) for i in (2,1,0)]
d=[sp.factor(D.coeff_monomial(w**i)) for i in (2,1,0)]

m01=sp.factor(n[0]*d[1]-n[1]*d[0])
m02=sp.factor(n[0]*d[2]-n[2]*d[0])
m12=sp.factor(n[1]*d[2]-n[2]*d[1])

A=sp.factor(m01/(-(y-z)))
B=sp.factor(m02/(-(y-z)))
C=sp.factor(m12/(-(y-z)))

ksol=sp.solve(sp.Eq(A,0),kappa)[0]
assert sp.factor(B.subs(kappa,ksol)+3*(x-y)*(x-z)*(y+z))==0
assert sp.factor(C.subs(kappa,ksol)-3*(x-y)*(x-z)*(y+z)**2)==0

assert sp.factor(A.subs(z,-y)-(kappa+x**2+2*y**2))==0

print("fixed_source_boundary_phase_degree_2_2=PASS")
print("vertical_constant_resonance_classified=PASS")
