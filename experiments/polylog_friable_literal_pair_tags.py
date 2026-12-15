#!/usr/bin/env python3
"""Exact coupled pair-sum tags, phase bins and projected pair collisions."""
from collections import Counter
from fractions import Fraction
from itertools import product
from math import prod


def stock(T, ps):
    return [n for take in product((0, 1), repeat=4)
            if T < 2*(n := prod(p for p, b in zip(ps, take) if b)) <= 2*T]


def main():
    regs = aliases = collisions = strict = zeros = 0
    palettes = [(2, 17, 19, 23), (11, 29, 31, 37),
                (3, 7, 43, 47), (5, 13, 59, 67)]
    for T in (360, 400, 440, 500):
        A, B, C, D = [stock(T, ps) for ps in palettes]
        for power in (2, 3):
            words = []
            for a, b, c, d in product(A, B, C, D):
                s, t = a+b, c+d
                J = s**power-t**power
                adr = Fraction(s-t, a*b*c*d)
                w = prod(1+x%4 for x in (a, b, c, d))
                assert (J == 0) == (s == t) == (adr == 0)
                zeros += J == 0
                if J:
                    assert J % (s-t) == 0
                    words.append((J, adr, w))
            for p in (71, 73, 79, 89, 97):
                bins, untagged = Counter(), Counter()
                for J, x, w in words:
                    R = x.numerator*pow(x.denominator, -1, p) % p
                    bins[(J, R)] += w
                    untagged[R] += w
                actual = sum(w*w for w in bins.values())
                direct = exact = 0
                for J, x, w in words:
                    for K, y, v in words:
                        if J != K:
                            continue
                        z = x-y
                        if z.numerator % p == 0:
                            direct += w*v
                        if not z:
                            exact += w*v
                assert actual == direct >= exact
                aliases += actual-exact
                strict += (actual < sum(v*v for v in untagged.values()))
                for X, Y in ((A, B), (C, D)):
                    energy = Counter()
                    norm = Counter()
                    listed = []
                    for x, y in product(X, Y):
                        s = x+y
                        w = (1+x%4)*(1+y%4)
                        P = (x*y) % p
                        energy[s] += w
                        norm[(s, P)] += w
                        listed.append((x, y, w))
                    total = sum(r*r for r in norm.values())
                    assert total*(p-1) >= sum(r*r for r in energy.values())
                    flat = sum(v*w for (a,b,v),(c,d,w) in product(listed, repeat=2)
                               if a+b == c+d and sorted((a % p,b % p)) ==
                               sorted((c % p,d % p)))
                    assert total == flat
                    collisions += total
                regs += 1
    assert regs and aliases and collisions and strict and zeros
    print(f"square/cube real tags: {regs} exact variance tables, "
          f"{aliases} weighted genuine modular-alias changes, "
          f"{strict} strict reductions from no real tag, {zeros} real zeros; "
          f"{collisions} total projected-pair comparisons (weighted)")


if __name__ == "__main__":
    main()
