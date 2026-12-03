#!/usr/bin/env python3
"""Exact arithmetic regression for C01 fixed-C residue-block identities."""


def P(x):
    return x**3 + x


def T(pair):
    a, b = pair
    return P(a) + P(b)


p = 13
U0 = (1, 12)
V0 = (2, 11)
U1 = (8, 5)
V1 = (10, 3)

a = T(U0)
b = T(V0)
c0 = T(U0) + T(U1)
c1 = T(V0) + T(V1)

assert c0 == c1 == 2392
assert a == 1742
assert b == 1352
assert a - b == 390 == 30 * p
assert (a - b) % p == 0
assert a % p == b % p == 0
assert T(U1) - T(V1) == -390

# Generic additive rectangle identity t_ij=a_i-b_j.
A = [1742, 1742 + 13 * 7]
B = [1352, 1352 - 13 * 5]
t11 = A[0] - B[0]
t12 = A[0] - B[1]
t21 = A[1] - B[0]
t22 = A[1] - B[1]
assert all(t % p == 0 for t in [t11, t12, t21, t22])
assert t11 - t12 - t21 + t22 == 0

print("fixed_C_antidiagonal=PASS")
print("prime_color_is_score_residue_block=PASS")
print("carry_rectangle_identity=PASS")
