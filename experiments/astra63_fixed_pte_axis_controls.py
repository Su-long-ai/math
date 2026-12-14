"""Finite controls for the true-mask/prime-grid note, not PTE certification."""
from collections import Counter
from itertools import combinations_with_replacement, product
from math import cos, pi, sin
from cmath import exp
from random import Random


def e(x):
    return exp(2j * pi * x)


def score(points, k):
    return Counter(tuple(map(sum, zip(*word))) for word in combinations_with_replacement(points, k))


def signed(sums):
    return {
        (u1 - u2, b1 - b2, z1 - z2)
        for (u1, b1, z1), (u2, b2, z2) in product(sums, repeat=2)
    }


def coarsen(sums, p):
    residues = Counter()
    for point, count in sums.items():
        residues[tuple(x % p for x in point)] += count
    return residues


def energy(sums):
    return sum(x * x for x in sums.values())


def synthetic_controls():
    rng = Random(632025)
    n, L, Q = 9, 81, 3241
    first = rng.sample(range(1, L + 1), n)
    third = rng.sample(range(1, L + 1), n)
    digits = [rng.randint(1, L) for _ in range(n)]
    points = [(u, r + Q * z, z) for u, r, z in zip(first, digits, third)]
    folds = score(points, 4)
    diffs = signed(folds)
    assert not any(u == b == 0 and z != 0 for u, b, z in diffs)
    b_axis = {b for u, b, z in diffs if u == z == 0}
    z_values = {z for u, b, z in diffs}
    # p exceeds all unwrapped u,z,r differences, but not the encoded b span.
    p = 503
    residues = coarsen(folds, p)
    assert energy(residues) == energy(folds)
    assert not any(x and x % p == 0 for x in b_axis | z_values)
    assert max(abs(b) for _, b, _ in diffs) > p
    domains = [i / 257 for i in range(258)]
    chart_vals = [
        abs(sum(e(-gamma * b / Q + gamma * z) for _, b, z in points))
        for gamma in domains
    ]
    assert min(chart_vals) >= n * cos(2 * pi * L / Q) - 1e-9
    print(f"synthetic finite: {len(diffs)} signed words, axis {len(b_axis)},")
    print(f"  exact/mod-{p} moment {energy(folds)}/{energy(residues)},")
    print(f"  {len(domains)} ridge samples, min modulus {min(chart_vals):.7f}/{n}")


def true_cube_controls():
    # Genuine 3-cube: opposite parities have equal first/second, cubic changes.
    base, steps = 3, (5, 13, 29)
    vertices = {
        bits: base + sum(i * j for i, j in zip(bits, steps))
        for bits in product((0, 1), repeat=3)
    }
    a, b, c, d = 3, -2, 5, 7
    f = lambda x: a * x**3 + b * x**2 + c * x + d
    even = [x for bits, x in vertices.items() if sum(bits) % 2 == 0]
    odd = [x for bits, x in vertices.items() if sum(bits) % 2 == 1]
    assert sum(even) == sum(odd)
    assert sum(x*x for x in even) == sum(x*x for x in odd)
    delta = sum(map(f, odd)) - sum(map(f, even))
    assert delta == 6 * a * steps[0] * steps[1] * steps[2]
    # Group by the periodic texture base. Compare exact geometric orthogonality
    # to direct numerical integration on a small equally spaced grid.
    roots = tuple(vertices.values())
    for q in (17, 41, 83):
        r = 59
        def offsets(t):
            return ((t*t + 3*t + 1) / (r*r), ((t*t*t) % (r+7)) / (r+7))
        direct = 0
        reduced = 0j
        for t in range(r):
            alpha, beta = offsets(t)
            for j in range(q):
                gamma = (j + t/r) / q
                direct += abs(sum(e(alpha*x + beta*x*x + gamma*f(x)) for x in roots))**2
            for x,y in product(roots, repeat=2):
                dz = f(x) - f(y)
                if dz % q == 0:
                    reduced += e(alpha*(x-y) + beta*(x*x-y*y) + t*dz/(r*q))
        periodic_cap = sum((f(x)-f(y)) % q == 0 for x,y in product(roots, repeat=2))
        direct /= q*r
        reduced /= r
        assert abs(direct - reduced) < 1e-6
        assert direct <= periodic_cap + 1e-6
        print(f"true cubic texture q={q}: mean square {direct:.7f}, alias cap {periodic_cap}")
    # Affine rather than periodic: exact pair integrals over the full real period.
    # Sample offsets (possibly large) are fixed, and no square prefactor is changed.
    best = 0.0
    for alpha, beta in ((0,0), (137.25,-81.5),(-39.75,13.125),(0,-1/3241)):
        joined = sum(
            (1 if (v := f(x)-f(y)+alpha*(x-y)+beta*(x*x-y*y)) == 0
             else e(v/2)*sin(pi*v)/(pi*v))
            for x,y in product(roots, repeat=2)
        )
        assert abs(joined.imag) < 1e-7
        best = max(best, joined.real)
    # A numerical calibration on these profiles; not a theorem about all ridges.
    assert best < len(roots)**2/2
    print(f"genuine fourth-order delta {delta}; 4 true affine ridge means, max {best:.7f}")


if __name__ == "__main__":
    synthetic_controls()
    true_cube_controls()
