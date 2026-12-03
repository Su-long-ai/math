#!/usr/bin/env python3
"""Replay the rational moduli/resultant certificate for the coupled sextic."""

import sympy as sp

s, p, q, b, c, d, k, T, x, y = sp.symbols("s p q b c d k T x y")
A = c * s + x
B = -3 * s + y
U = s - q
V0 = 6 * s**2 + b * s + d
trace = p * A**2 - 3 * U * A * B - p**2 * B**2 / 3
norm = A**3 * U + 2 * p**2 * A**2 * B / 3 - p * U * A * B**2 + B**3 * (U**2 + 2 * p**3 / 27)
P = sp.Poly(trace - 3 * c * s * V0 / 2 - 3 * c**4 * s**2 / 16 - k, s)
Q = sp.Poly(-norm - 3 * s * V0**2 / 4 - (sp.Rational(1, 4) - c**6 / 64) * s**3
            - (1 - c**2 / 4) * k * s + T, s)
sol = {}
for F, j, var in [(Q, 4, b), (P, 2, x), (Q, 3, d), (P, 0, k), (Q, 0, T)]:
    [sol[var]] = sp.solve(F.nth(j).subs(sol), var)
eq = [sp.factor(Q.nth(j).subs(sol)) for j in (2, 1)]

u, r, v = sp.symbols("u r v")
pre = {p: r - u**2 / 3, y: 2 * v * r / 3, c: 2 * u}
qu = ((2 * u - 4 * v) * (8 * u**2 - 12 * r) + 8 * u * v**2) / 216 + u / (36 * r**2)
F, G = [sp.Poly(sp.fraction(sp.factor(f.subs(pre).subs(q, qu)))[0], v) for f in eq]
assert F.degree() == 4 and G.degree() == 6
assert sp.expand(F.LC() + 16 * r**4 * u) == 0
assert sp.expand(G.LC() - 64 * r**4 * u**2) == 0

D = sp.Poly(sp.resultant(F, G, v), u, r)
assert min(m[0] for m, _ in D.terms()) == 2
assert min(m[1] for m, _ in D.terms()) == 24
H = sp.Poly(sp.cancel(D.as_expr() / (u**2 * r**24)), u, r).primitive()[1]
assert (H.degree(u), H.degree(r), H.total_degree(), len(H.terms())) == (20, 32, 37, 243)
Hr = sp.Poly(H.as_expr(), r)
assert sp.Poly(sp.gcd_list(Hr.all_coeffs()), u).degree() == 0

ell = 103
H1 = sp.Poly(H.as_expr().subs(u, 1), r, modulus=ell)
assert H1.degree() == 32 and sp.isprime(ell)
g = H1.monic()
R = sp.Poly(r, r, modulus=ell)


def modular_power(a, n):
    out = sp.Poly(1, r, modulus=ell)
    while n:
        if n % 2:
            out = (out * a).rem(g)
        a = (a * a).rem(g)
        n //= 2
    return out


w = R
for j in range(1, 33):
    w = modular_power(w, ell)
    if j == 16:
        assert sp.gcd(g, w - R).degree() == 0
assert w == R

B0 = sp.Poly(1215 * y**8 - 7020 * y**6 - 486 * y**4 - 108 * y**2 - 1, y)
assert B0.degree() == 8 and sp.gcd(B0, B0.diff()).degree() == 0
for z in [y, y**2 - 1, 9 * y**2 + 1, 3 * y**2 + 1]:
    assert sp.gcd(B0, sp.Poly(z, y)).degree() == 0
q0 = (y**3 - y) / (18 * y**2 + 2)
for j, e in enumerate(eq):
    a, b0 = sp.fraction(sp.cancel(e.subs({c: 0, p: 0, q: q0})))
    assert sp.Poly(a, y).rem(B0).is_zero, j
    assert sp.gcd(sp.Poly(b0, y), B0).degree() == 0
assert sp.cancel(sol[k].subs({c: 0, p: 0})) == 0
assert sp.cancel(sol[T].subs({c: 0, p: 0}) - q**2 * y**3) == 0
print("Exact degree-32 Rabin certificate mod 103; eight distinct nonzero pure boundary levels.")
