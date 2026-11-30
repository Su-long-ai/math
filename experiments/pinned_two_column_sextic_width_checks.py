#!/usr/bin/env python3
"""Exact two-column sextic and quadratic shear, on genuine integer edges."""
from fractions import Fraction
from math import gcd, lcm

from sympy import Poly, QQ, symbols

p, q, za0, zb0 = 5, 103, 4, 21222
C0 = (zb0**3 - za0**3) // q**2
a0 = 11
bs0 = (204, 419)
seeds = ((1427707182, 3029865, 8), (656380549, 5848025, 1))
slopes = (Fraction(12875, 373376), Fraction(12875, 669501))
rat_edges = []
for b, (u, v, d), slope in zip(bs0, seeds, slopes):
    u, v = Fraction(u, d), Fraction(v, d)
    rhs = 3*a0*(4*C0 + q**4*(b**3 - a0**3))
    assert u*u - a0*b*v*v == rhs
    step = 2*(a0*b*v*slope-u)/(1-a0*b*slope**2)
    u, v = u+step, v+slope*step
    assert u*u - a0*b*v*v == rhs
    SA, T = u/(3*a0), v/3
    rat_edges.append(((SA+q*q*a0)/2, (SA-q*q*a0)/2,
                      (T+q*q*b)/2, (T-q*q*b)/2))

scale = lcm(*(r.denominator for ed in rat_edges for r in ed))
assert gcd(scale, p*q) == 1
za, zb, a = za0*scale, zb0*scale, a0*scale
D = zb**3 - za**3
C = D//q**2
assert C*q**2 == D and C%q
bs = tuple(scale*b for b in bs0)
edges = [tuple(int(scale*r) for r in ed) for ed in rat_edges]
assert len(set((za, zb, *edges[0], *edges[1]))) == 10
assert min(za, zb, *edges[0], *edges[1]) > 0

t, Y, x, z = symbols("t Y x z")
speeds, Tvals, Ks, vs = [], [], [], []
for b, (uA, vA, uB, vB) in zip(bs, edges):
    assert uA-vA == q*q*a and uB-vB == q*q*b
    assert uA%p == uB%p and vA%p == za%p and vB%p == zb%p
    assert q % 3 and vA%q and (uA**3-vA**3)-(uB**3-vB**3) == D
    K = 4*C+q**4*b**3
    P = Poly(4*q**4*t**3+12*q*q*vA*t**2+12*vA*vA*t-K, t)
    assert P.gcd(P.diff()).degree() == 0
    T = uB+vB
    assert P.eval(a) == 3*b*T*T
    speeds.append(P.as_expr()/(3*b))
    Tvals.append(T)
    Ks.append(K)
    vs.append(vA)

assert Ks[0] != Ks[1]
# Also check the repeated-start corner: separable, distinct monic-normalized.
R = [Poly(4*q**4*t**3+12*q*q*vs[0]*t**2+12*vs[0]**2*t-K, t) for K in Ks]
assert R[0] != R[1] and all(r.gcd(r.diff()).degree() == 0 for r in R)

A, B = speeds
F = Poly((Y**2-A-B)**2-4*A*B, t, Y, domain=QQ)
assert F.total_degree() == 6
assert F.coeff_monomial(t**6) == (4*q**4*(Fraction(1, bs[0])-Fraction(1, bs[1]))/3)**2
assert F.coeff_monomial(Y**4) == 1
assert F.as_expr().subs({t: a, Y: sum(Tvals)}) == 0

ar, yr = a%p, sum(Tvals)%p
xx, yy = (a-ar)//p, (sum(Tvals)-yr)//p
for m in (0, 7):
    d = 3
    zz = d*yy-m*xx**2+2*xx-5
    G = Poly(F.as_expr().subs({t: ar+p*x, Y: yr+p*(z+m*x**2-2*x+5)/d}),
             x, z, domain=QQ)
    assert G.as_expr().subs({x: xx, z: zz}) == 0
    assert G.coeff_monomial(z**4) == Fraction(p, d)**4
    assert G.degree(x) == (8 if m else 6)
    assert G.coeff_monomial(x**G.degree(x)) != 0

print("genuine two-column sextic, fixed-start cases, and quadratic shear: PASS")
