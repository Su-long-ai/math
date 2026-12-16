#!/usr/bin/env python3
"""Finite algebra and conservative scalar checks for bracket continuation."""

from fractions import Fraction
from itertools import combinations, product
from math import gcd, prod
from polylog_friable_bracket_jets import bracket_basis


def pinned_sum(vals, yes, no):
    return sum(v for s, v in vals.items() if yes <= s and not (no & s))


def check_brackets():
    k, m = 8, 4
    counts = [0] * 4
    for h in (41, 59):
        xy = [(x, h-x) for x in range(7, 15)]
        assert all(gcd(x, y) == 1 for x, y in xy)
        zmin = min(Fraction(x, y) for x, y in xy)
        scale = prod(y for _, y in xy) * zmin**m
        for _, c in bracket_basis(k):
            raw = {s: prod(x if i in s else y for i, (x, y) in enumerate(xy))
                   for s in c}
            common = gcd(*raw.values())
            assert gcd(common, h) == 1
            assert common <= min(raw.values()) and scale <= min(raw.values())
            for n in range(6):
                vals = {s: c[s] * u**n for s, u in raw.items()}
                normalized = {s: c[s] * prod(Fraction(x, y) / zmin
                                              for i, (x, y) in enumerate(xy)
                                              if i in s)**n for s in c}
                assert all(normalized[s] * scale**n == vals[s] for s in c)
                for j in range(m+1):
                    for active in combinations(range(k), j):
                        for marks in product((0, 1), repeat=j):
                            yes = frozenset(i for i, b in zip(active, marks) if b)
                            no = frozenset(active) - yes
                            value = pinned_sum(vals, yes, no)
                            assert value % (common**n * h**(m-j)) == 0
                            if value:
                                assert (abs(value) / scale**n >=
                                        Fraction(common, max(raw.values()))**n)
                            counts[0] += 1
                            counts[1] += bool(value)
                            if j > 1 or n > 2:
                                continue
                            # The derivative identity is polynomial in the
                            # log weights. Test it with two exact integer sets.
                            for weights in (range(k), [2, -1, 7, 0, 0, 1, -5, 2]):
                                for order in (0, 1, 2):
                                    lhs = sum(v * sum(weights[i] for i in s)**order
                                              for s, v in vals.items()
                                              if yes <= s and not (no & s))
                                    rhs = sum(prod(weights[i] for i in idx)
                                              * pinned_sum(vals, yes | set(idx), no)
                                              for idx in product(range(k), repeat=order))
                                    assert lhs == rhs
                                    counts[2] += 1
                                    counts[3] += bool(lhs)
    assert all(counts)
    print("integer pins, nonzero pins, jet expansions, nonzero jets", counts)


def check_constants():
    checks = 0
    # e < 3, log(2 e k/B) <= log(8 k) <= 3 + bit_length(k).
    # Set delta*L = bits and use ell <= exp(-bits) < 2^(-bits).
    for k in (32, 100, 2048):
        for bits in (1024, 65536):
            for delta in (Fraction(1, 1000), Fraction(1, 40), Fraction(1, 2)):
                for w in (2, 50, 1024):
                    b = (16*w*delta.denominator + delta.numerator-1)//delta.numerator
                    for n in (1, 64, 4096, 2**60):
                        loss = 2*k + 2*n*k*Fraction(1, 2**bits)
                        upper = loss + b*(n+1)*(3+k.bit_length()-bits)
                        assert 3*upper < -bits*b*n
                        assert delta*b/3 > 2*w
                        if n >= 10*k:
                            # e/100 < exp(-3), and t_*g >= 10k.
                            assert 3**4 < 100
                            assert 2*k + Fraction(n, 100) - 3*(n+1) < -1
                            assert 2*k - 10*k < -1
                        checks += 1
    print("scalar margin checks", checks)


if __name__ == "__main__":
    check_brackets()
    check_constants()
