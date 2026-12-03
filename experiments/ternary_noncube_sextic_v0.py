#!/usr/bin/env python3
"""Exact symbolic check of the v=0 noncube sextic obstruction (SymPy)."""
import sympy as sp

r, c, u, w = sp.symbols("r c u w")
s = 6*r + c
h_div_t2 = -18*r - 5*c - 2*u
b = s**2 + u*s + w
expression = sp.Poly(4*r**2 * h_div_t2**3 + 3*s*b**2 + s**3, r)
relations = [expression.nth(k) for k in range(1, 6)]
basis = sp.groebner(relations, w, u, c, domain=sp.QQ)
eliminant = 10935*c**8 - 18360*c**6 + 9936*c**4 - 1152*c**2 - 256
assert basis.reduce(eliminant)[1] == 0
assert 10935 % 7 != 0
residue_values = [int(eliminant.subs(c, a)) % 7 for a in range(7)]
assert all(residue_values), residue_values
print("exact ideal membership passed; mod-7 values:", residue_values)
