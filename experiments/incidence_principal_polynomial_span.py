#!/usr/bin/env python3
"""
Finite regression for the literal B09 principal-polynomial coefficient span.

At p=101, kappa=1 and fixed transition increment T=7, choose 50 clean
reference transitions E=(a,b).  For candidate F=(c,e) with
c=(u,v), e=(z,w), clear the denominators in

    phi(a,b) phi(c,e) = phi(a,c) phi(b,e).

Writing phi=A/B, the polynomial is

    P_E(c,e)
      = A(a,b) A(c,e) B(a,c) B(b,e)
        - B(a,b) B(c,e) A(a,c) A(b,e).

We compute the coefficient vectors of P_E in F_p[u,v,z,w] and verify that
their span has rank at least 25.  Thus the direct principal-polynomial family
is not contained in a 3-dimensional coefficient subspace; in particular the
q^{(dim V-1)/2} point-polynomial mixing theorem cannot yield a p-scale error
through the naive dim(V)=3 shortcut in these literal variables.
"""

import sympy as sp

P = 101
KAPPA = 1
T = 7

u, v, z, w = sp.symbols("u v z w")


def f(a):
    return (a * a * a + KAPPA * a) % P


def der(a):
    return (3 * a * a + KAPPA) % P


def qval(a, b):
    return (a * a + a * b + b * b + KAPPA) % P


def Q(a, b):
    return a * a + a * b + b * b + KAPPA


def A(c1, c2, d1, d2):
    return (
        ((c1 - c2) * Q(d1, d2) - (d1 - d2) * Q(c1, c2))
        * (d1 - c1)
        * Q(d1, c1)
    )


def B(c1, c2, d1, d2):
    return (d1 - c1) * Q(d2, c2) - (d2 - c2) * Q(d1, c1)


def aeval(x, y, X, Y):
    return int(A(x, y, X, Y)) % P


def beval(x, y, X, Y):
    return int(B(x, y, X, Y)) % P


A_ce = sp.Poly(A(u, v, z, w), u, v, z, w, modulus=P)
B_ce = sp.Poly(B(u, v, z, w), u, v, z, w, modulus=P)


def principal_poly(E):
    x, y, X, Y = E
    A_ab = int(A(x, y, X, Y)) % P
    B_ab = int(B(x, y, X, Y)) % P

    A_ac = sp.Poly(A(x, y, u, v), u, v, z, w, modulus=P)
    B_ac = sp.Poly(B(x, y, u, v), u, v, z, w, modulus=P)
    A_be = sp.Poly(A(X, Y, z, w), u, v, z, w, modulus=P)
    B_be = sp.Poly(B(X, Y, z, w), u, v, z, w, modulus=P)

    return A_ce * B_ac * B_be * A_ab - B_ce * A_ac * A_be * B_ab


def clean_references(limit=50):
    out = []
    for x in range(P):
        if der(x) == 0:
            continue
        for y in range(P):
            if x == y or der(y) == 0:
                continue
            da = (f(x) - f(y)) % P
            if da == 0:
                continue
            target = (da + T) % P
            if target == 0:
                continue

            found = None
            for X in range(P):
                if der(X) == 0:
                    continue
                for Y in range(P):
                    if X == Y or der(Y) == 0:
                        continue
                    if (f(X) - f(Y)) % P != target:
                        continue
                    if len({x, y, X, Y}) < 4:
                        continue
                    if aeval(x, y, X, Y) == 0:
                        continue
                    if beval(x, y, X, Y) == 0:
                        continue
                    found = (x, y, X, Y)
                    break
                if found is not None:
                    break

            if found is not None:
                out.append(found)
            if len(out) >= limit:
                return out
    return out


def rank_mod(rows, p):
    A = [list(map(lambda x: x % p, row)) for row in rows]
    m = len(A)
    n = len(A[0]) if m else 0
    r = 0
    for c in range(n):
        pivot = next((i for i in range(r, m) if A[i][c] % p), None)
        if pivot is None:
            continue
        A[r], A[pivot] = A[pivot], A[r]
        inv = pow(A[r][c] % p, -1, p)
        A[r] = [(x * inv) % p for x in A[r]]
        for i in range(m):
            if i == r or A[i][c] % p == 0:
                continue
            t = A[i][c] % p
            A[i] = [(A[i][j] - t * A[r][j]) % p for j in range(n)]
        r += 1
        if r == m:
            break
    return r


refs = clean_references()
assert len(refs) == 50

coeff_dicts = []
monomials = set()
for E in refs:
    poly = principal_poly(E)
    d = {mon: int(coeff) % P for mon, coeff in poly.terms()}
    coeff_dicts.append(d)
    monomials.update(d)

monomials = sorted(monomials)
matrix = [[d.get(mon, 0) for mon in monomials] for d in coeff_dicts]
rank = rank_mod(matrix, P)

print("prime =", P)
print("kappa =", KAPPA)
print("increment =", T)
print("clean references =", len(refs))
print("candidate monomials =", len(monomials))
print("coefficient-span rank =", rank)
print("first five references =", refs[:5])

assert rank >= 25
