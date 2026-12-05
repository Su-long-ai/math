"""Exact, non-asymptotic genuine-companion CRT. No synthetic shifts or independent rows."""
from itertools import combinations
from math import gcd, prod
f = lambda z: z**3 + z
X = (55, 56, 71)
Y = [(13, 23, 24, 27, 29), (10, 12, 18, 19, 26)]
S = f(X[0]) + f(X[1]) - f(X[2])
assert S == -15880
assert all(sum(map(f, y[:3])) - sum(map(f, y[3:])) == S for y in Y)
A = set(X).union(*Y)
a = sum(Y, ())
assert len(A) == 13 and len(set(a)) == 10
def kernel(v):
    v = abs(v)
    assert v
    j = 2
    while j*j <= v:
        while v%(j*j) == 0:
            v //= j*j
        j += 1
    return v
def congruence_union(pairs):
    u, m = 0, 1
    for r, d in pairs:
        if d == 1:
            continue
        assert gcd(d, m) == 1
        u += m * (((r-u) * pow(m, -1, d))%d)
        m *= d
    return u%m, m
D = [prod(abs(v-w) for w in a if v != w) for v in a]
out = []
for x in X:
    q = [kernel(x-v)//gcd(kernel(x-v), b) for v,b in zip(a,D)]
    assert all(gcd(r,s)==1 for r,s in combinations(q,2))
    assert all((x-v)%r == 0 for v,r in zip(a,q))
    rec, m = congruence_union(zip(a,q))
    assert rec == x and m > 2*max(A)
    out.append(m)
assert out == [92970085, 100813715, 1301240745805]
print("true signed level", S, "; roots read back", X, "; private packet products", out)
# Some small fixture packets are 1. This test checks the exact arithmetic, not
# the asymptotic scarcity theorem's lower bound on every individually retained port.
