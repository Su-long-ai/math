#!/usr/bin/env python3
"""Exact one-prime difference-colored component at p=101."""

from collections import Counter

P = 101
S = 1
INV3 = pow(3, -1, P-1)


def cbrt(a):
    return pow(a % P, INV3, P)


vertices = []
for X in range(P):
    x = cbrt(X)
    w = cbrt(S-X)
    assert (x**3+w**3) % P == S
    vertices.append((X, x, w))


bad = Counter()
good = []
by_r = Counter()

for X, x, w in vertices:
    for Y, y, z in vertices:
        # Four distinct root residues are required.
        if len({x,y,z,w}) < 4:
            bad["shared"] += 1
            continue

        h = (x-y-z+w) % P
        q = (x*x-y*y-z*z+w*w) % P
        R = ((x-y)*(x-z)*(w-y)*(w-z)) % P

        d1, d2 = (x-y) % P, (z-w) % P
        s1, s2 = (x+y) % P, (z+w) % P
        v1, v2 = (x*x-y*y) % P, (z*z-w*w) % P
        Delta = (d1*v2-d2*v1) % P

        assert (x**3-y**3-z**3+w**3) % P == 0

        if h == 0:
            bad["h0"] += 1
            continue
        if q == 0:
            bad["q0"] += 1
            continue
        if R == 0:
            bad["R0"] += 1
            continue
        if Delta == 0:
            bad["D0"] += 1
            continue

        mu = ((s1-s2) * pow(h, -1, P)) % P
        if (1+3*mu*mu) % P == 0:
            bad["exceptional"] += 1
            continue

        r1 = (x**3-y**3) % P
        r2 = (z**3-w**3) % P
        assert r1 == r2 == (X-Y) % P
        assert r1 != 0

        good.append((X,Y,r1))
        by_r[r1] += 1


assert bad == Counter({"shared": 401, "D0": 100, "q0": 80})
assert len(good) == 9620
assert len(by_r) == 100
assert set(by_r) == set(range(1,P))
assert min(by_r.values()) == 92
assert max(by_r.values()) == 98

# Every color is a matching: X-Y=r determines Y from X.
for r in by_r:
    seen_X = set()
    seen_Y = set()
    for X,Y,rr in good:
        if rr != r:
            continue
        assert X not in seen_X
        assert Y not in seen_Y
        seen_X.add(X)
        seen_Y.add(Y)

# Exact additive energy of F_p^*.
RSET = set(range(1,P))
sum_counts = Counter((a+b) % P for a in RSET for b in RSET)
E_add = sum(v*v for v in sum_counts.values())
assert E_add == 990100

prod_counts = Counter((a*b) % P for a in RSET for b in RSET)
E_mult = sum(v*v for v in prod_counts.values())
assert E_mult == 1_000_000

# Critical-height positive integer lift: n=p and M~p^2.
A = [P + (P+1)*a for a in range(P)]
assert len(A) == len(set(A)) == P
assert all(A[a] % P == a for a in range(P))
assert max(A) == P*P + P - 1

print("PASS")
print("bad:", dict(bad))
print("generic edges:", len(good))
print("r support:", len(by_r), "min/max row:", min(by_r.values()), max(by_r.values()))
print("additive energy:", E_add)
print("multiplicative energy:", E_mult)
print("integer lift n,M:", len(A), max(A))
