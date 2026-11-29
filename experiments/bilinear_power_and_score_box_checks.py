#!/usr/bin/env python3
"""Finite checks for the weighted sieve and extraction, not asymptotic tests."""
import cmath
import itertools
import math
import random
from collections import Counter


def e(a, p):
    return cmath.exp(2j * math.pi * (a % p) / p)


def legendre(x, p):
    w = pow(x % p, (p - 1) // 2, p)
    return -1 if w == p - 1 else w


def check_cubic_detectors():
    total = 0
    for p in (5, 7, 11, 13, 17, 19, 23, 31, 53, 71):
        for d in range(1, p):
            nu = Counter((z**3 + d*z) % p for z in range(p))
            conic = [(a, b) for a, b in itertools.product(range(p), repeat=2)
                     if (a*a + a*b + b*b + d) % p == 0]
            for u in range(p):
                conic_lifts = sum((a**3+d*a) % p == u for a, _ in conic)
                overlap = sum(a == b and (a**3+d*a) % p == u for a, b in conic)
                assert nu[u]**2 == nu[u] + conic_lifts - overlap
            K = [-nu[u]**2 + 4*nu[u] - 2 for u in range(p)]
            assert all(K[u] >= 1 for u in nu)
            assert abs(sum(K)) <= 4
            assert max(abs(sum(K[u]*e(a*u, p) for u in range(p)))
                       for a in range(p)) <= 10*math.sqrt(p) + 1e-7
            total += 1
    return total


def check_product_character_with_varying_labels():
    total = 0
    rng = random.Random(351111)
    for p, q in ((5, 13), (17, 29), (13, 37)):
        m = p*q
        for _ in range(10):
            left = [(rng.randint(-100, 100), rng.randrange(1, 100), rng.randrange(1, 9))
                    for _ in range(40)]
            right = [(rng.randint(-100, 100), rng.randrange(1, 100), rng.randrange(1, 9))
                     for _ in range(45)]
            shift = rng.randrange(-20, 20)
            char = [legendre(t, p)*legendre(t, q) for t in range(m)]
            mass_a, mass_b = Counter(), Counter()
            twist_a, twist_b = Counter(), Counter()
            for x, label, weight in left:
                mass_a[x % m] += weight
                twist_a[x % m] += weight*char[label % m]
            for y, label, weight in right:
                mass_b[y % m] += weight
                twist_b[y % m] += weight*char[label % m]
            s_direct = sum(w*v*char[(x+y+shift) % m]*char[(dx*dy) % m]
                           for x, dx, w in left for y, dy, v in right)
            s_grouped = sum(w*v*char[(r+s+shift) % m]
                            for r, w in twist_a.items() for s, v in twist_b.items())
            assert s_direct == s_grouped
            assert s_direct**2 <= m*sum(w*w for w in mass_a.values())*sum(v*v for v in mass_b.values())
            total += 1
    return total


def check_box_jensen():
    rng = random.Random(1929)
    total = 0
    for dims in [(3, 3, 3), (4, 3, 2), (2, 4, 4)]:
        space = list(itertools.product(*(range(d) for d in dims)))
        N = math.prod(dims)
        for r, s, k in [(2, 2, 2), (2, 3, 2), (2, 2, 3)]:
            tuples = [list(itertools.product(range(d), repeat=c))
                      for d, c in zip(dims, (r, s, k))]
            baseline = dims[0]**r*dims[1]**s*dims[2]**k
            p = r*s*k
            for _ in range(12):
                edges = {v for v in space if rng.random() < 0.56}
                boxes = sum(all(cell in edges for cell in itertools.product(xs, ys, ts))
                            for xs, ys, ts in itertools.product(*tuples))
                assert boxes * N**p >= baseline * len(edges)**p
                total += 1
    return total


def check_two_coordinate_discriminant():
    total = 0
    for p in (11, 17, 23, 29, 41):
        K = [[legendre(3*h*(4*v-h**3), p) for v in range(p)] for h in range(p)]
        assert all(sum(row) == 0 for row in K)
        for b in range(1, p):
            transformed = [sum(K[h][v]*e(b*v, p) for v in range(p)) for h in range(p)]
            for a in range(p):
                f = sum(transformed[h]*e(a*h, p) for h in range(p))
                assert abs(f) <= 6*p + 1e-7
                total += 1
    return total


if __name__ == "__main__":
    print("cubic detector/conic PASS:", check_cubic_detectors())
    print("varying separable character weights PASS:", check_product_character_with_varying_labels())
    print("score box Jensen PASS:", check_box_jensen())
    print("two-coordinate discriminant Fourier cap PASS:", check_two_coordinate_discriminant())
