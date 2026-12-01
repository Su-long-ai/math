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
        cross_gaps = (abs(x-y), abs(x-z), abs(w-y), abs(w-z))
        all_gaps = cross_gaps + (abs(x-w), abs(y-z))
        if min(all_gaps) <= H:
            short.append((x,y,z,w))
        else:
            long.append((x,y,z,w))
            A1 = (x-y)*(w-z)
            B1 = (x-z)*(w-y)
            R = A1*B1
            a = x*x-x*w+w*w+kappa
            b = y*y-y*z+z*z+kappa
            assert abs(A1) > H*H
            assert abs(B1) > H*H
            assert abs(R) > H**4
            assert a-kappa > 3*H*H/4
            assert b-kappa > 3*H*H/4
            vals=(x,y,z,w)
            vand=1
            for i in range(4):
                for j in range(i+1,4):
                    vand*=abs(vals[i]-vals[j])
            assert vand > H**6

    # For each fixed short slot pair, the residual binary score is nonzero and
    # its actual completion fibre is exactly one of the precomputed fibres.
    for rec in short:
        x,y,z,w = rec
        checked = False
        for p, q, u, v, mode in (
            (x,y,w,z,"diff"), (x,z,w,y,"diff"),
            (w,y,x,z,"diff"), (w,z,x,y,"diff"),
            (x,w,y,z,"sum"), (y,z,x,w,"sum")
        ):
            if abs(p-q) > H:
                continue
            if mode=="diff":
                D = tau - (f(p,kappa)-f(q,kappa))
                assert D != 0
                assert (u,v) in fibres[D]
            else:
                S=f(p,kappa)+f(q,kappa)
                target = S-tau if (p,q)==(x,w) else S+tau
                # Directly verify the complementary same-sign score.
                assert f(u,kappa)+f(v,kappa)==target
            checked = True
        assert checked

    # Pure combinatorial part: each ordered slot-pair has at most n*mu
    # choices, and the sharper bin-L2 count is at most 3 sum m_j^2.
    close_pairs = sum(1 for x in A for y in A if x != y and abs(x-y) <= H)
    assert close_pairs <= len(A)*mu
    assert close_pairs <= 3*bin_l2(A, H)
    assert close_pairs <= 2*len(A)*(2*H+1)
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
