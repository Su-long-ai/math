#!/usr/bin/env python3
"""Small exact check of the cubic congruence positions and factor splitting."""

from collections import Counter, defaultdict
from itertools import product
from math import gcd, isqrt
from random import Random


def check(a, b, c, M):
    P = lambda x: a*x**3+b*x**2+c*x
    pairs = [(x,y,P(x)-P(y)) for x,y in product(range(1,M+1),repeat=2)
             if P(x) != P(y)]
    for d in range(1, 110):
        by = defaultdict(list)
        for x,y,score in pairs:
            if score % d:
                continue
            h, z = x-y, x+y
            K = a*(x*x+x*y+y*y)+b*z+c
            assert h*K == score and h and K
            d1 = gcd(d, h)
            d2 = d//d1
            assert h % d1 == K % d2 == 0
            X, Y = 3*a*x+b, 3*a*y+b
            assert X*X+X*Y+Y*Y == 9*a*K+3*b*b-9*a*c
            assert X*X+X*Y+Y*Y > 0
            q = 12*a*K-3*a*a*h*h-12*a*c+4*b*b
            assert q >= 0 and isqrt(q)**2 == q == (3*a*z+2*b)**2
            by[d1].append((h,K,z))
        for d1, triples in by.items():
            assert len(set(triples)) == len(triples)
            ks_at_h = defaultdict(list)
            for h,K,z in triples:
                ks_at_h[h].append((K,z))
            for h, Kz in ks_at_h.items():
                keys = Counter(K for K,_ in Kz)
                assert max(keys.values()) <= 2


if __name__ == '__main__':
    rng = Random(881)
    for _ in range(30):
        check(rng.choice((-3,-2,-1,1,2,3)), rng.randrange(-9,10),
              rng.randrange(-9,10), rng.randrange(12,25))
    print("PASS: 30 cubics, exact norm/square and factor splits modulo 1..109")
