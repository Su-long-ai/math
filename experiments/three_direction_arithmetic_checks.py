#!/usr/bin/env python3
"""Check exact direction divisibility and a rank-three non-cubic witness."""

from collections import defaultdict
from itertools import combinations, product
from math import gcd
from random import Random


def witness(prime, T):
    assert 8*T*T < prime
    S = [1+2*T*i+i*i % T for i in range(T)]
    deltas = {(x-y) % prime for x,y in product(S, repeat=2) if x != y}
    assert len(deltas) == T*(T-1)
    pts = [(s,(s+x) % prime,s*x % prime)
           for s in range(1,prime) if s not in S for x in S]
    for i,j in combinations(range(3),2):
        assert len({(v[i],v[j]) for v in pts}) == len(pts)
    by = defaultdict(list)
    for s,b,c in pts:
        by[s].append((b,c))
    diffs = {(b-z,c-w) for rows in by.values()
             for (b,c),(z,w) in product(rows,repeat=2) if (b,c) != (z,w)}
    assert len(diffs) == (prime-1-T)*T*(T-1)
    d2,d3 = prime**8+1,prime**8+10*prime
    assert len({d2*i+d3*j for i,j in diffs}) == len(diffs)


def direction_check(rng):
    d1,d2 = (rng.randrange(50,300) for _ in range(2))
    h = rng.randrange(2,100)
    coeffs = [(i,j) for i,j in product(range(-10,11),repeat=2)
              if (d1*i+d2*j) % h == 0]
    q = h//gcd(h,gcd(d1,d2))
    for (i,j),(u,v) in combinations(coeffs,2):
        assert (i*v-j*u) % q == 0


if __name__ == "__main__":
    for prime,T in ((83,3),(211,5),(409,7),(983,11)):
        witness(prime,T)
    rng = Random(672)
    for _ in range(80):
        direction_check(rng)
    print("PASS: 4 no-axis rank-three boxes and 80 exact primitive-direction checks")
