"""Deterministic integer regressions for inert-joint-cofactor-score-rank.md."""

from itertools import combinations, product
from math import isqrt


def is_prime(p):
    return p >= 2 and all(p % d for d in range(2, isqrt(p) + 1))


def cofactor(x, y):
    return x * x + x * y + y * y


def score(x, y):
    return x**3 - y**3


def sign_injective(values, p):
    return 0 not in [x % p for x in values] and (
        len({min(x % p, (-x) % p) for x in values}) == len(values)
    )


def check_modular_family(p):
    pairs = list(product(range(p), repeat=2))
    groups = {}
    for x, y in pairs:
        c = cofactor(x, y) % p
        v = score(x, y) % p
        if c == 0:
            assert (x, y) == (0, 0)
            continue
        groups.setdefault((v, c), []).append((x, y))
    good = 0
    for (v, c), reps in groups.items():
        x, y = reps[0]
        assert set(reps) == {(x, y), ((-y) % p, (-x) % p)}
        for a, b in groups.get(((-v) % p, (-c) % p), []):
            for x, y in reps:
                assert (x - y - a + b) % p == 0
                assert (3 * ((x + y)**2 + (a + b)**2) + 2 * (x - y)**2) % p == 0
                good += sign_injective((x, y, a, b), p)
    return good


def check_witness(x, y, p, exclude_two_sums):
    assert min(x + y) > 0 and len(set(x + y)) == 8
    assert sign_injective(x + y, p)
    assert sum(t**3 for t in x) == sum(t**3 for t in y)
    assert (x[0] - y[0]) % p == (x[1] - y[1]) % p != 0
    assert x[0] - y[0] != x[1] - y[1]
    assert score(x[0], y[0]) + score(x[1], y[1]) != 0
    assert (cofactor(x[0], y[0]) + cofactor(x[1], y[1])) % p == 0
    assert (score(x[0], y[0]) + score(x[1], y[1])) % p == 0
    if exclude_two_sums:
        assert sum(x) != sum(y)
        for k in (1, 2, 3):
            a = {s**k + t**k for s, t in combinations(x, 2)}
            b = {s**k + t**k for s, t in combinations(y, 2)}
            assert a.isdisjoint(b)


def linear_witness(p):
    a, b, c, d = 13 + 29 * p, 11 + 29 * p, 1 - p, 17 + 41 * p
    assert a * a + b * b == c * c + d * d
    for z0 in range(p):
        if ((z0 + 6)**2 + 13) % p:
            continue
        z = 100 * p + z0
        x = (z + a, z + b, z - a, z - b)
        y = (z + c, z - c, z + d, z - d)
        if sign_injective(x + y, p):
            return x, y
    raise AssertionError(p)


def secant_witness(p, K=250):
    for s in range(p):
        if (6 * (s - 20)**2 + 122) % p or s == 0:
            continue
        squares = {r * r % p: r for r in range(p)}
        for T in range(p):
            # 3*[2(T-2)^2+30(U-17)^2] = -6752
            square = (-6752 - 6 * (T - 2)**2) * pow(90, -1, p) % p
            if square not in squares:
                continue
            for U in {17 + squares[square], 17 - squares[square]}:
                if (1040 * s - 8 * T - 1020 * U) % p == 0:
                    continue
                flat = (24 - s, 29 - s, 1 - T, 2 - U,
                        11 - s, 16 - s, 3 - T, 32 - U)
                if not sign_injective(flat, p):
                    continue
                r, t = K * p + 1, 2 * K * p + 1
                u = 220 * K * p + T * pow(s, -1, p) % p
                v = U * pow(s, -1, p) % p
                a = 320 * r + 720 * t - 8 * u - 1020 * v
                b = 8 * r * r + 18 * t * t - 2 * u * u - 30 * v * v
                assert b % p and (a - s * b) % p == 0
                assert b < 0
                d = (r, t, u, v, t, r, u, v)
                seed = (24, 29, 1, 2, 11, 16, 3, 32)
                W = [a * j - b * i for i, j in zip(seed, d)]
                assert sum(W[:4]) - sum(W[4:]) == 6 * b
                assert min(abs(x - y) for x, y in combinations(W, 2)) >= -b // 2
                return tuple(W[:4]), tuple(W[4:])
    raise AssertionError(p)


def main():
    for p in (17, 23, 29, 41, 47, 59, 71, 83):
        print("modular", p, check_modular_family(p))
    num_linear, num_secant = 0, 0
    for p in range(100, 3000):
        if not is_prime(p):
            continue
        if p % 156 == 17:
            check_witness(*linear_witness(p), p, False)
            num_linear += 1
        if p % 366 == 185:
            check_witness(*secant_witness(p), p, True)
            num_secant += 1
    assert num_linear and num_secant
    print("verified actual witnesses:", num_linear, "linear;", num_secant, "secant")


if __name__ == "__main__":
    main()
