#!/usr/bin/env python3
"""Actual fixed-C gap curve and rational one-coordinate P replay."""
from collections import Counter, defaultdict
from itertools import combinations, permutations
from fractions import Fraction
import sympy as S

x, v, u, c = S.symbols("k s u C")
polys = [
    v * (v**2 + x - 5),
    v * (x*x + v*v - 13),
    (v - 2) * (x - 3) * (x*x + v*v - 13),
    (v*v - x) * (v - 3) * (x + 4),
    x**3 + x*v + v**3 - 11,
]
rows_total = 0
curves = Counter()
exceptions = Counter()
menus = Counter()
for kappa in (0, 1, -3):
    f = lambda z: z**3 + kappa*z
    A = range(-6, 11)
    prepared = []
    for poly in polys:
        q = S.Poly(poly, v)
        shift = min(i[0] for i, _ in q.terms())
        poly = S.expand(poly / v**shift)
        axis = poly.subs(v, 0)
        D = x**3 - 3*u*x*x + (3*u*u+kappa)*x
        R = S.resultant(axis, D-c, x)
        assert R and S.degree(R, u) <= 2*S.degree(axis, x)
        prepared.append((S.lambdify((x,v), poly), S.lambdify((u,c), R),
                         S.lambdify(x, axis)))
    rs = defaultdict(list)
    for a,b,d,e in permutations(A, 4):
        k,s = a-b,d-e
        C = f(a)-f(b)-f(d)+f(e)
        if not C:
            continue
        val = f(a)-f(b)-C
        assert val % s == 0
        rows_total += 1
        rs[C].append((a,b,d,e,k,s))
        for i,(Q,R,Q0) in enumerate(prepared):
            if Q(k,s):
                continue
            assert Q0(k)%s == 0 and R(a,C)%s == 0
            curves[kappa,i] += 1
            exceptions[kappa,i] += int(R(a,C) == 0)
    # Functions have nontrivial rational denominator and an arbitrary
    # target-only offset. Three actual sources of full affine gap span
    # reconstruct actual target gaps; equality iff target lies on the parabola.
    for C, block in rs.items():
        if len(block)<6:
            continue
        by_gap = {t[-2:]: t for t in block}
        triple = next(
            (e for e in combinations(by_gap,3)
             if (e[1][0]-e[0][0])*(e[2][1]-e[0][1]) !=
                (e[2][0]-e[0][0])*(e[1][1]-e[0][1])),
            None
        )
        if triple is None:
            continue
        assert all(by_gap[e] in block for e in triple)
        for a,b,d,e,k,s in block:
            if k==1:
                continue
            beta = Fraction(k+1,k-1)
            q = (beta+1)/(beta-1)
            law = q*q - 2*q
            psi = q**3/7  # same fixed nonzero target gauge for all three sources
            answers = [i*q-j*law-psi for i,j in triple]
            hits = [i*k-j*s==z+psi for (i,j),z in zip(triple,answers)]
            assert all(hits)==(s==law)
            if all(hits):
                g1,g2,g3=triple
                aa,bb=g2[0]-g1[0],g1[1]-g2[1]
                cc,dd=g3[0]-g1[0],g1[1]-g3[1]
                det=aa*dd-bb*cc
                v1,v2=answers[1]-answers[0],answers[2]-answers[0]
                assert (v1*dd-v2*bb)/det==k and (aa*v2-cc*v1)/det==s
                menus[kappa]+=1
assert all(curves[k,i] for k in (0,1,-3) for i in range(len(polys)))
assert all(menus[k] for k in (0,1,-3))
print(f"true_rows={rows_total} curve_hits={sum(curves.values())} "
      f"zero_resultant_hits={sum(exceptions.values())} "
      f"noncollinear_exact_rational_forecast_hits={sum(menus.values())}")
