"""Finite integer checks for the two-anchor separable polynomial cut."""

from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import gcd
from random import Random


def decompose(values, caps):
    """Recursively split fractional vertex candidates along their free axes."""
    free = [i for i, (x, cap) in enumerate(zip(values, caps)) if 0 < x < cap]
    if len(free) < 2:
        return {values: Fraction(1)}
    i, j = free[:2]
    plus = min(caps[i] - values[i], values[j])
    minus = min(values[i], caps[j] - values[j])
    ans = Counter()
    for step, weight in ((plus, minus / (plus + minus)), (-minus, plus / (plus + minus))):
        changed = list(values)
        changed[i] += step
        changed[j] -= step
        for endpoint, w in decompose(tuple(changed), caps).items():
            ans[endpoint] += weight * w
    return ans


def polytope_checks():
    rng = Random(220990)
    trials = 0
    for m in (6, 8):
        for _ in range(600):
            groups = rng.randint(2, m)
            parallel = tuple(rng.choice((False, True)) for _ in range(groups))
            caps = tuple(m - 2 if p else m for p in parallel)
            r = [Fraction(0)] * groups
            for _ in range(2 * m):
                j = rng.choice([i for i in range(groups) if r[i] < caps[i]])
                r[j] += Fraction(1, 2)
            weights = decompose(tuple(r), caps)
            assert sum(weights.values()) == 1
            assert all(w > 0 for w in weights.values())
            assert [sum(w * v[i] for v, w in weights.items()) for i in range(groups)] == r
            for v in weights:
                order = sorted((x, i) for i, x in enumerate(v) if x)
                if len(order) == 1:
                    [(value, at)] = order
                    assert value == m and not parallel[at]
                else:
                    assert len(order) == 2 and order[0][0] == 2
                    assert order[1][0] == m - 2 and parallel[order[1][1]]
            trials += 1
    return trials


def difference_convolution(vals, k):
    delta = Counter(a - b for a, b in product(vals, repeat=2))
    out = Counter({0: 1})
    for _ in range(k):
        nxt = Counter()
        for h, wh in out.items():
            for j, wj in delta.items():
                nxt[h + j] += wh * wj
        out = nxt
    return out


def vertex_shift_checks():
    a = [1, 2, 4, 7, 10]
    f = [x**3 - 2 * x for x in a]
    outlier = [x**2 - 9 * x for x in a]
    checks = 0
    for m, slope in product((6, 8), range(-5, 6)):
        fm = difference_convolution(f, (m - 2) // 2)
        for labels in (
            [2 * x**3 + x for x in a],
            [x**2 - 2 for x in a],
            [0] * len(a),
            [(slope + 1) * p + 24 for p in outlier],
        ):
            shifted = [q - slope * p for p, q in zip(outlier, labels)]
            if len(set(shifted)) == 1:
                continue
            lhs = rhs = 0
            for i, j in product(range(len(a)), repeat=2):
                t = outlier[i] - outlier[j]
                lhs += fm[-t] * (labels[i] - labels[j] - slope * t == 0)
                rhs += fm[-t] * (shifted[i] == shifted[j])
            assert lhs == rhs
            assert rhs <= 3 * len(a) * fm[0]
            checks += 1
    return checks


def exceptional_anchor_checks():
    a = range(1, 31)
    primary_coefficients = [0, -2, 0, 1, 0, -2, 0, 1]
    exceptional = []
    for u, v in product(a, repeat=2):
        q = [u * x for x in primary_coefficients]
        q[2] += (u - v) * (u - v - 1)
        if all(p_i * q[j] == p_j * q[i] for i, p_i in enumerate(primary_coefficients)
               for j, p_j in enumerate(primary_coefficients)):
            exceptional.append((u, v))
    assert exceptional == [(u, v) for u, v in product(a, repeat=2) if u - v in (0, 1)]
    return len(exceptional)


def norm_checks():
    rng = Random(934)
    trials = 0
    for _ in range(1500):
        a, b, c, d, e, f, s, t = (rng.randrange(-10, 11) for _ in range(8))
        if a == 0 or b * b == 4 * a * c:
            continue
        disc = b * b - 4 * a * c
        beta = 4 * a * e - 2 * b * d
        gamma = -4 * a * f - d * d
        actual = a * s * s + b * s * t + c * t * t + d * s + e * t - f
        u = 2 * disc * t - beta
        w = 2 * (2 * a * s + b * t + d)
        level = beta * beta + 4 * disc * gamma
        assert u * u - disc * w * w == level - 16 * a * disc * actual
        assert (u + beta) // (2 * disc) == t
        assert (w // 2 - b * t - d) // (2 * a) == s
        trials += 1
    return trials


def moving_modular_checks():
    rng = Random(75410)
    determinant_checks = tag_checks = 0
    for mod in (6, 8, 10, 12, 15, 18, 20, 27, 33, 35, 42, 63, 65, 77):
        for _ in range(20):
            u, v = rng.randrange(mod), rng.randrange(mod)
            if gcd(gcd(u, v), mod) != 1:
                continue
            for offset in (0, rng.randrange(mod)):
                points = [(x, y) for x, y in product(range(mod), repeat=2)
                          if (u * x + v * y - offset) % mod == 0]
                rng.shuffle(points)
                if offset == 0:
                    for (a, b), (c, d) in combinations(points[:10], 2):
                        assert (a * d - b * c) % mod == 0
                        determinant_checks += 1
                for (a, b), (c, d), (e, f) in combinations(points[:10], 3):
                    assert ((c-a) * (f-b) - (d-b) * (e-a)) % mod == 0
                    determinant_checks += 1
    for p, radicand in product((3, 5, 7, 11, 13, 17, 19, 23), range(-17, 18)):
        for root in range(p):
            if (root * root - radicand) % p:
                continue
            for u in range(-6, 7):
                v = -root * u + p * rng.randrange(-7, 8)
                assert (v * v - radicand * u * u) % p == 0
                tag_checks += 1
    return determinant_checks, tag_checks


if __name__ == "__main__":
    print(f"AM–GM vertices: {polytope_checks()}")
    print(f"integer torus shifts: {vertex_shift_checks()}")
    print(f"exceptional anchors: {exceptional_anchor_checks()}")
    print(f"invertible binary completions: {norm_checks()}")
    d, t = moving_modular_checks()
    print(f"moving modular determinants and quadratic tags: {d}, {t}")
