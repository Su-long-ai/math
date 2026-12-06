#!/usr/bin/env python3
"""Verify the cross-cut counting identity on all four chord rosters of a small cube sample."""
from collections import Counter,defaultdict
from fractions import Fraction
from itertools import permutations
from math import gcd
def pdiv(z,p):return z and not z.numerator%p and z.denominator%p
def test(k):
 f=lambda x:x**3+k*x
 A=range(1,21)
 ch=[(x,y) for x in A for y in A if x<y]
 g={P:f(P[0])-f(P[1]) for P in ch}
 c={P:Fraction(f(P[1])-f(P[0]),(P[1]-P[0])**2) for P in ch}
 # No unpriced exact curvature zero. Unordered prime names are memoized, not counted as new roots.
 bank=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]
 U=defaultdict(list)
 for P,Z in permutations(ch,2):
  if len(set(P+Z))<4 or g[P]==g[Z] or c[P]==c[Z]:continue
  hp=[p for p in bank if pdiv(c[P]-c[Z],p) and gcd(p,(P[1]-P[0])*(Z[1]-Z[0]))==1]
  if hp:U[g[P]-g[Z]].append((P,Z,hp))
 b1,b2=(7,11)
 def cmod(P,p):
  d=c[P];return d.numerator*pow(d.denominator,-1,p)%p
 cells=Counter();total=0;keep=0;cert=None
 for s,rows in U.items():
  elig=[(P,Z,h) for P,Z,h in rows if (P[1]-P[0])%b1 and (Z[1]-Z[0])%b2]
  cap=Counter((cmod(P,b1),cmod(Z,b2)) for P,Z,h in elig)
  lhs=sum(v*v for v in cap.values());assert lhs*b1*b2>=len(elig)**2
  manual=0
  for P,Z,hu in elig:
   for Q,W,hl in elig:
    if cmod(P,b1)!=cmod(Q,b1) or cmod(Z,b2)!=cmod(W,b2):continue
    manual+=1
    if len(set(P+Z+Q+W))!=8 or not pdiv(c[P]-c[Q],b1) or not pdiv(c[Z]-c[W],b2):continue
    assert g[P]+g[W]==g[Q]+g[Z]
    assert (c[P]-c[Z])-(c[Q]-c[W])==(c[P]-c[Q])-(c[Z]-c[W])
    keep+=1
    cr=(c[P]-c[Z])*(c[Q]-c[W])/((c[P]-c[Q])*(c[Z]-c[W]))
    for h1 in hu:
     for h2 in hl:
      if cert is None and len({h1,h2,b1,b2})==4 and cr.numerator%(h1*h2)==cr.denominator%(b1*b2)==0:
       cert=(P,Z,Q,W,h1,h2,b1,b2,cr)

  assert lhs==manual;total+=lhs
 print('kappa',k,'lag bins',len(U),'exact four co-bin weight',total,'private four-pole witnesses',keep,'example',cert)
 return cert
if __name__=='__main__':
 assert test(0) and test(2)
