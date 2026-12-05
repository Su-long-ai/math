"""Independent-prime folding and true 4-by-4 words on original integer quartets."""
from collections import Counter,defaultdict
from itertools import combinations,product
from math import prod
f=lambda x:x**3+2*x
A=range(1,11); Qs=(5,7,11,13)
by=defaultdict(list)
for X in product(A,repeat=4):
    by[sum(f(x) for x in X)].append(X)
T=sum(len(U)**2 for U in by.values())
# Only average the two-coordinate version explicitly; four-coordinate factors above are the same identity.
one=Counter()
def prs(z):return sum(z%p==0 for p in Qs)
for t,U in by.items():
    for x in U:
        for y in U:
            ds=[x[i]-y[i] for i in (0,1)]
            h=tuple(i for i in range(2) if not ds[i])
            one[h]+=prod(prs(d) for d in ds)
s=sum(one.values())
direct=0
for p,q in product(Qs,repeat=2):
    for U in by.values():
        m=Counter((x[0]%p,x[1]%q) for x in U)
        direct+=sum(v*v for v in m.values())
assert direct==s
def word(x,y,ps):
    return tuple((xx+sg*yy)%p for j,p in enumerate(ps) for v in (False,True)
          for xx in ((f(x[j]) if v else x[j]),) for z in y
          for yy in ((f(z) if v else z),) for sg in (-1,1))
# A true nonidentical pair, primes attached to the four source columns.
B=range(1,41); sets=defaultdict(list)
for X in combinations(B,4):sets[sum(map(f,X))].append(X)
zz=next((x,y) for U in sets.values() for x in U for y in U if len(set(x+y))==8)
for ps in [(97,101,103,107),(109,113,127,131)]:
    w=word(*zz,ps);assert len(w)==64
    per=tuple(prod(w[16*j:16*j+16])%p for j,p in enumerate(ps))
    direct=tuple(prod((xx+sg*yy) for v in (False,True) for xx in ((f(zz[0][j]) if v else zz[0][j]),) for z in zz[1] for yy in ((f(z) if v else z),) for sg in (-1,1))%p for j,p in enumerate(ps))
    assert per==direct
    print('actual pair',zz,'source-column primes',ps,'64-port product receipts',per)
print('T',T,'ordered prime pairs',len(Qs)**2,'joint collisions',s,'integer exact-slot buckets',sorted(one.items()))
