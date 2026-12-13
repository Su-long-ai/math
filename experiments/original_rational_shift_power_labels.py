"""Finite checks for the actual shifted power-label calculation. No fitted constants."""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import product
from math import isqrt


@lru_cache(None)
def sf(n):
    assert n
    sign = 1 if n > 0 else -1
    n = abs(n)
    d = 2
    while d*d <= n:
        while n % (d*d) == 0:
            n //= d*d
        d += 1
    return sign*n


def primes(n):
    n = abs(n)
    assert n
    p = 2
    while p*p <= n:
        if n % p == 0:
            yield p
            while n % p == 0:
                n //= p
        p += 1
    if n > 1:
        yield n


@lru_cache(None)
def odd(t):
    return frozenset(primes(sf(t)))


def pell_sample():
    # Include shifted rational roots and a nonlinear cofactor.
    counts = Counter()
    for D in range(-10, 11):
        if not D:
            continue
        by = defaultdict(list)
        for x in range(-200, 201):
            u, v, w = 3*x-1, 3*x-1-3*D, x*x+3
            if u*v == 0:
                continue
            by[sf(u*v*w)].append(x)
        for c, X in by.items():
            # R=(3x-1)(3x-1-3D)(x^2+3); multipliers from resultants.
            bad = set(primes(3*D*28*((1+3*D)**2+27)*c))
            for x in X:
                u, v = 3*x-1, 3*x-1-3*D
                a, b = sf(u), sf(v)
                assert set(primes(a)) | set(primes(b)) <= bad
                X0, Y0 = isqrt(u//a), isqrt(v//b)
                assert (a*X0)**2 - a*b*Y0**2 == a*3*D
                counts[a*b > 0] += 1
    assert all(counts.values()) and len(counts) == 2
    # A single rational branch does NOT have a divisor-sized fibre.
    assert sum(sf(x) == 1 for x in range(1, 10001)) == 100
    # Fifth-scale no-branch failure: P_y identically 1 permits every tuple.
    for x in range(-300,301):
        for a,b,c in ((1,1,2),(2,3,11),(3,0,-5)):
            y=a*x*x+b*x+c
            q=sf(y)
            z=isqrt(y//q)
            assert (2*a*x+b)**2-4*a*q*z*z == b*b-4*a*c
    print("Pell sample", dict(counts))


def prime_power_sample():
    for deg in (2, 3, 5, 7):
        def rep(t):
            a = 1 if t > 0 or deg > 2 else -1
            t = abs(t)
            for p in primes(t):
                while t % (p**deg) == 0:
                    t //= p**deg
            return a*t
        for D in (-20, -6, 1, 7):
            by = defaultdict(list)
            for t in range(-400, 401):
                if not t or t == D:
                    continue
                by[rep(t*(t-D)**(deg-1))].append(t)
            for c, rows in by.items():
                S = set(primes(D*c))
                for t in rows:
                    a, b = rep(t), rep(t-D)
                    assert set(primes(a)) | set(primes(b)) <= S
                    assert a**(deg-1)*D == a**deg*(t//a) - a**(deg-1)*b*((t-D)//b)
        print("power sample", deg, "max class", max(map(len,by.values())))


def check(A, f, signs):
    n = len(A)
    pairs = list(product(A, repeat=2))
    def score(x, sign):
        return sum(c * f(z) for z, c in zip(x, sign))
    left = [(xy, score(xy, signs[:2])) for xy in pairs]
    right = Counter(score(xy, signs[2:]) for xy in pairs)
    full = Counter()
    for _, h in left:
        for s, k in right.items():
            full[h+s] += k
    T = sum(k*k for k in full.values())
    marked = Counter()
    by_y = defaultdict(dict)
    loads = Counter()
    for (x, y), h in left:
        if not h:
            continue
        # The spectator scale varies freely with the two true earlier roots.
        # The pair signal is [s(s-1)] and its branch set is {h,h+1}.
        loads[h] += 1
        for s, k in right.items():
            if s in (0, 1):
                continue
            H = s+h
            c = (1 if s*(s-1)>0 else -1, odd(x+y+1) ^ odd(s) ^ odd(s-1))
            marked[H, c] += k
            by_y[x, y][H] = c, k, h
    diag, off, maxoff = 0, 0, 0
    for Y, Z in product(by_y.values(), repeat=2):
        for_visits = 0
        for H in Y.keys() & Z.keys():
            a, b = Y[H], Z[H]
            if a[0] != b[0]:
                continue
            kt = a[1]*b[1]
            if a[2] == b[2]:
                diag += kt
            else:
                for_visits += 1
                off += kt
                h, h1 = a[2], b[2]
                roots = sorted({h, h+1} ^ {h1, h1+1})
                assert len(roots) >= 2
                u, v = H-roots[0], H-roots[1]
                c, d = sf(u), sf(v)
                assert (c*isqrt(u//c))**2 - c*d*isqrt(v//d)**2 == c*(roots[1]-roots[0])
        maxoff = max(for_visits, maxoff)
    E = sum(b*b for b in marked.values())
    assert E == diag+off
    # The optimal size-J list for each H; true ordered opposite-shore weights.
    freq = defaultdict(list)
    for (H, _), b in marked.items():
        freq[H].append(b)
    for J in (1, 3, 9):
        hits = sum(full[H]*sum(sorted(values, reverse=True)[:J]) for H, values in freq.items())
        assert hits**2 <= J*T*E
    # The all-identical-profile class has exactly the whole score energy.
    common = Counter()
    for _, h in left:
        for w in pairs:
            common[h+score(w, signs[2:]), 1] += 1
    assert T == sum(v*v for v in common.values())
    print("profile", signs, n, T, "diagonal", diag, "off", off, "maxoff", maxoff,
          "maxprofile", max(loads.values()))
    return T


if __name__ == "__main__":
    pell_sample()
    prime_power_sample()
    pure = check(range(1, 15), lambda x: x**3, (1, 1, 1, 1))
    assert pure == 1000514
    shifted = check([14*x for x in range(1, 15)], lambda x: x**3, (1, 1, 1, 1))
    assert shifted == pure
    signed = check(range(1, 11), lambda x: x**3, (1, -1, 1, -1))
    assert signed == check(range(1, 11), lambda x: x**3, (1, 1, 1, 1))
    check(range(3, 15), lambda x: x**3-7*x, (1, 1, -1, 1))
    print("PASS: finite branch, Pell, multiplicity, and dyadic-free list checks")