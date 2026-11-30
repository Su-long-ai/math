#!/usr/bin/env python3
"""Exact certificates and a same-input multi-q sample for the nonlinear open paths."""
from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import lcm, prod
from random import Random

import sympy as sp

E = (1, 1, -1, -1)
t = sp.Symbol("t")


def signed(a):
    return sum(e*x for e, x in zip(E, a))


def make_chart():
    r, s = sp.Integer(12), sp.Integer(23)
    w1, w2 = r, r**3/s**2
    T0 = 4*r*r/(s*(r**3+s**3))
    D1, D2 = r**4*T0, -s**4*T0
    A = (r*t+s*s, s*t-r*r, r*t-s*s, s*t+r*r)
    v = (w1*t+D1/2, w2*t+D2/2, w1*t-D1/2, w2*t-D2/2)
    assert sp.expand(signed(a*a*b for a, b in zip(A, v))) == 0
    C = sp.expand(signed(x**3 for x in v))
    Q = sp.expand(signed(a*b*b for a, b in zip(A, v)))
    assert C != 0 and t not in C.free_symbols
    lam = sp.Poly(-3*Q/C, t)
    assert lam.degree() == 2 and lam.LC() > 0 and lam.nth(1) == 0
    P = tuple(sp.Poly(a+lam.as_expr()*b, t) for a, b in zip(A, v))
    D0 = int(2*(s**6-r**6))
    assert sp.expand(signed(x.as_expr()**3 for x in P)) == D0
    assert P[0].LC() == P[2].LC() > P[1].LC() == P[3].LC() > 0
    assert (P[0]-P[2]).degree() == (P[1]-P[3]).degree() == 2
    assert (P[0]-P[3]).degree() == (P[1]-P[2]).degree() == 3
    assert sp.Poly(signed(x.as_expr() for x in P), t).degree() == 2
    assert sp.Poly(signed(x.as_expr()**2 for x in P), t).degree() == 5
    denom = lcm(*(int(q.q) for x in P for q in x.all_coeffs()))
    assert denom == 8467122257468928 and denom % 11 and denom % 17
    G = (P[0]-P[3]).clear_denoms()[1].primitive()[1]
    assert G.all_coeffs() == [
        52996158540325, -1416902548621560,
        -19755275980681728, 598148772034705920
    ]
    for g in [G.diff(), P[1]-P[2], P[0]-P[2], P[1]-P[3], *P]:
        assert sp.gcd(G, g).degree() == 0
    return P, D0, denom, G


def ratmod(x, m):
    f = Fraction(x)
    return (f.numerator*pow(f.denominator,-1,m)) % m


def local_certificates(P):
    assert [ratmod(x.eval(0),11) for x in P] == [5,6,6,5]
    for g in (P[0]-P[3],P[1]-P[2]):
        assert all(ratmod(a,11)==0 for a in g.all_coeffs())
        assert ratmod(g.nth(0)/11,11)
    ell = 17
    x = [ratmod(g.eval(0),ell) for g in P]
    assert x == [11,1,6,16]
    tested = 0
    Q = []
    for i in range(4):
        for tail in product(range(ell), repeat=3-i):
            u = (0,)*i+(1,)+tail
            tested += 1
            if signed(v**3 for v in u)%ell:
                continue
            if signed(a*a*b for a,b in zip(x,u))%ell:
                continue
            Q.append(signed(a*b*b for a,b in zip(x,u))%ell)
    assert tested == 5220 and len(Q) == 34 and all(Q)


def cross(x):
    a,b,c,d = x
    return a-c,b-d,a-d,b-c


def valuation1(x,p):
    return x%p == 0 and x%(p*p) != 0


def public(inner,outer):
    a,b,c,d = inner
    x,y,z,w = outer
    plus,minus = (a,b,z,w), (c,d,x,y)
    if len(set(plus+minus)) != 8 or sum(plus)==sum(minus):
        return False
    for k in (1,2):
        if ({u**k+v**k for u,v in combinations(plus,2)}
            & {u**k+v**k for u,v in combinations(minus,2)}):
            return False
    return not bool(sp.integer_nthroot(a**3+b**3+z**3,3)[1])


def actual_sample(P,D0,C,G):
    p,m,W = 10007,11,2000
    assert sp.isprime(p) and p%3==2
    K = C*p**3
    d = K**3*D0
    assert d%p**9==0 and d%p**10 and valuation1(d,m)
    coeff_rows = [[int(C*a.nth(i))*p**(3-i) for i in range(4)] for a in P]

    def lifted(j):
        return tuple(sum(c*j**i for i,c in enumerate(row)) for row in coeff_rows)

    jstar = 187*((3*W*p+186)//187)
    if jstar%p == 0:
        jstar += 187
    outer = lifted(jstar)
    assert all(a>0 and a%p and a%m for a in outer)
    assert signed(a**3 for a in outer) == d
    assert all(g%p and valuation1(g,m) for g in cross(outer)[2:])
    pool = {}
    candidates = []
    for q0 in sp.primerange(p+1,2*p):
        q = int(q0)
        if q%3!=2 or d%q==0 or len({x%q for x in outer})!=4 or any(x%q==0 for x in outer):
            continue
        gmod = sp.Poly(G,t, modulus=q)
        roots = [int(x)%q for x in gmod.ground_roots()]
        if not roots:
            continue
        for u in roots[:1]:
            h = ((p*u)*pow(187,-1,q))%q
            j = 187*h
            j += 187*q*((p*W-j+187*q-1)//(187*q))
            while j<2*p*W:
                if j%p and (K*G.eval(Fraction(j,p))) != 0:
                    inner = lifted(j)
                    if len({x%(p*q) for x in inner+outer}) == 8 and public(inner,outer):
                        g1,g2,g3,g4 = cross(inner)
                        assert signed(x**3 for x in inner)==d
                        assert all(x>0 and x%p and x%q and x%m for x in inner+outer)
                        assert valuation1(g1,p) and valuation1(g2,p)
                        assert g1%q and g2%q and g1%m and g2%m
                        assert g3%p and g4%p and g4%q
                        assert valuation1(g3,m) and valuation1(g4,m)
                        if valuation1(g3,q):
                            pool[j] = inner
                            candidates.append((j,q))
                j+=187*q
        if len({q0 for _,q0 in candidates}) >= 16:
            break
    assert len(candidates) >= 48
    rng = Random(26022911)
    sample = {j for j in pool if rng.randrange(2)}
    good = []
    used_roots = set(outer)
    for j,q in candidates:
        if j not in sample or set(pool[j]) & used_roots:
            continue
        target = {x%(p*q) for x in pool[j]+outer}
        conflict = {k for k in pool if k!=j and any(x%(p*q) in target for x in pool[k])}
        assert len(conflict)<=96
        if conflict & sample:
            continue
        good.append((j,q))
        used_roots.update(pool[j])
    assert len(good)>=8 and len({q for _,q in good})>=3
    q_used={q for _,q in good}
    forbidden={
        q: {x%(p*q) for j,qq in good if qq==q for x in pool[j]+outer}
        for q in q_used
    }
    A = used_roots | {x for x in range(1,3001) if x%p and x%m and all(
        x%q and x%(p*q) not in forbidden[q] for q in q_used)}
    for j,q in good:
        cells = Counter(x%(p*q) for x in A)
        assert all(cells[x%(p*q)]==1 for x in pool[j]+outer)
        assert valuation1(prod(cross(pool[j])),q) and prod(cross(outer))%q
    print(f"Same input: {len(good)} disjoint full-public exact comparisons across {len(q_used)} q labels")


if __name__=="__main__":
    chart = make_chart()
    local_certificates(chart[0])
    actual_sample(*chart)
