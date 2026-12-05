"""Exact finite regressions. No packages, no claim of testing an asymptotic."""
from fractions import Fraction
from math import gcd,prod,isqrt
from collections import defaultdict
def f(x,y): return x**3-y**3
E=(2,3,5,10);F=(1,4,17,18)
g=f(*E[:2]); x=f(*F[:2]); t=g-f(*E[2:]); D=g-x
assert D==f(*E[2:])-f(*F[2:])==44 and t==x-f(*F[2:])==856
h=-f(*F[2:]); assert h-D==-f(*E[2:]) and h==919
A=1+D*g*g;B=1+D*h*h;v=Fraction(A,B);a,b=v.numerator,v.denominator
assert v==Fraction(353,825793) and (a-b)%D==0 and b*g*g-a*h*h==(a-b)//D
k=30; primes=(31,61,241,32401,227581)
assert len(set(primes))==len(primes) and prod(primes)>2*max(a,b)**2
for p in primes:
 assert all(p%i for i in range(2,isqrt(p)+1)) and p%k==1
 w=a*pow(b,-1,p)%p
 assert pow(w,k,p)==1 and (1+D*g*g-w*(1+D*(t-x)**2))%p==0
 # Same full original E, unknown original F score z: at most three residues per root w.
 assert 0<sum((1+(g-z)*g*g-w*(1+(g-z)*(t-z)**2))%p==0 for z in range(p))<=3
print("eight roots",E,F,"D,t,g_R,g_T,ratio",D,t,g,h,v,"one bucket/prime names",primes)
# All true nonzero rows on a small full interval, same integer D, counted with their actual weight.
n=9; rows=defaultdict(list);ch=[f(i,j) for i in range(1,n+1) for j in range(1,n+1) if i!=j]
for g1 in ch:
 for g2 in ch:
  if g1>g2: rows[g1-g2].append(g1)
ct=0
for D,rr in rows.items():
 for p in (13,19,31):
  mult=gcd(30,p-1); bins=defaultdict(int); N=0
  for j in rr:
   X=1+D*j*j
   if X%p:
    bins[pow(X,30,p)]+=1;N+=1
  assert len(bins)<=(p-1)//mult and sum(i*i for i in bins.values())*(p-1)>=mult*N*N
 for g in rr:
  for h in rr:
   v=Fraction(1+D*g*g,1+D*h*h);a,b=v.numerator,v.denominator
   if a==b: assert g*g==h*h; continue
   assert (a-b)%D==0 and b*g*g-a*h*h==(a-b)//D!=0
   ct+=1
print("true unequal oriented roster pairs",ct,"positive displacement levels",len(rows))
