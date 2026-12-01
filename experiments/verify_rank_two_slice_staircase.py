"""Uniform conditional short-axis face certificate for u in [1/4,7/20], v<=1; exact rational arithmetic."""
from math import comb
from fractions import Fraction as F
from functools import lru_cache
from itertools import product
u0=F(1,4);u1=F(7,20);v=F(1);b=2-u1-v; alpha=(4+u1)/3; invtheta=(2-u0)/3;eta=(1-2*u1)/3;eps=F(1,1000)
@lru_cache(None)
def V(w):
 Z=[(a,j,j+1) for a in range(3) for j in range((w-a)//3+1)];return sum(c*a for a,j,c in Z),sum(c*(F(3,2)*j+a) for a,j,c in Z),sum(c for a,j,c in Z)
def vol(w,s):aa,j,r=V(w);return alpha*aa-s*j
def flat(d,s):return min(((vol(w,s)-vol(w-d,s))/V(w-d)[2],w) for w in range(d,211))
for d in range(3,22):
 if v/d<eta-eps:
  print('all d>=',d,'by degree_x=d directly, threshold budget',eta);break
 P=[m for m in product(range(-1,d//3+1),repeat=3) if max(m)>=0 and max(m)>=0 and max(i+3*a for i,a in enumerate(m) if a>=0)==d]
 delta=max(invtheta*(sum(h+1 for h in m)-1)-max(2*i+b*a for i,a in enumerate(m) if a>=0) for m in P)
 s=eta-eps;steps=[]
 for _ in range(20):
  term,w=min((vol(w,s),w) for w in range(1,d));
  if term<0:steps.append((s,'full',w,term));break
  f,w=flat(d,s);rho=max(0,min(s,(-f-delta)/d));remaining=eta+rho-s-v/d
  if rho>1+u1+eps:
   assert s<(4+u0)/3;steps.append((s,'integer',w,rho-1-u1));break
  if remaining>eps:steps.append((s,'direct',w,remaining));break
  new=F(int(1000*(eta+rho))-2,1000);assert new>s and eta+rho-new>=eps,(d,s,new,delta)
  steps.append((s,'quot',w,eta+rho-new));s=new
 else:raise AssertionError(d)
 print('weight',d,'coarse deficit <=',delta,' schedule:',' '.join(f'{s}:{a}{w}' for s,a,w,mar in steps),'terminal margin',steps[-1][-1])
