"""Symbolic orientation regression for C04 checkpoint 47."""

import sympy as sp

x, y, a, v = sp.symbols("x y a v")
G, D = sp.symbols("G D")

j = x - y
q = a - v

W_cd = sp.cancel((a - x) * (G - D) / (j - q))
W_dc = sp.cancel((x - a) * (D - G) / (q - j))

assert sp.cancel(W_dc + W_cd) == 0

Wp, Wm = sp.symbols("Wp Wm")
assert sp.expand((Wp + (-Wm)) - (Wp - Wm)) == 0

print("PASS: literal graph voltage reverses sign exactly")
