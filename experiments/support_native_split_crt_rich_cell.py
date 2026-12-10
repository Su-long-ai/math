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

# For the stronger fixture, factor the two entire normalized lags via their
# short linear/quadratic factorization. Each factor here is <2^64.
MR64 = (2, 325, 9375, 28178, 450775, 9780504, 1795265022)


def is_prime64(n):
    assert 0 < n < 2**64
    if n == 1:
        return False
    for p in (2, 3, 5, 7, 11, 13, 17):
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for b in MR64:
        if b % n == 0:
            continue
        x = pow(b, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x*x % n
            if x == n - 1:
                break
        else:
            return False
    return True


def factors64(n):
    if n == 1:
        return []
    if is_prime64(n):
        return [n]
    if n % 2 == 0:
        return [2] + factors64(n//2)
    if n % 3 == 0:
        return [3] + factors64(n//3)
    for c in range(1, 100):
        x = y = 2
        for _ in range(200000):
            x = (x*x+c) % n
            y = (y*y+c) % n
            y = (y*y+c) % n
            g = gcd(x-y, n)
            if 1 < g < n:
                return factors64(g) + factors64(n//g)
            if g == n:
                break
    raise AssertionError(f"deterministic rho search exhausted at {n}")


def check_full_lags(u, w):
    from collections import Counter
    v = -2*w + 1
    a, d = 36*w*w - 28*w + 6, 3*w*w + 7*w - 3
    b0, b1 = 30*w*w - 20*w + 4, 27*w*w - 25*w + 5
    b, bp = u**4*b0, u**4*b1
    t, tp = b**3 - (u**4*a)**3, bp**3 - (u**4*a)**3
    c = bp**3 - b**3
    assert t and tp and c and tp == t + c
    ls = (8, w-v, -v-w, v*v-v*w+w*w, 19*v*v-11*v*w+19*w*w)
    rs = (v*v+v*w+7*w*w, 7*v*v+v*w+w*w, 13*v*v-23*v*w+13*w*w)
    assert prod(ls)*u**12 == -t and prod(rs)*u**12 == -tp
    qstar, full_odd = [], []
    for terms, integer_lag in ((ls, t), (rs, tp)):
        ff = Counter(p for x in terms for p in factors64(x))
        assert prod(p**e for p, e in ff.items()) == prod(terms)
        q = prod(p for p, e in ff.items() if e == 1 and gcd(p, 6*a*d*b*bp*c) == 1)
        qstar.append(q)
        # u is a power of two, so the exact native odd support away from c
        # is read from this normalized factorization; c itself is even.
        assert c % 2 == 0
        full_odd.append(prod(p for p, e in ff.items() if e % 2 and c % p))
        assert integer_lag % q == 0 and gcd(abs(integer_lag)//q, q) == 1
    q1, q2 = qstar
    assert gcd(q1, q2) == 1 and all(f % q == 0 for f, q in zip(full_odd, qstar))
    n0 = 8*u*u*w
    ambient = n0*n0
    assert -2*ambient**3 <= t <= 2*ambient**3
    lap = q1*q2
    assert lap > 4*ambient**3
    assert (t + 2*ambient**3)//lap + (2*ambient**3 - t)//lap == 0

    eligible = [
        tri for h in range((u+19)//20, u//10+1)
        if gcd(prod(tri := mahler(u, h)), lap) == 1
    ]
    used, shores = {b, bp}, []
    for scale in (a, d):
        side = []
        for rs in eligible:
            raw = tuple(scale*x for x in rs)
            if not (set(raw) & used):
                used.update(raw)
                side.append(raw)
        shores.append(side)
    left, right = shores
    assert min(len(left), len(right)) >= max(3, u//64)
    assert min(used) > 0 and max(used) <= ambient
    assert all(gcd(3*x*x, lap) == 1 for x in used)
    for side in shores:
        for q in (q1, q2, *full_odd):
            for i in range(3):
                assert len({r[i] % q for r in side}) == len(side)
    for x, y, z in left:
        for xp, yp, zp in right:
            assert len({b,bp,x,y,z,xp,yp,zp}) == 8
            assert b**3+x**3-y**3-z**3 == t
            assert bp**3+x**3-y**3-z**3 == tp
            assert bp**3+xp**3-yp**3-zp**3 == -t
    print(f"U={u} w={w}; exact full-range CRT singleton, rectangle "
          f"{len(left)}x{len(right)}; q1*q2/(4*M**3)>={lap//(4*ambient**3)}")


for u, w in (*FIXTURES[:3], (1024, 104857601)):
    check_full_lags(u, w)

# Independent finite residue certificate for the full-proper-pivot refinement.
def exact_profile():
    from itertools import combinations_with_replacement
    modulus, w, h, j = 10007, 11, 17, 31
    assert small_factor(modulus) == {modulus: 1}
    a, d = 36*w*w - 28*w + 6, 3*w*w + 7*w - 3
    b, c = 30*w*w - 20*w + 4, 27*w*w - 25*w + 5
    # Use the polynomial residues for U=1; these are not physical Mahler sizes.
    raw_h = (3*h + 9*h**4, 9*h**4, 1 + 9*h**3)
    raw_j = (3*j + 9*j**4, 9*j**4, 1 + 9*j**3)
    values = [0] + [(a*x)**3 % modulus for x in raw_h]
    values += [(d*x)**3 % modulus for x in raw_j]
    values += [b**3 % modulus, c**3 % modulus]
    assert len(set(values)) == 9
    assert (b**3-a**3) % modulus and (c**3-a**3) % modulus
    ok = []
    positive = list(combinations_with_replacement(range(7), 2))
    negative = list(combinations_with_replacement(range(7), 4))
    for ii in positive:
        for jj in negative:
            if (values[7] + values[8] + sum(values[i] for i in ii)
                    - sum(values[i] for i in jj)) % modulus == 0:
                ok.append((ii, jj))
    assert ok == [((1, 4), (2, 3, 5, 6))]
    print(f"{len(positive)*len(negative)} signed auxiliary profiles; exactly 1 proper type")


exact_profile()

# On the odd parameter progression the true 2-adic congruence already singles
# out each first/second join; the remaining score equality singles out the third.
for u in (64, 128, 256, 512):
    hh = list(range(1, u//10 + 1, 2))
    tri = {h: mahler(u, h) for h in hh}
    assert len({(p**3) % u**3 for _, p, _ in tri.values()}) == len(hh)
    diagonal = [
        (i, j, k) for i in hh for j in hh for k in hh
        if tri[i][0]**3 - tri[j][1]**3 - tri[k][2]**3 == -u**12
    ]
    assert diagonal == [(i, i, i) for i in hh]
print("odd-parameter Mahler rigidity checked on four full true triple stocks")

def unfiltered_residue_profile():
    from itertools import combinations_with_replacement
    modulus, w, h, j = 10007, 114, 240, 308
    a, d = 36*w*w - 28*w + 6, 3*w*w + 7*w - 3
    b, c = 30*w*w - 20*w + 4, 27*w*w - 25*w + 5
    raw_h = (3*h + 9*h**4, 9*h**4, 1 + 9*h**3)
    raw_j = (3*j + 9*j**4, 9*j**4, 1 + 9*j**3)
    vals = [0] + [(a*x)**3 % modulus for x in raw_h]
    vals += [(d*x)**3 % modulus for x in raw_j] + [b**3 % modulus, c**3 % modulus]
    assert len(set(vals)) == 9
    assert a**3 % modulus not in vals and d**3 % modulus not in vals
    target, targetp = (b**3-a**3) % modulus, (c**3-a**3) % modulus
    assert target and targetp
    assert all((x-y) % modulus not in (target,targetp) for x in vals for y in vals)
    pos = list(combinations_with_replacement(range(9), 2))
    neg = list(combinations_with_replacement(range(9), 4))
    ok = {(ii,jj) for ii in pos for jj in neg if
          (vals[7]+vals[8]+sum(vals[i] for i in ii)-sum(vals[i] for i in jj)) % modulus == 0}
    diagonals = {(ii, tuple(sorted((*ii,7,8)))) for ii in pos}
    assert ok == diagonals | {((1,4),(2,3,5,6))}
    print(f"{len(pos)*len(neg)} unfiltered profiles; 1 proper type and "
          f"{len(diagonals)} repeated types, all repeated types excluded at the target lag")


unfiltered_residue_profile()
