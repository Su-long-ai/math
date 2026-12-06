"""Physical matrix determinant + nontrivial CM multiples on original cubic records (small fixture search)."""
from fractions import Fraction as F
from collections import defaultdict
from sympy import primerange, legendre_symbol, sqrt_mod
from math import prod
def row(a,b,k):
 def p(t):
  x,y=t; return x-y,x*x+x*y+y*y+k
 j,H=p(a);l,K=p(b)
 return j*H-l*K,l*H-j*K
def add(P,Q,D):
 if P is None:return Q
 if Q is None:return P
 x,y=P;u,v=Q
 if x==u and y==-v:return None
 m=(3*x*x-1)/(2*D*y) if x==u else (v-y)/(u-x)
 z=D*m*m-x-u
 return z,m*(x-z)-y
def mod(z,p):
 z=F(z)
 return z.numerator*pow(z.denominator,-1,p)%p
def hits(J,K,s,plist):
 x,y=F(J,s),F(K,s); d=x**3-x;e=y**3-y
 if not d*e:return ()
 rows=[];P=None
 for i in range(1,5):
  P=add(P,(x,F(1)),d)
  if P is None:return ()
  X,V=P;D=y-X
  if not D:return ()
  found=[]
  for p in plist:
   if (s*d.numerator*d.denominator*e.numerator*e.denominator*X.denominator*V.numerator*V.denominator)%p==0 or D.numerator%p:continue
   exponent=0; val=abs(D.numerator)
   while val%p==0:exponent+=1;val//=p
   if exponent%2==0:continue
   assert mod(e,p)==mod(d*V**2,p) and legendre_symbol(mod(e,p),p)==legendre_symbol(mod(d,p),p)
   found.append((p,exponent))
  rows.append(found)
 return rows
plist=list(primerange(5,2000))

chosen=[((1,2,3,5),(10,8,12,11),0)]
# Find one nonpure eight-distinct true fixture without artificial same-gap torsion.
G=defaultdict(list)
for x in range(1,14):
 for y in range(1,14):
  for u in range(1,14):
   for v in range(1,14):
    if len({x,y,u,v})<4:continue
    s,N=row((x,y),(u,v),2)
    if s==0 or N in (0,s,-s):continue
    G[s].append(((x,y,u,v),N))
done=False
for s,rr in G.items():
 for A,J in rr:
  for B,K in rr:
   if len(set(A+B))<8 or abs(J)==abs(K):continue
   H=hits(J,K,s,plist)
   if len([t for t in H if t])>=2:
    chosen.append((A,B,2));done=True;break
  if done:break
 if done:break
for a,b,k in chosen:
 s,J=row(a[:2],a[2:],k);ss,K=row(b[:2],b[2:],k)
 assert s==ss
 print(k,a,b,'s,N1,N2=',s,J,K,'odd hits k=1..4',hits(J,K,s,plist))
