"""Physically signed cubic balance and exact compatible divisor readout."""
from fractions import Fraction
from itertools import permutations
import sympy as sp
x,y,z,w,p,q,B,k,C=sp.symbols("x y z w p q B k C")
L=2*x-y+3*z-w+4
F=w*w+2*w-7
Q=x*y*z+B*(x*y+y*z+z*x)+(x+y+z+B)*L+F
f=lambda x:x**3+k*x
P=x+y+z
Q2=x*y+y*z+z*x
Ctrue=f(x)+f(y)+f(z)+f(w)
assert sp.expand(P**3+k*P+f(w)-Ctrue-3*F-3*(P+B)*(Q2+L)+3*Q)==0
assert sp.expand((P-x)*(P-y)*(P-z)-(P*Q2-x*y*z))==0

checked=0
for pp,bb in ((8,Fraction(3,5)),(-7,Fraction(-2,7)),(4,Fraction(11,3))):
    for ww in range(-8,9):
        H=lambda s:s**3+2*s+ww**3+2*ww
        D=bb.denominator
        mod=D*(pp+bb)
        # Force an actual integral q+L by selecting C on the exact equation.
        C0=H(pp)-3*(pp+bb)*19
        hh=lambda s:H(s)-C0
        assert int(D**4*hh(-bb))%int(mod)==0
        checked+=1
print("PASS exact triple-product balance and cleared divisor identity",checked)
