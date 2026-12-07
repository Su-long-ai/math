"""Regression for actual cubic Stein branch arithmetic, using exact integers."""
from math import gcd
from fractions import Fraction
import sympy as sp

x,y,u,d,k,A,B=sp.symbols("x y u d k A B")
f=lambda x:x**3+k*x
XX=-d*y
YY=d**2*u
expr=YY**2-(XX**3+k*d**2*XX+d**3*f(x))
assert sp.expand(expr-d**3*(d*u**2-(f(x)-f(y))))==0
assert sp.expand((-d*x)**3+k*d**2*(-d*x)+d**3*f(x))==0
assert sp.expand((B*y)**3+d*B**2*u**3-(B**3*x**3-A*B**2)
                 -B**2*(d*u**3-(B*(x**3-y**3)-A)))==0

# Unit square congruences, including composite and non-squarefree denominators.
checked=0
for B0 in range(1,101):
    for d0 in range(1,31):
        if gcd(B0,d0)!=1:
            continue
        for A0 in range(B0):
            if gcd(B0,A0)!=1:
                continue
            R=[j for j in range(B0) if (d0*j*j+A0)%B0==0]
            assert len(R)<=2**(len(sp.factorint(B0))+1)
            for j in R:
                assert gcd(B0,j)==1
                for m in (-3,-1,0,1,3):
                    assert (d0*(j+B0*m)**2+A0)%B0==0
            checked+=1
# Rational root of a genuinely split multipole score, denominator determinant.
for s0 in range(-9,10):
    for t0 in range(1,10):
        if s0==0 or gcd(s0,t0)!=1:
            continue
        F=s0*s0+7*t0*t0
        G=s0*t0
        a=Fraction(F,G)
        if a.denominator==1:
            assert 7%G==0
print("PASS Stein norm/torsion identities, CRT unit square classes:",checked)
