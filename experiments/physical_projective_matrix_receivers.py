"""Physical coefficient/action identities, exact affine line census and prime ownership; no stochastic estimates."""
from itertools import product
from math import gcd
from collections import defaultdict
def det(u,v):return u[0]*v[1]-u[1]*v[0]
def mv(E,v):a,b,B,A=E;return (a*v[0]+b*v[1],B*v[0]+A*v[1])
def primes(n):
 n=abs(n);out=set();i=2
 while i*i<=n:
  if n%i==0:
   out.add(i)
   while n%i==0:n//=i
  i+=1
 if n>1:out.add(n)
 return out
def run():
 roots=range(-5,6); chords=[(i-j,i*i+i*j+j*j,i,j) for i in roots for j in roots if i!=j]
 rows=defaultdict(set)
 for (a,A,i,j),(b,B,o,p) in product(chords,repeat=2):
  s=a*A-b*B
  if s and a*b*(4*s-a**3+b**3) and len({i,j,o,p})==4:rows[s].add((a,b,B,A))
 fixes=coords=banks=ratio=0
 for s,R in rows.items():
  R=sorted(R)
  for E in R:
   for v in [(1,0),(0,1),(1,1),(2,-3)]:
    w=mv(E,v);g=gcd(*w);assert g and s%g==0;fixes+=1
  for E,F in zip(R[::2],R[1::2]):
   a,b,B,A=E;h,k,K,H=F
   x,y=mv(E,(1,1)),mv(E,(1,-1));u,v=mv(F,(1,1)),mv(F,(1,-1))
   D=det(x,y)*det(u,v)
   P=det(u,x)*det(v,y);Q=det(u,y)*det(v,x)
   assert P-Q==D
   if P*Q:
    assert set(primes(P))&set(primes(Q))<=primes(D)
    coords+=1
   U,V=A*h-b*K,a*H-B*k
   assert U+V==a*H+A*h-b*K-B*k
   M=(a,b,B,A);d=mv(F,(1,-2));W=[mv(E,(1,t)) for t in (-2,-1,0,1,2,3)]
   sets=[primes(det(d,w))-primes(120*s) if det(d,w) else set() for w in W]
   assert all(not(x&y) for i,x in enumerate(sets) for y in sets[i+1:])
   if all(det(d,w) for w in W):
    banks+=1
   ratio+=1
 print('divisor-normalized projective evaluations',fixes,'nonzero cross-ratio contacts',coords,'six live distinct-direction banks',banks,'diagonal and all exclusivity scans',ratio)
if __name__=='__main__':run()
