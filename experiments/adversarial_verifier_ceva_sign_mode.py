from itertools import permutations

def legendre(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1

def vec(x, p):
    # None denotes infinity.
    return (1, 0) if x is None else (x % p, 1)

def bracket(x, y, p):
    x0, x1 = vec(x, p)
    y0, y1 = vec(y, p)
    return (x0 * y1 - x1 * y0) % p

def delta(tri, p):
    a, b, c = tri
    return (bracket(a, b, p) * bracket(b, c, p) * bracket(c, a, p)) % p

def ceva(star, comp, p):
    A, B, C = star
    X, Y, Z = comp
    lhs = bracket(X, B, p) * bracket(Y, A, p) * bracket(Z, C, p)
    rhs = bracket(X, A, p) * bracket(Y, C, p) * bracket(Z, B, p)
    return (lhs - rhs) % p == 0

def run(p):
    pts = list(range(p)) + [None]
    triples = list(permutations(pts, 3))
    ref = (0, 1, (-1) % p)
    d0 = delta(ref, p)
    assert d0 != 0

    eps = {}
    for t in triples:
        d = delta(t, p)
        assert d != 0
        eps[t] = legendre(d * pow(d0, -1, p), p)
        assert eps[t] in (-1, 1)

    ratios = set()
    degrees = set()
    for star in triples:
        s = 0
        deg = 0
        for comp in triples:
            if ceva(star, comp, p):
                deg += 1
                s += eps[comp]
        degrees.add(deg)
        assert s % eps[star] == 0
        ratios.add(s // eps[star])

    assert degrees == {p * p}
    assert len(ratios) == 1
    lam = next(iter(ratios))
    assert abs(lam) == p

    print({
        "p": p,
        "triples": len(triples),
        "degree": p * p,
        "sign_eigenvalue": lam,
    })

for p in (5, 7):
    run(p)
