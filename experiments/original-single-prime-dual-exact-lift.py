"""Exact finite numerator lifting, canonical carries, and polar crowd receipts."""
from itertools import product

p, L, r = 59, 4, 2
w = (1, 7)
v = (2, 4)
u = tuple(a+p*b for a,b in zip(w,v))
q = p**3
digits = tuple(c for c in product(range(L), repeat=r) if any(c))
keys = {}
for c in digits:
    bottom = sum(a*b for a,b in zip(w,c))
    z = sum(a*b for a,b in zip(v,c))
    a = sum(x*y for x,y in zip(u,c))
    assert 0 < a < q
    assert a % p == bottom % p != 0
    assert (a//p) % p == (z+bottom//p) % p
    assert a % p not in keys
    keys[a % p] = (a,c)

fold = {}
for a,b in product(keys, repeat=2):
    x,y = (keys[a][0],keys[b][0])
    assert fold.setdefault((a+b)%p,x+y) == x+y
assert len(fold) < len(keys)**2

def mdist(a):
    a %= q
    return min(a,q-a)

# A slightly wider finite window than the asymptotic one; every bound exact.
Y = {y for y in range(q) if all(20*r*L*mdist(x*y) <= q for x in u)}
assert len(Y) > 1
for y in Y:
    assert all(20*mdist(a*y) <= q for a,_ in keys.values())

D = {x-y for x,y in product(Y,repeat=2)}
tight = tuple(sum(a*b for a,b in zip(u,c)) for c in product(range(L//2),repeat=r))
for d in D:
    assert all(20*mdist(a*d) <= q for a in tight)
print(f"PASS: {len(keys)} primitive keys, {len(fold)} exact length-two lifts, {len(Y)} true polar points")
