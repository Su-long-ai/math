#!/usr/bin/env python3
"""Exact finite certificates for A08 generic first-prime marked obstruction."""

from itertools import combinations
from math import gcd, isqrt

Q = 241842532656270

RESULTANTS = (
    -3367,
    -39296,
    121287311,
    242260254,
    121287311,
    -21370284,
    28413949623628426,
    -320879302,
    301624924287165696,
)


def prime(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    for d in range(3, isqrt(n) + 1, 2):
        if n % d == 0:
            return False
    return True


def T(m):
    return 3367 + 35929 * m**3


def bad_values(m):
    E = (13 + 31*m)**2 + 3*(17 - 35*m)**2
    return (
        m,
        m - 1,
        15 - 2*m,
        15 - 33*m,
        2 - 33*m,
        13 + 31*m,
        221 + 1085*m*m,
        35*m - 17,
        E,
    )


def crt_lift(p: int):
    assert p % 3 == 2 and prime(p)
    assert gcd(p, Q * 3367 * 35929) == 1
    assert all(R % p for R in RESULTANTS)

    rhs = (-3367 * pow(35929, -1, p)) % p
    inv3 = pow(3, -1, p - 1)
    u = pow(rhs, inv3, p)
    assert T(u) % p == 0

    k = ((u - 1) * pow(Q, -1, p)) % p
    m = 1 + Q * k
    if m <= 15:
        m += Q * p
    assert m % Q == 1
    assert m % p == u
    assert T(m) % p == 0
    return u, m


def block_data(block):
    x, y, z, w = block
    t = x**3 - y**3 - z**3 + w**3
    h = x - y - z + w
    q = x*x - y*y - z*z + w*w
    R = (x-y) * (x-z) * (w-y) * (w-z)
    gaps = (x-y, x-z, w-y, w-z)
    return t, h, q, R, gaps


def audit(p: int):
    u, m = crt_lift(p)
    assert all(v % p for v in bad_values(m))

    b1 = (15, 2, 2*m, 33*m)
    b2 = (16, 9, 15*m, 34*m)
    t1, h1, q1, R1, g1 = block_data(b1)
    t2, h2, q2, R2, g2 = block_data(b2)
    assert t1 == t2 == T(m)

    # Previous separated-resultant obstruction still holds.
    assert gcd(abs(R1), abs(R2)) == m
    assert min(abs(R1), abs(R2)) // m >= 12896*m*m
    assert abs(R1 - R2) > 41232*m**3
    assert all(R2 % g for g in g1)
    assert all(R1 % g for g in g2)

    pos = (15, 33*m, 9, 15*m)
    neg = (2, 2*m, 16, 34*m)
    assert len(set(pos + neg)) == 8
    assert sum(x**3 for x in pos) == sum(y**3 for y in neg)
    assert sum(pos) != sum(neg)
    for a in combinations(pos, 2):
        for b in combinations(neg, 2):
            assert sum(a) != sum(b)
            assert sum(x*x for x in a) != sum(y*y for y in b)
    triple = (15*m)**3 + 15**3 + 9**3
    assert (15*m)**3 < triple < (15*m + 1)**3

    # Current first-prime secant interface for B1.
    x, y, z, w = b1
    residues = [a % p for a in b1]
    assert len(set(residues)) == 4

    # Since p == 2 mod 3, cube is injective on F_p.
    cubes = [pow(a % p, 3, p) for a in b1]
    assert len(set(cubes)) == 4

    d1, s1 = x-y, x+y
    d2, s2 = z-w, z+w
    v1, v2 = x*x-y*y, z*z-w*w
    omega1 = x**3-y**3
    omega2 = z**3-w**3
    r = omega1 % p
    assert r != 0
    assert omega2 % p == r
    assert t1 % p == 0

    Delta = d1*v2 - d2*v1
    assert Delta == d1*d2*(s2-s1)
    assert h1 % p and q1 % p and R1 % p and Delta % p

    def F(d, s):
        return (d**3 + 3*d*s*s - 4*r) % p

    assert F(d1, s1) == 0
    assert F(d2, s2) == 0
    assert (d1 % p, s1 % p) != (d2 % p, s2 % p)

    mu = ((s1-s2) * pow(h1, -1, p)) % p
    assert (1 + 3*mu*mu) % p != 0

    return p, u, m, h1 % p, q1 % p, R1 % p, Delta % p, mu


rows = []
for p in range(101, 400):
    if not prime(p) or p % 3 != 2:
        continue
    if gcd(p, Q * 3367 * 35929) != 1:
        continue
    if any(R % p == 0 for R in RESULTANTS):
        continue
    rows.append(audit(p))
    if len(rows) == 20:
        break

assert len(rows) == 20
assert rows[0][0] == 101
assert rows[0][1] == 54
assert rows[0][2] == 9915543838907071
assert rows[0][3:] == (71, 54, 54, 41, 86)

print("PASS", len(rows), "generic first-prime certificates")
for row in rows[:5]:
    print(row)
