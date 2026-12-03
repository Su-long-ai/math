"""Algebraic convention bridge for C04 checkpoint 49."""

import sympy as sp

t1, t2, t3, t4 = sp.symbols("t1 t2 t3 t4", nonzero=True)

QA = t2 / t1
QB = t4 / t3
nu_walk = sp.cancel(QA / QB)

Rplus = t2 * t3
Rminus = t1 * t4
nu_blocks = sp.cancel(Rplus / Rminus)

assert sp.cancel(nu_walk - nu_blocks) == 0
assert sp.cancel(nu_walk - (t2 * t3) / (t1 * t4)) == 0

print("PASS: walk-ratio holonomy equals ratio of record-block products")
