"""Exact signed secants, public-predicate check and scaled integer packing."""
from fractions import Fraction as F
from itertools import combinations
from math import lcm
import argparse
import random

P = (15, 19, -22)
Q = (19, 15, -22)
ANCHOR = (1, 8, 2, 3, 4)
BASE = F(2, 3)
RANK_PRIME = 1_000_000_007


def add(u, v):
    return tuple(a + b for a, b in zip(u, v))


def sub(u, v):
    return tuple(a - b for a, b in zip(u, v))


def mul(u, v):
    return tuple(a * b for a, b in zip(u, v))


def scal(a, v):
    return tuple(a * b for b in v)


def powers(v, k):
    return tuple(a**k for a in v)


def dot(u, v):
    return sum(mul(u, v))


def tangent(P0, s):
    a, b, c = P0
    d = (F(1), s, -(a*a + b*b*s)/(c*c))
    dd = (F(0), F(1), -F(b*b, c*c))
    assert dot(powers(P0, 2), d) == 0
    A, C = 3 * dot(P0, powers(d, 2)), sum(powers(d, 3))
    Ap, Cp = 6 * dot(P0, mul(d, dd)), 3 * dot(powers(d, 2), dd)
    f, fp = -A/C, (-Ap*C+A*Cp)/(C*C)
    return add(P0, scal(f, d)), add(scal(fp, d), scal(f, dd)), C


def secant(U, V, dU, dV):
    L, dL = sub(V, U), sub(dV, dU)
    A, C = 3 * dot(powers(U, 2), L), sum(powers(L, 3))
    Ap = 6 * dot(mul(U, dU), L) + 3 * dot(powers(U, 2), dL)
    Cp = 3 * dot(powers(L, 2), dL)
    f, fp = A/C, (Ap*C-A*Cp)/(C*C)
    return add(U, scal(f, L)), add(dU, add(scal(fp, L), scal(f, dL))), C


def phi(s, t):
    U, dU, c1 = tangent(P, s)
    V, dV, c2 = tangent(Q, t)
    W, dW_s, c3 = secant(U, V, dU, (0, 0, 0))
    _, dW_t, _ = secant(U, V, (0, 0, 0), dV)
    return W, dW_s, dW_t, (c1, c2, c3)


def labels(W):
    x, y, z = W
    h = x+y+z-4
    q = x*x + y*y - z*z - 16
    r = (x-4)*(y-4)*(x+z)*(y+z)
    assert 12*r == h**4 + 3*q*q - 4*(-478)*h
    return (h, q), (h, r)


def mod(x, p):
    return x.numerator * pow(x.denominator, -1, p) % p


def check(W):
    x, y, z = W
    positive = (1, 8, x, y)
    negative = (2, 3, 4, -z)
    assert min(x, y, -z) > 0 and max(x, y, -z) < 100
    assert len(set(positive + negative)) == 8
    assert sum(a**3 for a in positive) == sum(b**3 for b in negative)
    assert sum(positive) != sum(negative)
    for a, b in combinations(positive, 2):
        for c, d in combinations(negative, 2):
            assert a + b != c + d and a*a+b*b != c*c+d*d
    assert mod(1 + 8**3 + x**3, 13) == 6
    assert 6 not in {i**3 % 13 for i in range(13)}
    (h, q), (_, r) = labels(W)
    assert h and q and r and r != 60
    return h, q, r


def rank_mod(rows, p):
    rows = [list(row) for row in rows]
    stop = 0
    for j in range(len(rows[0])):
        k = next((k for k in range(stop, len(rows)) if rows[k][j]), None)
        if k is None:
            continue
        rows[stop], rows[k] = rows[k], rows[stop]
        inverse = pow(rows[stop][j], -1, p)
        for k in range(stop+1, len(rows)):
            c = rows[k][j]*inverse % p
            rows[k] = [(x-c*y) % p for x, y in zip(rows[k], rows[stop])]
        stop += 1
        if stop == len(rows):
            return stop
    return stop


def monomials(d):
    return [(i, j) for i in range(d+1) for j in range(d+1-i)]


def row(pt, powers0):
    x, y = (mod(a, RANK_PRIME) for a in pt)
    return tuple(pow(x, i, RANK_PRIME)*pow(y, j, RANK_PRIME) % RANK_PRIME
                 for i, j in powers0)


def can_add(candidate, old, dim):
    if len(old) < dim - 1:
        return rank_mod(old+[candidate], RANK_PRIME) == len(old)+1
    return all(rank_mod(list(subset)+[candidate], RANK_PRIME) == dim
               for subset in combinations(old, dim-1))


def pack(K, D, seed):
    powers0 = monomials(D)
    rows = [[], []]
    points = []
    seen = set(ANCHOR)
    rng = random.Random(seed)
    den = 10_000_019  # 13-unit
    assert den % 13
    for _ in range(100_000):
        s, t = (BASE + F(13*rng.randrange(-200, 201), den) for _ in range(2))
        W, *_ = phi(s, t)
        check(W)
        physical = (W[0], W[1], -W[2])
        if seen.intersection(physical):
            continue
        try:
            v = [row(p, powers0) for p in labels(W)]
        except ValueError:
            continue
        if any(not can_add(u, r, len(powers0)) for u, r in zip(v, rows)):
            continue
        seen.update(physical)
        points.append(W)
        for u, r in zip(v, rows):
            r.append(u)
        if len(points) == K:
            break
    assert len(points) == K
    scale = lcm(*(a.denominator for W in points for a in W))
    for W in points:
        scaled = tuple(scale * a for a in W)
        assert all(a.denominator == 1 for a in scaled)
        x, y, z = (a.numerator for a in scaled)
        assert sum(a**3 for a in (scale, 8*scale, x, y)) == sum(a**3 for a in (2*scale, 3*scale, 4*scale, -z))
    print(f"degree={D}; completions={K}; monomials={len(powers0)}; seed={seed}; "
          f"common-scale bits={scale.bit_length()}")
    print(f"Every {len(powers0)} points independent in both (H,Q) and (H,R). "
          "All scaled integer cubes verified.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--count", type=int, default=10)
    parser.add_argument("--degree", type=int, choices=(1, 2, 3), default=2)
    parser.add_argument("--seed", type=int, default=261130)
    args = parser.parse_args()
    assert 1 <= args.count <= 14
    W, ds, dt, C = phi(BASE, BASE)
    h, q, r = check(W)
    dsH, dtH = sum(ds), sum(dt)
    m = (W[0], W[1], -W[2])
    dsQ, dtQ = 2*dot(m, ds), 2*dot(m, dt)
    jac = dsH*dtQ-dtH*dsQ
    assert tuple(mod(c, 13) for c in C) == (1, 10, 5)
    assert tuple(mod(c, 19) for c in C) == (14, 14, 18)
    assert mod(jac, 19) == 3
    plus, minus = (1, 8, W[0], W[1]), (2, 3, 4, -W[2])
    assert min(abs(a-b) for a, b in combinations(plus+minus, 2)) > F(7,100)
    assert min(abs(a+b-c-d) for a,b in combinations(plus,2)
               for c,d in combinations(minus,2)) > 1
    assert min(abs(a*a+b*b-c*c-d*d) for a,b in combinations(plus,2)
               for c,d in combinations(minus,2)) > 13
    print("Base rational roots:", ", ".join(str(w) for w in W))
    print(f"Jacobian(H,Q) = {mod(jac, 19)} mod 19; anchored triple noncube = 6 mod 13.")
    pack(args.count, args.degree, args.seed)


if __name__ == "__main__":
    main()
