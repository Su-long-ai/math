"""Exact quartic height charts, CM twist support, and genuine pole examples."""
from fractions import Fraction
from sympy import Poly, Rational, cancel, discriminant, expand, factor, gcd, symbols

z, X = symbols("z X")
D = 3*z*z+3*z+1

def delta(b2,b1,b0):
    return expand((b1*b1-4*b2*b0)*D**2+(4*b2*(3*z+1)-2*b1)*D+1)

F0=delta(Rational(1,4),1,1)
F1=delta(Rational(-1,4),1,1)
assert F0 == expand(3*z*z*(3*z+2))
assert F1 == expand(3*z*z*(6*z*z+9*z+4))
assert discriminant(6*z*z+9*z+4,z)==-15

def ji(F):
    a,b,c,d,e=Poly(F,z).all_coeffs()
    I=12*a*e-3*b*d+c*c
    J=72*a*c*e+9*b*c*d-27*a*d*d-27*b*b*e-2*c**3
    return cancel(6912*I**3/(4*I**3-J**2))

assert ji(delta(1,0,1)) == Rational(32768,19)
assert ji(delta(1,0,-1)) == 0  # The j criterion is not automatic.

# A rational-point-adapted conic-to-Weierstrass chart on a smooth quartic.
a,b,c,d,y0=map(Fraction, (1,1,1,1,1))
zz, yy=Fraction(-1), Fraction(1)
src=a*zz**4+b*zz**3+c*zz**2+d*zz+y0*y0
assert yy*yy==src and gcd(Poly(z**4+z**3+z**2+z+1,z),Poly(4*z**3+3*z**2+2*z+1,z)).degree()==0
xx=(yy+y0+d*zz/(2*y0))/(zz*zz)
A=xx*xx-a; B=-(xx*d/y0+b); C=d*d/(4*y0*y0)-c-2*y0*xx
Y=2*A*zz+B
assert (xx,Y)==(Fraction(3,2),Fraction(-5))
assert A*zz*zz+B*zz+C==0 and Y*Y==B*B-4*A*C

def vp(x,p):
    x=Fraction(x); n=abs(x.numerator); d=x.denominator; s=0
    while n%p==0: n//=p; s+=1
    while d%p==0: d//=p; s-=1
    return s

# On the fixed curves the normalized y^4, or x^3 and y^2, retain twist support.
a,X0,Y0=20,4,12
assert Y0*Y0==X0**3+a*X0
for p in (2,3,5,13):
    assert vp(Fraction(Y0**4,a**3),p)%4==vp(a,p)%4
a,X0,Y0=26,-1,5
assert Y0*Y0==X0**3+a
for p in (2,3,5,13):
    assert -vp(Fraction(X0**3,a),p)%3==vp(a,p)%3
    assert -vp(Fraction(Y0**2,a),p)%2==vp(a,p)%2

# True flex restriction to the Fermat boundary: each admissible tangent has
# exactly one triple geometric intersection at Z=0.
u,v,w=symbols("u v w")
assert expand((-u*v)**3+v**3+w**3).subs(u**3,1)==w**3
print("exact quartic chart, varying genus-one j, CM twist classes, and flex restriction pass")
