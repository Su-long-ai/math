"""Exact calibration for finite-order cubic defect reductions."""
from collections import defaultdict
from fractions import Fraction
from itertools import combinations, combinations_with_replacement


def signature(values):
    return tuple(sum(x**j for x in values) for j in (1, 2, 3))


def defects(roots, width):
    fibres = defaultdict(set)
    for row in combinations_with_replacement(roots, width):
        a, b, c = signature(row)
        fibres[a, b].add(c)
    return {a - b for layer in fibres.values() for a in layer for b in layer}


def volume(xs):
    a, b, c = xs
    return abs((a - b) * (a - c) * (b - c))


def lagrange(x, basis, anchor):
    a, b = [v for v in basis if v != anchor]
    return Fraction((x - a) * (x - b), (anchor - a) * (anchor - b))


def g(x, basis):
    value = 1
    for a in basis:
        value *= x - a
    return value


positive, negative = (0, 3, 3), (1, 1, 4)
assert signature(positive) == (6, 18, 54)
assert signature(negative) == (6, 18, 66)
p, r = 17, 7
native = tuple(r + p * x for x in range(8))
small = defects(tuple(range(8)), 3)
large = defects(native, 3)
assert large == {p**3 * v for v in small}
assert -12 in small

roots = tuple(range(8))
anchor = max(combinations(roots, 3), key=volume)
coordinates = {x: tuple(lagrange(x, anchor, z) for z in anchor) for x in roots}
for x, bary in coordinates.items():
    assert max(abs(c) for c in bary) <= 1
    assert all(sum(b * z**j for b, z in zip(bary, anchor)) == x**j for j in range(3))
    assert x**3 - sum(b * z**3 for b, z in zip(bary, anchor)) == g(x, anchor)

radius = 3
rows = list(combinations_with_replacement(roots, radius))
receipts = defaultdict(list)
for row in rows:
    vec = tuple(sum(coordinates[x][i] for x in row) for i in range(3))
    receipts[tuple(c % 1 for c in vec)].append((row, vec, sum(g(x, anchor) for x in row)))

checks, nonzero = 0, 0
for bucket in receipts.values():
    for (left, lvec, left_g), (right, rvec, right_g) in combinations(bucket, 2):
        corrected_left, corrected_right = list(left), list(right)
        for x, delta in zip(anchor, (a - b for a, b in zip(lvec, rvec))):
            assert delta.denominator == 1
            d = int(delta)
            assert abs(d) <= 2 * radius
            if d > 0:
                corrected_right.extend([x] * d)
            elif d < 0:
                corrected_left.extend([x] * -d)
        ls, rs = signature(corrected_left), signature(corrected_right)
        assert len(corrected_left) == len(corrected_right) <= 4 * radius
        assert ls[:2] == rs[:2]
        assert ls[2] - rs[2] == left_g - right_g
        checks += 1
        nonzero += ls[2] != rs[2]
assert nonzero
print(f"PASS: {len(small)} true signed defects, {checks} anchor corrections ({nonzero} nonzero)")
