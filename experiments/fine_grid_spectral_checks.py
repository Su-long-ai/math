#!/usr/bin/env python3
"""Finite checks of the fine-grid calculations, not tests of the asymptotic result."""

from cmath import exp, pi
from itertools import product
from math import isclose
from random import Random


def e(t):
    return exp(2j * pi * t)


def check_grid(rng):
    p = 103
    r = rng.choice((1, 2, 3))
    limits = tuple(rng.randrange(2, 5) for _ in range(r))
    while True:
        steps = tuple(rng.randrange(1, p) for _ in range(r))
        ks = list(product(*(range(l) for l in limits)))
        frequencies = [sum(k * d for k, d in zip(ks0, steps)) % p for ks0 in ks]
        if len(set(frequencies)) == len(ks):
            break
    vals = [x**3 + 3*x for x in (1, 3, 4, 5, 7)]
    centre = rng.random()
    shift = tuple(rng.randrange(-l, l + 1) for l in limits)

    lhs = 0.0
    for k in product(*(range(-2*l+1, 2*l) for l in limits)):
        weight = 1.0
        for a, l in zip(k, limits):
            weight *= 1 - abs(a)/(2*l)
        beta = centre + sum((a+b)*d for a, b, d in zip(k, shift, steps))/p
        lhs += weight * abs(sum(e(beta*v) for v in vals))**2
    rhs = 0j
    origin = centre + sum(b*d for b, d in zip(shift, steps))/p
    for u, v in product(vals, repeat=2):
        t = u-v
        weight = 1.0
        for d, l in zip(steps, limits):
            weight *= abs(sum(e(k*((d*t) % p)/p) for k in range(2*l)))**2/(2*l)
        rhs += e(origin*t) * weight
    assert isclose(lhs, rhs.real, rel_tol=2e-10)
    assert abs(rhs.imag) <= 1e-10 * lhs

    shifts = [rng.randrange(p)/p for _ in range(r)]
    terms = [e(-sum(a*b for a, b in zip(k, shifts))) for k in ks]
    sums = [sum(z*e(w*t/p) for z, w in zip(terms, frequencies)) for t in range(p)]
    assert isclose(sum(abs(z)**2 for z in sums), p*len(ks), rel_tol=1e-11)


def check_deck(rng):
    p = 1009
    b = rng.randrange(1, p)
    b0 = rng.randrange(1, p)
    d1 = -b0*pow(b, -1, p) % p
    d2 = rng.randrange(1, p)
    for k, m in product(range(29), range(19)):
        u = (k*d1 + m*d2) % p
        assert (b*(u-m*d2) + k*b0) % p == 0

    values = [x**3 + 3*x for x in (1, 3, 4, 5, 7)]
    q = rng.randrange(1, 21)
    beta = rng.random()
    lhs = sum(abs(sum(e((k+beta)*v/q) for v in values))**2 for k in range(q))
    rhs = q*sum(e(beta*(u-v)/q) for u, v in product(values, repeat=2) if (u-v) % q == 0)
    assert isclose(lhs, rhs.real, rel_tol=2e-10)


def check_narrow_arc_witness(n, prime):
    # The argument prime is the verified prime 1000000000000037. Rounding 1/n^3 to the prime grid gives a rank-one root-progression witness.
    d = (prime + n**3//2)//n**3
    for j in range(1, n+1):
        a = (d*(n*j)**3) % prime
        assert 2*n**4*min(a, prime-a) <= prime


if __name__ == "__main__":
    rng = Random(561)
    for _ in range(80):
        check_grid(rng)
        check_deck(rng)
    check_narrow_arc_witness(5, 10**15+37)
    check_narrow_arc_witness(11, 10**15+37)
    print("PASS: 80 Fejer/Parseval identities, 80 deck checks, two narrow cube arcs")
