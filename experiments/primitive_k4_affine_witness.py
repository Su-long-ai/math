"""Exact certificates for the primitive affine six-chord K4; standard library only."""

from itertools import combinations, permutations
from math import gcd, prod


# Each tuple (a,b) denotes a*m+b*n, or coefficients in descending degree.
ENDPOINTS = (
    ((1, -8), (6, 7)), ((4, -5), (4, 9)), ((1, 0), (6, 1)),
    ((2, -7), (5, 8)), ((3, 2), (5, 2)), ((5, 0), (2, -1)),
)
FACTORS = (
    (-5, (1, 3), (43, 27, 57)), (-14, (0, 1), (48, 48, 61)),
    (-1, (5, 1), (43, 13, 1)), (-9, (1, 5), (13, 11, 19)),
    (-2, (1, 0), (49, 48, 12)), (1, (3, 1), (39, -9, 1)),
)


def subtract(f, g):
    return tuple(u-v for u, v in zip(f, g))


def cube_linear(a, b):
    return a**3, 3*a*a*b, 3*a*b*b, b**3


def multiply(f, g):
    coeffs = [0] * (len(f) + len(g) - 1)
    for i, a in enumerate(f):
        for j, b in enumerate(g):
            coeffs[i+j] += a*b
    return tuple(coeffs)


def determinant(rows):
    indices = range(len(rows))
    return sum((-1)**sum(p[i] > p[j] for i, j in combinations(indices, 2))
               * prod(rows[i][p[i]] for i in indices)
               for p in permutations(indices))


def resultant(f, g):
    m, n = len(f)-1, len(g)-1
    rows = [[0]*i + list(f) + [0]*(n-1-i) for i in range(n)]
    rows += [[0]*i + list(g) + [0]*(m-1-i) for i in range(m)]
    return determinant(rows)


def verify_polynomials():
    binary = [subtract(cube_linear(*u), cube_linear(*v)) for u, v in ENDPOINTS]
    e1, e2, e3, e4, e5, e6 = binary
    assert subtract(e1, e2) == e3 and subtract(e1, e4) == e5 and subtract(e2, e4) == e6
    d1, d2, d3, d4, d5, d6 = [subtract(u, v) for u, v in ENDPOINTS]
    assert subtract(d1, d2) == d3 and subtract(d1, d4) == d5 and subtract(d2, d4) == d6
    for e, (constant, lin, quad) in zip(binary, FACTORS):
        assert e == tuple(constant*c for c in multiply(lin, quad))
        a, b, c = quad
        assert b*b-4*a*c < 0
    for (_, l1, q1), (_, l2, q2) in combinations(FACTORS, 2):
        assert l1[0]*l2[1] != l1[1]*l2[0]
        assert any(q1[0]*v != q2[0]*u for u, v in zip(q1, q2))
    vertical = [subtract(cube_linear(10*a+b, a), cube_linear(10*c+d, c))
                for ((a, b), (c, d)) in ENDPOINTS]
    horizontal = [(10*(a-c)+b-d, a-c) for ((a, b), (c, d)) in ENDPOINTS]
    resultants = [[resultant(u, v) for u, v in combinations(polys, 2)]
                  for polys in (horizontal, vertical)]
    assert all(resultants[0]) and all(resultants[1])
    assert max(map(abs, resultants[1])) == 4_401_471_147_325_056
    return resultants


def verify_instance(s, resultants):
    m, n = 10*s+1, s
    endpoints = [(a*m+b*n, c*m+d*n) for ((a, b), (c, d)) in ENDPOINTS]
    flat = {root for pair in endpoints for root in pair}
    assert len(flat) == 12 and min(flat) > 0 and max(flat) == 67*s+6
    lengths = [abs(a-b) for a, b in endpoints]
    assert min(lengths) == 14*s
    values = [a**3-b**3 for a, b in endpoints]
    e1, e2, e3, e4, e5, e6 = values
    z, h, k = e1, e2, -e5
    assert (z-h, z+k, z-h+k) == (e3, e4, -e6)
    for evaluated, certificates in zip((lengths, values), resultants):
        assert all(c % gcd(x, y) == 0
                   for (x, y), c in zip(combinations(evaluated, 2), certificates))
    max_gcd = max(gcd(x, y) for x, y in combinations(values, 2))
    print(f"s={s} M={max(flat)} minimum length={min(lengths)} maximum vertical gcd={max_gcd} OK")


if __name__ == "__main__":
    certificate = verify_polynomials()
    print("15/15 horizontal and 15/15 vertical pairwise resultants nonzero")
    for parameter in (10, 100, 1_000, 10_000):
        verify_instance(parameter, certificate)
