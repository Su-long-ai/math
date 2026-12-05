"""Weighted F2 valuation code, disjoint packet matching, and literal linear/quadratic CRT ports."""
from itertools import combinations
from collections import defaultdict
from math import prod,gcd
def factors(n):
 u=abs(n);d=2;a={}
 while d*d<=u:
  while not u%d:a[d]=a.get(d,0)+1;u//=d
  d+=1
 if u>1:a[u]=1
 return a
def pivot(xs):
 b={};pick=[]
 for i,x in enumerate(xs):
  while x and x.bit_length() in b:x^=b[x.bit_length()]
  if x:b[x.bit_length()]=x;pick.append(i)
 return pick
def matched(sets,n):
 d={}
 def add(i,se):
  for j,w in enumerate(sets):
   if not (w>>i&1) or j in se:continue
   se.add(j)
   if j not in d or add(d[j],se):d[j]=i;return True
  return False
 assert all(add(i,set()) for i in range(n))
 return d
# Same non-pure actual level as the independent-prime fixture.
x=(1,2,3,16);y=(4,8,11,13);kap=2
assert sum(a**3+kap*a for a in x)==sum(a**3+kap*a for a in y)
# one signed class per each of eight selected genuine crossing linear/quadratic ports
ports=[] 
for a in x:
 for b in y:
  for label,v in [('minus',a-b),('plus',a+b),('Qminus',a*a+a*b+b*b+kap),('Qplus',a*a-a*b+b*b+kap)]:
   ports.append((a,b,label,v))
F=[factors(v) for a,b,k,v in ports]
P=sorted(set().union(*F)-{2,3})
cols=[sum(1<<i for i,p in enumerate(P) if v.get(p,0)%2) for v in F]
ids=pivot(cols)[:8];assert len(ids)==8
ws=defaultdict(lambda:1)
for p in P:
 row=sum(1<<h for h,i in enumerate(ids) if F[i].get(p,0)%2)
 if row:ws[row]*=p
n=len(ids)
mind=min(prod(w for v,w in ws.items() if (v&m).bit_count()%2) for m in range(1,1<<n))
assert mind>1
eligible=[v for v,w in ws.items() if w**(1<<n)>=mind]
chosen=[eligible[i] for i in pivot(eligible)];assert len(chosen)==n
assign=matched(chosen,n);pack=[]
for r,h in assign.items():
 d=ws[chosen[r]];a,b,k,v=ports[ids[h]];assert v%d==0
 assert all(gcd(d,old)==1 for old in pack);pack.append(d)
print('actual cubic level',sum(a**3+kap*a for a in x),'independent cross port IDs',ids,'min odd kernel',mind,'packets',pack)
for p in [7,13,19,31,37,43,61,67,73,79,97]:
 for a in range(1,p):
  for sg,e in ((1,3),(-1,6)):
   if (a*a+sg*a+1)%p==0:
    assert pow(a,e,p)==1 and all(pow(a,k,p)!=1 for k in range(1,e))
print('pure cofactor primitive 3/6 orders checked')
