"""Exact symbolic checks for the actual signed four-shift Du Val certificate."""
from itertools import product
import sympy as s

e = (1, 1, -1, -1)
X = s.symbols("x1:5")
u = s.symbols("u1:5", nonzero=True)
k, t, mu, h = s.symbols("k t mu h")
C = sum(ei * ui**3 for ei, ui in zip(e, u))
S = sum(ei * ui for ei, ui in zip(e, u))
G = sum(ei * (xi**3 + (3 * ui**2 / 4 + k) * xi) for ei, ui, xi in zip(e, u, X)) - t
Q = 3 * sum(ei * ui * xi**2 for ei, ui, xi in zip(e, u, X)) + C / 4 + k * S
P = lambda z: z**3 + k * z
F = lambda z: sum(ei * P(zi) for ei, zi in zip(e, z))
xm, xp = [[xi + pm * ui / 2 for ui, xi in zip(u, X)] for pm in (-1, +1)]
assert s.expand(F(xp) - F(xm) - Q) == 0
assert s.expand((F(xp) + F(xm))/2 - t - G) == 0
K = [xi**2 - 2 * mu * ui * xi + ui**2 / 4 + k / 3 for ui, xi in zip(u, X)]
assert all(s.expand(s.diff(G - mu * Q, xi) - 3 * ei * ki) == 0
           for xi, ei, ki in zip(X, e, K))
assert s.expand(Q - (6 * mu * sum(ei * ui**2 * xi for ei, ui, xi in zip(e,u,X)) - C/2)
                - 3 * sum(ei * ui * ki for ei,ui,ki in zip(e,u,K))) == 0
assert s.hessian(G - mu * Q, X) == s.diag(*(6 * ei * (xi - mu * ui)
                                            for ei, xi, ui in zip(e, X, u)))

# An actual algebraic singular section (a virtual singular point):
# true native p,q attachment and a large sparse root set are NOT asserted.
uv = (50, 102, 5, 108)
rv = (1, 1, 1, -1)
kv, tv, muv = -3, -4, s.Rational(1, 2)
Xv = [muv * ui + ri for ui, ri in zip(uv, rv)]
sub = dict(zip((*X, *u, k, t, mu), (*Xv, *uv, kv, tv, muv)))
assert G.subs(sub) == Q.subs(sub) == 0 and all(ki.subs(sub) == 0 for ki in K)
assert len({ui**2 for ui in uv}) == 4 and all(ui**2 / s.Integer(4) + kv / s.Integer(3) != 0 for ui in uv)
assert (C + 4*k*S).subs(sub) != 0
assert all(sum(ei * ui**3 for ei,ui,bit in zip(e,uv,bits) if bit) != 0
           for bits in product((0,1),repeat=4) if any(bits))
normal = s.Matrix([[s.diff(Q, xi).subs(sub) for xi in X]])
tangent = s.Matrix.hstack(*normal.nullspace())
H = s.hessian(G - mu * Q, X).subs(sub)
assert (tangent.T * H * tangent).rank() == 3
print("midpoint, critical equations and genuine ordinary-node section verified")
