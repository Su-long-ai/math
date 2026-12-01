#!/usr/bin/env python3
"""Exact A07 witness: h/A/B-rainbow does not eliminate a genuine C4."""

edges = [
    (14, 22, 10, 6),
    (7, 22, 17, 12),
    (7, 16, 2, 15),
    (14, 16, 4, 18),
]

def audit(e):
    x, y, c, d = e
    t = x**3 - y**3 + c**3 - d**3
    h = x - y - d + c
    A = (x - y) * (c - d)
    B = (x - d) * (c - y)
    return t, h, A, B

vals = [audit(e) for e in edges]

assert {v[0] for v in vals} == {-7120}
assert len({v[1] for v in vals}) == 4
assert len({v[2] for v in vals}) == 4
assert len({v[3] for v in vals}) == 4

roots = [u for e in edges for u in e]
# Graph vertices repeat as required by the C4; complementary roots do not.
graph_roots = {14, 7, 22, 16}
label_roots = [10, 6, 17, 12, 2, 15, 4, 18]
assert len(set(label_roots)) == 8
assert not graph_roots.intersection(label_roots)
assert vals == [
    (-7120, -4, -32, -96),
    (-7120, -10, -75, 25),
    (-7120, -22, 117, 112),
    (-7120, -16, 28, 48),
]

print("PASS")
print(vals)
