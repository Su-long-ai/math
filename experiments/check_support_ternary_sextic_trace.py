#!/usr/bin/env python3
"""Exact symbolic checks for the separated ternary sextic exit (requires SymPy)."""

import sympy as sp


def same(a, b):
    assert sp.cancel(a - b) == 0, (a, b)


S, p, q, y, k, T, b, d = sp.symbols("S p q y k T b d")
A, B = p**2 / 3, -3 * S + y
U = S - q
trace2 = p * A**2 - 3 * U * A * B - p**2 * B**2 / 3
same(sp.Poly(trace2, S).nth(1), p**2 * (y - 3 * q))
k0 = sp.Poly(trace2, S).nth(0)
N = A**3 * U + 2 * p**2 * A**2 * B / 3 - p * U * A * B**2 + B**3 * (U**2 + 2 * p**3 / 27)
P = sp.Poly(-N - sp.Rational(3, 4) * S * (6 * S**2 + b * S + d) ** 2 - S**3 / 4 - k0 * S + T, S)
b0 = -6 * q - 3 * y
d0 = 5 * p**3 / 9 + 3 * q * y + y**2 / 4 - sp.Rational(1, 36)
same(P.nth(4).subs(b, b0), 0)
same(P.nth(3).subs({b: b0, d: d0}), 0)
P = sp.Poly(P.as_expr().subs({b: b0, d: d0}), S)

q0 = (y**3 - y) / (18 * y**2 + 2)
same(P.nth(2).subs({p: 0, q: q0}), 0)
same(P.nth(1).subs({p: 0, q: q0}),
     (1215 * y**8 - 7020 * y**6 - 486 * y**4 - 108 * y**2 - 1) /
     (1728 * (9 * y**2 + 1) ** 2))

same(P.nth(0).subs(y, 3 * q), T - q * (5 * p**6 + 135 * p**3 * q**2 + 729 * q**4) / 27)
same(P.nth(2).subs(y, 3 * q), -5 * q * (4 * p**3 + 27 * q**2 + 1) / 8)
same(P.nth(1).subs(y, 3 * q).subs(q**2, -(4 * p**3 + 1) / 27),
     -sp.Rational(1, 27) * (3 * p**5 - 5 * p**3 - 1))

c, x, h = sp.symbols("c x h")
A = c * S + x
trace2 = p * A**2 - 3 * U * A * B - p**2 * B**2 / 3
N = A**3 * U + 2 * p**2 * A**2 * B / 3 - p * U * A * B**2 + B**3 * (U**2 + 2 * p**3 / 27)
V = 6 * S**2 + b * S + d
F = sp.Poly(trace2 - 3 * c * S * V / 2 - 3 * c**4 * S**2 / 16 - k, S)
G = sp.Poly(-N - 3 * S * V**2 / 4 - (sp.Rational(1, 4) - c**6 / 64) * S**3
            - (1 - c**2 / 4) * k * S + T, S)
sol = {}
for C, j, var in [(G, 4, b), (F, 2, x), (G, 3, d)]:
    [sol[var]] = sp.solve(C.nth(j).subs(sol), var)
R = c**2 + 12 * p
expr = c * R**2 * (2 * c**2 - R) - 72 * y * R * (2 * c**2 - R) + 1296 * c * y**2 + 432 * c - 216 * R**2 * q
same(10368 * F.nth(1).subs(sol), expr)
qqu = ((c - 2 * h) * (2 * c**2 - R) + c * h**2) / 216 + 2 * c / R**2
same(expr.subs(y, h * R / 36).subs(q, qqu), 0)
print("Exact separated-sextic contradictions and coupled trace elimination verified.")

# Further boundary modes of the coupled eliminated system.
[sol[k]] = sp.solve(F.nth(0).subs(sol), k)
Q2, Q1 = [sp.factor(G.nth(j).subs(sol)) for j in (2, 1)]
u_q = sp.solve(expr, q)[0]
y0 = sp.factor(Q2.subs(q, u_q).subs(y, 0))
same(y0, c * (R**6 + 2592 * R**3 - 186624) / (373248 * R**2))
p0x0 = sp.factor(Q1.subs(q, u_q).subs({p: 0, y: c**3 / 72}))
same(p0x0,
     (c**2 + 12) * (5 * c**6 + 1728) * (c**2 - 6 * c + 12) * (c**2 + 6 * c + 12)
     / 644972544)
print("Coupled y-zero and pure centered mode elimination verified.")
