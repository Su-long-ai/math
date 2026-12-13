#!/usr/bin/env python3
"""Finite real score tests; never a density or asymptotic assertion."""
from collections import Counter, defaultdict
from cmath import exp, pi
from itertools import combinations, product
from math import isclose


def e(v):
    return exp(2j * pi * v)


def energy(coeff):
    conv = defaultdict(complex)
    for u, a in coeff.items():
        for v, b in coeff.items():
            conv[u + v] += a * b
    return sum(abs(z) ** 2 for z in conv.values())


def create(n, p, d):
    # All roots and values are genuine, not created to fit a grid.
    vals = [x**3 + 2 * x for x in range(1, n + 1)]
    a = [defaultdict(complex) for _ in range(p)]
    for fx, fy in product(vals, repeat=2):
        h = fx + fy
        a[h % p][h] += e(d * fx)
    c = defaultdict(lambda: defaultdict(complex))
    owners = defaultdict(list)
    r_h = Counter()
    for fx, fy, fz, fw in product(vals, repeat=4):
        h = fx + fy + fz + fw
        t, s = (fx + fy) % p, (fz + fw) % p
        owners[t, s, h].append(e(d * (fx + fz)))
        r_h[h] += 1
    for t, s in product(range(p), repeat=2):
        for u, z in a[t].items():
            for v, w in a[s].items():
                c[t, s][u + v] += z * w
        for h, z in c[t, s].items():
            assert h % p == (t + s) % p
            assert abs(z - sum(owners[t, s, h])) < 1e-8
    return vals, dict(c), owners, r_h


def eval_poly(c, x):
    return sum(z * e(h * x) for h, z in c.items())


def test_single_owner():
    p, q, d, aa = 5, 7, 2 / 31, 3
    vals, cells, _, _ = create(8, p, d)
    tau = 1 / 109
    for v in (0, tau, 3 * tau):
        f = sum(e(v * score) for score in vals)
        f_d = sum(e((v + d) * score) for score in vals)
        assert abs(sum(eval_poly(c, v) for c in cells.values()) - (f * f_d) ** 2) < 1e-8

    def mult(b):
        return e(aa * b * b / q)

    coeff = [sum(mult(b) * e(-b * j / q) for b in range(q)) / q
             for j in range(q)]
    assert all(isclose(abs(z), q**-0.5, abs_tol=1e-10) for z in coeff)
    total_distinct = total_unit = total_divisible = 0
    for (t, s), c in cells.items():
        h = (t + s) % p
        chirped = {H: z * mult((H - h) // p) for H, z in c.items()}
        assert isclose(sum(abs(z) ** 2 for z in chirped.values()),
                       sum(abs(z) ** 2 for z in c.values()), rel_tol=1e-11)
        rhs = sum(z * e(-j * h / (p * q)) * eval_poly(c, tau + j / (p * q))
                  for j, z in enumerate(coeff))
        assert abs(rhs - eval_poly(chirped, tau)) < 1e-8
        buckets = defaultdict(list)
        for H, K in product(c, repeat=2):
            buckets[H + K].append((H, K))
        direct = 0j
        diagonal = 0.0
        proper = 0j
        for pairs in buckets.values():
            for (H1, H2), (H3, H4) in product(pairs, repeat=2):
                x, y, z, w = ((H - h) // p for H in (H1, H2, H3, H4))
                delta = x*x + y*y - z*z - w*w
                assert delta == 2 * (x-z) * (x-w)
                term = c[H1] * c[H2] * (c[H3] * c[H4]).conjugate() * e(aa * delta / q)
                direct += term
                if len({H1, H2, H3, H4}) == 4:
                    assert delta
                    total_distinct += 1
                    total_unit += (delta % q != 0)
                    total_divisible += (delta % q == 0)
                    proper += term
                else:
                    diagonal += abs(term)
        assert abs(direct - energy(chirped)) < 1e-7 * max(1, abs(direct))
        assert abs(direct - proper) <= diagonal + 1e-8
        bound = 6 * sum(abs(z) ** 2 for z in c.values()) ** 2
        assert diagonal <= bound + 1e-8
    assert total_distinct and total_unit
    print("exact distinct H, native-nonzero, native-zero", total_distinct, total_unit, total_divisible)


def test_positive_owner_squares():
    p, q, d, C = 5, 11, 1 / 23, 2
    _, cells, owner, r_h = create(10, p, d)
    chosen = 0
    all_positive = 0.0
    for (t, s), c in cells.items():
        h = (t + s) % p
        # Small finite slice solely to enumerate every four-label term.
        sample = sorted(c)[:14]
        if len(sample) < 4:
            continue
        a = {}
        for H in sample:
            w = owner[t, s, H]
            lam = r_h[H] / (r_h[H] + p * len(w))
            nested = lam * sum((x * y.conjugate() for x, y in product(w, repeat=2)), 0j)
            assert isclose(nested.real, lam * abs(c[H]) ** 2, abs_tol=1e-8)
            assert abs(nested.imag) < 1e-8
            a[(H - h) // p] = lam * abs(c[H]) ** 2
        aggregate = 0.0
        kept = 0.0
        positive = [0.0 for _ in range(q)]
        for b1, b2, b3, b4 in product(a, repeat=4):
            delta = b1 + b2 - b3 - b4
            if delta % C or not delta or len({b1, b2, b3, b4}) < 4:
                continue
            k = delta // C
            probe = (b1 - b3) * (b1 - b4)
            assert k and probe
            w = a[b1] * a[b2] * a[b3] * a[b4]
            aggregate += w
            if (k * probe) % q == 0:
                continue
            kept += w
            for z in range(1, q):
                cphase = e(z * probe / q).real
                if cphase >= 0.5:
                    positive[z] += w * cphase
        if kept:
            assert max(positive) >= 0.075 * kept
            assert aggregate >= kept
            chosen += 1
            all_positive += max(positive)
    assert chosen > 0
    print("true two-owner phase-cut groups", chosen, "positive magnitude", round(all_positive, 4))


if __name__ == "__main__":
    test_single_owner()
    test_positive_owner_squares()
