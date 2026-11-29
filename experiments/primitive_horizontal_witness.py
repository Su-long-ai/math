"""Check the primitive long common-t family; standard library only."""

from itertools import combinations, combinations_with_replacement
from math import gcd


# Descending coefficient order; each row gives length and quadratic cofactor.
FACTORS = (
    ((3, -1), (333, 93, 7)),
    ((8, 6), (91, -126, 84)),
    ((3, 3), (333, -27, 3)),
    ((8, 10), (91, -50, 52)),
    ((9, -6), (111, 138, 84)),
    ((2, 1), (364, -98, 7)),
    ((2, -3), (364, 30, 3)),
    ((9, -10), (111, 54, 52)),
)


def evaluate(coeffs, x):
    y = 0
    for a in coeffs:
        y = y*x + a
    return y


def multiply(f, g):
    coeffs = [0] * (len(f) + len(g) - 1)
    for i, a in enumerate(f):
        for j, b in enumerate(g):
            coeffs[i+j] += a*b
    return coeffs


def determinant(rows):
    """Exact fraction-free Bareiss determinant with row swaps."""
    rows = [list(row) for row in rows]
    sign, previous = 1, 1
    for k in range(len(rows)-1):
        i = next((i for i in range(k, len(rows)) if rows[i][k]), None)
        if i is None:
            return 0
        if i != k:
            rows[k], rows[i] = rows[i], rows[k]
            sign = -sign
        pivot = rows[k][k]
        for i in range(k+1, len(rows)):
            for j in range(k+1, len(rows)):
                num = rows[i][j]*pivot - rows[i][k]*rows[k][j]
                assert num % previous == 0
                rows[i][j] = num // previous
            rows[i][k] = 0
        previous = pivot
    return sign*rows[-1][-1]


def resultant(f, g):
    m, n = len(f)-1, len(g)-1
    shifted_f = [[0]*i + list(f) + [0]*(n-1-i) for i in range(n)]
    shifted_g = [[0]*i + list(g) + [0]*(m-1-i) for i in range(m)]
    return determinant(shifted_f + shifted_g)


def witness(x):
    return ((12*x+1, x-8, 9*x+2, 9*x-2),
            (10*x+2, 10*x-2, x+8, 12*x-1))


def chord_data(block):
    a, b, c, d = block
    return [(abs(u-v), abs(u**3-v**3)) for u, v in
            ((a, c), (b, d), (a, d), (b, c))]


def check(x, hres, vres):
    z, partner = witness(x)
    endpoints = {*z, *partner}
    m = 12*x+1
    assert len(endpoints) == 8 and 1 <= min(endpoints) <= max(endpoints) == m
    expected_t = 271*x**3+408*x*x+12*x-511
    for k, (a, b, c, d) in enumerate((z, partner)):
        assert a**3+b**3-c**3-d**3 == expected_t
        assert a+b-c-d == (-5*x-7, 7*x-7)[k]
        assert a*a+b*b-c*c-d*d == (-17*x*x+8*x+57, 55*x*x+8*x-57)[k]
    data = chord_data(z) + chord_data(partner)
    for (p, value), (lin, quad) in zip(data, FACTORS):
        assert p == evaluate(lin, x) and value == p*evaluate(quad, x)
        assert p >= x
    for ((p, v), (q, w)), horizontal, vertical in zip(combinations(data, 2), hres, vres):
        assert horizontal % gcd(p, q) == 0 and vertical % gcd(v, w) == 0
    for p, q in (data[0:2], data[2:4]):
        p, q = p[0], q[0]
        assert p**3-q**3 != 4*expected_t
        # In the second block, orientation of the second matching is reversed.
        for left, right in (data[4:6], data[6:8][::-1]):
            pp, qq = left[0], right[0]
            assert pp**3-qq**3 != 4*expected_t
            assert abs(p*qq-q*pp) >= 50*x*x
            assert abs(p*pp-q*qq) >= 8*x*x
    return m, expected_t, endpoints


if __name__ == "__main__":
    lengths = [lin for lin, _ in FACTORS]
    values = [multiply(lin, quad) for lin, quad in FACTORS]
    hres = [resultant(f, g) for f, g in combinations(lengths, 2)]
    vres = [resultant(f, g) for f, g in combinations(values, 2)]
    assert all(hres) and all(vres)
    assert max(map(abs, vres)) == 873263810090147840
    print("28/28 nonzero horizontal resultants and 28/28 nonzero vertical resultants")
    for s in (11, 31, 101):
        m, t, endpoints = check(s*s, hres, vres)
        sidon = {1+2*s*i+(i*i % s) for i in range(s)}
        sums = {a+b for a, b in combinations_with_replacement(sidon, 2)}
        assert len(sidon) == s and len(sums) == s*(s+1)//2 and max(sidon) <= m
        print(f"x={s*s}  M={m}  t={t}  |A|={len(endpoints | sidon)}"
              f"  |2A-2A|>={len(sums)}  OK")
