"""Exact homogeneous-identity, CRT-witness, and small lattice regressions."""
from itertools import combinations
from random import Random
from math import gcd
import sympy as sy
X,G=sy.symbols('X G')
P=[22*X+11*G,224*X+10*G,74*X-2*G,133*X-3*G]
N=[133*X+13*G,74*X+2*G,224*X+4*G,22*X+3*G]
assert sy.expand(sum(t**3 for t in P)-sum(t**3 for t in N))==0
assert sy.expand(sum(P)-sum(N))==-6*G
Q=((P[0]-N[0])*(P[0]+N[0])**2+(P[1]-N[1])*(P[1]+N[1])**2).expand()
assert Q==sy.expand(147*X**2*(72475*X+6186*G))
R=sy.prod(x-y for x in P[:2] for y in N[:2])
RR=sy.prod(x-y for x in N[2:] for y in P[2:])
assert sy.expand(R-RR)==sy.expand(-2*G*(3994848*X**3-49385*X**2*G-2505*X*G**2+414*G**3))
assert sy.Poly(sy.gcd(R,RR),X,G).total_degree()==0
for degree in (1,2,3):
 for a,b in combinations(P,2):
  for c,d in combinations(N,2):assert sy.expand(a**degree+b**degree-c**degree-d**degree)!=0
p=int(sy.nextprime(10**12))
while p%13!=2:p=int(sy.nextprime(p))
a=int(sy.nextprime(10**5)); x=a*p
seen=set()
for candidate in range(1,70):
 if any((b*candidate)%p in seen for b in (11,10,-2,-3,13,2,4,3)):continue
 low=x//1000
 gam=next(g for g in (candidate+p*k for k in range(max(0,(low-candidate)//p),max(0,(low-candidate)//p)+400)) if (2*g-x)%169==0 and gcd(x,g)==1 and g>=low)
 tup1=[int(t.subs({X:x,G:gam})) for t in P]
 tup2=[int(t.subs({X:x,G:gam})) for t in N]
 assert len({t%p for t in tup1+tup2})==8
 assert all(t>0 and t%p not in seen for t in tup1+tup2)
 seen|={t%p for t in tup1+tup2}
 assert sum(t**3 for t in tup1)==sum(t**3 for t in tup2)
 qi=int(Q.subs({X:x,G:gam}))
 assert qi%p**2==0 and qi%p**3!=0
 for tri in combinations(tup1,3):
  assert sum(z**3 for z in tri)%13 not in (0,1,5,8,12)
 cpy=[sum(z) for z in combinations(tup2[:3],2)]
 assert sy.prod(cpy)%13==0 and sy.prod(cpy)%169!=0
 assert int(RR.subs({X:x,G:gam}))*pow(int(R.subs({X:x,G:gam}))%13,-1,13)%13==3
rng=Random(5); cnt=0
for _ in range(500):
 p=rng.choice((17,19,23,29,31)); M=120
 u,v=[rng.randint(-M,M) for _ in range(2)]
 if u*v%p==0:continue
 for lam in range(p*p):
  if (u*lam**2+v)%(p*p):continue
  eligible=False
  for T in range(1,2*M+1):
   S=lam*T%(p*p)
   if S<=2*M and S*T%p and u*S*S+v*T*T:eligible=True;break
  if not eligible:continue
  norm=min(max(abs(B), min(lam*B%(p*p), (-lam*B)%(p*p))) for B in range(1,p+1))
  assert norm>=0.24*min(p/(max(abs(u),abs(v))**.5),p*p/M)
  cnt+=1
print('true square-prime witnesses',len(seen)//8,'lattice checks',cnt)
