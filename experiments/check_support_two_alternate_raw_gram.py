#!/usr/bin/env python3
"""Exact leading jets for two alternate H' phases, including opposite frequencies."""
from sympy import (I, Poly, cancel, expand, factor, fraction, limit, simplify,
                   symbols)
u,R,k,s,X,Y,x,y,d,e,Se,C,lam,mu,alpha,beta=symbols(
    "u R k s X Y x y d e Se C lam mu alpha beta")
inf=float("inf")
A1=(x-u)/((k-1)*u+d)+(y-lam*u)/((mu*k-lam)*u+e)-1
A2=(x+lam*u)/((lam-mu*k)*u+d)+(y+u)/((1-k)*u+e)-1
zero={x:0,y:0,d:0,e:0}
F=(k**3-1)*u**3*(alpha*(A1-A1.subs(zero,simultaneous=True))
                              -beta*(A2-A2.subs(zero,simultaneous=True)))
expected=(k**3-1)*((alpha*x+beta*y)/(k-1)+(alpha*d+beta*e)/(k-1)**2
                    +(alpha*y+beta*x)/(mu*k-lam)+lam*(alpha*e+beta*d)/(mu*k-lam)**2)
assert simplify(limit(F/u**2,u,inf)-expected)==0
G=F.subs({alpha:1,beta:-1,lam:1,mu:1},simultaneous=True)
assert simplify(limit(G/u,u,inf)+2*(k**3-1)*((x*d+y*e)/(k-1)**2+(d*d+e*e)/(k-1)**3))==0

# Single trivial base infinity, with the other chord finite. Se does not enter this order.
U,V=symbols("U V")
B1=(x-u)/(U-u+d)+(y-u)/(V-u+e)-1
B2=(x+u)/(u-V+d)+(y+u)/(u-U+e)-1
G=-u**3*(B1+B2-(B1+B2).subs(zero,simultaneous=True))
assert simplify(limit(G/u,u,inf)-2*((x-d)*d+(y-e)*e)+(U-V)*(2*d-2*e-x+y))==0
# Single trivial target infinity, with the first chord finite.
v=symbols("v")
B1=(x-u)/(R-u+d)+(y-v)/(R-v+e)-1
B2=(x+v)/(v-R+d)+(y+u)/(u-R+e)-1
G=R**3*(B1+B2-(B1+B2).subs(zero,simultaneous=True))
assert simplify(limit(G/R,R,inf)-(u-v)*(x+d-y-e)+2*(x*d+y*e))==0

# Deep central blow-up on opposite frequencies, with U=u+s/u.
B1=(x-u)/(s/u+d)+(y-u)/(s/u+e)-1
B2=(x+u)/(d-s/u)+(y+u)/(e-s/u)-1
G=(Se+3*s*u)*B1-(Se-3*s*u-C)*B2
J=6*s*s*(1/d**2+1/e**2)+6*s*(x/d+y/e-1)+(C-2*Se)*(1/d+1/e)
assert simplify(limit(G/u,u,inf)-J)==0
print("two alternate jets, unilateral trivial branches and deep opposite-frequency quadratic verified")
