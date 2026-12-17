#!/usr/bin/env python3
"""Exact small arithmetic and numerical analytic identities, not limiting bounds."""

from collections import Counter, defaultdict
from cmath import exp, pi
from fractions import Fraction as Q
from itertools import product
from math import ceil, gcd, log, prod

PRIMES = (2, 3, 5, 7, 11, 13)
Y = PRIMES[-1]


def stock(x):
    factors = {1: ()}
    for p in PRIMES:
        new = {}
        for n, fs in factors.items():
            while n <= x:
                new[n] = fs
                n *= p
                fs += (p,)
        factors = new
    return factors


def wave(a):
    return exp(2j*pi*float(a % 1))


def close(x, y):
    return abs(x-y) <= 1e-6*(1+abs(y))


def convolution(a, b):
    out = Counter()
    for x, u in a.items():
        for y, v in b.items():
            out[x+y] += u*v
    return out


def one_mark():
    x, cut, r = 53, 9, 6
    s = list(stock(x))
    ds = [n for n in s if cut <= n <= Y*cut]
    two = convolution(Counter(s), Counter(s))
    three = convolution(two, Counter(s))
    coeff = {n: sum(c*three[t+n] for t, c in two.items()) for n in s}
    assert sum(coeff.values()) == sum(c*c for c in three.values())
    marked = sum(coeff[n] for d in ds for n in s if n % d == 0)
    assert marked >= sum(coeff[n] for n in s if n >= cut)
    grid_count = 0
    for d in ds:
        short = list(stock(x//d))
        assert {d*n for n in short} == {n for n in s if n % d == 0}
        for offset in (Q(0), Q(3, 101), Q(17, 113)):
            a = [sum(wave(n*(offset+Q(j, d))) for n in s) for j in range(d)]
            b = sum(wave(n*d*offset) for n in short)
            assert close(sum(a)/d, b)
            high = [j for j, f in enumerate(a) if abs(f) >= len(s)/3]
            actual = sum(abs(sum(wave(n*d*(offset+Q(j, d))) for n in short))**r
                         for j in high)
            assert close(actual, len(high)*abs(b)**r)
            grid_count += 1
    return marked, grid_count


def sorted_factorization():
    h, x = 23, 13815
    s = stock(x)
    rows = {}
    intervals = defaultdict(set)
    for n, fs in s.items():
        if n <= h*h:
            continue
        first = next(i for i in range(1, len(fs)+1) if prod(fs[:i]) >= h)
        second = next(i for i in range(first+1, len(fs)+1) if prod(fs[:i]) >= h*h)
        a, b, z = prod(fs[:first]), prod(fs[first:second]), prod(fs[second:])
        p, pp = fs[first-1], fs[second-1]
        assert a//p < h <= a and a*b//pp < h*h <= a*b
        assert h <= a <= Y*h and Q(h, Y) <= b <= Y*h
        rows[n] = a, b, z, p, pp
        intervals[a, z, p, pp].add(b)
    expanded = {}
    subsets = set()
    for p, pp in product(PRIMES, repeat=2):
        if p > pp:
            continue
        aa = [n for n, fs in s.items() if fs and fs[-1] == p and n//p < h <= n]
        bb = sorted(n for n, fs in s.items()
                    if fs and fs[0] >= p and fs[-1] == pp and n <= Y*h)
        zz = [n for n, fs in s.items() if (not fs or fs[0] >= pp) and n <= x//(h*h)]
        for a, z in product(aa, zz):
            jj = [i for i, b in enumerate(bb)
                  if h*h <= a*b < pp*h*h and h*h < a*b*z <= x]
            if not jj:
                continue
            assert jj == list(range(jj[0], jj[-1]+1))
            assert intervals[a, z, p, pp] == {bb[j] for j in jj}
            subsets.add((len(bb), jj[0], jj[-1]))
            for j in jj:
                b = bb[j]
                n = a*b*z
                assert n not in expanded
                expanded[n] = a, b, z, p, pp
    assert rows == expanded
    for m, lo, hi in subsets:
        coeff = [sum(wave(Q(-j*i, m)) for i in range(lo, hi+1))/m for j in range(m)]
        assert sum(map(abs, coeff)) <= 3+2*log(m)
        for j, c in enumerate(coeff):
            assert abs(c) <= 2/(1+min(j, m-j))+1e-8
        for i in range(m):
            assert close(sum(c*wave(Q(i*j, m)) for j, c in enumerate(coeff)), lo <= i <= hi)
    return len(rows), len(subsets)


def dist(t):
    r = t % 1
    return min(r, 1-r)


def complexity(t, x, limit):
    return min(j+x*dist(t*j) for j in range(1, limit+1))


def transferred():
    ncases = nbalanced = 0
    for big in (4, 7, 13, 25, 37, 100, 257):
        h = big**2
        for zmax in (7, 19, 60):
            x = h*h*zmax
            for q in sorted({1, 2, big//2, big}):
                for sign in (-1, 1):
                    t = Q(1, q) + sign*Q(big-q, q*x)
                    assert complexity(t, x, big) == big
                    for z in range(1, zmax+1):
                        if z**10*big < zmax**10 or gcd(q, z)**10 > big:
                            continue
                        k = complexity(z*t, h*h, ceil(big**.5))
                        assert k*k >= big
                        ncases += 1
    for big, zmax in ((1024, 2), (59049, 3)):
        h = big
        x = h*h*zmax
        for z in range(1, zmax+1):
            t = Q(1, big)
            assert complexity(t, x, big) == big
            k = complexity(t*z, h*h, big)
            assert zmax*k >= big
            nbalanced += 1
    return ncases, nbalanced


def hybrid():
    # All characters of (Z/17)^*, primitive generator 3.
    mod, base = 17, 3
    log = {pow(base, j, mod): j for j in range(mod-1)}
    assert len(log) == mod-1
    s = [n for n in stock(83) if n % mod]
    vals = Counter((a*b) % mod for a in s for b in s)
    exact = sum(v*v for v in vals.values())
    checks = 0
    for theta in (Q(0), Q(13, 211), Q(83, 127)):
        lhs = sum(abs(sum(wave(theta*n+Q(j*log[n % mod], mod-1))
                          for n in s))**4 for j in range(mod-1))/(mod-1)
        assert lhs <= exact+1e-5
        phases = defaultdict(complex)
        for a, b in product(s, repeat=2):
            phases[a*b % mod] += wave(theta*(a+b))
        assert close(lhs, sum(abs(v)**2 for v in phases.values()))
        checks += 1
    # Distinct final boundary primes may each recur with different powers.
    def f(n):
        out = 1
        for p in PRIMES:
            e = 0
            while n % p == 0:
                e += 1
                n //= p
            out *= (-1)**(e//2)
        assert n == 1
        return out
    for a, b, z in product((8, 12, 18, 27), (9, 15, 25), (25, 35, 49)):
        p = max(i for i in PRIMES if a % i == 0)
        pp = max(i for i in PRIMES if b % i == 0)
        if min(i for i in PRIMES if b % i == 0) < p:
            continue
        if min(i for i in PRIMES if z % i == 0) < pp:
            continue
        parts = []
        for n in (a, b, z):
            for old in {p, pp}:
                while n % old == 0:
                    n //= old
            parts.append(n)
        assert f(a*b*z) == f((a*b*z)//prod(parts))*prod(f(n) for n in parts)
        checks += 1
    return checks


def sampling():
    h, r = 7, 4
    m = Y*h
    s = list(stock(m))
    s2 = convolution(Counter(s), Counter(s))
    exact = sum(c*c for c in s2.values())
    resolution = 4*m
    angles = [Q(j, resolution) for j in range(resolution)]
    values = [abs(sum(wave(t*n) for n in s))**r for t in angles]
    assert close(sum(values)/resolution, exact)
    upper = sum(max(values[4*i:4*i+4]) for i in range(m))
    assert upper <= (1+pi*r)*m*exact
    tests = 0
    for t in angles:
        hit = Counter(int((n*t % 1)*m) for n in s)
        sampled = [sum(wave(t*a*b) for b in s) for a in s]
        assert sum(abs(v)**r for v in sampled) <= max(hit.values())*upper + 1e-5
        assert abs(sum(sampled))**r <= (1+1e-7)*len(s)**(r-1)*sum(abs(v)**r for v in sampled)
        tests += 1
    return tests


if __name__ == "__main__":
    mark, grids = one_mark()
    rows, subsets = sorted_factorization()
    small, large = transferred()
    print(f"PASS: {mark} marked six-term words, {grids} translated grid checks, "
          f"{rows} unique factorizations, {subsets} index intervals, "
          f"{small}+{large} complexity tests, {sampling()} sampling tests, "
          f"{hybrid()} hybrid and multiplicative checks")
