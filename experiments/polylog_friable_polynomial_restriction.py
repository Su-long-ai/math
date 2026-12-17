#!/usr/bin/env python3
"""Finite identities and bounds, not a verification of the asymptotic theorems."""
from collections import Counter, defaultdict
from cmath import exp, pi
from fractions import Fraction as Q
from itertools import product
from math import ceil, gcd, prod


def wave(t):
    return exp(2j*pi*float(t % 1))


def close(z, w):
    return abs(z-w) < 1e-7*(1+abs(w))


def factors(n):
    f = Counter()
    p = 2
    while p*p <= n:
        while n % p == 0:
            f[p] += 1
            n //= p
        p += 1
    if n > 1:
        f[n] += 1
    return f


def roots():
    checks = 0
    for m in range(2, 250):
        for j in range(1, 9):
            table = defaultdict(list)
            for a in range(m):
                table[pow(a, j, m)].append(a)
            for b, entries in table.items():
                step, max_classes = 1, 1
                for p, l in factors(m).items():
                    if b % p**l == 0:
                        step *= p**ceil(Q(l, j))
                    else:
                        t = factors(b)[p]
                        assert t % j == 0
                        step *= p**(l-(j-1)*(t//j))
                        max_classes *= (2*j if p == 2 else j)
                assert m % step == 0 and step**j >= m
                assert len({a % step for a in entries}) <= max_classes
                checks += 1
    return checks


def smoothing():
    checks = 0
    for ms, powers in [((5, 7), (1, 2)), ((8, 4), (2, 5)),
                       ((6, 6), (1, 3)), ((4, 2, 3), (1, 2, 4)),
                       ((1, 5, 3), (1, 3, 5))]:
        R = list(product(*(range(m) for m in ms)))
        def op(x, y, s):
            return tuple((s(a, b) % m) for a, b, m in zip(x, y, ms))
        def law(h, k, s):
            out = Counter()
            for x, a in h.items():
                for y, b in k.items():
                    out[op(x, y, s)] += a*b
            assert sum(out.values()) == 1
            return out
        def mul(h, k):
            return law(h, k, int.__mul__)
        def char(x):
            return wave(sum(Q(a, m) for a, m in zip(x, ms)))
        def bias(h, k):
            return sum(float(a)*char(x) for x, a in mul(h, k).items())
        counts = Counter(tuple(pow(n, j, m) for m, j in zip(ms, powers))
                         for n in [1, 1, 2, 3, 4, 7, 10])
        raw = Counter({x: Q(c, 7) for x, c in counts.items()})
        twice = law(raw, raw, int.__add__)
        rho = law(twice, twice, int.__sub__)
        old = abs(bias(mul(raw, raw), mul(raw, raw)))
        for cnt in range(1, 4):
            h = raw
            for j in range(1, 4):
                h = mul(h, rho if j <= cnt else raw)
            new = sum(float(v)*char(x) for x, v in h.items())
            assert new.real >= old**4-1e-9 and abs(new.imag) < 1e-8
            old = new.real
        nu = mul(raw, mul(rho, rho))
        doubled = law(nu, nu, int.__add__)
        eig = {x: abs(bias(nu, Counter({x: 1})))**4 for x in R}
        assert close(sum(eig.values()), len(R)*sum(v*v for v in doubled.values()))
        assert sum(float(v)*eig[x] for x, v in rho.items()) >= old**4-1e-9
        assert max(nu.values()) >= sum(v*v for v in doubled.values())
        for mi in range(len(ms)):
            masses = Counter()
            for x, v in rho.items():
                masses[x[:mi]+x[mi+1:]] += v
            assert max(masses.values()) >= max(rho.values())
        checks += len(R)
    return checks


def ring_ledger():
    checks = 0
    for m in (7, 12, 15, 16):
        S = {(x, 3*x % m) for x in range(m)}
        def scale(P):
            return {(P[0]*x % m, P[1]*y % m) for x, y in S}
        def diff(U, V):
            return {((x-z) % m, (y-w) % m) for x, y in U for z, w in V}
        for q, p in product(range(m), repeat=2):
            QS, PS = scale((q, q)), scale((0, p))
            assert len(diff(PS, QS)) >= (len({x for x, _ in QS})
                                        * len({y for _, y in PS}))
            assert len(QS)*gcd(q, m)**2 >= len(S)
            checks += 1
        B = {(x, x) for x in range(m)}
        for x in range(m):
            tally = Counter((b-x*d) % m for (b, _), (d, _) in product(B, repeat=2))
            assert sum(v*v for v in tally.values())*m >= len(B)**4
            got = False
            for b, c, d, f in product(range(m), repeat=4):
                if (b-c-x*(d-f)) % m == 0 and gcd(d-f, m) == 1:
                    assert (b-c)*pow(d-f, -1, m) % m == x
                    got = True
                    break
            assert got
    return checks


def blr():
    checks = 0
    for m in (17, 29, 37, 41):
        for slope in range(m):
            f = [(slope*x+int(x == 1)) % m for x in range(m)]
            modal = []
            err = sum((f[(x+y) % m]-f[x]-f[y]) % m != 0
                      for x, y in product(range(m), repeat=2))
            for z in range(m):
                counts = Counter((f[(z+x) % m]-f[x]) % m for x in range(m))
                v, c = counts.most_common(1)[0]
                assert c*m >= m*m-2*err
                modal.append(v)
            assert modal == [(slope*x) % m for x in range(m)]
            checks += 1
    for p, l in ((2, 6), (3, 101), (5, 201)):
        t = l//100
        for a, a0, u, v in product(range(1, 9), range(1, 9), range(1, 4), range(4, 7)):
            # Test clearing four denominator representatives before taking raw increments.
            arg = (11+a**u, 11, 17+a0**u, 17)
            den = [p**t*(i*p+1) for i in range(1, 5)]
            num = [x*q % p**l for x, q in zip(arg, den)]
            coeff = [a0**v, -a0**v, -a**v, a**v]
            numerator = sum(c*n*(prod(den)//q) for c, n, q in zip(coeff, num, den))
            exact = a0**v*a**u-a**v*a0**u
            assert (numerator-exact*prod(den)) % p**l == 0
            if numerator % p**(l-t) == 0:
                assert (p**t*exact) % p**(l-4*t) == 0
            checks += 1
    return checks


def norm(t):
    return abs(t-round(t))


def quality(H, t):
    return min(q+H*norm(q*t) for q in range(1, t.denominator+1))


def real_sampling():
    checks = 0
    for j, H in product((1, 2, 3, 4), (3, 5, 7)):
        M = H**j
        for den in (11, 16, 23, 60):
            for a0 in range(den):
                t = Q(a0, den)
                q = next(q for q in range(1, M+1) if norm(q*t) <= Q(1, M))
                l = round(q*t)
                assert gcd(l, q) == 1
                lam = t-Q(l, q)
                K = quality(M*M, t)
                assert K <= q+M*M*abs(q*lam) <= 2*M
                table = defaultdict(list)
                for a in range(1, 2*H+1):
                    table[int(M*((a**j*t) % 1))].append(a)
                for entries in table.values():
                    assert len({pow(a, j, q) for a in entries}) <= 3+2**(j+1)
                    for a, b in product(entries, repeat=2):
                        if (a**j-b**j) % q == 0 and abs((a**j-b**j)*lam) < Q(1, M):
                            assert abs(a-b)**j*abs(lam) <= Q(1, M)
                        checks += 1
                for z in range(1, 4):
                    assert quality(M*M*z**j, t) <= z**j*quality(M*M, z**j*t)
    return checks


def grid_and_trace():
    checks = 0
    S = [n for n in range(1, 65) if all(p <= 7 for p in factors(n))]
    for d in (2, 3, 4):
        for js in ((2,), (1, 2), (1, 3)):
            for a in (1, 5):
                theta = [Q(a, 11+j) for j in js]
                def F(v, seq):
                    return sum(wave(sum(t*n**j for t, j in zip(v, js))) for n in seq)
                total = 0
                for shift in product(*(range(d**j) for j in js)):
                    total += F([t+Q(s, d**j) for t, s, j in zip(theta, shift, js)], S)
                    checks += 1
                small = [n for n in S if n*d <= 64]
                assert close(total/d**sum(js), F([t*d**j for t, j in zip(theta, js)], small))
    r = Counter(x-y for x, y in product(S, repeat=2) if x != y)
    for i, j in product(range(7), repeat=2):
        u, v = Q(i, 7), Q(j, 7)
        def chirp(t):
            return sum(wave(u*x*x+t*x) for x in S)
        signed = sum(c*wave(-v*s*s)*chirp((v-u)*s)*chirp((v+u)*s).conjugate()
                     for s, c in r.items())
        assert abs(signed) <= len(S)**2*sum(r.values())+1e-7
        if i == j == 0:
            assert close(signed, len(S)**2*sum(r.values()))
        # The two independent denominator axes are u and v-u, not u and sv at a fixed score.
        assert ((v-u)+u) % 1 == v
        checks += 1
    return checks


if __name__ == "__main__":
    for test in (roots, smoothing, ring_ledger, blr, real_sampling, grid_and_trace):
        print(test.__name__, test())
