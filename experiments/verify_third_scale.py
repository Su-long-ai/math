from math import comb
from fractions import Fraction as F
from random import Random
from itertools import combinations
import sympy as S
z=S.symbols('z'); X=S.symbols('X'); V=(1+z)**3-1
cols=[(i,j) for i,m in enumerate((3,2,0)) for j in range(m+1)];dets=[]
for drop in ((1,2),(2,0)):
 Y=[S.Poly(((1+z)**i*V**j).expand(),z) for i,j in cols if (i,j)!=drop]
 D=S.Matrix([[y.nth(k) for y in Y] for k in range(7)]).det(); assert D; dets.append(int(D))
r=Random(6722);nchecks=0
for _ in range(700):
 c=[r.randrange(-30,30) for i in range(4)];ts=sorted(r.sample(range(25),4));
 def j(t):return sum(c[k]*comb(t,k) for k in range(4))
 Ds=[]
 for u,v,w in combinations(ts,3):
  q=(F(j(w)-j(v),w-v)-F(j(v)-j(u),v-u))/(w-u)
  assert (6*q).denominator==1
  assert q==F(c[2],2)+F(c[3],6)*(u+v+w-3)
  Ds.append(q);nchecks+=1
 if all(v==0 for v in Ds): assert c[2]==c[3]==0
s2=F(1,10);s3=F(31,200);assert F(2,3)-5*s2==F(1,6) and F(1,3)-F(5,2)*s2==F(1,12)
assert F(2,3)+s3+F(1,6)<1 and 5*s3>F(2,3) and s3>F(2,27)
print('two seven-jet pivot determinants',dets,';',nchecks,'exact integer-valued cubic divided differences on distinct t; three-scale exponent margins PASS')
