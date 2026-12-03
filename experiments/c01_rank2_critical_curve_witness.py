#!/usr/bin/env python3
"""C01 regression: C08 live full-rank-drop witness has Jacobian rank exactly two."""

P = 23

J = [
    [1, 14, 4],
    [13, 22, 4],
    [10, 7, 7],
    [13, 5, 15],
]

def det2(r0, r1, c0, c1):
    return (J[r0][c0] * J[r1][c1] - J[r0][c1] * J[r1][c0]) % P

def det3(rows):
    a = [J[i] for i in rows]
    return (
        a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])
        - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])
        + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0])
    ) % P

assert det2(0, 1, 0, 1) == 1
assert det3((0, 1, 2)) == 0
assert det3((0, 1, 3)) == 0
assert det3((0, 2, 3)) == 0
assert det3((1, 2, 3)) == 0

print("live_rank_drop_rank_exactly_2=PASS")
print("pivot_minor_01_01=1")
print("local_rank_drop_requires_two_residual_equations=PASS")
