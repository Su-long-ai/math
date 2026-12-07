"""Exact characteristic-zero certificate for two true cubic score/ratio recuts. Requires SymPy."""
import sympy as S
from itertools import product
from collections import Counter
x,y,u,v,k=S.symbols('x y u v k')
X=S.Matrix([x,y,u,v]); L=(x,y,u,v)
d=lambda a:3*a*a+k
f=lambda a:a**3+k*a
score=f(x)-f(y)-f(u)+f(v)
G=f(x)-f(y); h=x-y; b=u-v
V=S.Matrix([(u+v)*d(y),(u+v)*d(x),(x+y)*d(v),(x+y)*d(u)])
W=S.Matrix([(y+v)*d(u),(x+u)*d(v),(y+v)*d(x),(x+u)*d(y)])
def deriv(F,Z):return S.expand(sum(S.diff(F,l)*z for l,z in zip(L,Z)))
assert deriv(score,V)==0 and deriv(score,W)==0
assert deriv(G,V)==0 and S.expand(deriv(b,V)*h-b*deriv(h,V))==0
assert deriv(f(x)-f(u),W)==0 and S.expand(deriv(y-v,W)*(x-u)-(y-v)*deriv(x-u,W))==0
br=W.jacobian(X)*V-V.jacobian(X)*W
J=V.row_join(W).row_join(br)
for c in (0,1):
 det=J[:3,:].subs(k,c).det(method="domain-ge")
 divisor=-9*(3*v*v+c)*(y-u)*(x-v)*(x+v-u-y)
 F=S.Poly(det,*L,domain=S.QQ).exquo(S.Poly(divisor,*L,domain=S.QQ))
 if c==0:
  F=F.exquo(S.Poly((x*v-y*u)**2,*L,domain=S.QQ))
  assert S.expand(F.as_expr()-3*(u*v+u*x+2*u*y+2*v*x+v*y+x*y))==0
 H=S.Poly(deriv(F.as_expr(),V.subs(k,c)),*L,domain=S.QQ)
 D=S.gcd(F,H).monic()
 assert D==S.Poly(1,*L,domain=S.QQ)
 print('k, degree, terms, derivative degree, gcd:',c,F.total_degree(),len(F.terms()),H.total_degree(),D.as_expr())
for c in (0,-3,4):
 counts=Counter()
 for xx,yy,uu,vv in product(range(-6,7),repeat=4):
  ff=lambda a:a**3+c*a
  s=ff(xx)-ff(yy)-ff(uu)+ff(vv)
  if not s:continue
  if xx+vv==yy+uu:
   assert s==3*(yy+uu)*(xx-yy)*(xx-uu)
   counts['equal sum']+=1
  if c==0 and xx*vv==yy*uu and xx*yy*uu*vv:
   from math import gcd
   dd=gcd(xx,yy);a=xx//dd;b=yy//dd
   assert uu%a==0
   e=uu//a
   assert vv==e*b and s==(dd**3-e**3)*(a**3-b**3)
   counts['pure rank one']+=1
 print(c,dict(counts))
