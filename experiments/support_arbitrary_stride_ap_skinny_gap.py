#!/usr/bin/env python3
"""Exact local congruence and real pure-cube fixture checks (not an asymptotic test)."""

from collections import defaultdict
from itertools import product
from math import gcd


def factors(s):
    out = []
    p = 2
    while p * p <= s:
        k = 0
        while s % p == 0:
            s //= p
            k += 1
        if k:
            out.append((p, k))
        p += 1
    if s > 1:
        out.append((s, 1))
    return out


def derivative_and_score_pitch():
    content_checks = 0
    residue_checks = 0
    cases = [(a, b, c) for a, b, c in product(range(-4, 5), repeat=3)
             if a and gcd(gcd(a, b), c) == 1]
    # Include polynomially drifting primitive representatives and content 6.
    cases += [(2, 3, 6), (10007 * 10009, 2 * 10037, 10007), (31**3, 31**2, 2)]
    moduli = sorted({s for s in range(2, 110)} | {128, 243, 256, 315, 360, 625, 729})
    for a, b, c in cases:
        cont = gcd(gcd(3 * a, 2 * b), c)
        assert 6 % cont == 0
        content_checks += 1
        for s in moduli:
            fs = factors(s)
            derivative_pitch = 1
            for p, k in factors(s // gcd(s, cont)):
                derivative_pitch *= p ** ((k + 1) // 2)
            assert derivative_pitch**2 >= s // gcd(s, cont)
            roots = {x % derivative_pitch for x in range(s)
                     if (3 * a * x * x + 2 * b * x + c) % s == 0}
            assert len(roots) <= 2 ** len(factors(s // gcd(s, cont)))

            groups = defaultdict(set)
            bound_by_e = {}
            for x in range(s):
                e = gcd(s, 3 * a * x * x + 2 * b * x + c)
                groups[((a * x + b) * x * x + c * x) % s, e].add(x % (s // e))
                if e not in bound_by_e:
                    bound = 1
                    for p, k in fs:
                        r, er = 0, e
                        while er % p == 0:
                            er //= p
                            r += 1
                            assert r <= k
                        bound *= 3 if r == 0 else p ** (2 * r)
                    bound_by_e[e] = bound
            for (_, e), roots in groups.items():
                assert len(roots) <= bound_by_e[e]
                residue_checks += 1
    print(f"primitive derivative content cases={content_checks}; exact score residue groups={residue_checks}")


def square_stride_fixture():
    # Distinct verified primes in the ranges used in the proof.
    L, A, B = 1000, 1009, 2003
    assert factors(A) == [(A, 1)] and factors(B) == [(B, 1)]
    rs = [r for r in range(10 * L, 10 * L + 11) if gcd(r, A * B) == 1]
    step, u = 6 * A * A * B * B, 2 * (A**6 - B**6)
    residues, root_sets = [], []
    for r in rs:
        x, y, z, w = B * r + A * A, B * r - A * A, A * r + B * B, A * r - B * B
        a, c = x**3 - y**3, z**3 - w**3
        assert a == step * r * r + 2 * A**6
        assert c == step * r * r + 2 * B**6
        assert a - c == u != 0
        assert all(v > 0 and gcd(step, 3 * v * v) <= 6 for v in (x, y, z, w))
        root_sets.append((x, y, z, w))
        residues.append((a, c))
    assert len(set(sum(root_sets, ()))) == 4 * len(rs)
    assert gcd(u, step) <= 6
    for i, j in product(range(len(rs)), repeat=2):
        if i != j:
            a, c = residues[i]
            b, d = residues[j]
            assert a - b == c - d == step * (rs[i] ** 2 - rs[j] ** 2) != 0
    print(f"true macro AP fixture: {len(rs)} four-root records, {len(rs) * (len(rs) - 1)} genuine eight-distinct rectangles")


def rank_two_fixture():
    U, V, R, S = 289, 78, 2809, 2808
    C = U**3 - V**3
    assert C == R**3 - S**3 and 318**2 * U * V == 17**2 * R * S
    L, N = 1000000007, 100
    # L is prime 2 mod 3 in this fixture; simple trial division is cheap.
    assert factors(L) == [(L, 1)] and L % 3 == 2
    h = L // (100 * N)
    D, E = 318 * L, 17 * L
    base_x, base_y, base_z, base_w = D * V**2, D * U**2, E * S**2, E * R**2
    base_a, base_c = base_x**3 - base_y**3, base_z**3 - base_w**3
    u = base_a - base_c
    u0 = u // L**3
    assert u != 0 and u == u0 * L**3 and gcd(h, L) == 1
    K = 3 * 318**2 * U * V
    first, second = C * h**3, -K * C * L**2 * h
    # On [0,N^3] x [0,N] the two axes are proper: |second|/gcd is
    # greater than N^3, so no nonzero coordinate difference can vanish.
    assert abs(second) // gcd(first, second) > N**3
    roots, scores = [], []
    for i in range(1, N + 1):
        r = h * i
        x, y, z, w = base_x + U*r, base_y + V*r, base_z + R*r, base_w + S*r
        a, c = x**3-y**3, z**3-w**3
        assert a == base_a + first*i**3 + second*i and a-c == u
        roots += [x, y, z, w]
        scores.append(a)
    assert len(set(roots)) == 4 * N and min(roots) > 0
    for i in range(N):
        for j in range(i):
            assert (scores[i] - scores[j]) % L != 0
            assert u0 % gcd(scores[i] - scores[j], u) == 0
    print(f"true proper two-axis fixture: {N} four-root records, {N*(N-1)} primitive recuts up to fixed content")


if __name__ == "__main__":
    derivative_and_score_pitch()
    square_stride_fixture()
    rank_two_fixture()
