"""Exact certificate for notes/three-tag-paired-discriminant-cuts.md."""

from itertools import combinations, product
from math import gcd

from primitive_transverse_cubic_family import (
    X, X3, add, coprime, ev, mul, primes_to, resultant,
)


def scale(f, n):
    return tuple(n * a for a in f)


def diff(f):
    return tuple(i * a for i, a in enumerate(f) if i)


def power(f, k):
    out = (1,)
    for _ in range(k):
        out = mul(out, f)
    return out


def cofactor(f, g):
    return add(add(mul(f, f), mul(f, g)), mul(g, g))


def discr(f):
    # Symmetric root definition expressed by the resultant identity.
    deg = len(f) - 1
    a = resultant(f, diff(f))
    assert a % f[-1] == 0
    return (-1)**(deg * (deg - 1) // 2) * (a // f[-1])


A, B = X[:4], X[4:]
H = tuple(add(a, b, -1) for a, b in zip(A, B))
C = tuple(cofactor(a, b) for a, b in zip(A, B))
V = tuple(mul(h, c) for h, c in zip(H, C))
D = add(V[0], V[2])
R1, R2 = add(C[0], C[2], -1), add(C[3], C[1], -1)
T = add(D, mul(H[0], H[1]), -1)
E1 = add(scale(power(C[0], 3), 4), power(add(V[0], D, -1), 2), -1)
E2 = add(scale(power(C[1], 3), 4), power(add(V[1], D), 2), -1)
TAGS = (T, R1, R2)
CROSS_SCORES = tuple(add(a, b, -1) for a, b in product(X3[:4], X3[4:]))
ALIASES = tuple(add(a, b, s) for a, b in combinations(X, 2) for s in (-1, 1))
AVOID = (D, E1, E2) + CROSS_SCORES + X + ALIASES


def symbolic_checks():
    assert not add(add(add(V[0], V[1]), V[2]), V[3])
    assert D == (28460656, 42690984, 7853595492, 3919682582)
    assert T == (28475540, 42705868, 7850536713, 3919682582)
    assert R1 == (-155904, -8938904, -43055476)
    assert R2 == (155904, -8627096, 34272476)
    for f in TAGS + (E1, E2):
        assert coprime(f, diff(f))
    for f, g in combinations(TAGS + (E1, E2), 2):
        assert coprime(f, g)
    for f, g in product(TAGS, AVOID):
        assert coprime(f, g) and resultant(f, g) != 0
    assert T[-1] % 3 and all(ev(T, z) % 3 for z in range(3))
    assert discr(T) % 49 == 7
    assert discr(R1) == discr(R2) == 59000**2 * 15241
    assert ev(E1, 2) * ev(E2, 2) % 11 == 10


def options(f, lower, upper):
    for p in primes_to(upper):
        if p < lower or p % 3 != 2 or f[-1] % p == 0:
            continue
        other = tuple(g for g in TAGS if g != f) + AVOID
        for z in range(p):
            if ev(f, z) % p == 0 and ev(diff(f), z) % p:
                if all(ev(g, z) % p for g in other):
                    yield p, z
                    break


def crt(choices):
    m, a = 1, 0
    for q, b in choices:
        assert gcd(m, q) == 1
        a += m * ((b - a) * pow(m, -1, q) % q)
        m *= q
    return m, a


def regular_lifts(p, c, v):
    """Allowed d for a prescribed nonzero norm and one affine score offset."""
    assert p % 3 == 2 and c % p
    E = lambda d: (4 * c**3 - (v - d)**2) % p
    actual = {d: [z for z in range(p)
                  if (E(d) - 3 * c * c * z * z) % p == 0]
              for d in range(p)}
    zero_count = 1 + (1 if pow(c, (p - 1)//2, p) == 1 else -1)
    assert sum(bool(zs) for zs in actual.values()) == (p + 1 + zero_count) // 2
    assert sum(len(zs) == 2 for zs in actual.values()) == (p + 1 - zero_count) // 2
    n_checked = 0
    for d, zs in actual.items():
        if len(zs) != 2:
            continue
        for lift_d in (d, d + p, d + (p - 1) * p):
            for z in zs:
                w = (4 * c**3 - (v - lift_d)**2 - 3 * c*c*z*z)
                assert w % p == 0
                k = ((w//p) * pow(6*c*c*z, -1, p)) % p
                assert (4*c**3 - (v - lift_d)**2 - 3*c*c*(z+k*p)**2) % (p*p) == 0
                n_checked += 1
    return n_checked


def witnesses():
    q1s = list(options(R1, 13, 1500))[:6]
    q2s = list(options(R2, 1501, 3500))[:6]
    ps = list(options(T, 3501, 8000))[:6]
    assert 6 == len(q1s) == len(q2s) == len(ps)
    count, checks = 0, 0
    for (p, rp), (q1, r1), (q2, r2) in zip(ps, q1s, q2s):
        m, r = crt(((7, 3), (11, 2), (p, rp), (q1, r1), (q2, r2)))
        tags = ((T, p), (R1, q1), (R2, q2))
        choices = [m * j + r for j in range(1000, 1020)
                   if all(ev(f, m*j+r) % (q*q) for f, q in tags)]
        assert len(choices) >= 15
        for z in choices:
            roots = [ev(f, z) for f in X]
            plus, minus = roots[:4], roots[4:]
            assert min(roots) > 0 and len(set(roots)) == 8
            assert sum(r**3 for r in plus) == sum(r**3 for r in minus)
            assert sum(r**3 for r in plus[:3]) % 7 == 4
            for k in (1, 2, 3):
                assert sum(r**k for r in plus) != sum(r**k for r in minus) or k == 3
                assert {a**k+b**k for a,b in combinations(plus,2)}.isdisjoint(
                    {a**k+b**k for a,b in combinations(minus,2)})
            for f, q in tags:
                assert ev(f, z) % q == 0 and ev(f, z) % q**2 != 0
                others = tuple(g for g in TAGS if g != f) + AVOID
                assert all(ev(g, z) % q for g in others)
            assert ev(E1, z) * ev(E2, z) % 11 == 10
            assert ev(E1, z) % q1 == 3*(ev(C[0], z)*(plus[2]+minus[2]))**2 % q1
            assert ev(E2, z) % q2 == 3*(ev(C[1], z)*(plus[3]+minus[3]))**2 % q2
            cs, hs, ss, d = ev(C[1], z), ev(H[1], z), plus[1]+minus[1], ev(D, z)
            assert ev(E2, z) == 3*(cs*ss)**2-d*(2*hs*cs+d)
            count += 1
        z = choices[0]
        checks += regular_lifts(q1, ev(C[0], z), ev(V[0], z))
        checks += regular_lifts(q2, ev(C[1], z), -ev(V[1], z))
    print("audited", count, "actual three-tag witnesses in six CRT families,",
          checks, "simple center lifts mod q^2")


if __name__ == "__main__":
    symbolic_checks()
    witnesses()
