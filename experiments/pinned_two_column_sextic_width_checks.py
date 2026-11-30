#!/usr/bin/env python3
"""Exact two-column sextic and quadratic shear, on genuine integer edges."""
from fractions import Fraction
from math import gcd, isqrt, lcm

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


def check_true_reducible_edge():
    """Fixed-label both-moduli fixture; p>q here, not a critical-band family."""
    p, q = 607, 11
    za, zb, ua, va, ub, vb, r = 30841, 17289, 43484, 12024, 47126, 2114, 7184
    assert all(p % a for a in range(2, isqrt(p)+1))
    assert all(q % a for a in range(2, isqrt(q)+1))
    roots = (za, zb, ua, va, ub, vb)
    assert min(roots) > 0 and len(set(roots)) == 6
    assert (za % p, zb % p, ua % p) == (491, 293, 387)
    assert gcd(gcd(za-va, zb-vb), ua-ub) == p
    assert (3*za**2 % q, 3*ua**2 % q, 3*ub**2 % q) == (5, 3, 1)
    ha, hb, hz = ua-va, ub-vb, zb-za
    assert (ha, hb, hz) == (31460, 45012, -13552)
    assert all(h % q**2 == 0 and h % q**3 != 0 for h in (ha, hb, hz))

    D = zb**3-za**3
    assert D != 0 and D % q**2 == 0 and D % q**3 != 0
    assert D == (ua**3-va**3)-(ub**3-vb**3)
    C, a, b, T = D//q**2, ha//q**2, hb//q**2, ub+vb
    K = 4*C+q**4*b**3
    assert K != 0 and q**2*K == 4*(r**3-va**3)
    assert (r-va) % q**2 == 0
    virtual_a = (r-va)//q**2

    def column_poly(t):
        return 4*q**4*t**3+12*q**2*va*t**2+12*va**2*t-K

    assert column_poly(virtual_a) == 0 and column_poly(a) == 3*b*T*T
    L, R = ua-r, ua**2+ua*r+r**2
    assert L * R * 4 == 3*b*q**2*T**2
    assert (3*r*r) % gcd(L,R) == 0

    # Extract supported squarefree part merely for this exact check.
    e, t = R, 1
    d = 2
    while d*d <= e:
        while e % (d*d) == 0:
            e //= d*d
            t *= d
        d += 1
    assert e*t*t == R
    remaining = e
    while (g := gcd(remaining, 6*b*q*r)) > 1:
        remaining //= g
    assert remaining == 1
    assert (2*ua+r)**2-4*e*t*t == -3*r*r

    print("true p/q-marked reducible column and exact nonzero binary norm: PASS")


check_true_reducible_edge()
