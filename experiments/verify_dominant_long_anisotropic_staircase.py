'''Monotone physical long-axis anisotropic determinant staircase; no float decisions.'''
from fractions import Fraction as F
from math import comb
from functools import lru_cache
from itertools import product
q=F;M=F(2,3);s0loss=F(1,10000)
@lru_cache(None)
def V(w):
 Z=[(a,j,comb(j+2,2)) for a in range(3) for j in range((w-a)//3+1)];return sum(c*2*M*a for a,j,c in Z),sum(c*(a+j) for a,j,c in Z),sum(c for a,j,c in Z)
def vol(w,s):aa,j,r=V(w);return aa-s*j
def flat(d,s):return min(((vol(w,s)-vol(w-d,s))/V(w-d)[2],w) for w in range(d,241))
@lru_cache(None)
def prof(d):return [(sum(a+1 for a in m)-1,m) for m in product(range(-1,d//3+1),repeat=3) if max(m)>=0 and max(i+3*a for i,a in enumerate(m) if a>=0)==d]
def run(u,b,v,phys=None):
 if phys is None:phys=v
 assert u<=b<=v and u+b+v==2 and v<=1 and v-u<=M
 # Noncoordinate-short planar cubic: use |scaled normal|>=n^b in the ORIGINAL
 # exponent volume n² (conservative vs reduced true width). Coordinate-short
 # plane paid separately by effective gcd. Every nonparametric term <=b/6.
 cap=lambda r:min(F(1,3)-b/6+r,F(1,12)+b/4+5*r/4)
 first=q(int(10000*cap(0))-2,10000);W=next(w for w in range(1,130) if vol(w,first)<-s0loss)
 states=[];small=F(1)
 for d in range(1,W+1):
  Delta=max(M*N-max(2*i+phys*a for i,a in enumerate(m) if a>=0) for N,m in prof(d));s=first;path=[]
  for it in range(35):
   z,w=min(((vol(w,s),w) for w in range(1,d)),default=(F(1),0));
   if z<0:path.append((s,'F',w));break
   h,w=flat(d,s);r=max(0,min(s,(-h-Delta)/d))
   if r>1+s0loss:assert s<F(4,3);path.append((s,'I',w));break
   ss=min(F(5,4),q(int(10000*cap(r))-3,10000));assert ss>s,(u,b,v,d,s,r)
   small=min(small,cap(r)-ss);path.append((s,'Q',w));s=ss
  else:raise AssertionError(d)
  states.append(path)
 print('shape',*(str(x) for x in (u,b,v)),'physical axis exponent',phys,'initial',first,'cutoff',W,'max stages',max(map(len,states)),'minimum clock margin',min(cap(0)-first,small))
if __name__=='__main__':
 for a in [('3/10','4/5','9/10'),('2/5','7/10','9/10'),('1/2','3/5','9/10')]:run(*(F(x) for x in a))

if __name__=='__main__':
 for a in [('2/5','7/10','9/10'),('1/2','3/5','9/10'),('9/20','13/20','9/10'),('3/5','3/5','4/5')]:
  u,b,v=map(F,a);run(u,b,v,b)
