#!/usr/bin/env python3
"""Finite exact regression for mixed cubed-gap arithmetic, not a scalar bound."""

from collections import Counter
from itertools import product


def score(f, x):
    a, b, c, d = f
    return ((a*x + b)*x + c)*x + d


def book(xs, f):
    scores = [score(f, x) for x in xs]
    triple = Counter(sum(t) for t in product(scores, repeat=3))
    lag = Counter()
    for h, a in triple.items():
        for j, b in triple.items():
            lag[j-h] += a*b
    return [(x-y, sx-sy, lag[sx-sy]) for x, sx in zip(xs, scores)
            for y, sy in zip(xs, scores)]


def reduced(coeff, p, h):
    """Return residue in Z[X]/Phi_(p^h) from exponents modulo p^h."""
    step = p ** (h - 1)
    out = Counter()
    for idx, c in coeff.items():
        if idx < (p-1)*step:
            out[idx] += c
        else:
            i = idx % step
            for j in range(p-1):
                out[i + j*step] -= c
    return {i: c for i, c in out.items() if c}


def test_progressions(row, p, h, r, l, s):
    D = p**h
    P = p**r
    scale = p**(h-r)
    lam = scale*l
    tests = 0
    # Every class when short, representative actual primitive/nonprimitive
    # starts for the large-modulus cases.
    starts = range(P) if P <= 25 else sorted({0, 1, 2, p, P//2, P-2, P-1})
    for a0 in starts:
        left, right = Counter(), Counter()
        for u, delta, w in row:
            if not w:
                continue
            freq = u**h + lam*delta
            for a in range(a0, D, P):
                left[(s*delta + a*freq) % D] += w
            if u % p == 0:
                right[((s+a0*lam)*delta) % D] += scale*w
        assert reduced(left, p, h) == reduced(right, p, h), (p,h,r,l,s,a0)
        tests += 1
    for u, delta, _ in row:
        assert ((u**h + lam*delta) % D == 0) == (u % p == 0 and l*delta % P == 0)
        tests += 1
    return tests


def total_mod_checks(row):
    tests = 0
    for q, h, l in product((4, 6, 8, 9, 12, 16, 27, 32), (3, 5, 7), (-3, -1, 0, 1, 6)):
        for u, delta, _ in row:
            assert ((u**h + q**(h-1)*l*delta) % (q**h) == 0) == (u % q == 0)
            tests += 1
    return tests


def score_frequency_checks(row, h):
    banks = (-8, -3, -1, 1, 2, 9)
    tests = 0
    for lam in banks:
        for u, delta, _ in row:
            d = u**h + lam*delta
            if d and delta:
                assert u and d % u == 0
                co = d//u - u**(h-1)
                assert co and co % lam == 0
                tests += 1
    # Actual complete fourth-fold frequency counter in just two coordinates.
    base = Counter()
    for u, delta, w in row:
        base[(u**h, delta)] += w
    joint = Counter({(0,0): 1})
    for _ in range(4):
        nxt = Counter()
        for (a,b), c in joint.items():
            for (x,y), w in base.items():
                nxt[a+x,b+y] += c*w
        joint = nxt
    collision = sum(w*w for w in joint.values())
    gross = sum(joint.values())**2
    affine_sum = 0
    for lam in banks:
        pushed = Counter()
        for (x,y), w in joint.items():
            pushed[x+lam*y] += w
        affine_sum += sum(c*c for c in pushed.values())
        tests += 1
    assert affine_sum <= len(banks)*collision + gross - collision
    return tests


def main():
    cases = [
        ([-7,-3,-1,0,2,6,8], (1,0,0,0)),
        ([-6,-1,0,3,4,9], (2,-3,7,1)),
        ([-6,-3,-1,0,2,7], (-1,-6,-12,-8)),
        ([-8,-4,-1,2,6], (1,0,-13,9)),
    ]
    progressions = composite = frequency = 0
    for xs, f in cases:
        row = book(xs, f)
        for p, h in ((3,3),(5,3),(7,3),(3,5),(5,5)):
            for r, l, s in product(range(1,h), (-2,0,1), (0,1,4)):
                progressions += test_progressions(row,p,h,r,l,s)
        composite += total_mod_checks(row)
        small = book(xs[:4], f)
        for h in (3, 5, 7):
            frequency += score_frequency_checks(small,h)
    print(f"exact modular progression and full-grid checks: {progressions}")
    print(f"additional composite full-grid checks: {composite}")
    print(f"bank divisibility and exact fourth-fold collision checks: {frequency}")
    print("Scope: finite arithmetic; unrestricted scalar central bound is open.")


if __name__ == "__main__":
    main()
