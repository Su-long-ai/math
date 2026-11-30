#!/usr/bin/env python3
"""Exact coefficient checks for the matched-parabola finite direction limit."""
import sympy as s

t,r,a,b,e,u,v,x,y=s.symbols("t r a b e u v x y", real=True)
U,V=u+t,v-r*r*t
S,W=x+b*t+a*t*t,y+e*t+(a/r)*t*t
P=s.Poly(U*S*S+V*W*W+(U**3+V**3)/3,t)
assert P.nth(5)==0
c=u+v/r**2
E=(b+a*c/2)/r
assert s.cancel(P.nth(4).subs(e,E))==0
B=(r*r*(v*v+y*y)-(u*u+x*x)-v*y*a*c/r)/(2*(u*x+v*y/r))
assert s.cancel(P.nth(1).subs(e,E).subs(b,B))==0

# A=r^3*a is the finite asymptotic rescaling.
z=s.Symbol("z",positive=True)
limit3=s.cancel(P.nth(3).subs(e,E).subs(b,B).subs({r:1/z,a:a/z**3}, simultaneous=True)*z**6).subs(z,0)
limit2=s.cancel(P.nth(2).subs(e,E).subs(b,B).subs({r:1/z,a:a/z**3}, simultaneous=True)*z**4).subs(z,0)
BR=(v*v+y*y-v*y*u*a)/(2*u*x)
assert s.cancel(limit3+u*u*a*a/4+s.Rational(1,3))==0
assert s.cancel(limit2-u*BR**2-v*u*u*a*a/4+y*u*a-v)==0
eq=s.Poly(s.cancel(limit2),a)
imag=s.factor(eq.nth(1))
assert s.cancel(imag+y*(2*u*x*x+v*(v*v+y*y))/(2*x*x))==0
real=s.cancel((eq.nth(0)-4*eq.nth(2)/(3*u*u))*12*u*x*x)
assert s.factor(real.subs(x*x,-v*(v*v+y*y)/(2*u)))==-(v-y)*(v+y)*(v*v+3*y*y)
print("Exact variable-defect leading coefficients verified.")
