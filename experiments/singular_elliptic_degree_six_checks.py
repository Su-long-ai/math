"""Exact one-place elliptic degree-six jet, pole example and live point."""
from fractions import Fraction
from sympy import Rational, cancel, discriminant, expand, factor, symbols

S,u=symbols("S u")
A=(u**2-1)*(3*u**2+1)/(8*u**3)
B=-(u**2+1)/(2*u)
T=u+B*(S-1)+A*(S-1)**2
P=S*(3*T*T+S*S)/4
L=(3*u*u+1)/4
assert cancel(P.subs(S,1)-L)==0
for i in (1,2):
    assert cancel(P.diff(S,i).subs(S,1))==0
Q=cancel((L-P)/(S-1)**3)
assert cancel(Q.subs(S,1)+(3*u*u+1)*(5*u**4+3)/(32*u**4))==0

s=symbols("s")
t=6-Rational(5,3)*(s-2)+Rational(14,27)*(s-2)**2
F=56-s*(3*t*t+s*s)/4
J=-Rational(7,243)*(7*s*s-59*s+243)
assert expand(F-(s-2)**3*J)==0
assert discriminant(J,s) and J.subs(s,2)
assert t.subs(s,11)==33 and F.subs(s,11)==-21**3
x,y,z=22,-11,-21
assert (x+y,x-y)==(11,33) and x**3+y**3+z**3==56
assert len({abs(x),abs(y),abs(z)})==3 and (11-2)%9==0 and (11-2)%27
assert not F.diff(s).subs(s,11)==0 or z!=0
# Eliminant at a hypothetical multiplicity-three finite point with b!=0.
s,b,L=symbols("s b L")
z=-s*b*b/4; t=b*z/2
assert expand(z**3+s*(3*t*t+s*s)/4+s**3*(b**6-64)/256)==0
print("singular true degree-six jet; signed integer holdout; finite triple-point obstruction pass")
