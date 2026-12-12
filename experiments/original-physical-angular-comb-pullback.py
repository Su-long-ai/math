"""Finite exact inverse-branch, wrapping, and weighted quotient-norm receipts."""
from collections import Counter, defaultdict
from itertools import product

N, D, center = 120, 5, 30
Q, height = 3, 1
qs = (3, 5)
centers = set(range(0, N, N//D))
I0 = {(b+t) % N for b in centers for t in range(-height, height+1)}
I = {(a+center) % N for a in I0}
J = {(b+t) % N for b in centers for t in range(-2*Q*height, 2*Q*height+1)}
assert len(J) <= 2*Q*len(I)
for q in qs:
    assert {(q*(a-center)) % N for a in I} <= J
    weights = [(12*k**3-2*k+1) % 137 for k in range(q*N)]
    lhs = sum(weights[(q*center+a+j*N) % (q*N)] for a in J for j in range(q))
    rhs = sum(w for k, w in enumerate(weights) if (k-q*center) % N in J)
    assert lhs == rhs
assert len({(5*(a-center)) % N for a in I}) < len(I)

X = range(-11, 12)
f = {x: x**3+2*x*x-x for x in X}
r = Counter(f[x]-f[y] for x, y in product(X, repeat=2))
phase = [(1,0), (0,1), (-1,0), (0,-1)]
coeff = defaultdict(lambda: [0, 0])
unweighted = Counter()
for q in qs:
    for d, count in r.items():
        if not d or d % q:
            continue
        s, (a,b) = d//q, phase[d % 4]
        coeff[s][0] += count * a
        coeff[s][1] += count * b
        unweighted[s] += count
assert all(a*a + b*b <= unweighted[s]**2 for s, (a,b) in coeff.items())
assert sum(a*a+b*b for a,b in coeff.values()) <= sum(v*v for v in unweighted.values())
assert r[0] == sum(f[x] == f[y] for x,y in product(X, repeat=2))
print(f"PASS: exact inverse branches with noninjective comb dilation and {len(coeff)} marked weighted coefficients")
