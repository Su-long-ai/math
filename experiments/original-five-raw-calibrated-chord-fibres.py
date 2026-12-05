"""Finite original-root audit for near-faithful five-root phase sampling. No exponent is inferred."""
from collections import defaultdict,Counter
from itertools import combinations,product
from random import Random
from math import prod
A=range(1,46);q=107;P=53
f={x:x**3 for x in A}
sg=(1,-1,-1,1,-1,1,1,-1)
rng=Random(59237)
def scores(x):return tuple(f[x[i]]-f[x[i+1]] for i in (0,2,4,6))
def canon(u):return min(u%q,-u%q)
def ph(g,k):
 if any((k*k-i*i)%q==0 for i in g):return 0
 return prod((k+i)*pow((k-i)%q,-1,q) if j in (0,3) else (k-i)*pow((k+i)%q,-1,q) for j,i in enumerate(g))%q
def table(sign):
 d=defaultdict(list)
 for a,b,c in product(A,repeat=3):
  if len({a,b,c})==3:d[sign[0]*f[a]+sign[1]*f[b]+sign[2]*f[c]].append((a,b,c))
 return d
tabs={}
def fiber(C,h):
 J=tuple(i for i in range(8) if i not in C)
 t=tuple(sg[i] for i in J)
 if t not in tabs:tabs[t]=table(t)
 S=-sum(sg[i]*f[v] for i,v in zip(C,h));rows=[]
 for y in tabs[t].get(S,[]):
  X=[0]*8
  for i,v in zip(C,h):X[i]=v
  for i,v in zip(J,y):X[i]=v
  if len(set(X))<8:continue
  g=scores(X);assert g[0]+g[3]==g[1]+g[2]
  if 0 in {v%q for v in g} or len({canon(v) for v in g})<4:continue
  rows.append((tuple(X),g))
 return rows
# Find examples on both raw-five layouts without choosing any auxiliary root in the proof.
for C in [(0,1,2,3,4),(0,1,2,4,6)]:
 best=[]
 for _ in range(1200):
  h=rng.sample(list(A),5);rows=fiber(C,h)
  if len(rows)>len(best):best=rows
  if len(best)>=12:break
 assert len(best)>=4
 J=[j for j in range(4) if 2*j not in C or 2*j+1 not in C]
 good=[]
 for x,g in best:
  ss={canon(g[j]) for j in J}
  if not any(ss&t[0] for t in good):good.append((ss,g,x))
 assert len(good)>=2
 x1,x2=good[0][1],good[1][1]
 # Every nontriv product of the two record characters has a private order-one divisor.
 for rec in range(2):
  g=(x1,x2)[rec]
  assert any(canon(g[j]) not in set(map(canon,(x2,x1)[rec])) for j in J)
 # Check unit-gated joint quadratic indicator using exact three-offset moments.
 # h=2 at q=107, so a single nontrivial quadratic character is sufficient here.
 vals=Counter()
 for k in range(q):
  a,b=ph(x1,k),ph(x2,k)
  if a and b:vals[pow(a,53,q),pow(b,53,q)]+=1
 via_chars=sum((sum((a if a==1 else -1)**i*(b if b==1 else -1)**j*c for (a,b),c in vals.items()))**3 for i,j in product(range(2),repeat=2))//4
 direct=sum(n*m*p for (a,b),n in vals.items() for (c,d),m in vals.items() for (e,f0),p in vals.items() if a*c*e%q==b*d*f0%q==1)
 assert direct==via_chars
 print('layout',tuple(2-(2*j not in C)-(2*j+1 not in C) for j in range(4)),'clean true completions',len(best),'variable-support-disjoint',len(good),'three-offset exact pair mass',direct,'/',q**3)
 ref=best[0][0];sizes=[]
 for c in combinations(range(8),5):
  r=fiber(c,[ref[i] for i in c]);assert ref in [t[0] for t in r];sizes.append(len(r))
 print('all',len(sizes),'raw-five positions verified; true physical fibre range',min(sizes),max(sizes))
