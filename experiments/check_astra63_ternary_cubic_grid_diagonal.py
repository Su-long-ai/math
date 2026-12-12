"""Exact finite census for the homogeneous ternary cubic grid."""
from collections import Counter, defaultdict
from itertools import combinations_with_replacement, product
from math import factorial, gcd


SHAPES = [(i, j, 3-i-j) for i in range(4) for j in range(4-i)]


def co(cf, x):
    # Convolution in a homogeneous polynomial ring, no interpolation.
    a, b, c, d = cf
    zero = (0, 0, 0)
    z = {(1, 0, 0): 1}
    lin = {tuple(int(i == j) for i in range(3)): x[j] for j in range(3)}

    def mul(p, q):
        o = Counter()
        for i, z1 in p.items():
            for j, z2 in q.items():
                o[tuple(r+s for r, s in zip(i, j))] += z1*z2
        return o

    lin2 = mul(lin, lin)
    terms = [(a, mul(lin2, lin)), (b, mul(z, lin2)),
             (c, mul(mul(z, z), lin)), (d, mul(mul(z, z), z))]
    assert len(zero) == 3
    return tuple(sum(k*poly.get(m, 0) for k, poly in terms) for m in SHAPES)


def scalar(c, s, t, r):
    return sum(a*s**i*t**j*r**k for a, (i, j, k) in zip(c, SHAPES))


def sub(x, y):
    return tuple(a-b for a, b in zip(x, y))


def cross(x, y):
    return (x[1]*y[2]-x[2]*y[1],
            x[2]*y[0]-x[0]*y[2],
            x[0]*y[1]-x[1]*y[0])


def unit(x):
    c = gcd(*x)
    if c == 0:
        return None
    r = tuple(q//c for q in x)
    return r if next(t for t in r if t) > 0 else tuple(-t for t in r)


def census(grid, H, cf):
    coords = {x: co(cf, x) for x in grid}
    dirs = {unit(sub(x, y)) for x, y in product(grid, repeat=2)} - {None}
    planes = defaultdict(set)
    for a, b in combinations_with_replacement(list(dirs), 2):
        omega = unit(cross(a, b))
        if omega:
            planes[omega].update((a, b))
    mh = {}
    for h in dirs:
        counts = Counter(cross(x, h) for x in grid)
        mh[h] = max(counts.values())
    total = 0
    for omega, hs in planes.items():
        counts = Counter(sum(x*y for x, y in zip(z, omega)) for z in grid)
        mp = max(counts.values())
        total += mp**2*sum(mh[h]**2 for h in hs)
        for j, k in product(grid[:5], repeat=2):
            if unit(sub(j, k)) in hs:
                assert scalar(sub(coords[j], coords[k]), *omega) == 0
    results = []
    for order in (2, 3, 4):
        c = Counter()
        for xs in combinations_with_replacement(grid, order):
            a = factorial(order)
            for r in Counter(xs).values():
                a //= factorial(r)
            k = tuple(sum(coords[x][j] for x in xs) for j in range(10))
            c[k] += a
        assert sum(c.values()) == len(grid)**order
        results.append(sum(x*x for x in c.values()))
    print(f"ternary n={len(grid)} H={H}, directions={len(dirs)}, planes={len(planes)}, "
          f"true plane-line inventory={total}, exact T4/T6/T8={results}")


if __name__ == "__main__":
    for H, cf in [(2, (1, 0, 0, 0)), (3, (1, 0, 2, 0)), (3, (-2, 5, -3, 11))]:
        grid = list(product(range(1, H+1), repeat=3))
        if cf[0] < 0:
            grid = [x for i, x in enumerate(grid) if i % 4 != 1]
        census(grid, H, cf)
