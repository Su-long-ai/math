from fractions import Fraction as F
from math import gcd
import sympy as sp
T=sp.Symbol('T')
def sqclass(s):
 h=1; e=abs(s); p=2
 while p*p<=e:
  while e%(p*p)==0: h*=p;e//=p*p
  p+=1
 return (e if s>0 else -e),h
def check(A,B,C,rows):
 lam=F(-2*B,3*A); gamma=C-F(B**2,3*A)
 records=[]
 for a,b,c,d in rows:
  s,q,t=(a**j+b**j-c**j-d**j for j in (1,2,3))
  u=A*t+B*q+C*s; K=(a-c)*(a-d)*(b-c)*(b-d)
  v=F(A*s**3,4)-F(3*A*K,s)+gamma*s
  e,r=sqclass(s); zeta=(q-lam*s)/r
  if records and zeta!=records[0][0]:
   zeta=-zeta;r=-r
  H=F(s*s+q,2)
  assert (s*a-H)*(s*b-H)==K!=0 and u!=v and zeta!=0
  records.append((zeta,u,v,e,r,a,b,K))
 assert len({(z,u,v,e) for z,u,v,e,*_ in records})==1
 assert len({abs(rr[4]) for rr in records})>=2
 z,u,v,e=records[0][:4]
 h=(e*e*T**3+lam*e*T+z)/2
 k=e**4*T**6/12+gamma*e**2*T**2/(3*A)-e*v/(3*A)
 exc=0
 for zz,uu,vv,ee,r,a,b,K in records:
  L=1
  for expr in (h,k):
   for val in sp.Poly(expr,T).all_coeffs():
    dd=int(sp.denom(val));L=L*dd//gcd(L,dd)
  f=sp.Poly(L*(e*a*T-h),T,domain=sp.ZZ); g=sp.Poly(L*L*k,T,domain=sp.ZZ)
  at=int(f.eval(r));assert at!=0 and int(g.eval(r))%at==0
  R=sp.resultant(f,g,T)
  if R:assert int(R)%at==0
  else:exc+=1
 print((A,B,C),"u,v",u,v,"r",tuple(x[4] for x in records),"shared-root exceptions",exc)
check(1,0,0,[(2,6,1,9),(2,17,11,16)])
check(1,-36,0,[(1,21,3,27),(2,13,5,12)])
check(1,-51,0,[(1,23,10,12),(1,34,7,20)])
check(1,-60,5,[(2,16,1,8),(2,22,7,13)])
