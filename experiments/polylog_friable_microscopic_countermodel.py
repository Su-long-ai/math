#!/usr/bin/env python3
"""Exact synthetic residue-row identities; no original-cutoff smooth claim."""
from collections import Counter
from itertools import product
from math import gcd


def gaps(A):
    return Counter(a-b for a in A for b in A)


def main():
    M, W = 5*7, 31**2
    B = [a+31*b for a, b in product(range(3), repeat=2)]
    units = [r for r in range(M) if gcd(r, M) == 1]
    R = len(units)
    starts = [r + M*(100*W*(2*R**2*i+i*i)+(17*i*i % (W//100+1)))
              for i, r in enumerate(units)]
    edge = max(starts)+M*max(B)
    S0 = 6*M*(edge//M+1)
    Delta = 3*M*(edge//M+1)
    T = S0 + Delta + edge
    A = [s+S0+M*b for s, b in product(starts, B)]
    assert len(set(A)) == R*len(B)
    assert T < 2*min(A) <= 2*max(A) <= 2*T
    G, H = gaps(A), gaps(B)
    E, EB = sum(k*k for k in G.values()), sum(k*k for k in H.values())
    assert E == (2*R**2-R)*EB
    for h, w in H.items():
        assert G[M*h] == R*w
    for p in (5, 7):
        assert all(gcd(a, p) == 1 for a in A)
        assert sum(w*w for h, w in G.items() if h and h % p == 0) >= (
            R**2*(EB-len(B)**2))
    twin = gaps(A+[a+Delta for a in A])
    assert sum(k*k for k in twin.values()) == 6*E
    for p in (5, 7):
        assert Delta % p == 0
        Hlong = sum(twin[Delta+M*h]**2+twin[-Delta+M*h]**2 for h in H)
        assert Hlong == 2*R**2*EB
    tests = 0
    for q in range(2, 75):
        d = gcd(M, q)
        q0 = q//d
        orbit = Counter((s+S0+M*(b+j)) % q
                        for s, b, j in product(starts, B, range(q0)))
        phi_d = sum(gcd(t, d) == 1 for t in range(d))
        for a in range(q):
            assert orbit[a] == (R*len(B)//phi_d if gcd(a, d) == 1 else 0)
            tests += 1
    print(f"synthetic microscopic rows: {R} unit rows, {E} exact energy, "
          f"{tests} full-period marginal atoms; marked short and long nonzero tested at 5 and 7")


if __name__ == "__main__":
    main()
