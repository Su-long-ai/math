#!/usr/bin/env python3
"""Finite arithmetic/calibration for the noncubic true-band FUP obstruction."""
from cmath import exp, pi
from collections import Counter
from fractions import Fraction
from math import log
from random import Random


def E8_from_pair_sums(pair):
    fourth = Counter()
    for a, wa in pair.items():
        for b, wb in pair.items():
            fourth[a+b] += wa*wb
    return sum(w*w for w in fourth.values())


def real_energy_fixture():
    n, a, b, Q = 48, 91, 83, 100003
    rng = Random(19672026)
    points = rng.sample(range(a*b), n)
    boxes = [divmod(ptr, a) for ptr in points]
    scores = [i + Q*j for j, i in boxes]
    assert len(set(scores)) == n and max(scores) < b*Q
    pair = Counter(u+v for u in scores for v in scores)
    difference = Counter(u-v for u in scores for v in scores)
    assert max(pair.values()) < 12
    assert max(w for t, w in difference.items() if t) < 12
    T8 = E8_from_pair_sums(pair)
    by_lag = E8_from_pair_sums(difference)
    assert by_lag == T8
    assert T8 >= n**8/(16*a*b)

    shell = [i+Q*j for j in range(5, 11) for i in range(-20, 21)]
    multiplicities = {t: sum(w*difference[u-t] for u, w in difference.items()) for t in shell}
    for t in shell[::13]:
        direct = sum(w*pair[u-t] for u, w in pair.items())
        assert direct == multiplicities[t]
    expected_scale = n**4/(a*b)
    H = {t for t in shell if expected_scale/5 <= multiplicities[t] <= 5*expected_scale}
    assert len(H) >= len(shell)//2
    for p in [13, 17, 19, 23]:
        marks = {t for t in H if t % p == 0 and t % (p*p)}
        assert marks and len(marks) >= len(H)//(3*p)
        octets = sum(multiplicities[t]**2 for t in marks)
        assert octets > 0
    phases = [Fraction(k, Q)+Fraction(w, Q*b*100) for k in [-6, -3, 0, 3, 6] for w in [-1, 0, 1]]

    def e(x):
        return exp(2j*pi*float(x % 1))

    for t in phases:
        assert abs(sum(e(t*x) for x in scores)) >= .99*n
        assert min(e(t*h).real for h in H) >= .99
    print(f"true noncubic energy {T8}; {len(H)} good physical lags over a prime bank")


def padic_growing_prime():
    for p, depth in [(5, 4), (17, 3), (101, 2), (503, 3)]:
        count = (p-1)**depth
        ambient = p**depth
        lower = (count/ambient)**.5
        assert abs(log(lower) - depth/2*log(1-1/p)) < 1e-12
        print(f"bounded-depth digit test: p={p}, depth={depth}, norm lower {lower:.7f}")


if __name__ == "__main__":
    real_energy_fixture()
    padic_growing_prime()
