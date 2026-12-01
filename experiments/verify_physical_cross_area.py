from fractions import Fraction as F
from math import comb,gcd
from random import Random
from itertools import combinations
R=Random(82912)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def sub(a,b):return add(a,mul(-1,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm2(a):return dot(a,a)
def divdiff(Y,ts):
 for k in range(1,len(ts)):
  Y=[mul(F(1,ts[j+k]-ts[j]),sub(Y[j+1],Y[j])) for j in range(len(Y)-1)]
 return Y[0]
cases=0
for degree in (3,4):
 for _ in range(120):
  b=(R.randrange(1,9),R.randrange(1,9),1);i=(1,0,-b[0]);j=(0,1,-b[1]);d=(R.randrange(50),R.randrange(50),R.randrange(50)); dt=sub(d,mul(F(dot(d,b),norm2(b)),b));
  if not any(dt): continue
  co=[add(mul(R.randrange(-8,9),i),mul(R.randrange(-8,9),j)) for h in range(degree+1)]
  if degree==4:co[-1]=cross(d,b)
  ts=sorted(R.sample(range(1,60),degree+1));ys=[]
  for t in ts:
   v=(0,0,0)
   for h,a in enumerate(co): v=add(v,mul(comb(t,h),a))
   ys.append(v)
  u=divdiff(ys[:],ts);v=divdiff(ys[:-1],ts[:-1]);cr=cross(u,v)
  fac=36 if degree==3 else 24**2
  assert all((fac*x).denominator==1 for x in cr)
  assert cr==mul(cr[-1],b)
  rhs=sub(mul(dot(dt,u),v),mul(dot(dt,v),u))
  assert norm2(dt)*norm2(cr)==norm2(rhs)
  if degree==4:assert dot(d,u)==0
  cases+=1
for m in ((3,2),(3,1)):
 N=[sum(max(h+1-t,0) for h in m)-1 for t in range(m[1]+1)]
 assert N==([6,4,2] if m[1]==2 else [5,3])
s=F(1,10); t=F(3,20);assert F(2,15)+F(1,3)-F(5,2)*s==F(13,60)<F(1,3)-s
assert F(2,3)+t+F(1,6)<1 and 5*t>F(2,3)
print(cases,'exact planar cubic/quartic cross-area and lattice-divisibility checks; two radial derivative profiles and fine-scale margins PASS')
