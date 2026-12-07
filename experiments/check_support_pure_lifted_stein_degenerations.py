#!/usr/bin/env python3
"""Exact algebra regression for the cubic Stein lift; not the genus proof."""
import sympy as S

t,h,x,y,z,w,eta,Hq=S.symbols("t h x y z w eta Hq")
c=S.Rational(2)
lc=S.Rational(4,21)
first=None
for r,s in [(S.Integer(1),S.Integer(1)),(S.Integer(2),S.Rational(1,2))]:
    rho,sigma=-s*s*c/r,-r*r/s
    f=lc*(t**3-3*c*r*s*t*h*h-(c*r**3+c*c*s**3)*h**3)
    diag=lc*((t-rho*h)**3-c*(s/r)**3*(t-sigma*h)**3)/(1-c*(s/r)**3)
    assert S.expand(f-diag)==0
    f0=S.Poly(f.subs(h,1),t)
    assert S.gcd(f0,f0.diff()).degree()==0
    if first is None:
        first=f
    else:
        assert S.expand(first-f-c*h**3)==0

d=x*x+y*y
q=d*Hq-(2*x+y+1)*z-(x+4*y+3)*w
assert S.expand(q.subs({z:eta*z,w:eta*w}).subs(eta,0)-d*Hq)==0
# Three distinct lower infinity directions and six simple upper roots in the example:
s0=S.symbols("s0")
f_infty=S.Poly(s0**3-1,s0)
assert S.gcd(f_infty,f_infty.diff()).degree()==0
assert S.gcd(S.Poly(1+s0*s0,s0),f_infty).degree()==0
for i in (S.I,-S.I):
    f=S.Poly(S.expand((x**3-y**3-c).subs(x,i*y)),y)
    assert f.degree()==3 and S.gcd(f,f.diff()).degree()==0 and f.eval(0)!=0
print("binary diagonalization, simple score levels, and exact stabilization products: PASS")
