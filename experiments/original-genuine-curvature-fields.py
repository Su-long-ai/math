#!/usr/bin/env python3
"""Exact local Gram identity, global Pell receiver, mixed composite cold bad-state check."""
from fractions import Fraction as F
from itertools import product
from collections import Counter
from math import gcd, isqrt
def norm(a,b):return a*a+a*b+b*b
def k(P,kap):x,y=P;return F(norm(x,y)+kap,y-x)
def det(u,v):return u[0]*v[1]-u[1]*v[0]
def cdiv(A, p):return A.numerator*pow(A.denominator,-1,p)%p
def signed_sf(n):
 if n==0:return 0
 u=abs(n);s=1;i=2
 while i*i<=u:
  e=0
  while u%i==0:u//=i;e+=1
  if e%2:s*=i
  i+=1
 return (1 if n>0 else -1)*s*u
def sf(z):return signed_sf(z.numerator*z.denominator)
def fall(P,Z,kap,prime):
 x,y=P;X,Y=Z;a=y-x;b=Y-X
 Q=lambda A,B:norm(A,B)+kap
 return ((a*Q(X,Y)-b*Q(x,y))%prime,((x-X)*Q(y,Y)-(y-Y)*Q(x,X))%prime)
def active_check():
 count=0;maxbad=0;example=None;pell=0
 for p in [7,11,13,17,23]:
  for kap in [-2,0,1]:
   for z in range(p):
    if z==0 or (z*z-kap)%p==0:continue
    C=(z*z-kap)%p
    points=[(x,y) for x in range(p) for y in range(p) if x!=y and (norm(x,y)+kap-z*(y-x))%p==0]
    for P in points:
     bad=0
     for Z in points:
      n=norm(P[0]-Z[0],P[1]-Z[1])%p
      h=det((P[0]+z,P[1]-z),(Z[0]+z,Z[1]-z))%p
      assert (n*(n-4*C)+3*h*h)%p==0
      DD,NN=fall(P,Z,kap,p)
      assert DD==0
      if not h or not NN:bad+=1
      else:
       assert pow(-3*n*(n-4*C)%p,(p-1)//2,p)==1
       count+=1
     maxbad=max(maxbad,bad);assert bad<=16
 for kap in (-2,0,1):
  for x,y,X,Y in product(range(1,13),repeat=4):
   if x==y or X==Y or (x,y)==(X,Y):continue
   C=k((x,y),kap)**2-kap;m=C.denominator;a=C.numerator
   n=norm(x-X,y-Y);w=m*n*(m*n-4*a)
   if w==0:continue
   d=signed_sf(w);s=isqrt(w//d)
   assert s*s*d==w and (m*n-2*a)**2-d*s*s==4*a*a
   pell+=1
 # Same original private octet; find all small primes actually supporting both requirements.
 E=(61795321,59273063,30267096,1114829);G=(96567969745,96565641263,4023616896,1308605)
 P=E[:2];Z=G[:2];D0=39097
 t=lambda e:e[0]**3-e[1]**3-e[2]**3+e[3]**3
 assert t(E)==t(G) and t(E)%D0==0
 # All p chosen must be genuine on the same exact numerator (not free success primes).
 # Fixed desired q 5693 from prior source; enumerate further honest factors.
 DD=(P[1]-P[0])*norm(*Z)-(Z[1]-Z[0])*norm(*P)
 import sympy
 fs=sympy.factorint(abs(DD));pr=[]
 for q in fs:
  q=int(q)
  if q<=3 or gcd(q,D0*(P[1]-P[0])*(Z[1]-Z[0]))!=1:continue
  if fall(P,Z,0,q)[1]==0:continue
  K=cdiv(k(P,0),q);C=K*K%q
  if not C:continue
  n=norm(P[0]-Z[0],P[1]-Z[1])%q
  if n*(n-4*C)%q==0:continue
  assert pow((-3*n*(n-4*C))%q,(q-1)//2,q)==1
  pr.append(q)
 assert 5693 in pr
 print('PASS',count,'actual local nonzero Gram/Legendre instances; max local bad states',maxbad,';',pell,'exact Pell reductions; fixture old D0',D0,'fresh live prime factors',pr)
if __name__=='__main__':active_check()
