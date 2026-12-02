#!/usr/bin/env python3
"""Exact finite checks for the B06 quadratic-section AP bound.

Standard library only. These checks verify the depressed-cubic identity,
the square-root residue-class cover, the reduced-modulus congruence,
and a genuine non-coprime endpoint family. They are regressions, not
substitutes for the proof in the accompanying note.
"""
from collections import defaultdict
from math import gcd, isqrt


def factorint(n):
    out = {}
    p = 2
    while p * p <= n:
        if n % p == 0:
            e = 0
            while n % p == 0:
                n //= p
                e += 1
            out[p] = e
        p = 3 if p == 2 else p + 2
    if n > 1:
        out[n] = out.get(n, 0) + 1
    return out


def omega(n):
    return len(factorint(n))


def square_lane_modulus(n):
    result = 1
    for p, e in factorint(n).items():
        result *= p ** ((e + 1) // 2)
    return result


def square_root_classes(n, target):
    pitch = square_lane_modulus(n)
    return {x % pitch for x in range(n) if (x * x - target) % n == 0}


def ceil_sqrt_fraction(num, den):
    assert num >= 0 and den > 0
    if num == 0:
        return 0
    k = isqrt(num // den)
    while k * k * den < num:
        k += 1
    return k


def poly(coeffs, x):
    a, b, c, d = coeffs
    return ((a * x + b) * x + c) * x + d


def section_data(coeffs, q, s, offset, m):
    a, b, c, _ = coeffs
    assert a != 0 and m != 0
    K = 9 * a * c - 3 * b * b
    N = 36 * abs(a) * s
    g = gcd(3 * m, N)
    D = N // g
    rhs = 36 * a * offset - m * (9 * a * a * q * q * m * m + 4 * K)
    if rhs % g:
        return g, D, None
    if D == 1:
        target = 0
    else:
        coefficient = (3 * m // g) % D
        target = (rhs // g * pow(coefficient, -1, D)) % D
    return g, D, target


def check_square_root_lanes():
    for modulus in range(1, 181):
        pitch = square_lane_modulus(modulus)
        assert modulus % pitch == 0
        assert pitch * pitch >= modulus
        cap = 4 ** omega(modulus)
        for target in range(modulus):
            classes = square_root_classes(modulus, target)
            assert len(classes) <= cap, (modulus, target, classes, cap)


def check_depressed_identity():
    coeff_sets = (
        (1, 0, 0, 0),
        (1, 2, 3, 4),
        (2, -5, 17, -2),
        (3, 0, -7, 11),
        (-1, 4, 0, 2),
    )
    for coeffs in coeff_sets:
        a, b, c, _ = coeffs
        K = 9 * a * c - 3 * b * b
        for q in range(1, 8):
            for m in range(-4, 5):
                if m == 0:
                    continue
                for y in range(-5, 6):
                    x = y + q * m
                    assert (poly(coeffs, x) - poly(coeffs, y)) % q == 0
                    d = (poly(coeffs, x) - poly(coeffs, y)) // q
                    X = 3 * a * x + b
                    Y = 3 * a * y + b
                    S = X + Y
                    assert 36 * a * d == m * (
                        3 * S * S + 9 * a * a * q * q * m * m + 4 * K
                    )


def check_finite_ap_sections():
    coeff_sets = (
        (1, 0, 0, 0),
        (1, 2, 3, 4),
        (2, -5, 17, -2),
        (3, 0, -7, 11),
        (-1, 4, 0, 2),
    )
    for coeffs in coeff_sets:
        a, b, c, _ = coeffs
        for n in (5, 7, 9):
            q = n + 1
            root_bound = 2 * n * n
            sample_x, sample_y = root_bound // 2 + q, root_bound // 2
            sample_d = (poly(coeffs, sample_x) - poly(coeffs, sample_y)) // q
            for s in (1, 2 ** (n.bit_length() + 1), q * q, q ** 3):
                offset = sample_d
                by_m = defaultdict(int)
                for x in range(1, root_bound + 1):
                    for y in range(1, root_bound + 1):
                        if x == y or (x - y) % q:
                            continue
                        numerator = poly(coeffs, x) - poly(coeffs, y)
                        assert numerator % q == 0
                        d = numerator // q
                        diff = d - offset
                        if diff % s or not (0 <= diff // s < n):
                            continue
                        m = (x - y) // q
                        X = 3 * a * x + b
                        Y = 3 * a * y + b
                        S = X + Y
                        assert 36 * a * d == m * (
                            3 * S * S
                            + 9 * a * a * q * q * m * m
                            + 4 * (9 * a * c - 3 * b * b)
                        )
                        g, D, target = section_data(coeffs, q, s, offset, m)
                        assert target is not None
                        if D > 1:
                            assert S * S % D == target
                        by_m[m] += 1

                for m, count in by_m.items():
                    g, D, target = section_data(coeffs, q, s, offset, m)
                    pitch = square_lane_modulus(D)
                    classes = square_root_classes(D, target)
                    delta_num = 12 * abs(a) * s * (n - 1)
                    delta_den = abs(m)
                    root_span = ceil_sqrt_fraction(delta_num, delta_den)
                    per_m_cap = 2 * len(classes) * (
                        1 + root_span // pitch
                    )
                    assert count <= per_m_cap, (
                        coeffs, n, q, s, offset, m, count, per_m_cap
                    )


def check_non_coprime_actual_family():
    for n in (10, 12, 14, 18, 22):
        q = n
        s = n ** 3
        indices = []
        for t in range(1, n // 2 + 1):
            y = n * t
            x = n * (t + n)
            m = (x - y) // q
            d = (x ** 3 - y ** 3) // q
            j = d // s
            assert (x - y) % q == 0
            assert d % s == 0
            assert m == n and gcd(m, s) == n
            assert x <= 2 * n * n and y <= 2 * n * n
            assert j == n * n + 3 * n * t + 3 * t * t
            indices.append(j)
        assert all(indices[i + 1] - indices[i] > n
                   for i in range(len(indices) - 1))


if __name__ == "__main__":
    check_square_root_lanes()
    check_depressed_identity()
    check_finite_ap_sections()
    check_non_coprime_actual_family()
    print("PASS: B06 exact cubic identity, prime-power square lanes, "
          "finite AP sections, and non-coprime endpoint family.")
