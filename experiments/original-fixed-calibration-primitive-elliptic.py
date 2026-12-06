"""Fixed low-height CM pencil: verify the 2-torsion map on real original eight-root data."""
from fractions import Fraction as F
from itertools import product,combinations
from collections import defaultdict,Counter
import sympy as S
def K(X,Y,t):return (X-Y)**2*t*t-2*(X+Y)*(X*Y-1)*t+(X*Y+1)**2
X,Y,t,u,r=S.symbols("X Y t u r")
poly=K(X,Y,t)-r*K(X,Y,u)
A=r*(t-u)**2; B=4*(-t+u*r)*(-t*t+u*u*r-r+1)
assert S.expand(S.discriminant(poly,Y)/4-A*(X*X+1)**2-B*X*(X*X-1))==0
def rows(k):
 out=defaultdict(dict)
 for a,b,c,d in product(range(-4,8),repeat=4):
  if len({a,b,c,d})<4:continue
  h,j=a-b,c-d;H=a*a+a*b+b*b+k;J=c*c+c*d+d*d+k
  s=h*H-j*J;v=j*H-h*J
  if s and v not in (-s,0,s):out[s].setdefault(v,(a,b,c,d))
 return out
cs=Counter()
for k in (0,-2,5):
 done=0
 for s,g in rows(k).items():
  for x,y in combinations(g,2):
   if set(g[x])&set(g[y]):continue
   X,Y=F(x,s),F(y,s)
   for t,u in [(2,3),(3,8),(31,46)]:
    if K(X,Y,u)==0:continue
    r=K(X,Y,t)/K(X,Y,u); A=r*(t-u)**2; B=4*(-t+u*r)*(-t*t+u*u*r-r+1)
    if A*B*(B*B-16*A*A)==0:continue
    a=(X-t)**2-r*(X-u)**2
    b=-2*(X+t)*(X*t-1)+2*r*(X+u)*(X*u-1)
    W=a*Y+b/2;z=X-1/X;v=X+1/X;w=W/X
    assert v*v==z*z+4 and w*w==A*v*v+B*z
    h=w/v;ell=2*(A-h*h)*z+B
    E=-16*h*h;V=-16*h*ell
    assert V*V==E*(E*E+32*A*E-16*(B*B-16*A*A))
    assert (X*X-z*X-1)==0 and (A-h*h)*z*z+B*z+4*(A-h*h)==0
    cs["elliptic"]+=1
   done+=1
   if done>=150:break
  if done>=150:break
 assert done==150
print("symbolic quartic identity; true eight-root elliptic reductions",dict(cs))
