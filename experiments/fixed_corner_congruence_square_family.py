"""Deterministic exact check of the regular fixed-corner CRT square family."""

from fractions import Fraction
from itertools import combinations, permutations, product
from math import comb, isqrt

from primitive_transverse_cubic_family import add, coprime, ev, mul, total

D = 110860
OUT = ((368253, -429226), (367747, -306774),
       (343140, -299760), (386880, -430260))
A, B, C = (1, 0, 0, 6), (1, 0, 0, -6), (0, 0, 6)
P, N = tuple(range(4)), tuple(range(4, 8))


def scale(a, c):
    return tuple(c * x for x in a)


def pow_poly(f, k):
    ans = (1,)
    for _ in range(k):
        ans = mul(ans, f)
    return ans


def fixed():
    out = [add(scale(A, a), scale(C, c)) for a, c in OUT]
    return {0: scale(B, D), 2: out[0], 3: out[1], 6: out[2], 7: out[3]}


def varied(t):
    dic = {i: (ev(f, t),) for i, f in fixed().items()}
    dic[1], dic[4], dic[5] = scale(C, D), scale(A, D), scale(B, D)
    return dic


def check_geometry(w):
    assert min(w) > 0 and len(set(w)) == 8
    assert sum(x ** 3 for x in w[:4]) == sum(x ** 3 for x in w[4:])
    for d in (1, 2):
        assert sum(x**d for x in w[:4]) != sum(x**d for x in w[4:])
    for d in (1, 2, 3):
        for k in (2, 3):
            left = {sum(w[i] ** d for i in I) for I in combinations(P, k)}
            right = {sum(w[j] ** d for j in J) for J in combinations(N, k)}
            assert not left.intersection(right)
    for J in permutations(N):
        scores = tuple(w[i]**3 - w[j]**3 for i, j in zip(P, J))
        assert len(set(scores)) == 4
        assert all(sum(z) != 0 for k in (1, 2, 3) for z in combinations(scores, k))


def check_polynomial_gcd(d, only_varying):
    edges = []
    for i, j in product(P, N):
        if i in d and j in d:
            f = add(pow_poly(d[i], 3), pow_poly(d[j], 3), -1)
            if not only_varying or len(f) > 1:
                edges.append(((i, j), f))
    count = 0
    for ((i, j), f), ((k, l), g) in combinations(edges, 2):
        if i != k and j != l:
            assert coprime(f, g)
            count += 1
    return count


def crt(items):
    x, q = 0, 1
    for m, r in items:
        x += q * ((r - x) * pow(q, -1, m) % m)
        q *= m
    return x, q


def lift_near(base, x, m, check):
    first = base + (x - base) % m
    return next(first + m*k for k in range(50) if check(first + m*k))


def actual(s, i, j):
    a, b, c = s**3 + 6*j**3, s**3 - 6*j**3, 6*j*j*s
    u, v, w, x = [l*a + m*c for l, m in OUT]
    return (D*b, 6*D*i*i*s, u, v, D*(s**3 + 6*i**3), D*(s**3 - 6*i**3), w, x)


def check_prime(p):
    assert p % 3 == 2 and p > 7
    alpha = pow(2, pow(3, -1, p - 1), p)
    r = (alpha - 1) * pow(2 - alpha, -1, p) % p
    assert 6*r*r % p == (2-alpha) % p
    assert 6*r**3 % p == (alpha-1) % p
    assert (6*r*(2+3*r)) % p != 0 and (1-3*r*r) % p != 0
    residues = {D*alpha % p, D*(2-alpha) % p}
    residues.update(c*(2-alpha) % p for c in (-60973, 60973, 43380, -43380))
    assert len(residues) == 6 and 0 not in residues
    return r


def main():
    for k in range(4):
        val = sum(e*comb(3, k)*a**(3-k)*c**k
                  for e, (a, c) in zip((1, 1, -1, -1), OUT))
        assert val == ((D**3, 0, 0, -D**3)[k])
    assert [a + c for a, c in OUT] == [-60973, 60973, 43380, -43380]

    patch = varied(Fraction(1, 5))
    check_geometry(tuple(ev(patch[i], Fraction(1, 10)) for i in range(8)))
    nvar = check_polynomial_gcd(patch, True)
    nfixed = check_polynomial_gcd(fixed(), False)
    assert (nvar, nfixed) == (24, 6)
    w0 = actual(1, 0, 0)
    assert all(sum(z**3 for z in v) % 7 in (2, 3)
               for v in combinations(w0[:4], 3))

    p, q = 101, 107
    rp, rq = check_prime(p), check_prime(q)
    s = 10**10 + 8
    while s % 21 != 8 or any(s % d == 0 for d in range(2, isqrt(s)+1)):
        s += 1
    j0, step = crt(((7, 0), (p, -s*rp), (q, -s*rq)))

    def exact_level(j):
        ell = D**3*((s**3-6*j**3)**3 - 2*s**9)
        return all(ell % l == 0 and ell % (l*l) for l in (p, q))

    j = lift_near(s//5, j0, step, exact_level)
    i0, step = crt(((7, 0), (p, s*rp), (q, -s*rq)))

    def exact_square(i):
        a, c, _, _, A0, B0, _, _ = actual(s, i, j)
        h, w = a+c-A0-B0, a*a+c*c-A0*A0-B0*B0
        for l, va, vc in ((p, a-A0, c-B0), (q, a-B0, c-A0)):
            if not all(z % l == 0 and z % (l*l) for z in (va, vc, h, w)):
                return False
        return True

    i = lift_near(s//10, i0, step, exact_square)
    w = actual(s, i, j)
    check_geometry(w)
    for l in (p, q):
        assert len({z % l for z in w}) == 6
        assert all(z % l for z in w)
    assert all(sum(z**3 for z in v) % 7 in (2, 3) for v in combinations(w[:4], 3))
    print(f"outer identity; exact full public patch; {nvar} variable and {nfixed} fixed disjoint gcd tests")
    print(f"exact regular CRT square at p={p}, q={q}, s={s}, i={i}, j={j}")


if __name__ == "__main__":
    main()
