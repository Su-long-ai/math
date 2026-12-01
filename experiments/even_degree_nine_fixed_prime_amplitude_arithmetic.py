"""Small exact checks for the all-amplitude fixed-prime note."""
from fractions import Fraction
import sympy as s

ceil=lambda x:-((-x.numerator)//x.denominator)
for j,answer in enumerate((1,0,1,1,1,1,1,1,2)):
    assert ceil(Fraction(j+2,3))-ceil(Fraction(2*j,9))==answer
for m in [2,3]:
    assert ceil(Fraction(m+2,3))>=1+ceil(Fraction(m,4))
m,c,j=s.symbols("m c j")
assert s.expand((m+j+2)/3-(m+c)/4-(m+4*j+8-3*c)/12)==0
x,alpha,sigma,r,A,B,K,h,l,w=s.symbols("x alpha sigma r A B K h l w")
R=x**3-3*K*x-h
T=A*x**2+B*x-2*A*K
Q, rem=s.div(T-T.subs(x,alpha),x-alpha,x)
assert s.expand(Q-A*(x+alpha)-B)==0 and rem==0
F=s.Poly((r*x+l-w)*R+T,x)
assert F.nth(4)==r
assert s.expand(F.nth(3)-(l-w))==0
assert s.expand(F.nth(2)-A+3*r*K)==0
assert s.expand(F.nth(1)-B+r*h+3*(l-w)*K)==0
assert s.expand(F.nth(0)+(l-w)*h+2*A*K)==0
print("Native fixed-prime amplitude arithmetic passed")
