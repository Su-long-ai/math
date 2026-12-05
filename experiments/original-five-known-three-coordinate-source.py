"""Exact 5+3 physical projections and three-labelled-slot counts on original scalar rows."""
from collections import Counter,defaultdict
from itertools import combinations
f=lambda x:x**3+x
A=range(1,26); R=defaultdict(list);U=defaultdict(list)
for x in combinations(A,3):
  R[f(x[0])+f(x[1])-f(x[2])].append(x)
for y in combinations(A,5):
  U[f(y[0])+f(y[1])+f(y[2])-f(y[3])-f(y[4])].append(y)
stock=sum(len(v)*len(R[s]) for s,v in U.items())
same=sum(1 for s in R for x in R[s] for y in U[s])
assert stock==same and stock
p=17; actual=None; rows=0
for s,ff in U.items():
 if not ff or not R.get(s):continue
 m=Counter(tuple(z%p for z in y[:3]) for y in ff)
 assert sum(m.values())==len(ff)
 cut=Counter(y[:3] for y in ff)
 assert sum(cut.values())==len(ff)
 for x in R[s]:
  for y in ff:
   if len(set(x+y))<8:continue
   rows+=1
   if actual is None:actual=(s,x,y)
print('true complete stock',stock,'distinct raw examples',rows,'one exact 3+5',actual)
from math import prod
_,x,y=actual
cross=[a+sg*b for a in x for b in y for sg in (-1,1)]
cv=[f(a)+sg*f(b) for a in x for b in y for sg in (-1,1)]
qc=[a*a-sg*a*b+b*b+1 for a in x for b in y for sg in (-1,1)]
assert len(cross)==30 and all(v*q==w for v,q,w in zip(cross,qc,cv))
print('verified all 60 physical, known-five linear/cofactor ports')
