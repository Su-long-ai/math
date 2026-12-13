#!/usr/bin/env python3
"""Finite physical CRT trace and one-axis spectral regularization checks."""

from collections import Counter, defaultdict
from fractions import Fraction
import cmath
import math


def e(q, x):
    return cmath.exp(2j * math.pi * (x % q) / q)


def walk_test(X, coeffs, p, q):
    a, b, c, d = coeffs
    f = {x: ((a*x+b)*x+c)*x+d for x in X}
    ys = {x: 3*a*x+b for x in X}
    assert min(ys.values()) > 0
    kap = 9*a*c-3*b*b
    groups_p, groups_q, cells = defaultdict(list), defaultdict(list), defaultdict(list)
    for x in X:
        groups_p[x % p].append(x)
        groups_q[x % q].append(x)
        cells[(x % p, x % q)].append(x)

    repeated = Counter()
    exact = Counter()
    one_head = defaultdict(set)
    total = 0
    for x in X:
        for y in groups_p[x % p]:
            for z in groups_q[y % q]:
                for w in cells[(z % p, x % q)]:
                    total += 1
                    if x == y or y == z or z == w or w == x:
                        repeated["adjacent"] += 1
                        continue
                    if len({x,y,z,w}) != 4:
                        assert len({(v % p, v % q) for v in (x,y,z,w)}) == 1
                        repeated["parallel"] += 1
                        continue
                    D1, Df = x-y+z-w, f[x]-f[y]+f[z]-f[w]
                    assert D1 % (p*q) == 0 and Df % (p*q) == 0
                    exact[D1,Df] += 1
                    signed = -ys[y], ys[z], -ys[w]
                    S = 3*a*D1-ys[x]
                    cub = 27*a*a*Df-kap*3*a*D1-ys[x]**3
                    assert sum(signed) == S and sum(t**3 for t in signed) == cub
                    aa, bb, cc = signed[0]+signed[1], signed[1]+signed[2], signed[2]+signed[0]
                    assert aa*bb*cc != 0 and 3*aa*bb*cc == S**3-cub
                    assert (aa-bb+cc, aa+bb-cc, -aa+bb+cc) == tuple(2*u for u in signed)
                    key = (D1, Df, x)
                    assert (aa, bb, cc) not in one_head[key]
                    one_head[key].add((aa, bb, cc))

    eraw_p = sum(len(v)**2 for v in groups_p.values())
    eraw_q = sum(len(v)**2 for v in groups_q.values())
    eraw_pq = sum(len(v)**2 for v in cells.values())
    assert total <= eraw_pq**2
    assert repeated["adjacent"] <= 2*(math.sqrt(eraw_p)+math.sqrt(eraw_q))*eraw_pq
    assert repeated["parallel"] <= sum(len(v)**3 for v in cells.values())
    assert total == sum(repeated.values()) + sum(exact.values())
    assert sum(m*m for m in exact.values()) <= max(exact.values())*sum(exact.values())

    # Deliberately try a small external modulus with real aliases. Check finite
    # Fourier orthogonality against those alias buckets, not against exact equality.
    s, r = 19, 23
    for u, v in ((0, 0), (1, -3), (4, 6)):
        weights = defaultdict(complex)
        for (D1,Df), num in exact.items():
            weights[D1%s,Df%s] += num*e(r,u*Df+v*D1)
        lhs = sum(
            abs(sum(w*e(s,g*j+h*k) for (j,k),w in weights.items()))**2
            for g in range(s) for h in range(s)
        ) / s**2
        rhs = sum(abs(w)**2 for w in weights.values())
        assert math.isclose(lhs, rhs, rel_tol=1e-10, abs_tol=1e-9)
    return total, sum(exact.values()), sum(m*m for m in exact.values()), max(exact.values())


def spectral_test():
    r, s, h = 31, 127, 43
    V = [a+r*((a*a+2*a+1) % 3) for a in range(r)]
    defects = {V[a]+V[b]-V[(a+b)%r] for a in range(r) for b in range(r)}
    phi = [e(s, -h*z) for z in V]
    hat = [sum(phi[a]*e(r,-k*a) for a in range(r))/r for k in range(r)]
    assert sum(abs(z)**3 for z in hat) <= 1+1e-10
    palette = {d1-d2 for d1 in defects for d2 in defects}
    for a in range(r):
        val, factor = 0j, 0j
        for b in range(r):
            for c in range(r):
                d = (b+c-a) % r
                change = V[b]+V[c]-V[d]-V[a]
                assert change in palette
                val += phi[b]*phi[c]*phi[d].conjugate()
                factor += e(s, -h*change)
        rhs = sum(hat[k]*abs(hat[k])**2*e(r,k*a) for k in range(r))
        assert abs(val/r**2 - rhs) < 1e-10
        assert abs(val - phi[a]*factor) < 1e-8

    # Keeping the canonical raw spectral center destroys full external raw
    # orthogonality even though it is just one mode.
    pq = 77
    for g in range(s):
        center = -round(Fraction(g*pq*r,s))
        for j in (-20,-1,0,7,29):
            left = Fraction(g*pq*j,s)+Fraction(center*j,r)
            right = (Fraction(g*pq*r,s)+center)*j/r
            assert left == right and abs(Fraction(g*pq*r,s)+center) <= Fraction(1,2)
    return len(defects), len(palette)


if __name__ == "__main__":
    cases = [
        (tuple(range(1,54)), (1,0,0,0), 3,5),
        (tuple(x for x in range(1,65) if x%7 != 0), (2,1,-4,9), 5,7),
        (tuple(x for x in range(4,77) if x*x%17 in {1,2,4,8,9,13,15,16}), (3,-2,5,7), 3,7),
    ]
    for X,f,p,q in cases:
        print(f"physical trace p={p} q={q} total/proper/joint-square/max={walk_test(X,f,p,q)}")
    print(f"exact regularization defects/difference-palette={spectral_test()}")
