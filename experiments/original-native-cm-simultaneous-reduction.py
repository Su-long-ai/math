#!/usr/bin/env python3
"""Check actual canonical Fermat trios at an old live place and separate fresh place."""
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
A,B,C,D=(28,109),(55,71),(39,91),(8,27)
S=lambda x:x[0]**3+x[1]**3
t=S(A)-S(B)
assert t==S(C)-S(D)==792695 and t%113==0 and t%23==0 and t%4931
assert len({S(P)%23 for P in (A,B,C,D)})==1
assert theta(A,B)!=theta(C,D) and Pmod(theta(A,B),23)==Pmod(theta(C,D),23)==14
q=4931;V=trio(A,B,q)
assert V==trio(C,D,q)==(531,1891)
assert order(V,q)>q**(1/3)
print('PASS genuine old D=23, separate U=113|t, fresh q=4931 does not divide t; old normalized jets agree;',V,'fresh order',order(V,q))
