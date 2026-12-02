from collections import defaultdict, Counter
from itertools import permutations
# Build true layers by an exact sweep; choose a layer permitting enough disjoint roots.
A=range(1,49)
P=lambda x:x**3
ch=defaultdict(list)
for x in A:
 for y in A:
  if x!=y:ch[P(x)-P(y)].append((x,y))
def rows(u):
 return [(a,b,c,d) for v,ac in ch.items() if u-v in ch for a,c in ac for b,d in ch[u-v] if len({a,b,c,d})==4]
def area(p,q,r):
 return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
def choose(r):
 keep=[]; vertices=set()
 for Q in r:
  p=(Q[0],Q[2])
  if vertices.intersection(Q):continue
  if any(area((v[0],v[2]),(w[0],w[2]),p)==0 for v,w in permutations(keep,2)):continue
  keep.append(Q); vertices.update(Q)
 return keep
sol=None
for u in range(1,1201):
 rr=rows(u)
 if len(rr)<24:continue
 kk=choose(rr)
 if len(kk)>=4:
  sol=u,rr,kk
  break
assert sol
u,rr,kk=sol
assert all(P(a)+P(b)-P(c)-P(d)==u for a,b,c,d in kk)
assert len(set(x for row in kk for x in row))==4*len(kk)
assert all(area((v[0],v[2]),(w[0],w[2]),(q[0],q[2]))!=0 for v,w,q in permutations(kk,3))
# On fixed distinct first two points, area is a nonzero linear polynomial in
# the two named slots of the last row. Check its actual row losses by fibre.
fib=Counter((a,c) for a,b,c,d in rr)
for v,w in permutations(kk,2):
 p,q=(v[0],v[2]),(w[0],w[2])
 lost=sum(m for h,m in fib.items() if area(p,q,h)==0)
 assert lost<=len(A)*max(fib.values())
print("label",u,"rows",len(rr),"max_pair_fibre",max(fib.values()),"disjoint_collinearity_free",kk)
