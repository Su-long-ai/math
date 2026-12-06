#!/usr/bin/env python3
"""Projective cubic invariant and its rational Mordell receiver on genuine cubic score records."""
from fractions import Fraction as F
from itertools import permutations
from math import gcd
from sympy import factorint
def ker(q):
 e={}
 for b,sg in ((abs(q.numerator),1),(q.denominator,-1)):
  for p,v in factorint(b).items():e[p]=(e.get(p,0)+sg*v)%3
 r=1
 for p,v in e.items():r*=p**v
 return r
def cb(q):
 def ir(a):
  lo=0;hi=1
  while hi**3<a:hi*=2
  while lo+1<hi:
   m=(lo+hi)//2
   if m**3<a:lo=m
   else:hi=m
  assert hi**3==a
  return hi
 return F((1 if q>0 else -1)*ir(abs(q.numerator)),ir(q.denominator))
def test(k,ch):
 forder=lambda c:(c[0]**2+c[0]*c[1]+c[1]**2+k,c[1]-c[0])
 vals=list(map(forder,ch))
 def det(a,b):return a[0]*b[1]-a[1]*b[0]
 d0=None; Js=set();words=set()
 for zz in permutations(vals):
  p,z,q,w=zz
  v=F(det(p,z)*det(q,w),det(p,q)*det(z,w))
  K=v*(1-v);d=ker(K); assert K
  vprod=1
  for i in range(4):
   for j in range(i):vprod*=det(zz[j],zz[i])
  assert ker(F(vprod))==d
  y=cb(K/d); X=-4*d*y; Y=4*d*(2*v-1)
  assert Y**2==X**3+16*d**2
  j=256*(1-v+v*v)**3/K**2
  assert j-1728==64*((v+1)*(v-2)*(2*v-1)/K)**2
  assert ker(j)==ker(4*K)
  words.add(v);Js.add(j)
  if d0 is None:d0=d
  assert d0==d
 print('kappa',k,'permutations 24, exact crossratios',len(words),'intrinsic fields',len(Js),'cube-free d',d0)
if __name__=='__main__':
 test(0,((1,2),(8,9),(16,18),(17,19)))
 test(2,((3,13),(6,16),(4,10),(9,15)))

def jj(r):return 256*(1-r+r*r)**3/(r*r*(1-r)**2)
def orb(r):return {r,1-r,1/r,1/(1-r),(r-1)/r,r/(r-1)}
for a in [F(450,4697),F(405,77),F(-5,13)]:
 qset={3,5,7,11}
 j=jj(a)
 for r in [F(3),F(4),F(5)]:
  U=orb(r);assert len(U)==6
  val=F(256)
  for u in U:val*=a-u
  assert val/(a**2*(1-a)**2)==j-jj(r)
  for p in qset:
   N,D=(j-jj(r)).numerator,(j-jj(r)).denominator
   if jj(r).denominator%p==0 or j.denominator%p:continue
   z=0
   while D%p==0:D//=p;z-=1
   while N%p==0:N//=p;z+=1
   assert z%2==0 and pow(N*pow(D,-1,p)%p,(p-1)//2,p)==1
print('six distinct cross-ratio shifts per moduli value and split unit tests pass')
