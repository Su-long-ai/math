#!/usr/bin/env python3
"""Symbolic inputs of the physical (ordinary, square, top score) line bound."""
import sympy as S
x,y,X,Y,kappa=S.symbols('x y X Y kappa')
f=lambda t:t**3+kappa*t
j,r=x-y,X-Y
h=j-r; u=x*x-y*y-X*X+Y*Y
G=f(x)-f(y); C=G-f(X)+f(Y)
assert S.expand(12*j*r*(x-X)*(y-Y) -(h**4+4*kappa*h*h+3*u*u-4*C*h))==0
J,H,U,G,C=S.symbols('J H U G C')
A=J*(4*G-J**3-4*kappa*J)/3
B=(J-H)*(4*(G-C)-(J-H)**3-4*kappa*(J-H))/3
F=(A-B)**2-2*U*U*(A+B)+U**4
for sub,coef in (({},16*H**2/9),({H:0},4*U**2/3),({H:0,U:0},16*C**2/9)):
    assert S.expand(S.Poly(F.subs(sub),J).LC()-coef)==0
    print('true backwards fiber polynomial degree',S.Poly(F.subs(sub),J).degree())
a,b,c,e,alpha,beta=S.symbols('a b c e alpha beta')
# Planar cubic swap/id after equal leading forms: the exact lower quadratic
# coefficient in either orientation directly reads both affine translations.
for X0,Y0 in ((x,y),(-y,-x)):
    R=S.Poly(S.expand(f(X0+c)-f(Y0+e)-(f(x)-f(y))),x,y)
    d1=R.coeff_monomial(x*x);d2=R.coeff_monomial(y*y)
    assert set(S.solve([d1,d2],(c,e),dict=True)[0].values())=={0}
print('Brandes–Wooley factor and planar-cubic leading translation controls pass.')
