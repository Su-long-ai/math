"""Exact finite certificates for all intrinsic weights in the balanced three-macro model.
No analytic tests or floating point are used for any decision.
"""
from fractions import Fraction as F
from functools import lru_cache
from math import comb
from itertools import product
l=F(2,3); s_first=F(221,1000); allowance=F(2,9); max_refine=F(5,4)
@lru_cache(None)
def vol(w,s):
 ls=[(a,j,comb(j+2,2)) for a in range(3) for j in range((w-a)//3+1)]
 return sum(c*(2*l*a-s*(j+a)) for a,j,c in ls),sum(c for _,_,c in ls)
def flat(d,s):
 # w=0 label is ONLY the previous limiting asymptotic criterion; in fact these
 # finite schedules work without it, approximating any near-infimum by w<=160.
 return min(((vol(w,s)[0]-vol(w-d,s)[0])/vol(w-d,s)[1],w) for w in range(d,161))
def profiles(d):
 for m in product(range(-1,(d//3)+1),repeat=3):
  if max(m)<0:continue
  if max(i+3*x for i,x in enumerate(m) if x>=0)!=d:continue
  A=max(3*i+x for i,x in enumerate(m) if x>=0);N=sum(x+1 for x in m)-1
  # No prior mirror/coefficient-only test needed.
  yield (N-A,m)
# Finite bound w<=160 may slightly change the first-round schedule from its limiting version.
print('First fine scale',s_first,'good margin',allowance-s_first,'W=21 full determinant exponent',vol(21,s_first)[0],'rank',vol(21,s_first)[1]);assert vol(21,s_first)[0]<0
for d in range(1,22):
 ps=list(profiles(d))
 if not ps:print(f'd={d}: old jet/mirror only, no uncovered profile');continue
 delta=max(x for x,m in ps);s=s_first; steps=[]; margins=[allowance-s_first]
 for iteration in range(10):
  others=[(vol(w,s)[0],w) for w in range(1,d)]
  terminal,w0=min(others,default=(F(1),0))
  if terminal<0:break
  e,w=flat(d,s);rho=min(s,max(F(0),(-e-l*delta)/d));
  # When the entire remaining bad union has length O(n^(2-rho)), roots are distinct integers.
  if rho>1+F(1,1000):
   assert s<F(4,3);terminal=1-rho;w0=0;break
  t=min(max_refine,F(int(1000*(allowance+rho))-1,1000));margin=allowance+rho-t
  assert margin>0 and t>s,(d,s,t,margin)
  steps.append((s,w,e,rho,t,margin));margins.append(margin);s=t
 else:raise AssertionError(('no completion',d))
 assert terminal<0
 print('d=%d, deficit=%d, steps '%(d,delta)+','.join(f'{x[0]}[W{x[1]}]' for x in steps)+f',{s}; terminal W{w0}, det {terminal}; minimum good-bin margin {min(margins)}')
