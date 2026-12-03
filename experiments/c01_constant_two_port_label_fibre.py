#!/usr/bin/env python3
"""Exact finite-field regression for constant two-port label fibres.

Pure cubic P(x)=x^3, retained primes p == 11 mod 12.
Fix exact center level t0=1 and target chords d1=(11,7), d2=(13,9).
Enumerate live center triples (X,j1,j2), complete the fourth center root
uniquely (cube map is bijective because p == 2 mod 3), and group by the
genuine two-port label (Z,Q) from integrator-center-score-two-port-generic-rank.

This is a finite-field physical control, not a CRT/integer counterexample.
"""
from collections import defaultdict
import random

def run(p, trials=2000):
    assert p % 12 == 11
    t0 = 1
    d1 = (11 % p, 7 % p)
    d2 = (13 % p, 9 % p)
    inv3 = pow(3, -1, p - 1)

    def inv(a): return pow(a % p, p - 2, p)
    def P(x): return x**3 % p
    def Q0(a,b): return (a*a + a*b + b*b) % p
    def cube_root(a): return pow(a % p, inv3, p)

    def zeta(c,d):
        x,y = c; z,w = d
        j = (x-y) % p; r = (z-w) % p
        den = (j-r) % p
        if j == 0 or r == 0 or den == 0:
            return None
        return ((P(x)-P(y)-P(z)+P(w))*r*inv(den)) % p

    def theta(c,d):
        x,y = c; z,w = d
        j = (x-y) % p; r = (z-w) % p
        if j == 0 or r == 0 or (z-x) % p == 0:
            return None
        qxy = Q0(x,y); qzw = Q0(z,w)
        qwy = Q0(w,y); qzx = Q0(z,x)
        if qxy == 0 or qzx == 0:
            return None
        lam = (qzw*inv(qxy) - r*inv(j)) % p
        mu = (qwy*inv(qzx) - (w-y)*inv((z-x) % p)) % p
        if lam == 0 or mu == 0:
            return None
        return lam*inv(mu) % p

    target_roots = set(d1+d2)
    fibres = defaultdict(list)

    for X in range(p):
        PX = P(X)
        for j1 in range(1,p):
            y1 = (X-j1) % p
            c1 = (X,y1)
            z1 = zeta(c1,d1)
            th1 = theta(c1,d1)
            if z1 is None or th1 is None:
                continue
            Py1 = P(y1)
            for j2 in range(1,p):
                if j2 == j1:
                    continue
                y2 = (X-j2) % p
                X2 = cube_root((t0-PX+Py1+P(y2)) % p)
                roots = {X,X2,y1,y2}
                if len(roots) < 4 or roots & target_roots:
                    continue
                c2 = (X,y2)
                z2 = zeta(c2,d2)
                th2 = theta(c2,d2)
                if z2 is None or th2 is None:
                    continue
                Z = (z2-z1) % p
                Q = th2*inv(th1) % p
                C = (Py1+P(y2)) % p
                fibres[(Z,Q)].append((X,j1,j2,X2,C))

    label, vals = max(fibres.items(), key=lambda kv: len(kv[1]))
    distinct_C = len({v[4] for v in vals})

    # One representative per C, then randomized greedy root-private thinning.
    by_C = {}
    for v in vals:
        by_C.setdefault(v[4],v)
    cand = list(by_C.values())

    def roots(v):
        X,j1,j2,X2,_ = v
        return {X,X2,(X-j1)%p,(X-j2)%p}

    rng = random.Random(0)
    best = []
    for _ in range(trials):
        order = list(range(len(cand)))
        rng.shuffle(order)
        used = set()
        chosen = []
        for idx in order:
            rr = roots(cand[idx])
            if rr.isdisjoint(used):
                used |= rr
                chosen.append(cand[idx])
        if len(chosen) > len(best):
            best = chosen

    return {
        "p": p,
        "label": label,
        "live_centers": sum(map(len,fibres.values())),
        "max_fibre": len(vals),
        "distinct_C": distinct_C,
        "root_private_greedy": len(best),
        "root_private_sample": best,
    }

if __name__ == "__main__":
    for p in (59,107):
        print(run(p))
