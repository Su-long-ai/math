#!/usr/bin/env python3
"""Finite exact checks for the A07 short-crossing fixed-level cut."""

from collections import defaultdict
from itertools import permutations


def f(x, kappa):
    return x**3 + kappa*x


def binary_lifts(A, kappa):
    fibres = defaultdict(list)
    for u in A:
        for v in A:
            if u == v:
                continue
            D = f(u, kappa) - f(v, kappa)
            fibres[D].append((u, v))
            d = u-v
            assert D == d*(u*u + u*v + v*v + kappa)
            assert 3*u*u - 3*d*u + d*d + kappa == D//d
    return fibres


def local_occupancy(A, H):
    return max(sum(abs(x-y) <= H for y in A) for x in A)


def bin_l2(A, H):
    bins = defaultdict(int)
    for x in A:
        bins[x // H] += 1
    return sum(v*v for v in bins.values())


def audit(A, kappa, tau, H):
    fibres = binary_lifts(A, kappa)
    mu = local_occupancy(A, H)
    short = []
    long = []
    for x, y, z, w in permutations(A, 4):
        if f(x, kappa)-f(y, kappa)-f(z, kappa)+f(w, kappa) != tau:
            continue
        gaps = (abs(x-y), abs(x-z), abs(w-y), abs(w-z))
        if min(gaps) <= H:
            short.append((x,y,z,w))
        else:
            long.append((x,y,z,w))
            A1 = (x-y)*(w-z)
            B1 = (x-z)*(w-y)
            R = A1*B1
            assert abs(A1) > H*H
            assert abs(B1) > H*H
            assert abs(R) > H**4

    # For each fixed short slot pair, the residual binary score is nonzero and
    # its actual completion fibre is exactly one of the precomputed fibres.
    for rec in short:
        x,y,z,w = rec
        checked = False
        for p, q, u, v in (
            (x,y,w,z), (x,z,w,y), (w,y,x,z), (w,z,x,y)
        ):
            if abs(p-q) > H:
                continue
            D = tau - (f(p,kappa)-f(q,kappa))
            assert D != 0
            assert (u,v) in fibres[D]
            checked = True
        assert checked

    # Pure combinatorial part: each ordered slot-pair has at most n*mu
    # choices, and the sharper bin-L2 count is at most 3 sum m_j^2.
    close_pairs = sum(1 for x in A for y in A if x != y and abs(x-y) <= H)
    assert close_pairs <= len(A)*mu
    assert close_pairs <= 3*bin_l2(A, H)
    return len(short), len(long), mu, max(map(len, fibres.values()), default=0)


def main():
    fixtures = [
        (tuple(range(10, 24)), 0, 172, 3),
        ((11, 14, 19, 23, 31, 38, 46, 57, 71), 2, 504, 8),
        ((20, 21, 22, 60, 61, 105, 140, 141), -3, 1917, 5),
    ]
    for args in fixtures:
        out = audit(*args)
        print("PASS", args, out)

    # The theorem is algebraic and does not require the fixtures to contain
    # many solutions; separately scan attained nonzero levels on one set.
    A = tuple(range(12, 24))
    kappa = 1
    H = 3
    levels = defaultdict(int)
    for x,y,z,w in permutations(A,4):
        levels[f(x,kappa)-f(y,kappa)-f(z,kappa)+f(w,kappa)] += 1
    for tau, count in sorted(levels.items(), key=lambda kv: -kv[1])[:12]:
        if tau:
            audit(A,kappa,tau,H)
    print("short-crossing fixed-level checks: PASS")


if __name__ == "__main__":
    main()
