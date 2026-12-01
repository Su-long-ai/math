from fractions import Fraction as F
from math import sqrt,gcd
from random import Random
from itertools import combinations
from collections import Counter
r=Random(1882)
profiles=((3,0,-1),(3,1,-1),(3,2,-1),(3,2,0),(3,2,1),(3,2,2))
for p in profiles:
 N=sum(i+1 for i in p if i>=0); A=max(3*i+h for i,h in enumerate(p) if h>=0); assert N-1-A==1
for rr,expected in ((0,[(2,2),(-1,5),(-3,7)]),(1,[(3,1),(0,4),(-3,7)]),(2,[(1,0),(-2,3),(-5,6)])):
 i=(1 if rr<2 else 2); ms=(3,2,rr)
 got=[]
 for t in range(3):
  N=sum(max(m+1-t,0) for m in ms); got.append((N-1-t-3*i-(ms[i]-t),9-(N-1)))
 assert got==expected,(got,expected)
# Exact Lagrange step on widely spaced points of arbitrary rational small-value subsets.
for case in range(100):
 co=[r.randrange(-400,401) for _ in range(10)]
 def P(x):
  a=0
  for c in co[::-1]: a=a*x+c
  return a
 X=sorted(r.sample(range(101),10)); y=[P(F(x,100)) for x in X]; z=F(r.randrange(101),100)
 v=0
 for a,xa in enumerate(X):
  t=y[a]
  for b,xb in enumerate(X):
   if a!=b:t*= (100*z-xb)/(xa-xb)
  v+=t
 assert v==P(z)
# Test real-quadratic count with arbitrary phases against floor-free envelope,
# include square denominator resonant spikes and shifted intervals.
Ncases=0; peak=(0,None)
for J in (16,24,36,48,64,96,128):
 for q in sorted({1,2,3,4,8,9,16,25,36,49,64,J-1,J}):
  if q>J: continue
  for phase in range(6):
   base= 4*q*97
   a=194+(0 if phase<3 else r.randrange(-4,5)); b=(0 if phase in (0,3) else r.randrange(base)); c=(0 if phase in (0,3) else r.randrange(base)); Q0=F(base,2*a)
   lo=r.randrange(-80,81)
   for w in [F(0),F(1,100),F(1,25),F(1,10)]:
    ct=0
    for j in range(lo,lo+J):
     z=(a*j*j+b*j+c)%base
     if min(z,base-z)*w.denominator<=w.numerator*base: ct+=1
    envelope=float(w)*J+sqrt(J)+J/sqrt(float(Q0))+1
    ratio=ct/envelope
    if ratio>peak[0]: peak=(ratio,(J,q,phase,str(w),ct))
    assert ct<=4*envelope
    Ncases+=1
# Exact Dirichlet denominator lower bound and spacing inside q/2 blocks.
checks=0
for _ in range(400):
 J=r.randrange(15,120);H=r.randrange(1,14); denom=r.randrange(2,1600); num=r.randrange(max(1,denom//J),denom+1)
 alpha=F(num,denom); Q0=1/alpha; C=max(1,(Q0.numerator+Q0.denominator*J-1)//(Q0.denominator*J)); Q=8*C*H*J
 pq=next((F(round(alpha*q),q) for q in range(1,Q+1) if abs(alpha*q-round(alpha*q))<=F(1,Q)),None)
 assert pq is not None and pq.numerator!=0
 q=pq.denominator;assert q>=Q0/2 and abs(alpha-pq)<=F(1,q*Q)
 for j in range(1,q//2+1):
  d=abs(alpha*j-round(alpha*j)); assert d>=F(1,2*q)
 checks+=1
s=F(1,10);assert 1-s*0==1 and s-F(2,27)>0 and F(1,9)-s>0 and F(2,3)-5*s<F(1,3)-s
print('6 exact coarse jet deficits; 9 tangential exponent pairs; 100 exact degree-9 interpolation checks; '+str(Ncases)+' shifted quadratic thin-level counts, worst constant-free ratio %.4f @ %s; %d exact Dirichlet spacing checks'%(peak[0],peak[1],checks))
