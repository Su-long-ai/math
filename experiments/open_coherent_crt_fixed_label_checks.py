#!/usr/bin/env python3
"""Exact rational and integer checks for open-coherent-crt-fixed-label-obstruction.md."""

from fractions import Fraction as F
from itertools import combinations
from math import lcm, prod

from sympy import integer_nthroot, isprime, nextprime

EPS = (1, 1, -1, -1)


def moment(x, j):
    return sum(e * a**j for e, a in zip(EPS, x))


def v_p(x, p):
    n, d = F(x).numerator, F(x).denominator
    assert n
    i = 0
    while n % p == 0:
        i += 1
        n //= p
    while d % p == 0:
        i -= 1
        d //= p
    return i


def residue(x, p):
    f = F(x)
    return f.numerator * pow(f.denominator, -1, p) % p


def tangent_data(r, s, w2, t):
    w1 = r
    T0 = F(4*r*s*(s*w1-r*w2), s**6-r**6)
    D1, D2 = r**4*T0, -s**4*T0
    V = (r, s, r, s)
    W = (w1, w2, w1, w2)
    Delta = (s*s, -r*r, -s*s, r*r)
    A = tuple(t*v+d for v, d in zip(V, Delta))
    Z = (D1/2, D2/2, -D1/2, -D2/2)
    v = tuple(t*w+z for w, z in zip(W, Z))
    assert sum(i*a*a*h for i, a, h in zip(EPS, A, v)) == 0
    cp = 3*(w1*w1*D1+w2*w2*D2)
    qp = 2*(r*w1*D1+s*w2*D2+s*s*w1*w1-r*r*w2*w2)
    C = cp*t*t+(D1**3+D2**3)/4
    Q = qp*t*t+(s*s*D1*D1-r*r*D2*D2)/2
    assert C == moment(v, 3)
    assert Q == sum(i*a*h*h for i, a, h in zip(EPS, A, v))
    lam = -3*Q/C
    O = tuple(a+lam*h for a, h in zip(A, v))
    assert moment(O, 3) == moment(A, 3) == 2*(s**6-r**6)
    return O, lam, F(-3*qp, cp), D1, D2


def check_real_limit():
    r, s, w2 = 1, 2, F(3, 5)
    _, _, lam, D1, D2 = tangent_data(r, s, w2, 100)
    assert (lam, D1, D2) == (F(65, 68), F(8, 45), -F(128, 45))
    assert (r+lam*r, s+lam*w2, s*s+lam*D1/2, -r*r+lam*D2/2) == (
        F(133, 68), F(175, 68), F(625, 153), F(-361, 153)
    )


def oriented_crosses(x):
    a, b, c, d = x
    return a-c, b-d, a-d, b-c


def nonpublic_failure(inner, outer):
    a, b, c, d = inner
    u, v, w, z = outer
    lhs, rhs = (a, b, w, z), (c, d, u, v)
    if len(set(lhs+rhs)) != 8 or sum(lhs) == sum(rhs):
        return True
    for power in (1, 2):
        lvals = {x**power+y**power for x, y in combinations(lhs, 2)}
        rvals = {x**power+y**power for x, y in combinations(rhs, 2)}
        if lvals & rvals:
            return True
    return bool(integer_nthroot(a**3+b**3+w**3, 3)[1])


def example(m):
    p = 1_000_000_007
    assert all(isprime(l) and l % 3 == 2 for l in (p, m))
    r, s = m+1, 2*m+1
    de = (10*m*m)//(7*s)
    e = -F(m*m, de)
    w2 = s+e
    T = 200*m + (2-pow(p, -1, m)) % m
    t0 = F(T*p+1, p)
    O, lam, leading, D1, D2 = tangent_data(r, s, w2, t0)
    assert residue(lam, m) == m-1 and v_p(D1, m) == v_p(D2, m) == 1
    assert [residue(o, m) for o in O] == [1, m-1, m-1, 1]
    assert all(v_p(o, p) == -1 for o in O)
    assert residue(p*O[0], p) != residue(p*O[1], p)
    assert residue(p*O[0], p) == residue(r+leading*r, p)
    assert residue(p*O[1], p) == residue(s+leading*w2, p)
    assert all(v_p(g, m) == 1 for g in oriented_crosses(O)[2:])
    K = lcm(*(o.denominator for o in O))
    assert v_p(K, p) == 1 and K % m and all(o > 0 for o in O)
    outer = tuple(int(K*o) for o in O)
    assert all(F(a) == K*o for a, o in zip(outer, O))
    d0 = moment(outer, 3)
    assert d0 == 2*K**3*(s**6-r**6) and d0
    bins = (r*r+r*s+s*s, s*s+r*s-r*r, r*r+r*s-s*s)
    q = int(nextprime(10**6+m))
    while q % 3 != 2 or q == p or d0 % q == 0:
        q = int(nextprime(q))
    while True:
        scores = [a % q for a in outer] + [K*a % q for a in bins]
        if q % 3 == 2 and len(set(scores)) == 7 and 0 not in scores and K % q and d0 % q:
            break
        q = int(nextprime(q))
    assert v_p(d0, p) == 3 and v_p(d0, q) == 0 and v_p(d0, m) == 1
    assert all(g % (p*q) and g % p and g % q and v_p(g,m) == 1 for g in oriented_crosses(outer)[2:])
    assert moment(outer, 1) != 2*K*(s*s-r*r)
    assert moment(outer, 2)
    target_q, target_m = K*(r+s) % q, 3*K % m
    start = target_q + q*((target_m-target_q)*pow(q,-1,m) % m)
    low = 2000*K*m
    start += q*m*((low-start + q*m-1)//(q*m))
    cells = {x % (p*q) for x in outer}
    chosen = 0
    for i in range(1000):
        t = start+i*q*m
        if t % p == 0 or (K*(r+s)-t) % q**2 == 0:
            continue
        inner = (r*t+K*s*s, s*t-K*r*r, r*t-K*s*s, s*t+K*r*r)
        g1, g2, g3, g4 = oriented_crosses(inner)
        if {x % (p*q) for x in inner} & cells or nonpublic_failure(inner, outer):
            continue
        assert min(inner) > 0 and moment(inner, 3) == d0
        assert [v_p(g,p) for g in (g1,g2,g3,g4)] == [1,1,0,0]
        assert [v_p(g,q) for g in (g1,g2,g3,g4)] == [0,0,1,0]
        assert [v_p(g,m) for g in (g1,g2,g3,g4)] == [0,0,1,1]
        assert v_p(prod((g1,g2,g3,g4)),q) == 1
        assert v_p(prod(oriented_crosses(outer)),q) == 0
        assert all(x % p and x % q and x % m for x in inner+outer)
        assert len({x % m for x in inner}) == len({x % m for x in outer}) == 2
        assert len({x % (p*q) for x in inner}) == 4
        cells.update(x % (p*q) for x in inner)
        chosen += 1
        if chosen == 24:
            break
    assert chosen == 24
    print(f"m={m}, p={p}, q={q}, {chosen} disjoint public paths at one exact level")


if __name__ == "__main__":
    check_real_limit()
    for m in (11, 101, 10007):
        example(m)
