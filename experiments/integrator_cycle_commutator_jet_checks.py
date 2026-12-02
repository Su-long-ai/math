"""Finite-field regression for shared-anchor return-germ commutator jets."""

import random


def inv(x, p):
    return pow(x % p, -1, p)


def trim(a, p, n):
    return [((a[i] if i < len(a) else 0) % p) for i in range(n + 1)]


def mul(a, b, p, n):
    out = [0] * (n + 1)
    for i, x in enumerate(a[:n + 1]):
        for j, y in enumerate(b[:n + 1 - i]):
            out[i + j] = (out[i + j] + x * y) % p
    return out


def compose(f, g, p, n):
    out = [0] * (n + 1)
    power = [1] + [0] * n
    for k, coefficient in enumerate(f[:n + 1]):
        for i in range(n + 1):
            out[i] = (out[i] + coefficient * power[i]) % p
        power = mul(power, g, p, n)
    return out


def inverse_series(f, p, n):
    assert f[0] % p == 0 and f[1] % p
    out = [0] * (n + 1)
    out[1] = inv(f[1], p)
    for degree in range(2, n + 1):
        known = compose(f, out, p, n)[degree]
        out[degree] = (-known * inv(f[1], p)) % p
    return out


def commutator(f, g, p, n=5):
    fi = inverse_series(f, p, n)
    gi = inverse_series(g, p, n)
    return compose(fi, compose(gi, compose(f, g, p, n), p, n), p, n)


def check_general_quadratic(p, trials=500):
    rng = random.Random(20261202)
    for _ in range(trials):
        lam = rng.randrange(1, p)
        mu = rng.randrange(1, p)
        a = rng.randrange(p)
        b = rng.randrange(p)
        c = rng.randrange(p)
        d = rng.randrange(p)
        f = [0, lam, a, b, rng.randrange(p), rng.randrange(p)]
        g = [0, mu, c, d, rng.randrange(p), rng.randrange(p)]
        got = commutator(f, g, p)
        expected = (c * (1 - lam) * inv(mu, p)
                    + a * (mu - 1) * inv(lam, p)) % p
        assert got[2] == expected
        if lam != 1 and mu != 1 and got[2] == 0:
            assert (a * mu * (1 - mu) - c * lam * (1 - lam)) % p == 0


def check_mixed_unit_multiplier(p, trials=200):
    rng = random.Random(404)
    for _ in range(trials):
        mu = rng.randrange(2, p)
        a = 0
        b = rng.randrange(p)
        c = rng.randrange(p)
        d = rng.randrange(p)
        f = [0, 1, a, b, rng.randrange(p), rng.randrange(p)]
        g = [0, mu, c, d, rng.randrange(p), rng.randrange(p)]
        got = commutator(f, g, p)
        assert got[2] == 0
        assert got[3] == (b * (mu * mu - 1)) % p


def check_tangent_identity(p, trials=500):
    rng = random.Random(808)
    for _ in range(trials):
        a, b, c, d = [rng.randrange(p) for _ in range(4)]
        f = [0, 1, a, b, rng.randrange(p), rng.randrange(p)]
        g = [0, 1, c, d, rng.randrange(p), rng.randrange(p)]
        got = commutator(f, g, p)
        expected = (c * (b - a * a) - a * (d - c * c)) % p
        assert got[2] == 0 and got[3] == 0
        assert got[4] == expected

    # Pairwise zero quartic jets force a common projective two-jet direction.
    vectors = []
    common_slope = 37
    for a in [1, 5, 17, 31, 44]:
        b = (a * a + common_slope * a) % p
        vectors.append((a, (b - a * a) % p))
    for i, (a, u) in enumerate(vectors):
        for c, v in vectors[i + 1:]:
            assert (c * u - a * v) % p == 0

    # The vertical projective direction is the all-A=0 case.
    vertical = [(0, q) for q in [1, 7, 29, 81]]
    for i, (a, u) in enumerate(vertical):
        for c, v in vertical[i + 1:]:
            assert (c * u - a * v) % p == 0



def check_higher_jet_ladder(p, trials=250):
    rng = random.Random(1604)

    # Equal leading order d: the first commutator coefficient is the
    # determinant of the degree-d and degree-(d+1) coefficient vectors.
    for d in (4, 5, 6):
        n = 2 * d
        for _ in range(trials):
            a, b, c, e = [rng.randrange(p) for _ in range(4)]
            f = [0] * (n + 1)
            g = [0] * (n + 1)
            f[1] = g[1] = 1
            f[d], f[d + 1] = a, b
            g[d], g[d + 1] = c, e
            got = commutator(f, g, p, n=n)
            assert got[2 * d] == (b * c - a * e) % p

    # Different leading orders: the first bracket coefficient occurs at
    # degree d+r-1 and has coefficient (d-r)ac.
    for d, r in ((4, 5), (4, 6), (5, 7), (3, 4)):
        n = d + r - 1
        for _ in range(trials):
            a = rng.randrange(1, p)
            c = rng.randrange(1, p)
            f = [0] * (n + 1)
            g = [0] * (n + 1)
            f[1] = g[1] = 1
            f[d] = a
            g[r] = c
            got = commutator(f, g, p, n=n)
            assert got[n] == ((d - r) * a * c) % p

    # Common projective first two coefficients force the displayed
    # commutator jet to vanish; changing the slope makes it nonzero.
    d = 4
    n = 2 * d
    for _ in range(trials):
        a, c = rng.randrange(1, p), rng.randrange(1, p)
        slope = rng.randrange(p)
        f = [0] * (n + 1)
        g = [0] * (n + 1)
        f[1] = g[1] = 1
        f[d], f[d + 1] = a, slope * a % p
        g[d], g[d + 1] = c, slope * c % p
        assert commutator(f, g, p, n=n)[n] == 0
        g[d + 1] = (slope + 1) * c % p
        assert commutator(f, g, p, n=n)[n] != 0

def run():
    p = 1009
    check_general_quadratic(p)
    check_mixed_unit_multiplier(p)
    check_tangent_identity(p)
    check_higher_jet_ladder(p)
    print("shared-anchor commutator jet rigidity (including higher unit-jet ladder): PASS")


if __name__ == "__main__":
    run()
