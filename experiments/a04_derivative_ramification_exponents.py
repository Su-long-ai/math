#!/usr/bin/env python3
"""Exponent checks for A04 derivative-ramification refinement."""

from fractions import Fraction

eps = Fraction(1, 50)
rho = Fraction(1, 5)

# Dense root subset n^(1-eps) in height n^2 forces every effective pitch
# used to cover it by subpower many lanes to have exponent <= 1+eps.
dense_root_exp = 1 - eps
pitch_max = 2 - dense_root_exp
assert pitch_max == 1 + eps

# Q(D,g) contains D/g.  If D=n^d, then g exponent >= d-(1+eps).
D_exp = 2 + rho
g_min = D_exp - pitch_max

# Nonsingular derivative good-prime part can have exponent only 1+eps.
g_good_max = 1 + eps
g_bad_min = g_min - g_good_max

assert g_bad_min == rho - 2 * eps
assert g_bad_min > 0

# Singular derivative: square pitch from g_good gives
# g_good exponent <= 2+2eps.  Combining g >= D/n^(1+eps)
# gives D <= n^(3+3eps) away from fixed bad primes.
singular_g_good_max = 2 + 2 * eps
singular_D_max = pitch_max + singular_g_good_max
assert singular_D_max == 3 + 3 * eps

print(f"dense_root_exponent={dense_root_exp}")
print(f"effective_pitch_upper_exponent={pitch_max}")
print(f"for_D=n^(2+rho), nonsingular_bad_part_exponent>={g_bad_min}")
print(f"singular_D_upper_exponent={singular_D_max}")
print("derivative_ramification_exponents=PASS")
