"""Exact checks of alternating weighted prefix, scaling tail, and true physical bridges."""
from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, product

def eye(n):
 return [[F(i==j) for j in range(n)] for i in range(n)]
def mul(a,b):
 return [[sum(x*y for x,y in zip(row,col)) for col in zip(*b)] for row in a]
def power(a,j):
 out=eye(len(a))
 for _ in range(j):out=mul(out,a)
 return out
def frob2(a):return sum(x*x for row in a for x in row)
def tr(a):return sum(row[i] for i,row in enumerate(a))
def alternating(mats,start,j):
 out=eye(len(mats[0]))
 for l in range(j):out=mul(out,mats[(start+l)%2])
 return out
def rowmax(m):return max(map(sum,m))
def cycle_kernel(order):
 n=len(order); z=[[F(i==j,2) for j in range(n)] for i in range(n)]
 for i in range(n):
  a,b=order[i],order[(i+1)%n]
  z[a][b]=z[b][a]=F(1,4)
 return z
def exact_prefix(mats,k,h,start):
 """Sum bad full walks by labeled prefix, then finish using exact suffix."""
 n=len(mats[0]);middle=mats[(start+h)%2]
 prefix=alternating(mats,start,h); suffix=alternating(mats,(start+h+1)%2,2*k-h-1)
 eta=F(0);bad=F(0)
 def rec(path,w):
  nonlocal eta,bad
  y=path[-1]; x=path[0];t=len(path)-1
  if t==h:
   banned={(1+sum((i+1)*x for i,x in enumerate(path)))%n,(path[1]+x+y)%n}
   eta=max(eta,sum(middle[y][j] for j in banned))
   bad+=w*sum(middle[y][j]*suffix[j][x] for j in banned)
  else:
   step=mats[(start+t)%2][y]
   for j,u in enumerate(step):
    if u:rec(path+[j],w*u)
 for x in range(n):rec([x],F(1))
 assert bad*bad<=eta*frob2(prefix)*frob2(suffix)
 T=tr(alternating(mats,start,2*k)); s=h-k+1
 if 1<=s<=k-1:
  b=max(3,s+1)
  assert bad**(2*k)<=eta**k*n**b*T**(2*k-b)
 return bad,T,eta

# The two rational DS operators are PSD by diagonal dominance and noncommute.
p=cycle_kernel([0,1,2,3,4]);q=cycle_kernel([0,1,3,2,4]);N=len(p)
assert mul(p,q)!=mul(q,p)
for a in (p,q):
 assert all(sum(row)==1 for row in a)
 assert all(a[i][i]>=sum(a[i][j] for j in range(N) if j!=i) for i in range(N))
def check_frob(p,q):
 pq=mul(p,q)
 for j in range(1,10):
  bound=tr(power(pq,j-1))
  assert all(frob2(alternating((p,q),start,j))<=bound for start in (0,1))
check_frob(p,q)
for start in (0,1):
 for k,h in ((3,3),(4,4),(4,5),(5,7)):
  b,t,eta=exact_prefix((p,q),k,h,start)
  assert 0<b<t and eta>0

# Exact nonuniform symmetric gauges. Recover DS algebraically and test tail.
for a,g in ((p,[2,3,5,7,11]),(q,[11,7,2,3,5])):
 l=[F(1,x) for x in g]
 K=[[a[i][j]/(l[i]*l[j]) for j in range(N)] for i in range(N)]
 assert all(sum(l[i]*K[i][j]*l[j] for j in range(N))==1 for i in range(N))
 delta=min(N*sum(K[i][j] for i in J for j in J)/len(J)**2
           for z in range(1,N+1) for J in combinations(range(N),z))
 for L in l:
  high=[i for i in range(N) if l[i]>L]
  assert len(high)<=N/(L*L*delta)

# Physical example: retain the four canonical true anchors and the two
# genuinely disjoint books from the earlier hot-graph regression.
score=lambda x:x**3+6*x
tip=((2,1),(32,16),(44,40),(29,19))
d=[score(a)-score(b) for a,b in tip]
book0=[3,4,9,10,11,12,13,17,21,22,24,25,28,30,33,37,38,42,43,45,46,47,50,51,52,54,55,56,59,61,62,64,69,70,72,77,78,79,82,83,85,88,93,94]
book1=[5,6,7,8,14,15,18,20,23,26,27,31,34,35,36,39,41,48,49,53,57,58,60,63,65,66,67,68,71,73,74,75,76,80,81,84,86,87,89,90,91,92]
roots=set(sum(tip,()))
assert len(roots)==8 and roots.isdisjoint(book0) and roots.isdisjoint(book1) and set(book0).isdisjoint(book1)
records=[]
for book in (book0,book1):
 r=defaultdict(list)
 for a in book:
  for b in book:
   r[score(a)-score(b)].append((a,b))
 records.append(r)
K=[[[len(r.get(x-y,())) for y in d] for x in d] for r in records]
cap=[rowmax(x) for x in K]
P=[[[F(x,R) for x in row] for row in a] for a,R in zip(K,cap)]
check_frob(*P)
exact_prefix(P,2,2,0)
before=tr(alternating(K,0,4))
after=0
for path in product(range(4),repeat=4):
 if len(set(path))!=4:continue
 opts=[records[i%2].get(d[path[i]]-d[path[(i+1)%4]],()) for i in range(4)]
 for four in product(*opts):
  if len(set(sum(four,())))!=8:continue
  assert len(roots|set(sum(four,())))==16
  after+=1
assert 0<after<before
assert ((28,37),(20,8),(17,11),(26,5)) in set(product(*(records[i%2][d[i]-d[(i+1)%4]] for i in range(4))))
print("exact (1)-(3), nonuniform scaling tails, physical alternating closed walks:",before,"private:",after)
