"""Exact b=0 rational normalization obstruction in the pure cubic sextic chart."""
from math import gcd

from sympy import cancel, discriminant, symbols

S, u = symbols("S u")
T = (
    u
    - (u**2 + 1) * (S - 1) / (2 * u)
    + (u**2 - 1) * (3 * u**2 + 1) * (S - 1) ** 2 / (8 * u**3)
)
F = (3 * u**2 + 1 - S * (3 * T**2 + S**2)) / 4
for i in range(3):
    assert cancel(F.diff(S, i).subs(S, 1)) == 0
Q = cancel(F / (S - 1) ** 3)
assert cancel(Q.subs(S, 1) + (3 * u**2 + 1) * (5 * u**4 + 3) / (32 * u**4)) == 0
J = 405 * u**8 - 140 * u**6 - 42 * u**4 + 36 * u**2 - 3
assert cancel(
    discriminant(Q, S) + 3 * (u**2 - 1) ** 2 * (3 * u**2 + 1) ** 2 * J / (65536 * u**12)
) == 0
for a in range(7):
    for b in range(7):
        if gcd(gcd(a, b), 7) == 1:
            value = 405 * a**8 - 140 * a**6 * b**2 - 42 * a**4 * b**4 + 36 * a**2 * b**6 - 3 * b**8
            assert value % 7 != 0
print("cyclic degree-six jet, nonzero quartic residue and rational normalization obstruction pass")
