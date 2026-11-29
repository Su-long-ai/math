#!/usr/bin/env python3
"""Finite arithmetic checks for the square-sieve model. They do not prove cancellation."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd, isqrt


def legendre(x, p):
    if x % p == 0:
        return 0
    return 1 if pow(x % p, (p-1)//2, p) == 1 else -1


def candidates(A):
    chords = [(a-b, a**3-b**3) for a in A for b in A if a != b]
    lengths = sorted({h for h, _ in chords if h > 0})
    lookup = {(h,v) for h,v in chords}
    W = defaultdict(Counter)
    actual = 0
    possible = 0
    true_squares = 0
    for (h1,v1), (h2,v2), (h3,v3) in product(chords, repeat=3):
        m = v1-v2+v3
        for p in lengths:
            if m <= 0 or m % p or 4*m <= p**3 or h1-h2 == p-h3:
                continue
            k = m//p
            W[p][k] += 1
            N = 3*p*p*(4*k-p*p)
            assert N > 0
            sN = isqrt(N)
            if sN*sN == N:
                true_squares += 1
                if sN % (3*p) == 0:
                    s = sN//(3*p)
                    if (s+p) % 2 == 0:
                        a, b = (s+p)//2, (s-p)//2
                        if a in A and b in A:
                            assert a**3-b**3 == m
                            possible += 1
            actual += (p,m) in lookup
    assert actual == possible <= true_squares
    for q,r in [(11,13),(17,19),(11,23)]:
        D = q*r
        S0 = S1 = 0
        for p,row in W.items():
            for k,w in row.items():
                z = 3*(4*k-p*p)
                S0 += w * legendre(p*p*z,q) * legendre(p*p*z,r)
                if gcd(D,p) == 1:
                    S1 += w * legendre(z,q) * legendre(z,r)
            Wp = sum(row.values())
            residue = Counter()
            for k,w in row.items():
                residue[k % D] += w
            variance_D = sum((D*residue[i]-Wp)**2 for i in range(D))
            diagonal = sum(m*m for m in residue.values())
            assert variance_D == D*D*diagonal-D*Wp*Wp
        assert S0 == S1
    print("candidate lifts, Jacobi reduction, variance identities:", sorted(A),
          "weights", sum(sum(r.values()) for r in W.values()),
          "squares", true_squares, "real off-diagonal", actual)


def concentrated_row(L, j, D):
    assert j % 3 == 2 and 91*L <= 100*j <= 94*L
    g = 1 << (L-1).bit_length()
    xs = range((90*L+99)//100, L+1)
    ys = range((10*L+99)//100, (20*L)//100+1)
    inv = {pow(y,3,j): y for y in range(1,j+1)}
    assert len(inv)==j
    good=0
    for x1,x2,x3 in product(list(xs)[:4],repeat=3):
        for y1,y2 in product(ys,repeat=2):
            y3 = inv[(x1**3+x2**3+x3**3-y1**3-y2**3) % j]
            if len(set((x1,x2,x3,y1,y2,y3))) != 6:
                continue
            m0=x1**3+x2**3+x3**3-y1**3-y2**3-y3**3
            h=(x1-y1)+(x2-y2)
            v=j-(x3-y3)
            if 100*min(abs(x3-y3),abs(v)) < L:
                continue
            assert j != 0 and m0 % j == 0 and 4*m0 > j**3
            assert h > v and abs(h-v)*100>L
            assert 1 <= m0//j <= (3*L**3)//j
            good += 1
    assert good
    possible_residues={(g*g*k)%D for k in range(1,(3*L**3)//j+1)}
    assert 100*len(possible_residues) < 90*D
    print("structured row:", L,j,D,"six-distinct sample",good,
          "core support ceiling",len(possible_residues),"of",D)


if __name__ == "__main__":
    candidates({1,2,3,7,8,11})
    candidates({1,3,4,6,10,12,15})
    concentrated_row(121,113,251*257)
    concentrated_row(211,197,431*433)
