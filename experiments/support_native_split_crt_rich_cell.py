#!/usr/bin/env python3
"""Original integer rectangle on both actual coprime lag marks; no external deps."""
from math import gcd, prod

BAD = (2, 3, 5, 7, 13)
FIXTURES = ((128, 2102100), (256, 16805880), (512, 134228640), (1024, 1073760870))


def small_factor(n):
    p, result = 2, {}
    while p * p <= n:
        if n % p == 0:
            result[p] = 0
            while n % p == 0:
                n //= p
                result[p] += 1
        p += 1
    if n > 1:
        result[n] = 1
    return result


def certify_prime_q2(k, w):
    # Q2-1 = 3w(3w-1), allowing an elementary full Lucas primality certificate.
    assert k - 1 == 3 * w * (3 * w - 1)
    factors = list(small_factor(3 * w).items()) + list(small_factor(3 * w - 1).items())
    assert prod(p**e for p, e in factors) == k - 1
    gens = [
        g for g in range(2, 1000)
        if pow(g, k - 1, k) == 1
        and all(gcd(pow(g, (k - 1) // p, k) - 1, k) == 1 for p, _ in factors)
    ]
    assert gens
    return min(gens)


def mahler(u, h):
    p, v, r = 9*h**4, u**4 + 9*u*h**3, 3*u**3*h + 9*h**4
    assert 0 < p < r < v and p**3 + v**3 - r**3 == u**12
    return r, p, v


def exercise(u, w):
    assert w % prod(BAD) == 0 and u & (u - 1) == 0
    a, d = 36*w*w - 28*w + 6, 3*w*w + 7*w - 3
    b0, b1 = 30*w*w - 20*w + 4, 27*w*w - 25*w + 5
    assert 0 < d < b1 < b0 < a
    assert a**3 + d**3 == b0**3 + b1**3
    b, bp = u**4*b0, u**4*b1
    t, tp = b**3 - (u**4*a)**3, bp**3 - (u**4*a)**3
    c = bp**3 - b**3
    assert t and tp and c and tp == t + c

    q1, q2 = (3*w - 1)*(w - 1), 9*w*w - 3*w + 1
    assert b0 - a == -2*q1 and b1 - a == -q2
    primes1 = list(small_factor(3*w - 1).items()) + list(small_factor(w - 1).items())
    assert len(set(p for p, _ in primes1)) == len(primes1)
    assert all(e == 1 for _, e in primes1) and prod(p for p, _ in primes1) == q1
    witness = certify_prime_q2(q2, w)
    assert gcd(q1, q2) == 1 and gcd(q1*q2, a*d*b*bp*c*prod(BAD)) == 1
    # Every constituent prime occurs with exact valuation one in the true selected
    # lag. Thus these physical divisors sit inside the FULL supplied odd kernels.
    for q, lag in ((q1, t), (q2, tp)):
        assert lag % q == 0 and gcd(abs(lag)//q, q) == 1

    n0 = 8*u*u*w
    ambient = n0*n0
    assert q1*q2 > ambient and min(q1, q2)**10 > n0**11
    eligible = [
        tri for h in range((u+19)//20, u//10+1)
        if gcd(prod(tri := mahler(u, h)), q1*q2) == 1
    ]
    # A small greedy construction of entirely private actual triples across shores.
    used, shores = {b, bp}, []
    for scale, candidates in ((a, eligible), (d, eligible[::-1])):
        chosen = []
        for raw in candidates:
            tri = tuple(scale*x for x in raw)
            if not (set(tri) & used):
                used.update(tri)
                chosen.append(tri)
        shores.append(chosen)
    left, right = shores
    assert min(len(left), len(right)) >= max(3, u//64)
    assert min(used) > 0 and max(used) <= ambient
    for side in shores:
        for modulus in (q1, q2, q1*q2):
            for coordinate in range(3):
                assert len({r[coordinate] % modulus for r in side}) == len(side)
        for raw in side:
            assert all(gcd(3*x*x, q1*q2) == 1 for x in raw)
    for x, y, z in left:
        for xp, yp, zp in right:
            assert len({b,bp,x,y,z,xp,yp,zp}) == 8
            assert b**3+x**3+bp**3+xp**3 == y**3+z**3+yp**3+zp**3
            assert b**3+x**3-y**3-z**3 == t
            assert bp**3+x**3-y**3-z**3 == tp
            assert bp**3+xp**3-yp**3-zp**3 == -t
    print(f"U={u} w={w} Q2 Lucas base={witness}; {len(eligible)} eligible;"
          f" rectangle {len(left)}x{len(right)}, physical Q>={q1*q2}")


for u, w in FIXTURES:
    exercise(u, w)
