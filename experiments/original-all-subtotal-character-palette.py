"""Real cubic eight-root check of the full 4x4 quotient palette (not an asymptotic proof)."""
from itertools import combinations
from random import Random
from math import prod
q,d=191,5
A=range(1,46); f={x:x**3 for x in A}; r=Random(197366)
P=(0,3,5,6); N=(1,2,4,7)
def cls(t):return min(t%q,(-t)%q)
pairs=[(i,j) for i in P for j in N]
seen={}
for _ in range(800000):
 a=tuple(r.sample(list(A),4));s=sum(f[x] for x in a)
 for b in seen.get(s,[]):
  if len(set(a+b))<8:continue
  x=[0]*8
  for i,y in zip(P,a):x[i]=y
  for i,y in zip(N,b):x[i]=y
  rs=[f[x[i]] for i in range(8)];gs=[f[x[i]]-f[x[j]] for i,j in pairs]
  if 0 not in [cls(v) for v in rs+gs] and len(set(map(cls,rs)))==8 and len(set(map(cls,gs)))==16:break
 else:
  if len(seen.setdefault(s,[]))<3:seen[s].append(a)
  continue
 break
else:raise AssertionError('no physical sample')
assert sum(f[x[i]] for i in P)==sum(f[x[j]] for j in N)
gen=next(i for i in range(2,q) if all(pow(i,190//p,q)!=1 for p in [2,5,19]))
log={pow(gen,i,q):i%d for i in range(q-1)}
def col(k,t):
 if (k*k-t*t)%q==0:return None
 return log[(k+t)*pow((k-t)%q,-1,q)%q]
def solve(tags,target):
 basis={};cols=[]
 for k in range(1,q):
  z=[col(k,t) for t in tags]
  if None in z:continue
  c={k:1}
  for j in sorted(basis):
   h=z[j]
   if h:
    a,b=basis[j];z=[(u-h*v)%d for u,v in zip(z,a)]
    for kk,v in b.items():c[kk]=(c.get(kk,0)-h*v)%d
  if not any(z):continue
  j=next(j for j,u in enumerate(z) if u);u=pow(z[j],-1,d)
  basis[j]=([v*u%d for v in z],{kk:v*u%d for kk,v in c.items()})
  if len(basis)==len(tags):break
 assert len(basis)==len(tags)
 ans={};z=target.copy()
 for j in sorted(basis):
  h=z[j];a,b=basis[j];z=[(u-h*v)%d for u,v in zip(z,a)]
  for kk,v in b.items():ans[kk]=(ans.get(kk,0)+h*v)%d
 assert not any(z)
 K=[kk for kk,v in ans.items() for _ in range(v)]
 assert [sum(col(kk,t) for kk in K)%d for t in tags]==target
 return len(K),len(basis)
target=[i*j%d for i in range(4) for j in range(4)]
print('physical octet',x,'cube sum',sum(f[x[i]] for i in P),'rank/actual offset counts',solve(rs,[(i+1)**2%d for i in range(8)]),solve(gs,target))
assert all((target[4*i+j]+target[4*k+l]-target[4*i+l]-target[4*k+j])%d for i,k in combinations(range(4),2) for j,l in combinations(range(4),2))
svals={}
for I in combinations(range(8),5):
 v=3+sum(i not in I or j not in I for i,j in pairs);svals[v]=svals.get(v,0)+1
 assert v in (13,15)
print('36 nonprincipal physical rectangle curls; all five-prefix layouts',svals)

# Every nontrivial signed cut, choosing the side that excludes the last physical slot.
# One actual global specialized field and joint word; the theorem does not prescribe these toy offsets.
q=1811;d=5
for p0 in range(2,43):assert q%p0
cut=[sum((1 if i in P else -1)*f[x[i]] for i in range(7) if (mask>>i)&1) for mask in range(1,128)]
assert len(set(map(abs,cut)))==127 and 0 not in cut
assert len({cls(t) for t in cut})==127 and all(t%q for t in cut)
gen=next(i for i in range(2,q) if all(pow(i,(q-1)//p0,q)!=1 for p0 in (2,5,181)))
log={pow(gen,i,q):i%d for i in range(q-1)}
goal=[(k*k+3*k+1)%5 for k in range(127)]
print('all 127 cut classes: actual offset count/genuine character rank at q=1811',solve(cut,goal))
cuts=list(range(1,128));common=set(cuts)
for J in ((0,1,2),(2,3,4),(4,5,6),(6,7,0)):
 H=sum(1<<i for i in J);known={m for m in cuts if (m&H)==0 or (m&H)==H}
 assert len(known)==31
 common &=known
assert not common
for J in combinations(range(8),3):
 H=sum(1<<i for i in J);assert sum(0<(m&H).bit_count()<3 for m in cuts)==96
print('31 fixed, 96 variable across every true five-prefix; four connected triple updates exhaust all colors')
