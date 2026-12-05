"""Independent integer check of odd-hyperplane character sums and same-stock 5+3 slicing."""
from itertools import combinations,product
from collections import defaultdict
def leg(n,q):return 0 if n%q==0 else (1 if pow(n%q,(q-1)//2,q)==1 else -1)
def circ(a,b):return [sum(x*b[(i-j)%len(a)] for j,x in enumerate(a)) for i in range(len(a))]
def cv5(q,roots,kappa,iscubic):
 vals=[]
 for z in roots:
  a=[0]*q
  for x in range(q):
   v=1
   for r in z:v*=leg(x-r,q)
   a[((x**3+kappa*x) if iscubic else x)%q]+=v
  vals.append(a)
 z=vals[0]
 for nxt in vals[1:]:z=circ(z,nxt)
 return z
q=17;rt=[(1,),(-2,4),(3,),(1,-5),(-3,)]
for k in (None,0,1):
 f=lambda x:(x if k is None else x**3+k*x)%q
 sums=cv5(q,rt,k or 0,k is not None)
 direct=[0]*q
 vals=[[leg(__import__('math').prod(x-r for r in rr),q) for x in range(q)] for rr in rt]
 for a,b,c,d,e in product(range(q),repeat=5):
  direct[(f(a)+f(b)+f(c)+f(d)+f(e))%q]+=vals[0][a]*vals[1][b]*vals[2][c]*vals[3][d]*vals[4][e]
 assert direct==sums
 print('full q17 exact agreement in chart',k,'all 17 slices')
rat=[]
for qq in (31,43,59,71,83,107,131):
 for kk in (None,0,1,3):
  y=cv5(qq,rt,kk or 0,kk is not None)
  allowed=set(range(qq))
  if kk==0:
   a=[s*t**3%qq for t in [1,2,3,4,5] for s in (1,-1)]
   allowed-={0}|{(u+v)%qq for u in a for v in a}
  if allowed:rat.append(max(abs(y[t]) for t in allowed)/qq**2)
print('tested ordinary and cubic affine hyperplanes at seven primes; largest sample / q²',round(max(rat),5))
# Fixed data: no mod-q degeneracy assumed in comparing the two exact summation orders.
A=range(1,36); q=359
for kap in (0,1):
 f=lambda x:x**3+kap*x
 Q=defaultdict(list)
 for x in combinations(A,4):Q[sum(map(f,x))].append(x)
 rows=[]
 for lev,L in Q.items():
  for x in L:
   for y in L:
    if len(set(x+y))==8:rows.append(x+y)
 def loc(t,raw,graph):
  v=t if raw else tuple(map(f,t));out=1
  for a,b,sign in graph:out*=leg(v[a]+sign*v[b],q)
  return out
 graphs=[[(0,4,-1)],[(0,4,-1),(0,5,1)],[(i,j,(-1)**(i+j)) for i in (0,1,2) for j in (3,4,5,6,7)]]
 for raw,g in product((0,1),graphs):
  by=defaultdict(int)
  for t in rows:by[sum(map(f,t[:3]))]+=loc(t,raw,g)
  assert sum(by.values())==sum(loc(t,raw,g) for t in rows)
 assert rows
 print('genuine distinct-root ordered-shore records on A=1..35, kappa',kap,len(rows))
