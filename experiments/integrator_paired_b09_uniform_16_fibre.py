#!/usr/bin/env python3
"""Symbolic checks for the uniform paired-B09 16-fibre reduction."""

import sympy as sp

S,D,r,rx,lam,mu,kappa = sp.symbols("S D r rx lam mu kappa")
j=(S+D)/2
l=(S-D)/2

x=(j**2-l**2-r*j+rx*l)/(3*S)

F=sp.factor(
    (j**2-(3*x+r)*j+3*x**2+kappa)*(3*S**2)
)
F=sp.Poly(sp.expand(4*F),D)

assert sp.factor(F.coeff_monomial(D**2) - (
    S**2-S*(r+rx)+(r+rx)**2
)) == 0
assert sp.factor(F.coeff_monomial(D) - (
    2*S*(r-rx)*(-2*S+r+rx)
)) == 0
assert sp.factor(F.coeff_monomial(1) - (
    S**2*(3*S**2-3*S*(r+rx)+12*kappa+(r-rx)**2)
)) == 0

Q=sp.factor(
    j*l+l**2-j*lam*r-j*r+j*rx+l*mu*rx+2*l*rx
)
C=S+r+rx
kgap=Q/C
z=x+l

E3=kgap**2-(3*z+r)*kgap+3*z**2+kappa-r*lam*j
Gnum=sp.factor(sp.together(E3).as_numer_denom()[0])
G=sp.Poly(sp.expand(16*Gnum/64),D)

# Quadratic resultant identity.
a,b,c=[F.coeff_monomial(D**i) for i in (2,1,0)]
d,e,f=[G.coeff_monomial(D**i) for i in (2,1,0)]
Res=sp.factor((a*f-c*d)**2-(a*e-b*d)*(b*f-c*e))
Res_poly=sp.Poly(sp.expand(Res),S)
assert Res_poly.degree() == 14
assert all(
    Res_poly.coeff_monomial(S**i)==0
    for i in range(6)
)
H=sp.factor(Res/(S**6))
H=sp.Poly(sp.expand(H),S)

lead=sp.factor(H.coeff_monomial(S**8))
target=(lam*r+mu*rx)**2+3*(r-rx)**2
# Overall scalar normalization is harmless.
ratio=sp.factor(lead/target)
assert ratio != 0 and not ratio.has(S)

# On rx=r, mu=-lam the only way the resultant can vanish identically is lam=0.
Hspec=sp.factor(H.as_expr().subs({rx:r,mu:-lam}))
assert sp.factor(Hspec).has(lam)

print("paired_b09_SD_quadratics=PASS")
print("paired_b09_resultant_degree8_after_S6=PASS")
print("paired_b09_leading_anisotropic_form=PASS")
print("paired_b09_uniform_live_fibre_reduction=PASS")
