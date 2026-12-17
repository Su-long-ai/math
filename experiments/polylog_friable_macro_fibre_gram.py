#!/usr/bin/env python3
"""Small exact arithmetic and numerical Fourier/Gram checks, not asymptotics."""

from cmath import exp, pi
from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb, gcd, prod, sqrt


def wave(t):
    return exp(2j*pi*float(t % 1))


def close(a, b):
    return abs(a-b) < 5e-7*(1+abs(b))


def freq(stock):
    return Counter(a-b for a in stock for b in stock)


def profile():
    bands = [(2, 3), (5, 7), (11, 13)]
    k = (1, 1, 1)
    stock = [prod(prod(block) for block in groups)
             for groups in product(*(combinations(b, j) for b, j in zip(bands, k)))]
    r = freq(stock)
    checks = clips = 0
    for counts in product(*(range(t+1) for t in k)):
        marks = [prod(prod(block) for block in groups)
                 for groups in product(*(combinations(b, j) for b, j in zip(bands, counts)))]
        mult = prod(comb(a, b) for a, b in zip(k, counts))
        co = {d: [n//d for n in stock if n % d == 0] for d in marks}
        x = Counter(d*n for d in marks for n in co[d])
        assert x == Counter({n: mult for n in stock})
        assert sum(map(len, co.values())) == len(stock)*mult
        for t in (Q(1, 421), Q(3, 137), Q(5, 13)):
            f = sum(wave(t*n) for n in stock)
            assert close(sum(wave(t*n*d) for d in marks for n in co[d]), mult*f)
        for d in marks:
            # Every subgroup average below can also be computed by keeping
            # precisely the Fourier coefficients at multiples of d.
            c = freq(co[d])
            off = sum(w*w for h, w in r.items() if h and h % d == 0)
            mix = sum(w*c[h//d] for h, w in r.items() if h and h % d == 0)
            w1 = w2 = 0
            mesh = 2*max(stock)//d + 3
            for j in range(mesh):
                t = Q(j, mesh*d)
                b = sum(wave(t*n*d) for n in co[d])
                g = sum(w*wave(t*h) for h, w in r.items() if h % d == 0)
                assert abs(g.imag) < 1e-7
                w1 += abs(g-len(stock))**2
                w2 += abs(b)**2 * g.real
                if j in (0, 1, mesh-1):
                    vals = [sum(wave((t+Q(a, d))*n) for n in stock) for a in range(d)]
                    assert close(sum(vals)/d, b)
                    assert close(sum(abs(z)**2 for z in vals)/d, g)
                if g.real >= 2*len(stock):
                    assert (g.real-len(stock))**2 + 1e-6 >= g.real**2/4
                    clips += 1
            assert close(w1/mesh, off)
            assert close(w2/mesh-len(stock)*len(co[d]), mix)
            checks += 1
    # Nonconstant proper subprofile with a multiplicity larger than one.
    pri = (2, 3, 5, 7, 11, 13, 17)
    for j in range(1, 6):
        stock = [prod(a) for a in combinations(pri, j)]
        for i in range(j+1):
            marks = [prod(a) for a in combinations(pri, i)]
            assert all(sum(n % d == 0 for d in marks) == comb(j, i) for n in stock)
            checks += 1
    return checks, clips


def packing_gram():
    base = (1, 2, 3, 5, 7, 11, 13)
    w = Counter(a*b for a in base for b in base)
    stock = {n for n in w if n <= 64 and n % 5 != 0}
    assert any(w[n] > 1 for n in stock)
    z_norm = sum(Q(1, w[n]) for n in stock)
    checks = packed = 0
    for d in (30, 42, 70, 105, 210):
        for cutoff in (2, 4, 7, 10):
            for offset in (Q(0), Q(3, 211)):
                f = [sum(wave((offset+Q(j, d))*n) for n in stock) for j in range(d)]
                level = {j for j in range(d) if abs(f[j]) >= sqrt(len(stock))/2}
                assert level
                pool, chosen = set(level), []
                cap = sum(m for m in range(1, cutoff) if d % m == 0)
                while pool:
                    j = min(pool)
                    chosen.append(j)
                    delete = {t for t in pool if d//gcd(d, t-j) < cutoff}
                    assert len(delete) <= cap
                    pool -= delete
                assert len(chosen)*cap >= len(level)
                assert all(d//gcd(d, a-b) >= cutoff for a, b in combinations(chosen, 2))
                # No rationality required for the common offset.
                gram = [sum(w[n]*wave(Q(n*j, d)) for n in w) for j in range(d)]
                assert close(gram[0], sum(w.values()))
                row = max(sum(abs(gram[(a-b) % d]) for b in chosen) for a in chosen)
                norm2 = sum(abs(f[j])**2 for j in chosen)
                assert norm2 <= float(z_norm)*row + 1e-6
                checks += 1
                packed += len(chosen)
    return checks, packed


def short_gap():
    stock = [prod(x) for x in combinations((2, 3, 5, 7, 11, 13), 3)]
    r = freq(stock)
    t = max(stock)
    packed = 0
    for d in (1, 2, 5, 7, 15, 22):
        for height in (2, 13, 49, 350, t):
            lhs = sum(Q(height-abs(h), height)*w*w
                      for h, w in r.items() if abs(h) < height and h % d == 0)
            rhs = sum(w*w for h, w in r.items() if h % d == 0)
            assert lhs >= Q(height, 50*t)*rhs
            for x, y in combinations(stock, 2):
                if not (x-y) % d:
                    g = gcd(x, y)
                    q = d//gcd(g, d)
                    assert ((x-y)//g) % q == 0
                    assert gcd((x//g)*(y//g), q) == 1
                    packed += 1
    return packed


def exponents():
    count = 0
    for beta in (Q(149, 200), Q(7498, 10000), Q(3, 4)):
        for alpha in (beta, Q(4, 5)):
            for v in ((alpha-Q(1, 3))/2, Q(7, 25), Q(1, 3)):
                delta = 2*v+Q(1, 3)-alpha
                if delta < 0:
                    continue
                for j in range(1, 21):
                    tau = Q(j, 50)
                    if tau >= 3*(alpha-Q(2, 3)):
                        continue
                    for i in range(5, 11):
                        d = tau*Q(i, 30)
                        for s in (Q(0), tau/60, tau/30):
                            if d+s > tau/3:
                                continue
                            upper = min(delta, 2*d-tau*(beta-Q(1, 3)))-2*s
                            if upper < 0:
                                continue
                            for u in (0, upper/2, upper):
                                a = d+s+u
                                assert a <= tau*(Q(4, 3)-beta)
                                assert 2*v-a >= alpha-Q(1, 3)-tau/3 > Q(1, 3)
                                assert alpha-d+s > Q(2, 3)
                                assert u <= min(delta, tau*(1-beta))
                                assert tau-a-tau/6 >= tau*(beta-Q(1, 2))
                                count += 1
    return count


if __name__ == "__main__":
    nprofiles, hits = profile()
    ng, npts = packing_gram()
    print(f"PASS: {nprofiles} profile/mark checks, {hits} centered high fibres, "
          f"{ng} weighted Gram checks on {npts} packed points, "
          f"{short_gap()} strict divisors, {exponents()} exact exponent fixtures")
