"""Verify integer carries, torus-frequency target injectivity and exceptional-role examples."""
from itertools import combinations_with_replacement,product
from collections import defaultdict,Counter
from random import Random
from fractions import Fraction as Q
from math import gcd

def difference(P,Q_,fn):
 return sum(fn(j,u) for j,u in P)-sum(fn(j,u) for j,u in Q_)
def verify(A,d,g,poly):
 a,b,c,e=poly
 def p(x):return a*x**3+b*x*x+c*x+e
 def s(j,u):return p(d*j+g*u)
 tab=defaultdict(list);count=Counter()
 for P in combinations_with_replacement(A,4):
  v=sum(s(*p0) for p0 in P)
  for T in tab[v]:
   f=lambda fun:difference(P,T,fun)
   if g==1:
    b0=f(lambda j,u:p(u));b1=f(lambda j,u:j*(3*a*u*u+2*b*u+c));b2=f(lambda j,u:j*j*(3*a*u+b));b3=f(lambda j,u:a*j**3)
    assert b0%d==0;k0=b0//d;assert (b1+k0)%d==0;k1=(b1+k0)//d;assert (b2+k1)%d==0;k2=(b2+k1)//d;assert b3==-k2
   else:
    assert poly==(1,0,0,0) and gcd(g,d)==1
    b0,b1,b2,b3=[f(fn) for fn in (lambda j,u:u**3,lambda j,u:j*u*u,lambda j,u:j*j*u,lambda j,u:j**3)]
    assert b0%d==0;k0=b0//d;assert (3*b1+g*k0)%d==0;k1=(3*b1+g*k0)//d
    assert (3*b2+g*k1)%d==0;k2=(3*b2+g*k1)//d;assert b3==-g*k2
   count['different unordered halves']+=1;count['genuine nonzero carry']+=bool(k0 or k1 or k2)
  tab[v].append(P)
 return count
tot=Counter()
for d,g,p in [(6,1,(1,0,0,0)),(5,1,(2,-3,2,-1)),(7,1,(1,3,-9,8)),(7,5,(1,0,0,0)),(5,7,(1,0,0,0)),(4,1,(1,0,0,0)),(6,1,(1,2,0,1)),(5,1,(1,0,0,0)),(5,1,(1,0,1,0))]:
 A=list(product(range(1,5),range(1,d)))
 if len(A)>20:A=sorted(Random(70+d+g).sample(A,20))
 tot.update(verify(A,d,g,p))
for g,d in [(1,5),(5,7),(7,5)]:
 for k2 in range(-2,3):
  v=[(d*k0,d*k1-g*k0,d*k2-g*k1) for k0,k1 in product(range(-4,5),repeat=2)]
  assert len(set(v))==len(v)
 for k0 in range(-2,3):
  v=[(d*k1-g*k0,d*k2-g*k1,-g*k2) for k1,k2 in product(range(-4,5),repeat=2)]
  assert len(set(v))==len(v)
def budget(B,Y):
 z=[max(0,B+3*Y-2),max(0,2*B+2*Y-2),max(0,3*B+Y-2)]
 return B+z[2]+Q(2,3)*(z[0]+z[1])
assert budget(Q(17,31),Q(17,31))==1 and budget(Q(3,7),Q(5,7))==1
assert tot['genuine nonzero carry']>300 and tot['different unordered halves']>1000
print('actual 4+4 role audits:',dict(tot)); print('carry targets injective on all six tested transverse grids; two critical exponents verified as rationals')
