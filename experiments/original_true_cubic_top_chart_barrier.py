#!/usr/bin/env python3
"""Finite exact checks; no claims about asymptotic or near-sixth supply."""
from collections import Counter
from fractions import Fraction
from itertools import product
from random import Random


def cube_ceil(n):
    low, high = 0, 1
    while high**3 < n:
        high *= 2
    while high - low > 1:
        mid = (low + high) // 2
        if mid**3 >= n:
            high = mid
        else:
            low = mid
    return high


def digits(number, base, width):
    out = []
    for _ in range(width):
        number, digit = divmod(number, base)
        out.append(digit)
    assert number == 0
    return tuple(out)


def affine_fibre_max(p, values):
    """All c modulo p, fixed intercept 0, including exact rational boundaries."""
    length = len(values)
    bends = sorted({Fraction(k, j) for j in range(1, length) for k in range(p*j+1)})
    largest = 0
    for left, right in zip(bends, bends[1:]):
        for c in (left, (left + right) / 2):
            a, b = c.numerator, c.denominator
            counts = Counter((value - (a*j)//b) % p for j, value in enumerate(values))
            largest = max(largest, max(counts.values()))
    return largest, len(bends)


def test(p, n, base, short_length):
    assert p % 3 == 2
    assert all(p % x for x in range(2, int(p**0.5)+1))
    width = 1
    while base**width < n:
        width += 1
    rows = [digits(u, base, width) for u in range(n)]
    step = p**6 // n
    starts = [p*((cube_ceil(step*(2*n+u)) + p-1)//p) for u in range(n)]
    for u, start in enumerate(starts):
        assert start**3 // step == (start+p-1)**3 // step == 2*n+u

    rng = Random(192871+p)
    for retry in range(4000):
        weights = [rng.randrange(p) for _ in range(width)]
        labels = [sum(a*b for a,b in zip(weights, row)) % p for row in rows]
        if len(set(labels)) < n:
            continue
        dispersion, bends = affine_fibre_max(p, labels[:short_length])
        if dispersion < short_length - 1:
            break
    else:
        raise AssertionError("no illustrative reproducible weights found")

    exponent = pow(3, -1, p-1)
    roots = [start + pow(label, exponent, p) for start, label in zip(starts, labels)]
    scores = [x**3 for x in roots]
    assert [value % p for value in scores] == labels
    assert [value // step for value in scores] == list(range(2*n, 3*n))

    # The exact difference word and all its sub-grid counts use these same roots.
    gaps = Counter(x-y for x,y in product(roots, repeat=2) if x != y)
    assert sum(gaps.values()) == n*(n-1)
    assert all(h % p for h in gaps)
    max_gap = max(gaps.values())
    assert max_gap <= 8
    energy = n*n + sum(m*m for m in gaps.values())
    for q,k in ((1,10), (7,150), (13,500), (p,2*p), (p+2,2*p)):
        total = sum(m*m for h,m in gaps.items() if h % q == 0 and abs(h) <= q*k)
        assert total <= 2*k*max_gap**2
        if q == p:
            assert total == 0

    defect = {
        (labels[(x+y) % n] - labels[x] - labels[y]) % p
        for x,y in product(range(n),repeat=2)
    }
    shift1 = {(labels[(a+1)%n] - labels[a]) % p for a in range(n)}
    # A sum of two consecutive shift errors is enough for a three-word real carry.
    potential = {
        (-(e+f)-k-l) % p
        for e,f in product(defect,repeat=2)
        for k,l in product(shift1 | {0},repeat=2)
    }
    reps = Counter()
    for u,v,w in product(range(n),repeat=3):
        z = scores[u] + scores[v] + scores[w]
        got = z // step - 6*n
        assert 0 <= got-u-v-w <= 2
        assert (z-labels[got % n]) % p in potential
        reps[z] += 1
    t6 = sum(r*r for r in reps.values())
    assert sum(reps.values()) == n**3
    assert t6*len(reps) >= n**6
    assert t6 <= 8*n**3
    print(dict(p=p, n=n, weights=weights, trials=retry+1, real_top_step=step,
               exact_pair_grids=5, max_raw_gap=max_gap, raw_energy=energy,
               carry_palette=len(defect), short_fibre_max=dispersion,
               slope_breakpoints=bends, true_three_scores=len(reps), true_t6=t6))


if __name__ == "__main__":
    for case in ((227, 18, 5, 10), (509, 29, 6, 11), (1013, 37, 7, 12)):
        test(*case)
