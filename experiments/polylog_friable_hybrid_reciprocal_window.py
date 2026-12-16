"""Finite hybrid reciprocal and true-window checks, not a power fit."""
from bisect import bisect_left, bisect_right
from cmath import exp
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from math import gcd, log, pi, prod, sin


def smooth(n):
    assert n > 0
    for p in [2, 3, 5, 7, 11, 13]:
        while n % p == 0:
            n //= p
    return n == 1


def moments(lo, hi, k, W):
    stock = list(range(lo, hi))
    bank = [11, 13, 17, 19]
    A = {q: 1 + q % 3 for q in stock}
    a = {q: A[q] * exp(1j * q * q) for q in stock}
    rows = []
    B = Counter()
    for word in product(stock, repeat=k):
        n = prod(word)
        s = sum(F(1, q) for q in word)
        weight = prod(A[q] for q in word)
        rows.append((n, s, weight, prod(a[q] for q in word), sorted(word)))
        B[n] += weight
    L = max(sum(0 <= log(m / n) <= 2 / W for m in B) for n in B)
    neighbours = sum(B[n] * B[m] for n in B for m in B
                     if abs(log(n / m)) <= 1 / W)
    assert neighbours <= L * sum(w * w for w in B.values())
    exact = strict = nonzero = near = 0
    envelopes = Counter()
    hybrid = Counter()
    for n, s, w, c, word in rows:
        for m, v, z, d, other in rows:
            if v == s:
                exact += w * z
                strict += word != other
            xi = abs(log(n / m))
            if xi > 1 / W:
                continue
            near += w * z
            delta = s - v
            for r in bank:
                if n * m % r == 0:
                    continue
                assert delta.denominator % r
                if delta.numerator % r:
                    continue
                rs = sum(pow(q, -1, r) for q in word)
                rv = sum(pow(q, -1, r) for q in other)
                assert (rs - rv) % r == 0
                if delta:
                    nonzero += w * z
                    assert delta.numerator != 0
                envelopes[r] += w * z
                hybrid[r] += c * d.conjugate() * (1 - W * xi)
    assert near == neighbours and strict > 0 and nonzero > 0
    assert sum(envelopes.values()) <= exact * len(bank) + nonzero
    # Check a finite piece of the nonnegative sinc^2 integral against
    # its exact triangular-kernel expansion (numerical quadrature only).
    for r in bank:
        assert abs(hybrid[r].imag) < 1e-5
        assert -1e-5 <= hybrid[r].real <= envelopes[r] + 1e-5
        terms = [(log(q / lo), pow(q, -1, r), a[q]) for q in stock if q % r]
        sample = 0
        N = 160
        dt = 4 * W / N
        for i in range(N):
            tau = (i + .5) * dt - 2 * W
            u = tau / (2 * W)
            K = (sin(u) / u) ** 2 / (2 * pi * W)
            for c in range(r):
                value = sum(w * exp(1j * (tau * v + 2 * pi * c * qinv / r))
                            for v, qinv, w in terms)
                sample += abs(value) ** (2 * k) * K * dt / r
        assert sample < hybrid[r].real * 1.001
    return len(rows) ** 2, strict, L


def window():
    ds = [d for d in range(512, 1024) if smooth(d)]
    ts = [d * j for d in ds for j in [3, 4, 5]]
    Q, H = 8, 5
    scores = sorted((q * t, q, t) for q in range(Q, 2 * Q) for t in ts)
    values = [s for s, q, t in scores]
    reduced = {}
    recovered = defaultdict(set)
    unequal = 0
    for n, q, t in scores:
        for m, v, u in scores[bisect_left(values, n-H):bisect_right(values, n+H)]:
            if m == n:
                continue
            unequal += 1
            g = gcd(q, v)
            assert 0 < g <= H and (n - m) % g == 0
            ratio = (v // g, q // g)
            assert reduced.setdefault((t, u), ratio) == ratio
            key = g, t, q // g, (n - m) // g
            position = key[2] * key[1] - key[3]
            assert position == (v // g) * u
            recovered[key].add((v, u))
    assert unequal and len(reduced)
    roots = [n for n in range(1, values[-1] + H + 2) if smooth(n)]
    gaps = Counter(x - y for i, x in enumerate(roots) for y in roots[:i])
    counts = Counter()
    phase_tests = 0
    for r in [11, 13, 17, 19]:
        for n, q, t in scores:
            if n % r == 0:
                continue
            for h in range(n - H, n + H + 1):
                if not gaps[h] or not h % r:
                    continue
                v = (h * pow(t, -1, r) * pow(q, -1, r) - 1) % r
                assert (v == 0) == (h == n)
                target = r * int(h == n) - 1
                assert abs(sum(exp(2j * pi * c * v / r)
                               for c in range(1, r)) - target) < 1e-9
                counts[h == n] += gaps[h]
                phase_tests += 1
        # Separate adaptive maximizing twists and all common units.
        values_r = {}
        k = 6
        for c in range(1, r):
            values_r[c] = max(abs(sum(
                exp(1j * (q ** 2 + tau * log(q / Q)
                          + 2 * pi * c * pow(q, -1, r) / r))
                for q in range(Q, 2 * Q) if q % r)) for tau in range(-30, 31))
        nz = Counter(t % r for t in ts if t % r)
        bound = (sum(nz.values()) ** (2 * k - 2) * sum(n * n for n in nz.values())
                 * sum(v ** (2 * k) for v in values_r.values()))
        for B in range(1, r):
            lhs = sum(values_r[B * pow(t, -1, r) % r] for t in ts if t % r)
            assert lhs ** (2 * k) <= bound * (1 + 1e-9)
    assert counts[True] and counts[False]
    return len(scores), unequal, len(recovered), phase_tests, dict(counts)


def exponents():
    sigma, rho = F('.005'), F('.28')
    margins = []
    # All extrema of these affine expressions occur at the vertices.
    for nu in [F('.62'), F('.754')]:
        for theta, b in [(F('.24'), 0), (1 - nu, 0),
                         (F('.24'), F('.76') - nu)]:
            u = nu / 3 + F(b) / 2
            assert u < F('.277') < rho
            assert sigma + theta < nu + b and sigma < rho
            e = F('.7496') - F('.334') * nu
            margins.extend([e - (F(1, 2) + sigma / 6 + (theta + u) / 2 - rho),
                            e - (F(1, 2) + 2 * sigma / 3 + u - rho)])
            assert theta * 6 > 1 + rho
    assert F('.256') * 5 == F('.32') * 4 == 1 + rho
    assert min(margins) > F('.019')
    return min(margins)


if __name__ == "__main__":
    print("product pairs, strict reciprocal equalities, log stock:",
          moments(6, 16, 2, 4), moments(8, 18, 3, 9))
    print("scores, unequal, recovered keys, primitive tests, pair counts:", window())
    print("minimum exponent margin:", exponents())
