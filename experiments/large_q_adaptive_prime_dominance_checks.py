"""Exact bookkeeping at distinct true primes and local alias groups."""

from collections import Counter
from itertools import product
from random import Random

# A small genuine p-row pair, with q-dependent deterministic positive trims.
A = tuple(range(1, 145))
p, i, j = 3, 1, 2
i_pool = [x for x in A if x%p == i]
j_pool = [x for x in A if x%p == j]
qs = (5, 7, 11, 13, 17, 19, 23, 29, 31)
bs = []
for q in qs:
    g = Counter()
    for x,y in product(i_pool,j_pool):
        if (x+3*y)%(q+1)==0:
            continue
        if (x-y)%q == 0:
            score = x**3-y**3
            assert score and score%q==0
            g[score] += 1
    b = Counter()
    for u,v in product(g,g):
        b[u-v] += g[u]*g[v]
    assert all(d%q==0 for d in b)
    bs.append(b)

B = sum(bs,Counter())
E = sum(sum(a*a for a in b.values()) for b in bs)
Z = B[0]**2
# All terms with two different prime labels occur at actual
# nonzero common divisors of the *same* score defect.
natives = [sum(bool(b[d]) for b in bs) for d in B if d]
K = max(natives)
assert K < len(qs)
assert sum(a*a for d,a in B.items() if d) <= K*(E-sum(b[0]**2 for b in bs))
assert sum(a*a for a in B.values()) <= K*E+Z

rng = Random(45)
for _ in range(1000):
    weights = [rng.randrange(200) for q in qs]
    allowed = [x for x in weights if rng.randrange(2)]
    order = sorted(allowed, reverse=True)
    for J in range(1,len(qs)+1):
        assert J*sum(x*x for x in order[J:]) <= sum(weights)**2
    if allowed:
        assert sum(x*x for x in allowed) <= max(allowed)*sum(weights)

# Gaussian integer local aliases: the group-3 bound is exact.
for q in qs:
    for _ in range(500):
        xy = [(rng.randrange(-12,13),rng.randrange(-12,13)) for _ in range(q)]
        nn = [x*x+y*y for x,y in xy]
        re = sum(n*x for (x,y),n in zip(xy,nn))
        im = sum(n*y for (x,y),n in zip(xy,nn))
        assert re*re+im*im <= sum(nn)*sum(n*n for n in nn)

print("PASS: actual prime-defect overlap, adaptive top list, and cubic group Cauchy")
