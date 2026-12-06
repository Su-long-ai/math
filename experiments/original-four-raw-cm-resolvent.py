"""Three physically paired integer CM coordinates on precisely the same four roots."""
from itertools import combinations,permutations
from math import prod
def point(pair,other,kap):
 x,y=pair;u,v=other
 # Two actual signed sums represented as a difference of directed cubic chords.
 h=x+y;k=-(u+v)
 H=x*x-x*y+y*y+kap; K=u*u-u*v+v*v+kap
 return h*H-k*K,k*H-h*K
pairs=[((0,1),(2,3)),((0,2),(1,3)),((0,3),(1,2))]
def check(b,kap):
 L=sum(b); s=sum(u**3+kap*u for u in b); W=sum(u*u for u in b)
 rr=[point(tuple(b[i] for i in I),tuple(b[i] for i in J),kap) for I,J in pairs]
 Ns=[v for _,v in rr]
 m=[b[i]*b[j]+b[k]*b[l] for (i,j),(k,l) in pairs]
 assert all(S==s for S,N in rr)
 assert Ns==[s-L*(W+2*kap-x) for x in m]
 for i,j in combinations(range(3),2):
  assert Ns[i]-Ns[j]==L*(m[i]-m[j])
 # Vandermonde, up to permutation sign
 assert abs(prod(Ns[i]-Ns[j] for i,j in combinations(range(3),2)))==abs(L**3*prod(b[i]-b[j] for i,j in combinations(range(4),2)))
 return Ns
n=0
for a in permutations(range(1,10),4):
 for kap in [0,2,-3]:
  b=(a[0],a[3],-a[1],-a[2]);check(b,kap);n+=1
print('three physically repointed CM coordinates/Plucker products verified on',n,'genuine four-root charts')
for kap in [0,2]:
 for raw in [(1,2,3,5),(10,8,12,11)]:
  x,y,u,v=raw; b=(x,v,-y,-u);print(kap,raw,sum(b),check(b,kap))
