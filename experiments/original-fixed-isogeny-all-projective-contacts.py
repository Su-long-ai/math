"""All projective fibres, including infinity and base-point overlap, at a fixed translation."""
from itertools import product
from math import gcd
from fractions import Fraction
from collections import Counter
import sympy as S
x,y=S.symbols("x y")
def K(x,y,t):return (x-y)**2*t*t-2*(x+y)*(x*y-1)*t+(x*y+1)**2
Z=lambda x:x*(x+1)/(x-1)
def L(u,v,t):return (u-v)**2*t*t-2*((u+v)*(u*v+1)-12*u*v)*t+(u*v-1)**2
assert S.factor(L(Z(x),Z(y),6)*(x-1)**2*(y-1)**2-K(x,y,2)*K(x,y,3))==0
z,w=S.symbols("z w"); Bt=L(z,w,S.Rational(1225,24)); Px=L(z,w,6)
H=lambda v:L(v,v,6)
assert S.cancel((1081*H(z)*H(w)*Bt-576*(z-w)**2*Bt**2)/Px).is_polynomial(z,w)
def hom(x,y,t):
 a,b=x;c,d=y
 return (a*d-b*c)**2*t*t-2*(a*d+b*c)*(a*c-b*d)*t+(a*c+b*d)**2
def ab(x):return (1,0) if x is None else (x,1)
def im(x,p):
 if x is None or x==1:return None
 return x*(x+1)*pow(x-1,-1,p)%p
# fixed target 6*v^2 = u^3 - 6*u^2 +u; infinity is represented by None.
def plus(P,Q,p):
 if P is None:return Q
 if Q is None:return P
 a,b=P;c,d=Q
 if a==c and (b+d)%p==0:return None
 m=((3*a*a-12*a+1)*pow(12*b,-1,p) if a==c else (b-d)*pow(a-c,-1,p))%p
 z=(6*m*m+6-a-c)%p
 return z,(m*(a-z)-b)%p
def coord(P):return P[0] if P else None
C=Counter()
for p in (5,7,11,13,17,19,23,29,31,37,41):
 xcoords=[None]+list(range(p))
 pts={None:[None]}
 for z,b in product(range(p),repeat=2):
  if (6*b*b-z**3+6*z*z-z)%p==0:pts.setdefault(z,[]).append((z,b))
 for x,y in product(xcoords,repeat=2):
  k=[hom(ab(x),ab(y),t)%p for t in (2,3)]
  if all(k):continue
  u=im(x,p);v=im(y,p)
  assert u in pts and v in pts
  for P in pts[u]:
   assert v in [coord(plus(P,(6%p,d),p)) for d in (1,-1)]
  C['projective_contacts']+=1
  if None in (x,y,u,v):C['infinity_or_kernel']+=1
  if k==[0,0]:C['both_branches']+=1
# Literal integer primitive-pencil pairs also include reductions where the score is 0 mod p.
def arm(k,a,b,c,d):
 h=a-b;j=c-d; H=a*a+a*b+b*b+k;J=c*c+c*d+d*d+k
 return h*H-j*J,j*H-h*J
for k in (0,-2,5):
 D={}
 for a,b,c,d in product(range(-4,7),repeat=4):
  if len({a,b,c,d})<4:continue
  s,N=arm(k,a,b,c,d)
  if not s or N in (-s,0,s):continue
  D.setdefault(s,{})[N]=(a,b,c,d)
 n=0
 for s,g in D.items():
  if n>=100:break
  for N,v in g.items():
   if n>=100:break
   for NN,w in g.items():
    if set(v)&set(w) or N==NN:continue
    a,b=Fraction(N,s).as_integer_ratio();c,d=Fraction(NN,s).as_integer_ratio()
    h=hom((a,b),(c,d),2);j=hom((a,b),(c,d),3)
    if not h*j:continue
    r=Fraction(h,j)
    n+=1
    for p in (5,7,11,13,17,19,23,29,31,37,41):
     if r.numerator*r.denominator%p:continue
     X=None if b%p==0 else a*pow(b,-1,p)%p
     Y=None if d%p==0 else c*pow(d,-1,p)%p
     assert 0 in [hom(ab(X),ab(Y),t)%p for t in (2,3)]
     C['raw_contacts']+=1
     if s%p==0:C['raw_score_singular']+=1
    break
 assert n>=100
assert C['both_branches'] and C['infinity_or_kernel'] and C['raw_score_singular']
print("exact quotient factor plus finite and physical contacts",dict(C))
