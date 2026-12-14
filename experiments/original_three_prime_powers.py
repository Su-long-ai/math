"""Finite checks of identities, not asymptotic proofs or multiplicity estimates."""
from collections import Counter
from itertools import product, combinations_with_replacement, permutations
from math import comb, factorial
from random import Random


def lead_bank(p, S):
    S = set(S)
    costs = []
    while len(S)**5 < p**3:
        D = {(a-b) % p for a, b in product(S, repeat=2)}
        R = {u*pow(v, -1, p) % p for u, v in product(D, repeat=2) if v}
        if len(R) != p:
            r = next((u+1) % p for u in R if (u+1) % p not in R)
            H = {(u+r*v) % p for u, v in product(S, repeat=2)}
            assert len(H) == len(S)**2
            costs.append("pivot")
        else:
            H = max(({(u+r*v) % p for u, v in product(S, repeat=2)}
                     for r in range(1, p)), key=len)
            assert 3*len(H) >= min(len(S)**2, p)
            costs.append("energy")
        bigger = H-{0}
        assert len(bigger) > len(S)
        S = bigger
    return p, costs, len(S)


def polynomial_box():
    # D=1; retain distinct leading coefficients, not arbitrary representatives.
    p, m = 5, 3
    bank = [(i*i % p, i) for i in range(1, p)]
    def word(seq):
        return tuple(((seq[i][0] if i < m else 0) +
                      (seq[i-1][1] if i else 0)) % p for i in range(m+1))
    W = {word(seq) for seq in product(bank, repeat=m)}
    assert len(W) == len(bank)**m and len(W)**2 > p**(m+1)
    for z in range(p):
        seen = {}
        for x, y in product(W, repeat=2):
            key = tuple((u+z*v) % p for u, v in zip(x, y))
            if key in seen:
                xx, yy = seen[key]
                assert yy != y
                assert all((u-v-z*(w-t)) % p == 0
                           for u, v, w, t in zip(xx, x, y, yy))
                break
            seen[key] = x, y
        else:
            raise AssertionError
    return len(W)


def add(x, y):
    return [u+v for u, v in zip(x, y)]


def conv(x, y):
    out = [0]*(len(x)+len(y)-1)
    for i, a in enumerate(x):
        for j, b in enumerate(y):
            out[i+j] += a*b
    return out


def det(columns):
    A = []
    for perm in permutations(range(3)):
        eps = (-1)**sum(perm[i] > perm[j] for i in range(3) for j in range(i+1, 3))
        term = [eps]
        for k in range(3):
            term = conv(term, columns[k][perm[k]])
        A = add(A or [0]*len(term), term)
    return A


def factor(poly, p, w):
    a = []
    for c in poly[:-1]:
        z = c-(a[-1]*w if a else 0)
        assert z % p == 0
        a.append(z//p)
    assert conv(a, [p, w]) == poly
    return a


def step(p, w, h):
    return [comb(h, j)*p**(h-j)*w**j for j in range(h+1)]


def moving_plane():
    # Y=Z X_1 + 2 Z X_2 mod (p+wZ)^r. Keep all transverse derivatives.
    rng = Random(301)
    cases = 0
    for p, h, r in product((11, 13), (1, 2, 3), (1, 2, 3)):
        for w in range(1, p):
            for i in range(6):
                cols, residual = [], []
                for x, y in [(1, 0), (0, 1), (p+i, 2*i-1)]:
                    X = [x, rng.randrange(-17, 13), i]
                    Y = [y, rng.randrange(-17, 13), 3-i]
                    d = rng.randrange(-7, 8)
                    Z = conv([d, 13, 1], step(p, w, r))
                    for j in range(3):
                        Z[j+1] += X[j]+2*Y[j]
                    cols.append([X, Y, Z])
                    F = conv(Z, step(p, w, h))
                    assert F[1] % p**h == 0
                    b = F[1]//p**h
                    residual.append((b-(r+h)*p**(r-1)*w*d) % p**r)
                poly = det(cols)
                for _ in range(r):
                    poly = factor(poly, p, w)
                assert (residual[2]-x*residual[0]-y*residual[1]) % p**r == 0
                cases += 1
    return cases


def polarization():
    # Exact finite-difference identity over a prime field.
    tests = 0
    p = 19
    for j in range(1, 6):
        for a in range(3):
            H = [1+2*i for i in range(j)]
            for w in range(p):
                val = sum((-1)**(j-sum(mask))*(a+sum(
                    b*h for b, h in zip(mask, H)))**j
                    for mask in product((0, 1), repeat=j))
                rhs = factorial(j)
                for h in H:
                    rhs *= h
                assert (val-rhs)*w % p == 0
                tests += 1
    return tests


def rank_and_digits():
    p = 7
    H = ((1, 2, -1), (0, 1, 3))
    def read(a, b):
        return tuple(a*x+b*y for x, y in zip(*H))
    assert len({read(a, b) for a, b in product(range(p), repeat=2)}) == p**2
    sets = []
    for j in (1, 2):
        digits = {comb(2, j)*pow(w, j, p) % p for w in range(1, p)}
        sets.append([read(p**(2-j)*a, p**(2-j)*b) for a, b in product(digits, repeat=2)])
    sets.append([read(p*p*a, p*p*b) for a, b in product(range(3), repeat=2)])
    words = list(product(*sets))
    assert len({tuple(map(sum, zip(*word))) for word in words}) == len(words)
    return len(words)


def projections():
    # Include genuinely sparse, translated, pure and nonpure cases.
    out = []
    for X in (list(range(1, 12)), [-41, -33, -28, -2, -1, 0, 1, 5, 9, 34, 58]):
        for a, b, c in ((1, 0, 0), (-2, 3, -5)):
            G = [(x, x*x, a*x**3+b*x*x+c*x) for x in X]
            V = {tuple(map(sum, zip(*w))) for w in combinations_with_replacement(G, 6)}
            for p, h in ((5, 1), (5, 2), (7, 2)):
                q = p**h
                S = {tuple(u % q for u in z) for z in V}
                counts = Counter(((x+y) % q, (y+z) % q) for x, y, z in S)
                (i, j), m = counts.most_common(1)[0]
                assert m*q**2 >= len(S)
                assert m == len({z for x, y, z in S if (x+y) % q == i and (y+z) % q == j})
                out.append((a, q, len(V), len(S), m))
    return out


def aliases_and_fifth():
    n = 13
    def T(d):
        B = [(d*x)**3 for x in range(1, n+1)]
        C = Counter(sum(w) for w in product(B, repeat=4))
        return sum(c*c for c in C.values())
    assert T(1) == T(n) and 4*T(1) >= n**5
    assert {(n*x % n, (n*x)**2 % n, (n*x)**3 % n) for x in range(1, n+1)} == {(0,0,0)}
    # A single exceptional p may already suppress the higher pair
    # despite raw injectivity modulo p. These are real integers.
    p = 23
    X = []
    for x in range(1, p):
        y = x+p*(-(x*x//p)*pow(2*x, -1, p) % p)
        assert y*y % (p*p) == x*x % p
        X.append(y)
    assert len({x % p for x in X}) == p-1
    s = 4
    A = {sum(u*u for u in w) % (p*p) for w in combinations_with_replacement(X, s)}
    assert len(A) <= s*p
    return n, T(1), len(A)


if __name__ == "__main__":
    print("PASS leading bank", [lead_bank(p, {1, 2, 4}) for p in (19, 37, 97, 211)])
    print("PASS polynomial collisions, polarization", polynomial_box(), polarization())
    print("PASS moving plane, physical digits", moving_plane(), rank_and_digits())
    print("PASS true joint residues", projections())
    print("PASS single-prime alias and fifth", aliases_and_fifth())

