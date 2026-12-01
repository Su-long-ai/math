"""Exact conic and movable-role checks; no floating point, no asymptotic claims."""
from collections import defaultdict,Counter
from itertools import combinations_with_replacement, product
from math import gcd,prod
from random import Random
def moment(xs):
 return tuple(sum(x**j for x in xs) for j in (1,2,3))
def audit(pos,neg,C,D,kappa):
 h1,K,L=(a-b for a,b in zip(moment(pos),moment(neg))); assert (3*C*C+kappa)*h1+3*C*D*K+D*D*L==0
 if not h1:return (False,0,0)
 v=6*C*h1+3*D*K;assert v*v==D*D*(9*K*K-12*h1*L)-12*kappa*h1*h1
 g=gcd(abs(D),3*C*C+kappa);assert h1%(abs(D)//g)==0
 rows=[];sing=0
 for x,y in product(pos,neg):
  de=x-y;u=x+y;h=h1-de;k=K-de*u;l=L-(x**3-y**3)
  F=D*D*(9*k*k-12*h*l-3*h*de**3)-12*kappa*h*(h+de)
  assert (h*v)**2+9*h*de*D**2*(h*u-k)**2==h*(h+de)*F
  assert F==v*v-6*v*de*(2*C+D*u)+9*h1*de*(2*C+D*u)**2
  if not F:sing+=1
  rows.append((h,F))
 distinct=len(set(pos+neg))==len(pos+neg)
 if distinct:
  assert any(F for _,F in rows)
  if not any(h==0 for h,F in rows):assert any(F and h for h,F in rows)
 return distinct,sing,len(rows)
fixtures=[((0,10,11,21),(1,2,5,28),40,1,-11),((0,3,8,27),(1,5,11,24),40,1,7),((1,2,6,34),(0,8,9,32),20,1,0)]
print('explicit eight-slot disjoint signed cubic fixtures:',[audit(*t) for t in fixtures])
rng=Random(15483);ct=Counter(); examples=set()
for C,D,kappa in product((1,2,3,5,7,11),(1,2,3,5),(-9,-3,0,2,9)):
 B=range(29)
 tab=defaultdict(list)
 for xx in combinations_with_replacement(B,3):
  val=sum((C+D*j)**3+kappa*(C+D*j) for j in xx)
  for yy in tab[val]:
   if sum(xx)!=sum(yy):
    ok,ng,nr=audit(xx,yy,C,D,kappa);ct['sixth comparisons']+=1;ct['disjoint sixth']+=int(ok);ct['tested role pairs']+=nr;ct['zero F']+=ng
    if ok:examples.add(kappa)
  tab[val].append(xx)
assert ct['disjoint sixth']>100 and len(examples)>2
print('sixth scalar comparisons:',dict(ct),'distinct term families',sorted(examples))
# Independent full weighted convolution graph identity.
for _ in range(50):
 Xs=sorted(rng.sample(range(1,80),rng.randrange(4,12)))
 B=[x**3+3*x for x in Xs]
 r=Counter(a+b+c for a,b,c in product(B,repeat=3));U=2**rng.randrange(3);g={z:w for z,w in r.items() if U<=w<2*U}
 D=Counter(a-b for a,b in product(B,repeat=2));q=Counter()
 for z,w in g.items():
  for a in B:q[z+a]+=w
 mass=sum(w*w for w in q.values())
 expect=len(B)*sum(w*w for w in g.values())+sum(cnt*sum(w*g.get(z+h,0) for z,w in g.items()) for h,cnt in D.items() if h)
 assert expect==mass
print('50 exact genuine ternary graph convolutions passed')
