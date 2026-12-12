#!/usr/bin/env python3
"""Exact real raw square-bank inventories and p-adic row slope distinction."""
from collections import Counter, defaultdict
from itertools import product
from math import isqrt


def prime(p):
    return p > 1 and all(p % k for k in range(2, isqrt(p)+1))


def check_bank():
    a0 = 521
    A = [2*a0*r+(r*r % a0) for r in range(1,a0)]
    assert len(A) == 520
    r = Counter(x-y for x,y in product(A,repeat=2))
    assert max(c for h,c in r.items() if h) == 1
    E = sum(c*c for c in r.values())
    assert E == 2*len(A)**2-len(A)
    P = [p for p in range(97,239) if prime(p)]
    M = max(A)
    w = Counter()
    for p in P:
        for k in range(1,(M-min(A))//(p*p)+1):
            w[p*p*k] += 1
            w[-p*p*k] += 1
    actual = 0
    aliases = []
    for p in P:
        h = Counter(x % (p*p) for x in A)
        collisions = sum(a*(a-1) for a in h.values())
        actual += collisions
        residues = Counter(x % p for x in A)
        retain = [x for x in A if h[x % (p*p)] == 1 and residues[x % p] <= 15]
        for f,b in [(lambda x: x**3,0),(lambda x: x**3+2*x,2)]:
            unit = [x for x in retain if (3*x*x+b)%p]
            coarse = max(Counter(f(x)%p for x in unit).values())
            deep = max(Counter(f(x)%(p*p) for x in unit).values())
            assert coarse <= 45 and deep <= 3
            if not b and p%3==2:
                assert deep == 1
            aliases.append((p,len(unit),deep))
    summation = sum(r[d]*wt for d,wt in w.items())
    assert actual == summation
    assert actual*actual <= E*sum(v*v for v in w.values())
    print("square_bank",dict(n=len(A),pcount=len(P),height=M,raw_E=E,
          ordered_square_collisions=actual,min_retained=min(x[1] for x in aliases),
          deep_cap=max(x[2] for x in aliases)))


def check_receiver():
    A = [1,2,3,5,6,8,9,10,12,13,16,19,23,24,25,26,29,31,34,37,41,53]
    for p in [7,11,13]:
        q = p**3
        S = [x**3+2*x for x in A if (3*x*x+2)%p]
        score_diff = Counter(a-b for a,b in product(S, repeat=2))
        rows = defaultdict(set)
        for s1,s2,s3 in product(S,repeat=3):
            sigma = s1+s2+s3
            for alpha in [2,2+p,2+p*p,3]:
                assert alpha%p not in [0,1]
                t = (s2+alpha*s3)%q
                rows[(sigma,alpha,t)].add((s1,s2,s3))
        hit = Counter()
        # Two owner directions differ in their first, second or third digit.
        for (sigma,alpha,t),triples in rows.items():
            for s in triples:
                for beta,wanted in [(3,3),(2+p,2),(2+p*p,1)]:
                    if alpha != 2:
                        continue
                    tt = (s[1]+beta*s[2])%q
                    overlap = triples & rows[(sigma,beta,tt)]
                    assert s in overlap
                    assert all(x[2]%(p**wanted) == s[2]%(p**wanted) for x in overlap)
                    hit[wanted] += len(overlap)
        for alpha in [2,2+p,2+p*p,3]:
            left = sum(len(S0)**2 for (sigma,alpha0,t),S0 in rows.items() if alpha0==alpha)
            # Expand exact total and modular row via three genuine chord labels.
            right = sum(cnt*score_diff.get(d2,0)*score_diff.get(-d2-d3,0)
                        for d3,cnt in score_diff.items() for d2 in score_diff
                        if (d2+alpha*d3)%q==0)
            assert left == right
        assert len(hit) == 3
        print("primitive_shared_ternary",dict(p=p,q=q,n=len(S),levels=len(rows),
              overlap_by_pin_digits=dict(hit)))


if __name__ == "__main__":
    check_bank()
    check_receiver()
    print("PASS: actual square-prime cap and primitive deep-row pair counting")
