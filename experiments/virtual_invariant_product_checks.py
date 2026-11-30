#!/usr/bin/env python3
"""Finite checks of a product-code numerator and the good-prime valuation split."""
from fractions import Fraction
from itertools import product
import sympy as sp

h,k,d=sp.symbols("h k d")
C=(h**3+k*h-d)*((h**3-2*k*h-d)**2+9*k*h**4)
assert sp.Poly(C,h).degree()==9
assert C.subs(h,0)==-d**3
x,y,A,B,Cc,D=sp.symbols("x y A B C D")
assert sp.expand((Cc*x-A)*(Cc*y+D)-(B*Cc-A*D)
                 -Cc*(x*(Cc*y+D)-A*y-B))==0

def v(x,p):
    x=abs(x)
    if not x: raise ValueError("nonzero required")
    r=0
    while x%p==0:
        x//=p
        r+=1
    return r

def j(d,k,h):
    c=(h**3+k*h-d)*((h**3-2*k*h-d)**2+9*k*h**4)
    return Fraction(c,27*h**3)

checks=nonempty=0
for dd,kk,a,b in product((-4,-1,1,8),(-3,0,2),range(-7,8),range(-7,8)):
    if not a or not b: continue
    f=j(dd,kk,a)**2+j(dd,kk,a)+1
    g=j(dd,kk,b)+2
    if not f*g: continue
    # U,V are the exact integer polynomials after fixed denominator clearing.
    U=f*(27*a**3)**2
    V=g*(27*b**3)
    assert U.denominator==V.denominator==1
    K=f*g*27**3
    S=abs(K.numerator*K.denominator*dd**9)
    for p in (2,3,5,7,11,13,17,19):
        if S%p==0: continue
        assert not(a%p==0 and b%p==0)
        assert v(U.numerator,p)==3*v(b,p)
        assert v(V.numerator,p)==6*v(a,p)
        if a%p==0 or b%p==0: nonempty+=1
        checks+=1
# Choose an actual integral constant guaranteeing the nontrivial p-depth
# in the numerator at the opposite, p-unit endpoint. The product value
# is then a genuine p-unit, so it does not remove p from the test.
for p,depth,r,s in product((5,7,11,13),(1,2),(1,2),(1,3)):
    dd,kk,a,b=2,-3,p**depth,2
    fa,fb=j(dd,kk,a)**r,j(dd,kk,b)**s
    t=3*r*depth
    modulus=p**(t+1)
    c=(fb.numerator*pow(fb.denominator,-1,modulus)+p**t)%modulus
    f,g=fa,fb-c
    U=f*(27*a**3)**r
    V=g*(27*b**3)**s
    K=f*g*27**(r+s)
    assert K.numerator%p and K.denominator%p
    assert U.denominator==V.denominator==1
    assert v(U.numerator,p)==0 and v(V.numerator,p)==t
    nonempty+=1
    checks+=1
print(f"{checks} exact good-prime valuation checks, including {nonempty} actual nonzero pole depths.")
