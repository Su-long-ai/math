#!/usr/bin/env python3
"""Targeted exact-level scan on non-interval sparse root sets.

Requires SymPy only for factoring candidate levels.  The integer record join,
generic-unit filters, and projective heights are exact.
"""
from collections import defaultdict
from math import gcd, isqrt
import random
from sympy import factorint

THRESHOLD_DENOMINATOR = 4


def projective_height(num, den, p):
    alpha = (num * pow(den, -1, p)) % p
    best = p
    for u in range(1, isqrt(p) + 2):
        v = (u * alpha) % p
        if v > p // 2:
            v -= p
        v = abs(v)
        if v and gcd(u, v) == 1:
            best = min(best, max(u, v))
    return alpha, best


def pair_score_table(A):
    score = defaultdict(list)
    cube = {x: x ** 3 for x in A}
    for x in A:
        for y in A:
            if x != y:
                score[cube[x] - cube[y]].append((x, y))
    return score, cube


def exact_records(score, T):
    out = []
    for s, left in score.items():
        right = score.get(s - T, ())
        for x, y in left:
            for z, w in right:
                if len({x, y, z, w}) == 4:
                    out.append((x, y, z, w))
    return out


def eligible_high(records, cube, p):
    high = []
    for x, y, z, w in records:
        if any(v % p == 0 for v in (x, y, z, w)):
            continue
        j, jp, k, ell = x-y, z-w, x-z, y-w
        if any(v % p == 0 for v in (j, jp, k, ell)):
            continue

        g = (cube[x] - cube[y]) % p
        gx = (cube[x] - cube[z]) % p
        if not g or not gx:
            continue
        if g != (cube[z] - cube[w]) % p:
            raise AssertionError("first-switch row identity")
        if gx != (cube[y] - cube[w]) % p:
            raise AssertionError("crossed-switch row identity")

        h = x-y-z+w
        q = x*x-y*y-z*z+w*w
        R = (x-y)*(x-z)*(w-y)*(w-z)
        Delta = j*jp*((z+w)-(x+y))
        Omega = j*(z*z+z*w+w*w)-jp*(x*x+x*y+y*y)
        if any(v % p == 0 for v in (h,q,R,Delta,Omega)):
            continue

        alpha, ha = projective_height(j, jp, p)
        beta, hb = projective_height(k, ell, p)
        if THRESHOLD_DENOMINATOR**2*ha*ha < p:
            continue
        if THRESHOLD_DENOMINATOR**2*hb*hb < p:
            continue
        high.append((x,y,z,w,alpha,beta,ha,hb,g,gx))
    return high


def prime_factors_in_range(t, n, pmin, pmax):
    return [
        int(p) for p in factorint(abs(t))
        if p > n and pmin <= int(p) <= pmax
    ]


def scan(A, anchor_count, candidate_count, seed):
    A = sorted(set(A))
    n, M = len(A), max(A)
    score, cube = pair_score_table(A)
    scores = list(score)
    rng = random.Random(seed+n+M)
    anchors = rng.sample(scores, min(anchor_count, len(scores)))
    pmin, pmax = int(.25*n*n), int(1.5*n*n)
    seen_t, found = set(), []

    for s0 in anchors:
        for s1 in scores:
            t = s0-s1
            if not t or t in seen_t:
                continue
            seen_t.add(t)
            primes = prime_factors_in_range(t,n,pmin,pmax)
            if primes:
                records = exact_records(score,t)
                if len(records) >= 4:
                    for p in primes:
                        high = eligible_high(records,cube,p)
                        if len(high) < 4:
                            continue
                        supports = defaultdict(list)
                        shapes = defaultdict(set)
                        for r in high:
                            supports[tuple(sorted(r[:4]))].append(r)
                            shapes[(r[4],r[5],r[3] % p)].add((r[2]-r[3]) % p)
                        if any(len(v) != 4 for v in supports.values()):
                            raise AssertionError("four role orientations must deduplicate")
                        found.append({
                            "p":p,"t":t,"raw":len(records),"high":len(high),
                            "foursets":len(supports),
                            "max_radii":max(map(len,shapes.values())),
                        })
            if len(seen_t) >= candidate_count:
                break
        if len(seen_t) >= candidate_count:
            break

    found.sort(key=lambda x:(x["foursets"],x["high"]),reverse=True)
    return {
        "n":n,"M":M,"sampled_t":len(seen_t),"found_levels":len(found),
        "best":found[0] if found else None,
    }


def two_progressions(n):
    L, step = n//2, 2*n
    return [step*i+off for i in range(L) for off in (1,n+1)]


def three_progressions(n):
    L, step = n//3, 3*n
    return [step*i+off for i in range(L) for off in (1,n+1,2*n+1)]


def quadratic_sparse(n):
    return [n*i+i*i+1 for i in range(n)]


def random_sparse(n, seed=42):
    return sorted(random.Random(seed).sample(range(1,n*n+1),n))


def two_blocks(n):
    L, gap = n//2, n*n//2
    return list(range(1,L+1))+list(range(gap+1,gap+L+1))


def digit_grid(m):
    base = m**3
    return [base*i+j for i in range(1,m+1) for j in range(1,m+1)]


if __name__ == "__main__":
    tests = [
        ("two-AP", two_progressions(90), 5, 800, 7),
        ("three-AP", three_progressions(90), 5, 800, 7),
        ("quadratic", quadratic_sparse(90), 5, 800, 7),
        ("random", random_sparse(90), 5, 800, 7),
        ("two-block-80", two_blocks(80), 8, 2000, 91),
        ("two-block-100", two_blocks(100), 8, 2000, 91),
        ("two-block-120", two_blocks(120), 8, 2000, 91),
        ("grid-8x8", digit_grid(8), 6, 1500, 33),
        ("grid-10x10", digit_grid(10), 6, 1500, 33),
        ("grid-12x12", digit_grid(12), 6, 1500, 33),
    ]
    for name,A,anchors,candidates,seed in tests:
        s=scan(A,anchors,candidates,seed)
        b=s["best"]
        if b is None:
            print(name,s["n"],s["M"],"no high candidate")
        else:
            print(
                name,f"n={s['n']} M={s['M']} sampled_t={s['sampled_t']} "
                f"found_levels={s['found_levels']} best_p={b['p']} best_t={b['t']} "
                f"raw={b['raw']} high={b['high']} unique_foursets={b['foursets']} "
                f"max_radii={b['max_radii']}"
            )
