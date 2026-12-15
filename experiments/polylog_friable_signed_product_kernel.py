#!/usr/bin/env python3
"""Exact prime-square and prime-cube stationary product-tag checks."""
from collections import Counter
from itertools import product
from math import prod


def phase(z, k, l, ts, q):
    P = prod(z) % q
    return (sum(z)*(k*pow(P, -1, q)+l*P)+sum(t*v for t,v in zip(ts,z))) % q


def grad(z, k, l, ts, p):
    P = prod(z) % p
    I = pow(P, -1, p)
    A, B = (k*I+l*P) % p, (-k*I+l*P) % p
    H = sum(z) % p
    return tuple((A+t+H*B*pow(x, -1, p)) % p for x,t in zip(z,ts))


def base_points(k, l, ts, p):
    return [z for z in product(range(1,p), repeat=4) if not any(grad(z,k,l,ts,p))]


def cyclotomic(hist, p):
    q = len(hist)
    d = q//p
    return [hist[r]-hist[r%d+(p-1)*d] for r in range((p-1)*d)]


def exact_square(k, l, ts, p):
    q = p*p
    units = [v for v in range(q) if v % p]
    inv = {v: pow(v,-1,q) for v in units}
    brute = [0]*q
    for a,b,c,d in product(units, repeat=4):
        P = a*b*c*d % q
        v = ((a+b+c+d)*(k*inv[P]+l*P)+ts[0]*a+ts[1]*b+ts[2]*c+ts[3]*d) % q
        brute[v] += 1
    station = [0]*q
    critical = base_points(k,l,ts,p)
    for z in critical:
        station[phase(z,k,l,ts,q)] += p**4
    assert cyclotomic(brute,p) == cyclotomic(station,p)
    return len(critical)


def gauss_digit(z,k,l,ts,p):
    q = p**3
    origin = phase(z,k,l,ts,q)
    counts = [0]*p
    for v in product(range(p), repeat=4):
        zz = tuple(a+p*b for a,b in zip(z,v))
        diff = phase(zz,k,l,ts,q)-origin
        assert diff % (p*p) == 0
        counts[(diff//(p*p)) % p] += 1
    cor = [sum(counts[r]*counts[(r+d)%p] for r in range(p)) for d in range(p)]
    assert len(set(cor[1:])) == 1 and cor[0]-cor[1] == p**4


def main():
    exact = exact_square(1,1,(0,0,0,0),7)
    mixed = exact_square(1,1,(0,1,2,3),7)
    assert 0 < exact <= 8 and mixed <= 32
    tests = gs = empty = mixed_modes = physical = 0
    for p in (7, 11, 13, 19):
        squares = {v*v % p for v in range(p)}
        for t in range(p):
            k=l=1
            if (t*t-4*k*l) % p in squares or (t*t+60*k*l) % p == 0:
                continue
            ts = (t,)*4
            crit = base_points(k,l,ts,p)
            expected = [(v,)*4 for v in range(1,p)
                        if (5*l*pow(v,8,p)+t*pow(v,4,p)-3*k) % p == 0]
            assert crit == expected and len(crit) <= 8
            empty += not crit
            for z in crit[:2]:
                assert sum(z) % p != 0
                gauss_digit(z,k,l,ts,p)
                gs += 1
            tests += 1
        for ts in ((0,1,2,3), (1,1,1,2), (1,0,1,0), (0,1,1,2)):
            critical = base_points(1,1,ts,p)
            assert len(critical) <= 32 and all(sum(z)%p for z in critical)
            for z in critical:
                P = prod(z) % p
                A, B = (pow(P,-1,p)+P)%p, (P-pow(P,-1,p))%p
                assert B and all((A+t)%p for t in ts)
                assert (1+B*sum(pow((A+t)%p,-1,p) for t in ts))%p == 0
                physical += 1
            mixed_modes += 1
    assert not base_points(1,1,(0,0,0,0),19)
    for p in (7, 11, 13, 19):
        ts = (p-2,-2,-2,-2)
        q = p*p
        crit = base_points(1,1,ts,p)
        expected = Counter({p*v: (p-1)**2 for v in range(1,p)})
        actual = Counter(phase(z,1,1,ts,q) for z in crit if prod(z)%p == 1)
        assert actual == expected
        assert all(len(set(z)) == 1 and 5*prod(z)%p == p-3
                   for z in crit if prod(z)%p != 1)
        hist = [actual.get(r,0) for r in range(q)]
        assert cyclotomic(hist,p) == [-(p-1)**2]+[0]*((p-1)*p-1)
    assert tests and gs and empty and mixed_modes and physical
    print(f"signed product kernels: 2 direct prime-square checks ({exact}+{mixed} critical), "
          f"{tests} pure mode tables ({empty} empty), {gs} exact full-rank cubic digits, "
          f"{mixed_modes} mixed mode tables ({physical} physical critical points), 4 lift-only mixed guard checks")


if __name__ == "__main__":
    main()
