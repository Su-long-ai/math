"""Check characteristic covers and the true two-coordinate fibre mechanism, not asymptotic thresholds."""
from itertools import combinations
from collections import defaultdict,Counter
from fractions import Fraction
f=lambda x:x**3+x
U=defaultdict(list)
for x in combinations(range(1,55),4):
    U[f(x[0])+f(x[1])-f(x[2])-f(x[3])].append(x)
t,S=max(U.items(),key=lambda kv:len(kv[1]));A=range(1,55)
rows=[(x[0],x[1]) for x in S]
pair=Counter(rows)
assert sum(pair.values())==len(S)
primes=(5,7,11,13,17); sample=rows[::3]
for p in primes:
    cells=Counter((a%p,b%p) for a,b in rows); nr=len(rows)
    raw=sum(v*v for v in cells.values())
    direct=sum((a-c)%p==0 and (b-d)%p==0 for a,b in rows for c,d in rows)
    assert raw==direct
    chosen={(a%p,b%p) for a,b in sample}
    hot=sum(n for k,n in cells.items() if n>=2)
    cover=sum(n for k,n in cells.items() if k in chosen)
    print('prime',p,'original probability numerators hot2/covered',hot,cover,'denominator',nr)
def poly(x,y):return (x-y)*(x+y-5)*(x-3)
grid=sum(not poly(x,y) for x in A for y in A)
assert grid<=3*len(A)
assert sum(not poly(x,y) for x,y in rows)<=max(pair.values())*grid
print('fixed actual t',t,'quartets',len(S),'max true pair fibre',max(pair.values()),'grid zeros',grid)
