"""A real C4 with rainbow e, one actual anchor, one nontrivial q test, and all roots distinct."""
from fractions import Fraction as F
from math import prod
n=44;q=47
K=1000*(n**3+1)**3
ch=[(32,7),(29,40),(35,1),(2,9),(19,10),(11,42),(14,41),(24,16),(27,15)]
scores=[i**3-j**3 for i,j in ch];a,b,B,c,C,*E=scores
assert len(set(sum(([i,j] for i,j in ch),[])))==18
assert len({i**3%q for i in range(1,45)})==44
def rho(x):return F(K+x,K-x)
def mod(x):return x.numerator*pow(x.denominator,-1,q)%q
for i,bb in enumerate((b,B)):
 for j,cc in enumerate((c,C)):
  ee=E[2*i+j]; assert a+ee==bb+cc
  D=a-bb;t=a-cc;s=a+ee; V=rho(a)*rho(ee)/(rho(bb)*rho(cc))
  def r(g,d):return rho(g)/rho(g-d)
  assert V==r(a,D)/r(cc,D)==r(a,t)/r(bb,t) and mod(V)==6 and pow(6,23,q)==1
  assert round(K**3*(V-1)/(V+1))==D*t*s
  assert all(z%q for z in [D,t,s])
assert len(set(E))==4 and len(set(x%q for x in E))==1
assert (B-b)%q==(C-c)%q==0 and E[0]+E[3]==E[1]+E[2]
print("actual chords:",ch,"scores:",scores,"q:",q,"nonprincipal residue:",6,"order:",23)
