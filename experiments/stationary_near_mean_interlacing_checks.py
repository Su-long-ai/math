"""Exact checks for the stationary rotated square-contact witness and secants.

Run from any directory: python experiments/stationary_near_mean_interlacing_checks.py
Only standard-library integer arithmetic is used.
"""

from itertools import combinations, product
from math import gcd, isqrt
from random import Random


SLOPES = (1, 2, 10)
CENTERS = (0, 235, -1739)
GAPS = (248, -37, -1)


def f(x, k):
    return x**3 + k * x


def secant_check(a, b, k=0):
    """Verify the exact equation, including when the scalar defect is nonzero."""
    assert len(a) == len(b) == 3
    assert a[0] < a[1] < a[2] and b[0] < b[1] < b[2]
    d1, d2, d3 = (x*x + x*y + y*y + k for x, y in zip(a, b))
    assert d1 < d2 < d3  # All inputs of this check are positive.
    u, v = b[0] - a[0], a[2] - b[2]
    h = sum(b) - sum(a)
    scalar_defect = sum(f(y, k) - f(x, k) for x, y in zip(a, b))
    assert scalar_defect == d2*h - (d2-d1)*u - (d3-d2)*v
    # The sum of own spans is a valid lower input even without scalar equality.
    own_spans = a[2] - a[0] + b[2] - b[0]
    assert 4*(d3-d1) >= 3*own_spans**2
    if scalar_defect == 0 and u > 0 and v > 0:
        assert h > 0
        span = max(a[2], b[2]) - min(a[0], b[0])
        assert span <= own_spans
        assert min(u, v)*(d3-d1) <= h*d2
    return h, scalar_defect


def rotated_coefficients(K, j):
    z = K*K - 37*j*j
    ell = K*K + 37*j*j
    a = (ell, 2*z - 20*K*j, 10*z + 148*K*j)
    e = (0, 235*z + 3478*K*j, -1739*z + 74*235*K*j)
    # Check preservation after clearing exactly the common denominator.
    assert sum(d*x*x for d, x in zip(GAPS, a)) == 0
    assert sum(d*x*y for d, x, y in zip(GAPS, a, e)) == 0
    assert 3*sum(d*y*y for d, y in zip(GAPS, e)) == -ell**2*sum(d**3 for d in GAPS)
    return ell, a, e


def make_and_check_witness(j0):
    p, q, K, j = 11, 4099, 1024, 1
    assert all(q % i for i in range(2, isqrt(q)+1))
    assert K & (K-1) == 0 and j % 2 == 1
    ell, a, e = rotated_coefficients(K, j)
    assert gcd(ell, 31*q*2*K*j) == 1
    assert gcd(a[1], ell) == 1
    assert j0 % q != 0
    d = j0*p*q*q
    t_residue = (-e[1]*j0*q*q*pow(a[1], -1, ell)) % ell
    T = t_residue + ell*(1 + ((1 << 18)*j0*q*q)//ell)
    if T % q == 0:
        T += ell
    t = p*T
    assert all((ai*t+ei*d) % ell == 0 for ai, ei in zip(a, e))
    centers = [(ai*t+ei*d)//ell for ai, ei in zip(a, e)]
    x = [zi+di*d for zi, di in zip(centers, GAPS)]
    y = [zi-di*d for zi, di in zip(centers, GAPS)]
    assert len(set(x+y)) == 6 and min(x+y) > 0
    assert x == sorted(x) and y == sorted(y)
    assert x[0] > y[0] and x[2] < y[2]
    assert secant_check(y, x) == (420*d, 0)

    # The real stationary triples use a reversed orientation on contact 3.
    z_a, u_a, v_a = x[0], x[1], y[1]
    z_b, u_b, v_b = y[0], y[2], x[2]
    assert z_a**3 + u_a**3 - v_a**3 == z_b**3 + u_b**3 - v_b**3
    for u, v in ((z_a, v_a), (z_b, v_b), (u_a, u_b)):
        assert u != v and (u-v) % p == 0
    for u, v in ((z_a, z_b), (u_a, v_a), (u_b, v_b)):
        assert (u-v) % q**2 == 0 and (u-v) % q**3 != 0
    assert (u_a-v_a) == -37*(u_b-v_b)

    derivatives = [3*xi*xi % q for xi in x]
    assert all(derivatives) and len(set(derivatives)) == 3
    for d1, d2 in combinations(derivatives, 2):
        for a1, a2 in product(range(-3, 4), repeat=2):
            if a1 or a2:
                assert (a1*d1 + a2*d2) % q != 0
    return p, q, ell


def main():
    assert sum(di*ai**2 for di, ai in zip(GAPS, SLOPES)) == 0
    assert sum(di*ai*ei for di, ai, ei in zip(GAPS, SLOPES, CENTERS)) == 0
    assert 3*sum(di*ei**2 for di, ei in zip(GAPS, CENTERS)) == -sum(di**3 for di in GAPS)

    t, d = 100_000, 1
    x = (t+124*d, 2*t+99*d, 10*t-870*d)
    y = (t-124*d, 2*t+136*d, 10*t-869*d)
    assert secant_check(y, x) == (210, 0)
    assert make_and_check_witness(1) == make_and_check_witness(101) == (11, 4099, 1048613)

    rng = Random(260812316)
    for _ in range(1000):
        a = sorted(rng.sample(range(1, 1000), 3))
        b = sorted(rng.sample(range(1, 1000), 3))
        secant_check(a, b, rng.randint(-100, 100))
    print("PASS: rotated native contacts and 1000 exact signed secant identities")


if __name__ == "__main__":
    main()
