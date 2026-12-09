#!/usr/bin/env python3
"""Checks of the exact finite identities in two scalar high-amplitude notes."""
from collections import Counter
from cmath import exp, pi
from fractions import Fraction
from itertools import combinations, product
from math import cos


def conv(a, b):
    out = Counter()
    for x, c in a.items():
        for y, d in b.items():
            out[x+y] += c*d
    return out


def lazy_walk():
    roots = [1, 2, 4, 6, 7]
    B = list(combinations(roots, 3))
    f = lambda x: x**3 - 4*x
    Q = 1031  # greater than the absolute support diameter needed at zero
    atoms = []
    for y, sub in product(roots, B):
        freqs = [f(x)-f(y) for x in sub]
        exact = {0: 1}
        for d in freqs:
            one = Counter()
            for v, c in [(0, 6), (d, 1), (-d, 1)]:
                one[v] += c
            exact = conv(exact, one)
        assert all(k == 0 or k % Q for k in exact)
        atom = exact[0]/8**len(freqs)
        samples = [prod_char(Fraction(j, Q), freqs) for j in range(Q)]
        assert abs(sum(samples)/Q - atom) < 1e-12
        atoms.append(atom)
    assert min(atoms) > 0
    for j in range(1, 34):
        u = Fraction(j, 71)
        a = sum(prod_char(u, [f(x)-f(y) for x in sub])
                for y, sub in product(roots, B))/(len(roots)*len(B))
        norm = abs(sum(exp(2j*pi*float(u)*f(x)) for x in roots))
        assert a + 1e-13 >= exp(-1.5*(1-norm**2/len(roots)**2)).real


def prod_char(u, freqs):
    v = 1.0
    for d in freqs:
        v *= 0.75 + cos(2*pi*float(u*d))/4
    return v


def weighted_carrier():
    N, d1, d2, L1, L2, s = 197, 5, 11, 3, 4, 2
    beta, center = Fraction(5, 233), 6
    orig = {(center+d1*i+d2*j) % N for i, j in product(range(L1), range(L2))}
    assert len(orig) == L1*L2
    def pad(L):
        out = {j: Fraction(1) for j in range(-(3*s+1)*L,(3*s+1)*L+1)}
        D = {j: Fraction(1, 2*L+1) for j in range(-L,L+1)}
        for _ in range(2*s):
            out = conv(out, D)
        assert all(out[i] == 1 for i in range(L))
        return out
    a, b = pad(L1), pad(L2)
    def e(u):
        return exp(2j*pi*float(u))
    vals = [x**3-2*x for x in [1, 3, 4, 6]]
    direct = sum(float(w*v)*abs(sum(e((beta+Fraction(center+d1*i+d2*j,N))*x)
                                      for x in vals))**2
                 for i, w in a.items() for j, v in b.items())
    expanded = sum(e((beta+Fraction(center,N))*(x-y))
                   *sum(float(w)*e(Fraction(d1*i*(x-y),N)) for i,w in a.items())
                   *sum(float(v)*e(Fraction(d2*j*(x-y),N)) for j,v in b.items())
                   for x,y in product(vals, repeat=2))
    assert abs(direct-expanded) < 1e-6


def weighted_transfer():
    roots = [1, 2, 4, 6, 7]
    scores = [x**3-4*x for x in roots]
    n = len(scores)
    beta, k = 0.31, 0.11
    weights = [(1-0.003*i)*exp(-2j*pi*beta*d) for i,d in enumerate(scores)]
    count = 0
    for j in range(-100,101):
        theta = beta+j/10000
        val = abs(sum(w*exp(2j*pi*theta*d) for w,d in zip(weights,scores)))
        if val >= n-k:
            count += 1
            anchored = abs(sum(exp(2j*pi*(theta-beta)*d) for d in scores))
            assert anchored >= n-8*k-1e-12
    assert count >= 2


def exponents():
    # θ=n^-τ, V=n^v. Cube the raw rank-one AP inequality and pass to mV^8/N.
    for r,v,tau in product(range(1,8), [Fraction(3,4),Fraction(7,8),1],
                           [0,Fraction(1,20)]):
        s = (r+1)//2
        w = Fraction(1-v+Fraction(tau,2), s)
        raw_B = 3-6*v+3*tau+r*w
        endpoint = raw_B-tau+8*v
        assert endpoint == 5+(2-Fraction(r,s))*(v-1)+(2+Fraction(r,2*s))*tau
        assert (2-Fraction(r,s))*(v-1) <= 0
    for sigma,c in [(Fraction(1,100),Fraction(1,50)),(Fraction(1,40),Fraction(1,20))]:
        assert 3+c < Fraction(7,2)*(1-sigma)


if __name__ == "__main__":
    lazy_walk()
    weighted_carrier()
    weighted_transfer()
    exponents()
    print("high carrier and near-unit regressions PASS")
