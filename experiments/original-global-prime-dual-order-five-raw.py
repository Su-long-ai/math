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
# Actual single-prime, composite-order mark; all "lifts" below are original integers.
from fractions import Fraction
# 190/2=95 is composite, not the prime order in the other progression regime.
q=191;d=2;m=95
assert m==5*19 and len(set(f[x]%q for x in A))==len(A)
def rawphase(x,k):
 g=tuple(sg[i]*f[x[i]] for i in range(8))
 if any((k*k-a*a)%q==0 for a in g):return 0
 return prod((k+a)*pow((k-a)%q,-1,q) for a in g)%q
def exact(w):return bool(w) and pow(w,m,q)==1 and all(pow(w,m//p,q)!=1 for p in (5,19))
def ukey(X,J):
 y=[sg[i]*X[i] for i in J];u=sum(y);S=sum(t**3 for t in y)
 assert 3*(y[0]+y[1])*(y[1]+y[2])*(y[2]+y[0])==u**3-S!=0
 return u
events=[]
for C in [(0,1,2,3,4),(0,1,2,4,6)]:
 best=[]
 for _ in range(1400):
  rows=fiber(C,rng.sample(list(A),5))
  rows=[(x,g) for x,g in rows if len({canon(f[v]) for v in x})==8]
  if len({ukey(x,[i for i in range(8) if i not in C]) for x,g in rows})>len({ukey(x,[i for i in range(8) if i not in C]) for x,g in best}):best=rows
  if len(best)>=10:break
 events.append((C,best))
for _ in range(160):
 kc=rng.sample(range(1,90),3);kr=rng.sample(range(1,90),3)
 keep=[]
 for C,rows in events:
  J=tuple(i for i in range(8) if i not in C);pts=[]
  for x,g in rows:
   vc=prod(ph(g,k) for k in kc)%q;vr=prod(rawphase(x,k) for k in kr)%q
   if exact(vc) and exact(vr):pts.append((x,vc,vr,ukey(x,J)))
  keep.append(pts)
 if all(len({v[3] for v in t})>=2 for t in keep):break
assert all(len({v[3] for v in t})>=2 for t in keep)
for (C,rows),hit in zip(events,keep):
 J=tuple(i for i in range(8) if i not in C)
 print('five positions',C,'unmarked actual triples',len(rows),'dual order-95 hits',len(hit),'distinct ordinary sums',len({t[3] for t in hit}))
 for x,w,z,u in hit:
  for c in combinations(range(8),5):ukey(x,[i for i in range(8) if i not in c])
 print('witness',hit[0],'both marks checked at q=191')
