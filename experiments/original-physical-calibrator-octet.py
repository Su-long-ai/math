"""Trace response of actual scalar calibrating octets, never eight independently sampled roots."""
from itertools import combinations
from random import Random
from math import prod
q=1811; d=5; r=Random(93235)
gen=next(i for i in range(2,q) if all(pow(i,(q-1)//p,q)!=1 for p in (2,5,181)))
L={pow(gen,i,q):i%d for i in range(q-1)}
def rho(k,s):
 if (k-s)%q==0 or (k+s)%q==0:return None
 return (k+s)*pow((k-s)%q,-1,q)%q
def subs(Y):return [sum(Y[i] for i in range(7) if (m>>i)&1) for m in range(1,128)]
A=range(1,51);S={}; records=[]
all_quads=list(combinations(A,4));r.shuffle(all_quads)
for a in all_quads:
 v=tuple(x**3 for x in a);h=sum(v)
 if h in S:
  for old,ov in S[h]:
   if len(set(old+a))<8:continue
   y=ov+tuple(-x for x in v);cs=subs(y)
   if 0 in [s%q for s in cs] or len({min(s%q,(-s)%q) for s in cs})!=127:continue
   records.append((old+a,y,cs))
   if len(records)>=64:break
 if len(records)>=64:break
 S.setdefault(h,[]).append((a,v))
assert len(records)==64
def symmetric(T,U):
 z=[rho(k,s) for k in U for s in T]
 if None in z:return None
 return prod(z)%q
masks=[1,5,13,87];h=0;private=0;positive=0
for e,E,ss in records:
 for v,F,ts in records:
  u=symmetric(E,F);w=symmetric(F,E);assert u==w
  if u is not None:positive+=1
  if set(e)&set(v):continue
  vals=[symmetric([ss[m-1]],F) for m in masks]
  if None in vals:continue
  # Canonical subtotal frequencies (1,2,3,4) with a single genuine eight-root far calibration.
  a=sum((j+1)*L[z] for j,z in enumerate(vals))%d
  b=prod(pow(rho(k,ss[m-1]),j+1,q) for k in F for j,m in enumerate(masks))%q
  assert a==L[b];private+=1
  if not h:
   print('genuine testing and calibrating octets (first 4 positive)',e,v,'mode color',a);h=1
assert positive>0 and private>0
print(len(records),'clean original scalar octets;',positive,'live reciprocal scalar pairs;',private,'raw-disjoint four-mode evaluations')
