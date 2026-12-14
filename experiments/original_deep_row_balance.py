"""Exact arithmetic for the two ledger arguments; no scalar asymptotic claim."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product
from math import gcd


def v(x):
    return (x, x*x, x**3)


def sub(x, y):
    return tuple(a-b for a, b in zip(x, y))


def add(x, y):
    return tuple(a+b for a, b in zip(x, y))


def det(a, b, c):
    x, y, z = a
    u, v0, w = b
    i, j, k = c
    return x*(v0*k-w*j)-y*(u*k-w*i)+z*(u*j-v0*i)


def jets():
    checked = 0
    for Q, p in ((1, 5), (5, 7), (35, 11)):
        D = Q*p
        labels = {}
        for a in range(p):
            r = 1+Q*a
            X = [r+D*y for y in (-D, -2, 0, 3, D+1)]
            A = {add(v(x), v(y)) for x, y in combinations_with_replacement(X, 2)}
            for s, t in product(A, repeat=2):
                x, u, w = sub(s, t)
                assert x % D == 0
                if x % (D*D):
                    continue
                assert u % (D*D) == w % (D*D) == 0
                z = (x//Q**2, u//Q**2, w//Q**2)
                assert (z[2]-3*r*z[1]+3*r*r*z[0]) % p**3 == 0
                labels.setdefault(z, set()).add(r % p)
                checked += 1
        for z, B in labels.items():
            assert len(B) <= (p if all(t % p**3 == 0 for t in z) else 2)
    return checked


def deep():
    rows = 0
    for J in (81, 137, 256, 521, 1031):
        step = F(6, 7*(J+40))
        a, b, c = F(6), F(4), F(2)
        for k in range(J):
            a, b, c = (max(0, a-7*step, b-5*step, c-3*step),
                       max(0, (a+c)/2, b-5*step, c-3*step),
                       max(0, b/2, c-3*step))
            assert a == 6-7*(k+1)*step
            assert b <= 2*a/3+10*step and c <= a/3+8*step
            rows += 1
        d = 40*step
        assert a == 7*d and b <= 5*d and c <= 3*d
        assert max(0, a-7*d, b-5*d, c-3*d) == 0
    return rows


def parts(t, cap, lo=1):
    if t == 0:
        yield ()
    elif cap:
        for j in range(lo, t+1):
            for r in parts(t-j, cap-1, j):
                yield (j,)+r


def sorted_scales():
    # All exponents are in integer units 1/H. We keep the arithmetic
    # integral, scaling any comparison with thirds by six.
    counts = Counter()
    for H in (10, 14, 17, 20, 21):
        for beta in range(1, H):
            for scales in parts(beta, 5):
                for powers in product((2, 3), repeat=len(scales)):
                    delta = sum(s*(h-2) for s, h in zip(scales, powers))
                    v0 = 2*H-2*beta
                    w = v0-delta
                    U = (0, max(0, 6*w), max(0, 12*w, 6*w+3*beta),
                         max(0, 18*w, 12*w+2*beta, 6*w+3*beta))
                    assert 6*delta+U[3] <= max(6*beta, 18*v0)
                    for d in range(1, 4):
                        assert 6*d*delta+(d-1)*U[3]+U[3-d] <= d*max(6*beta, 12*v0)
                    u = 2*H
                    # A, B, C: ambient, plane, line. G,F: fixed
                    # plane as ambient, and its own moving lines.
                    A, B, C, G, F0 = 3*u, 2*u, u, 2*u, u
                    for i, (p, h) in enumerate(zip(scales, powers)):
                        def k3(k):
                            return max(0, A-3*k*p, B-2*k*p, C-k*p)

                        def k2(k):
                            return max(0, G-2*k*p, F0-k*p)
                        lo = max(h, u//p)
                        hi = max(h, (u+p-1)//p)
                        # Take the better permissible kernel bounds;
                        # k=h is allowed as well as both adjacent powers.
                        K = (h, lo, hi)
                        A, B, C, G, F0 = (k3(h), min(k3(k)+2*(k-h)*p for k in K),
                                         min(k3(k)+(k-h)*p for k in K), k2(h),
                                         min(k2(k)+(k-h)*p for k in K))
                        if i+2 == len(scales):
                            assert B <= 2*(u-h*p)+F(beta, 3) or u-h*p < p
                        u -= h*p
                    assert 6*A <= U[3] and 6*G <= U[2]
                    counts[len(scales)] += 1
    return sorted(counts.items())


def actual_sections():
    Y = (-3, -1, 2, 5, 11, 25, 26)
    A = {sub(v(x), v(y)) for x, y in product(Y, repeat=2)}
    checked = 0
    for p in (5, 7, 11, 13, 35):
        pool = {add(x, y) for x, y in product(A, repeat=2)}
        S = {z[0] % p:z for z in pool}
        S[0] = (0, 0, 0)
        assert len(S) == p
        J = set()
        for z in A | set(S.values()):
            total = (0, 0, 0)
            for a in range(p):
                shift = sub(add(z, S[a]), S[(a+z[0]) % p])
                assert shift[0] % p == 0
                total = add(total, shift)
                J.add(shift)
                checked += 1
            assert total == tuple(k*p for k in z)
        # Check the exact index by lattice minors, including p=35.
        base = gcd(*(det(*w) for w in combinations(A, 3)))
        assert base > 0
        index = 0
        for w in combinations(J, 3):
            index = gcd(index, det(*w))
            assert index % (base*p) == 0
            if index == base*p:
                break
        assert index == base*p
    return checked


def fifth():
    n = 13
    R = []
    for s in (1, n):
        A = Counter(sum((s*y)**3 for y in t) for t in product(range(1, n+1), repeat=4))
        R.append(sum(x*x for x in A.values()))
    assert R == [750221, 750221] and R[0] >= n**5
    return R


if __name__ == "__main__":
    print("PASS fifth-scale integer calibration", fifth())
    print("PASS true jets and moving subspace ledger", jets(), deep())
    print("PASS unequal prime-scale ledgers", sorted_scales())
    print("PASS section averages and kernel indices", actual_sections())
