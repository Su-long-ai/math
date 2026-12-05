"""Exact verification for the literal denominator's elliptic geometry."""
from fractions import Fraction as F
import sympy as s

z,X,Y,W,p,q,r,h = s.symbols("z X Y W p q r h")
quartic=z**4+p*z**3+q*z*z+r*z+h
g=q/2-p*p/8
U=z*z+p*z/2+g
A=r-p*g; B=h-g*g
assert s.expand(quartic-U*U-A*z-B)==0
xx=2*(W+U)
yy=2*xx*z+p*xx/2+A
rhs=xx**3+(p*p-16*g)*xx*xx/4+(p*A-4*B)*xx+A*A
assert s.rem(s.expand(yy*yy-rhs),W*W-quartic,W)==0

def chk(k,a,b,x,y):
  Q=lambda c,d:c*c+c*d+d*d+k
  R=lambda v,u:F(Q(v,u),v-u)
  assert len(set([a,b,x,y]))==4
  T=R(x,a)
  assert T==R(y,b)
  assert (x-a)*Q(y,b)-(y-b)*Q(x,a)==0
  w1=2*(x-a)-(T-3*a)
  w2=2*(y-b)-(T-3*b)
  u1=(z-3*a)**2-4*(3*a*a+k)
  u2=(z-3*b)**2-4*(3*b*b+k)
  assert s.gcd(u1,u2)==1
  poly=u1*u2
  vt=s.Rational(w1*w2)
  assert vt**2==poly.subs(z,T)
  coeff=s.Poly(poly,z)
  vals={p:coeff.nth(3),q:coeff.nth(2),r:coeff.nth(1),h:coeff.nth(0)}
  ex=s.factor(xx.subs(vals).subs({W:vt,z:T}))
  ey=s.factor(yy.subs(vals).subs({W:vt,z:T}))
  assert ex
  assert ey**2 == ex**3+((p*p-16*g)/4).subs(vals)*ex**2+(p*A-4*B).subs(vals)*ex+A.subs(vals)**2
  assert (ey-vals[p]*ex/2-A.subs(vals))/(2*ex)==T
  return T

vals=[chk(k,a,b,x,y) for k,a,b,x,y in [
  (-17,14,89,13,58),(0,36,88,16,8),(1,60,89,25,24),(5,55,88,47,69)]]
tau=s.symbols("tau")
g0=((tau-6)**2-52)*((tau-9)**2-112)
state=g0.subs(tau,0)
assert state==496 and s.integer_nthroot(state,2)[1] is False
mono=s.expand(state*g0.subs(tau,1/z)*z**4/state**2)
assert s.Poly(mono,z).nth(4)==1
assert s.Poly(mono,z).discriminant()
print("rational literal denominator pairs (shifted and pure), and true monic twist:", vals,state)
