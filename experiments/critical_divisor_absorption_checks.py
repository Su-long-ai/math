#!/usr/bin/env python3
"""Finite exact tests of the critical derivative selector and local pitches."""
from collections import defaultdict
from math import gcd


def valuation(value, prime, cap):
    v = 0
    while v < cap and value % prime == 0:
        value //= prime
        v += 1
    return v


def inspect(k, p, e):
    modulus = p**e
    depth_cap = (e + 1)//2
    fibres = defaultdict(list)
    for x in range(modulus):
        derivative = 3*x*x + k
        h = valuation(derivative, p, depth_cap)
        j = valuation(derivative * (3*x*x + 4*k), p, e)
        fibres[(x**3 + k*x) % modulus].append((x, h, j))
    worst_loss = 0
    for arr in fibres.values():
        # Every pair in the same fibre uses the larger actual truncated depth.
        max_h = max(h for _, h, _ in arr)
        min_j = min(j for _, _, j in arr)
        worst_loss = max(worst_loss, max_h - min_j)
        if gcd(p, 6*k) == 1:
            assert max_h <= min_j
            # Each root residue has either a simple lift, a saturated
            # critical ball, or at most two critical unit-square classes.
            by_reduction = defaultdict(list)
            for x, h, j in arr:
                by_reduction[x % p].append((x,h))
            for reduced in by_reduction.values():
                hvals = {h for _,h in reduced}
                assert len(hvals) == 1
                h = hvals.pop()
                pitch_e = e-h
                assert len({x % p**pitch_e for x,_ in reduced}) <= 2
                assert all(valuation(3*x*x+k,p,pitch_e) <= h for x,_ in reduced)
    return worst_loss, len(fibres)


def main():
    checked, total_fibres = 0, 0
    losses = defaultdict(int)
    for k in [-27, -12, -3, -1, 1, 2, 4, 6, 7, 9, 27]:
        for p in [2,3,5,7,11]:
            e = 1
            while p**e <= 12000:
                loss, count = inspect(k,p,e)
                losses[p] = max(losses[p], loss)
                checked += 1
                total_fibres += count
                e += 1
    assert all(losses[p] == 0 for p in [5,11])
    print(f'{checked} exact modulus checks, {total_fibres} actual residue fibres; '
          f'observed max fixed-prime selector loss {dict(sorted(losses.items()))}')


if __name__ == '__main__':
    main()
