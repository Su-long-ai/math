#!/usr/bin/env python3
from collections import defaultdict
from math import log, isqrt
from random import Random


def val(x, p):
    assert x
    k = 0
    while x % p == 0:
        x //= p
        k += 1
    return k


def sample(p, q, r, seed):
    s = round(r * (3*log(q)-log(p))/(log(p)-log(q)))
    q0, qf, L = q**(3*r), q**(3*r+s), p**s
    rng = Random(seed)
    units = [u for u in range(L) if u % p]
    a = {u: rng.choice(units) for u in range(1, q0, 2)}
    inv = pow(qf, -1, L)
    Y = [v + qf*((a[v % q0]-v)*inv % L) for v in range(1, qf, 2)]
    A = [p**r*y for y in Y]
    D, X, M = p*q, qf*L, p**r*qf*L
    assert len(A) == qf//2
    assert 1 <= min(Y) <= max(Y) <= X
    assert len(set(Y)) == len(Y)
    assert all(val(x,p) == r and x%2 for x in A)
    assert 0.1 < M/len(A)**2 < 20
    max_depth = 3*r+s+2
    qj = 1
    for _ in range(max_depth):
        child = defaultdict(set)
        for x in A:
            t = x**3
            child[t%qj].add(t%(qj*D))
        assert max(map(len,child.values())) <= q
        qj *= D
    return Y, (q0, qf, L, X, a)


def check_prefix_val():
    for p in (2,3,5,17):
        for g in (0,1,2,3):
            for lo in range(1,50):
                if lo % p == 0:
                    continue
                for d in range(1,20):
                    hi = lo+p*d
                    assert val((p**g*hi)**3-(p**g*lo)**3,p) == 3*g+val(hi-lo,p)+(p==3)


def check_simple_derivative_refinement():
    for p in (2,3,5,7,11,13):
        for a,b,c in [(1,5,-19),(3,2,-9),(-2,0,21)]:
            P = lambda x: a*x**3+b*x*x+c*x
            for y in range(1,40):
                der = 3*a*y*y+2*b*y+c
                if not der:
                    continue
                g = val(der,p)
                for j in range(1,10):
                    x = y+j*p**(g+1)
                    assert val(P(x)-P(y),p) == val(x-y,p)+g


def check_footprint(Y, info, fraction):
    q0, qf, L, X, a = info
    plus = {(u+v)%X for u in Y for v in Y}
    minus = {(u-v)%X for u in Y for v in Y}
    assert len(plus) >= fraction*X/2
    assert len(minus) >= fraction*X/2
    for k in range(0,q0,2):
        S = {(a[u]+a[(k-u)%q0])%L for u in a}
        for j in range(qf//q0):
            v = k+j*q0
            assert S == {t%L for t in plus if t%qf == v}


if __name__ == '__main__':
    check_prefix_val()
    check_simple_derivative_refinement()
    Y, info = sample(17,4,1,21)
    check_footprint(Y,info,.60)
    Y, info = sample(17,4,2,22)
    q0,qf,L,X,a = info
    for k in range(0,128,2):
        S = {(a[u]+a[(k-u)%q0])%L for u in a}
        assert len(S) >= .92*L
        if k:
            T = {(a[u]-a[(u-k)%q0])%L for u in a}
            assert len(T) >= .92*L
    sample(5,2,3,23)
    print("composite affine cube profiles: PASS (actual adaptive nodes, exact CRT footprints, derivative valuations)")
