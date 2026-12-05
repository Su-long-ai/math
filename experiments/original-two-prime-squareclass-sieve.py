"""Exact two-prime expansion, adaptive opposite-quartet forecast, and a forced square resultant."""
from itertools import combinations,product
from collections import defaultdict
from math import prod,isqrt
def eta(a,p):return 0 if not a%p else (1 if pow(a%p,(p-1)//2,p)==1 else -1)
def sf(a):
    assert a
    u=abs(a);v=1 if a>0 else -1;s=2
    while s*s<=u:
        e=0
        while not u%s:u//=s;e^=1
        if e:v*=s
        s+=1
    return v*u
ps=(31,37,41,43,47,53,59)
f=lambda x:x**3+2*x
G=defaultdict(list)
for x in combinations(range(1,29),4):G[sum(map(f,x))].append(x)
R=[]
for t,g in G.items():
 for y in g:
  pred=sf(y[0]+y[1]) # known from the opposite physical quartet, not the four tested roots
  for x in g:
   if len(set(x+y))<8:continue
   w=(f(x[0])-f(y[0]))*(x[1]+y[2])*(f(x[2])+f(y[3]))*(x[3]-y[1])
   R.append(w*pred)
D=sum(sum(eta(d,p) for p in ps)**2 for d in R)
F=sum(sum(eta(d,p)*eta(d,q) for d in R) for p,q in product(ps,repeat=2))
assert D==F
S=[v for v in R if v>0 and isqrt(v)**2==v]
assert sum((len(ps)-sum(v%p==0 for p in ps))**2 for v in S)<=D
print('true integer records',len(R),'matched opposite-shore squareclass',len(S),'two-prime expansion',D)
a=(1,8,-1,-8);b=(4,7,-4,-7)
assert tuple(sum(z**i for z in a) for i in (1,2,3))==tuple(sum(z**i for z in b) for i in (1,2,3))
x=tuple(20+z for z in a);y=tuple(20+z for z in b)
v=prod(i-j for i in x for j in y)
assert v>0 and round(v**.25)**4==v
print('exceptional genuine Prouhet block, exact cross resultant',v,'squarefree kernel',sf(v))
