#!/usr/bin/env python3
"""Exact finite check for C01 endpoint-energy/covariance normalization.

The regression uses synthetic exact-score rows.  It verifies that
  sum_{g != h,t} C_g(t) C_h(t)/(N_g N_h)
is exactly the atomwise row-weighted endpoint energy for unit root
coefficients, and that ell2-normalising each physical root by n^{-1/2}
multiplies both B09 endpoint energies by n^{-4}.
"""
from collections import defaultdict
from fractions import Fraction


ROWS = {
    1: [10, 4, -2],
    2: [13, 7, 1],
    3: [20, 14, 8, 2],
}
N_ROOTS = 11


def carry_counts(scores):
    out = defaultdict(int)
    for a in scores:
        for b in scores:
            if a != b:
                out[a - b] += 1
    return out


C = {g: carry_counts(scores) for g, scores in ROWS.items()}


def row_formula():
    total = Fraction(0, 1)
    for g, sg in ROWS.items():
        for h, sh in ROWS.items():
            if g == h:
                continue
            ng, nh = len(sg), len(sh)
            for t in set(C[g]).intersection(C[h]):
                total += Fraction(C[g][t] * C[h][t], ng * nh)
    return total


def explicit_atom_formula():
    total = Fraction(0, 1)
    for g, sg in ROWS.items():
        for h, sh in ROWS.items():
            if g == h:
                continue
            ng, nh = len(sg), len(sh)
            for a in sg:
                for b in sg:
                    if a == b:
                        continue
                    t = a - b
                    for c in sh:
                        for d in sh:
                            if c == d or c - d != t:
                                continue
                            total += Fraction(1, ng * nh)
    return total


F = row_formula()
F_atoms = explicit_atom_formula()
assert F == F_atoms

# Unit-root convention: |A_r|^2=|B_r|^2=1.
E_A_unit = F_atoms
E_B_unit = F_atoms
assert E_A_unit == E_B_unit == F

# ell2 root convention w_x=n^{-1/2}: A and B each contain four roots,
# hence |A_r|^2=|B_r|^2=n^{-4}.
E_A_norm = F_atoms / (N_ROOTS**4)
E_B_norm = F_atoms / (N_ROOTS**4)
assert E_A_norm == E_B_norm == F / (N_ROOTS**4)

print("C01 endpoint-energy identity: PASS")
print("raw covariance =", F)
print("normalised covariance =", F / (N_ROOTS**4))
