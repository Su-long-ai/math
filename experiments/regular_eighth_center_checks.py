"""Exact role, integer divisor, center-recovery, and shape-envelope regressions."""
from itertools import product,combinations,combinations_with_replacement
from collections import Counter,defaultdict
from random import Random

def proof(P,Q,C,D,k):
 T,K,L=[sum(x**j for x in P)-sum(y**j for y in Q) for j in (1,2,3)]
 assert (3*C*C+k)*T+3*C*D*K+D*D*L==0
 assert len(set(P+Q))==8
 hit=False; singular=0
 for x in P:
  rows=[]
  for y in Q:
   de=x-y;u=x+y;h=T-de;a=K-de*u;b=L-x**3+y**3;v=6*C*T+3*D*K
   if T:
    F=D*D*(9*a*a-12*h*b-3*h*de**3)-12*k*h*T
    assert F==v*v-6*v*de*(2*C+D*u)+9*T*de*(2*C+D*u)**2
    rows.append((h,F))
   elif K:
    R=-D*(4*de*b+3*a*a+de**4)
    assert K*(12*de*C-6*D*a+3*D*K)==R
    if R:
     assert R%K==0 and (K-a)//de==u and -D*L==3*C*K
    else: assert K*D==2*de*(2*C+D*u)
    rows.append((h,R))
  if T: hit |= all(h for h,f in rows) and any(f for h,f in rows)
  elif K:
   assert sum(f==0 for h,f in rows)<=1
   hit |= any(f for h,f in rows)
  singular+=sum(f==0 for h,f in rows)
 if T or K:assert hit
 return (T!=0,K!=0,singular)
fixtures=[((0,10,11,21),(1,2,5,28),40,1,-11),((0,3,8,27),(1,5,11,24),40,1,7),
          ((1,2,6,34),(0,8,9,32),20,1,0),((1,3,8,23),(0,2,11,22),40,1,7),
          ((1,2,23,35),(0,6,18,37),55,3,7),((1,4,18,25),(0,10,11,27),41,4,0)]
cases=Counter(proof(*u) for u in fixtures)
for t in range(3,91):
 C=2*t*t-2*t-1;P=(t+2,2*t,4*t,7*t);Q=(0,3*t+2,5*t,6*t)
 cases[proof(P,Q,C,1,0)]+=1
for C,D,k in product((18,23,31),(1,2),(0,7)):
 tab=defaultdict(list)
 for P in combinations(range(22),4):
  s=sum((C+D*x)**3+k*(C+D*x) for x in P)
  for Q in tab[s]:
   if set(P).isdisjoint(Q):cases[proof(P,Q,C,D,k)]+=1
  tab[s].append(P)
print('complete disjoint eight-tuples by (T != 0, K != 0, number singular marked roles):',sorted(cases.items()))
rng=Random(19599)
def e8(A):
 d=Counter(map(sum,product(A,repeat=4)));return sum(t*t for t in d.values())
for C in range(40,70):
 env=[(C+j)**3+7*(C+j) for j in range(10)]
 cap=e8(env)
 assert all(e8(rng.sample(env,rng.randint(3,9)))<=cap for _ in range(3))
print('90 subset checks in 30 single typical-center envelope tests (deterministic monotonicity)')
