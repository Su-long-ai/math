#!/usr/bin/env python3
"""Deterministic certificates for notes/fixed-level-short-cluster-bounds.md."""
from math import gcd, prod

import sympy as sp


def infinity_sextic() -> None:
    a, b = sp.symbols("a b")
    weights = (1, 27, -64, -125)
    y = (a, b, 1, (a + 27 * b - 64) / 125)
    q, c = [
        sp.Poly(sum(w * x**e for w, x in zip(weights, y)), b, a)
        .clear_denoms()[1]
        .primitive()[1]
        for e in (2, 3)
    ]
    assert q.as_poly(b).LC() == 1323
    assert c.as_poly(b).LC() == 134064
    res = sp.Poly(sp.resultant(q.as_expr(), c.as_expr(), b), a).primitive()[1]
    assert res.all_coeffs() == [
        291679, 1154688, -2582016, -148450048, 395829504, 248583168, -6711745536
    ]
    f = sp.Poly(res, modulus=11).monic()
    t = sp.Poly(a, a, modulus=11)
    power = t
    for j in range(1, 7):
        power = (power**11) % f
        if j in (2, 3):
            assert sp.gcd(power - t, f).degree() == 0
    assert power == t


def taxicab_quotient() -> None:
    a, b, k, u = sp.symbols("a b k u")
    r = (1, 12, 9, 10)
    weights = (r[0]**3, r[1]**3, -r[2]**3, -r[3]**3)
    assert sum(weights) == 0
    y = (a, b, (k - weights[0]*a - weights[1]*b) / weights[2], 0)
    w = [sp.expand(sum(v * x**e for v, x in zip(weights, y))) for e in (1, 2, 3)]
    assert w[0] == k
    q, c = [pol.subs(k, 0) for pol in w[1:]]
    A, B, C = q.coeff(a, 2), q.coeff(a, 1).coeff(b, 1), q.coeff(b, 2)
    assert A*C - B**2/4 == -sp.Rational(weights[0]*weights[1]*weights[3], weights[2])
    assert sp.gcd(q, c) == 1
    c2, c3 = [
        sp.expand(sum(v * (x+u)**e for v, x in zip(weights, y))) for e in (2, 3)
    ]
    assert sp.expand(c2 - w[1] - 2*k*u) == 0
    assert sp.expand(c3 - w[2] - 3*u*w[1] - 3*k*u**2) == 0
    assert sp.expand(3*w[1]**2 - 4*k*w[2] - (3*c2**2 - 4*k*c3)) == 0


def long_modular_witness() -> None:
    p = int(sp.nextprime(10**13))
    multiplier = int(sp.integer_nthroot(p**2, 3)[0])
    # t+2 is a multiple of p, and t == 3 (mod 7).
    multiplier += (5*pow(p, -1, 7) - multiplier) % 7
    t = p * multiplier - 2
    S = (2, 16, 9, 15)
    H = (-68, 164, -129, 139)
    pairs = [(250*s*t + h*(t+2), 250*s*t - h*(t+2)) for s, h in zip(S, H)]
    all_roots = [v for pair in pairs for v in pair]
    assert len(set(all_roots)) == 8
    M = max(all_roots)
    assert p**2 > M > 0 and min(all_roots) > 0 and t % 7 == 3
    assert sum(v**3 for v in all_roots[:4]) == sum(v**3 for v in all_roots[4:])
    block = (*pairs[0], pairs[2][0], pairs[3][0])
    outer = (pairs[2][1], pairs[3][1], *pairs[1])
    signed = (1, 1, -1, -1)
    d = sum(e*v**3 for e, v in zip(signed, block))
    assert d == sum(e*v**3 for e, v in zip(signed, outer))
    assert (outer[2] - outer[3]) % p == 0
    weights = (1000**2, 1000**2, 4500**2, 7500**2)
    assert gcd(p, 6*d*prod(weights)) == 1
    assert all((v**2 - w) % p == 0 for v, w in zip(block, weights))
    residues = [v % p for v in block]
    c0 = sum(e*v**3 for e, v in zip(signed, residues))
    assert (d-c0) % p == 0
    s0 = sum(e*w*r for e, w, r in zip(signed, weights, residues))
    s = sum(e*w*v for e, w, v in zip(signed, weights, block))
    assert (s-s0-p*((d-c0)//p)*pow(3, -1, p)) % (p*p) == 0


if __name__ == "__main__":
    infinity_sextic()
    taxicab_quotient()
    long_modular_witness()
    print("Exact checks passed: infinity sextic, taxicab quotient, long modular witness")
