from fractions import Fraction
from itertools import product
from collections import Counter
from math import gcd, isqrt

P = (1 << 61) - 1

def interpolate(ps, x):
    total = Fraction()
    for i, (ti, zi) in enumerate(ps):
        basis = Fraction(1)
        for j, (tj, _) in enumerate(ps):
            if j != i:
                basis *= Fraction(x - tj, ti - tj)
        total += zi * basis
    return total

good = raw_wrap = checked = 0
for tmax, width, shift, step, aa, bb, cc, r in [
    (49, 17, 1, 1, 1, 0, 0, 1),
    (49, 17, P + 1, 1, 1, 0, 0, 1),
    (89, 23, -P - 8, 2, 1, 4, -2, 5),
    (64, 21, P - 2, 1, 1, 3, 3, 1),
    (73, 25, 42, 11, 2, -5, 11, 7),
    (101, 39, P + 16, 2, -1, 3, 1, 9),
]:
    assert 24 * tmax ** 4 * width ** 3 < P
    derivative = lambda y: 3*aa*y*y + 2*bb*y + cc
    inv = pow(derivative(r), -1, P)
    hits = []
    for j in range(width):
        y = shift + step * j
        w = derivative(y) * inv
        for u in range(1, tmax + 1):
            v = (u*w + P//2) % P - P//2
            if abs(v) <= tmax:
                ratio = Fraction(v, u)
                raw_wrap += ratio != Fraction(derivative(y), derivative(r))
                hits.append((j, ratio))
                break
    if aa == 1 and not bb and not cc:
        assert [j for j, _ in hits] == list(range(isqrt(tmax)))
    if len(hits) >= 3:
        good += 1
        assert all(interpolate(hits[:3], j) == ratio for j, ratio in hits)
        assert interpolate(hits[:3], 2) - 2*interpolate(hits[:3], 1) + interpolate(hits[:3], 0)
    checked += len(hits)
assert good >= 2 and raw_wrap >= 7

for n in (10, 14, 18):
    cubes = [x**3 for x in range(1,n+1)]
    r4 = Counter(map(sum, product(cubes, repeat=4)))
    t8 = sum(v*v for v in r4.values())
    assert t8 * len(r4) >= n**8 and t8 * (4*n**3+1) >= n**8
print(f"{good} nontrivial quadratic reconstructions, {checked} certificate hits, {raw_wrap} genuinely wrapped hits; 3 true fifth-scale interval controls")
