"""Exact native binary eigenline form, reconstruction and bounded prime overlap."""
from itertools import product,combinations
from collections import defaultdict
from math import gcd,isqrt
def pp(n):
 n=abs(n);out=[];p=2
 while p*p<=n:
  if not n%p:
   out.append(p)
   while not n%p:n//=p
  p+=1
 if n>1:out.append(n)
 return out
def run():
 c=0;A=range(-6,7)
 chords=[(i-j,i*i+i*j+j*j+c,i,j) for i in A for j in A if i!=j]
 rows=defaultdict(dict)
 for (h,H,i,j),(k,K,v,w) in product(chords,repeat=2):
  s=h*H-k*K
  if s and h*k*(4*s-h**3+k**3-4*c*(h-k)) and len({i,j,v,w})==4:
   rows[s][h,k,K,H]=(i,j,v,w)
 n=pc=cc=0;dist=0;examples={}
 sites=(0,1,2,3,4,5,6,7,8)
 for s,R in rows.items():
  rr=sorted(R)
  for E,F in zip(rr[::2],rr[1::2]):
   a,b,B,C=E;h,k,K,H=F
   x,y,z,w=C*h-b*K,C*k-b*H,-B*h+a*K,-B*k+a*H
   assert x*w-y*z==s*s
   l=x+w;d=l*l-4*s*s
   if not d:continue
   g=gcd(gcd(z,w-x),y);aa,bb,cc0=z//g,(w-x)//g,(-y)//g
   d0=bb*bb-4*aa*cc0
   assert l*l-d0*g*g==4*s*s
   assert (l-g*bb)//2==x and (l+g*bb)//2==w and -g*cc0==y and g*aa==z
   vals=[aa*u*u+bb*u+cc0 for u in sites]
   if not all(vals):continue
   for u,val in zip(sites,vals):
    assert g*val==(a*u+b)*(K*u+H)-(B*u+C)*(h*u+k)
   n+=1;dist+=int(len(set(R[E]+R[F]))==8)
   for p in set(sum((pp(v0) for v0 in vals),[])):
    if p<=8 or s%p==0:continue
    inds=[i for i,v0 in enumerate(vals) if v0%p==0]
    assert len(inds)<=2
    if g%p==0:cc+=1;tag='central'
    elif d%p==0:tag='ramified'
    else:
     pc+=1;tag='split'
     assert pow(d%p,(p-1)//2,p)==1
     for u in inds:
      assert ((x*u+y)-u*(z*u+w))%p==0 and (z*u+w)%p
    if tag not in examples and len(set(R[E]+R[F]))==8:
     examples[tag]=(R[E],R[F],s,(x,y,z,w),g,d0,p,inds)
 print('ordinary all-live pairs',n,'eight distinct',dist,'good distinct prime records',pc,'primitive roots at central primes',cc)
 print('fixtures',examples)
if __name__=='__main__':run()
