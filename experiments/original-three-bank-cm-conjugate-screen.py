#!/usr/bin/env python3
"""A true Fermat-Vieta orbit comparison, and independent marked Kummer points as control."""
from fractions import Fraction as F
from math import gcd
def Pmod(z,p):return z.numerator*pow(z.denominator,-1,p)%p
def cube(u,p): return pow(u,(2*p-1)//3,p)  # p == 2 mod 3
def add(P,Q,p):
 if P is None:return Q
 if Q is None:return P
 x,y=P;u,v=Q
 if x==u and (y+v)%p==0:return None
 m=((3*x*x if x==u else v-y)*pow(2*y if x==u else u-x,-1,p))%p
 X=(m*m-x-u)%p
 return X,(m*(x-X)-y)%p
def point(P,p):
 x,y=map(F,P);S=x**3+y**3
 z=cube(Pmod(S,p),p)
 assert z**3%p==Pmod(S,p)
 # X'=x/z, Y'=y/z on E_1 -> 12/(X'+Y'),36(X'-Y')/(X'+Y')
 if Pmod(x+y,p)==0:return None
 I=pow(Pmod(x+y,p),-1,p)
 T=12*z*I%p,36*Pmod(x-y,p)*I%p
 assert (T[1]**2-T[0]**3+432)%p==0
 return T
def trio(P,Q,p):
 x,y=P;X,Y=Q;u=x-X;v=y-Y;W=u**3+v**3
 Xs,Ys=x+X,y+Y
 R=(F((W-3*u**3)*Xs-3*u*v*v*Ys,2*W),F(-3*u*u*v*Xs+(W-3*v**3)*Ys,2*W))
 return add(add(point(P,p),point(Q,p),p),point(R,p),p)
def order(T,p):
 A=None
 for i in range(1,p+2):
  A=add(A,T,p)
  if A is None:return i
 raise AssertionError('order')
def theta(a,b):x,y=a;u,v=b;return F(x*v-u*y,2*((x-u)**3+(y-v)**3))

def rawtrio(P,Q):
 x,y=P;X,Y=Q;u=x-X;v=y-Y;W=u**3+v**3
 Xs,Ys=x+X,y+Y
 return P,Q,(F((W-3*u**3)*Xs-3*u*v*v*Ys,2*W),F(-3*u*u*v*Xs+(W-3*v**3)*Ys,2*W))
# F_{p^2}=F_p[w]/(w^2+w+1), not two independent F_p computations.
p=4931
def padd(x,y):return ((x[0]+y[0])%p,(x[1]+y[1])%p)
def neg(x):return (-x[0]%p,-x[1]%p)
def sub(x,y):return padd(x,neg(y))
def mul(x,y):
 a,b=x;c,d=y
 return ((a*c-b*d)%p,(a*d+b*c-b*d)%p)
def inv(x):
 a,b=x;h=pow((a*a-a*b+b*b)%p,-1,p)
 return ((a-b)*h%p,-b*h%p)
def eadd(P,Q):
 if P is None:return Q
 if Q is None:return P
 x,y=P;u,v=Q
 if x==u and padd(y,v)==(0,0):return None
 slope=mul(mul((3,0),mul(x,x)), inv(mul((2,0),y))) if x==u else mul(sub(v,y),inv(sub(u,x)))
 X=sub(sub(mul(slope,slope),x),u);return X,sub(mul(slope,sub(x,X)),y)
def twist(T):
 x,y=T;return [((x,0),(y,0)),((0,x),(y,0)),((-x%p,-x%p),(y,0))]
def poss(P,Q):
 from itertools import product
 sets=[twist(point(A,p)) for A in rawtrio(P,Q)]
 return {eadd(eadd(a,b),c) for a,b,c in product(*sets)}
def mult(j,T):
 V=None
 while j:
  if j&1: V=eadd(V,T)
  j//=2;T=eadd(T,T)
 return V
A,B,C,D=(28,109),(55,71),(39,91),(8,27)
la,lb=poss(A,B),poss(C,D)
assert ((531,0),(1891,0)) in la&lb
def mixedneg(J):
 S={mult(j,z) for z in la|lb for j in range(1,J+1)}
 opp={None if z is None else (z[0],neg(z[1])) for z in S}
 return len(S),len(S&opp)
print('4931 full independent-twist supersets',len(la),len(lb),'intersect',len(la&lb),'signed J=1,2,4,8:',[mixedneg(j) for j in (1,2,4,8)])
assert all(mixedneg(j)[1]==0 for j in (1,2,4,8))
# Independent normalized positive cube pairs with identical reduction as (1,2).
from math import prod
raw=(1,2)
print('anchor reduction orders',[(q,order(point(raw,q),q)) for q in (5,11,17,23,29,47,53,59,83,101)])
V=47*53*59
L=[5,11,17,23]
def witness(i):
 # X=1+mV, Y=2.  Val_i(X^3+8)=1 and all other private valuations vanish.
 mods=[l*l if h==i else l for h,l in enumerate(L)]
 m=0;M=1
 for h,(l,q) in enumerate(zip(L,mods)):
  target=(l-3)*pow(V,-1,q)%q if h==i else 0
  m+=M*((target-m)*pow(M,-1,q)%q);M*=q
 X=1+m*V
 v=[0]*len(L);a=X**3+8
 for h,l in enumerate(L):
  while a%l==0:a//=l;v[h]+=1
 assert v==[int(h==i) for h in range(len(L))]
 for q in (47,53,59):assert point((X,2),q)==point(raw,q)
 return X
xs=[witness(i) for i in range(4)]
print('countermodel V',V,'independent private marks',L,'X=',xs)
