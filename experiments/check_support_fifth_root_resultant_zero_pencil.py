"""Exact identities for the genuine fifth-root resultant-zero pencil."""
from fractions import Fraction as Q
from itertools import combinations, permutations


def data(row, coeffs):
    x, w, y, z = row
    a, b, c = coeffs

    def score(u):
        return ((a * u + b) * u + c) * u + 7

    shift = Q(b, 3 * a)
    X, W, Y, Z = [u + shift for u in row]
    h = x + w - y - z
    adj = (w - y) * (w - z)
    res = adj * (x - y) * (x - z)
    C = score(x) + score(w) - score(y) - score(z)
    D_x = score(x) - score(x - h) - C
    D_w = score(w) - score(w - h) - C
    assert res and adj
    assert D_x == -3 * a * (Y + Z) * adj
    assert D_w == -3 * a * (Y + Z) * (x - y) * (x - z)
    slope_h_offset = Q(res, adj) + h * (Y + Z)
    assert res == Q(h, 3 * a) * D_x + slope_h_offset * adj
    assert slope_h_offset - h * (2 * X - h) == adj
    for k in [Q(-7, 5), Q(0), Q(1, 3), X - Y, X - Z]:
        lam = k / (3 * a)
        mu = Q(res, adj) + k * (Y + Z)
        assert res == lam * D_x + mu * adj
        prod = (Y + k - X) * (Z + k - X)
        assert prod == mu + k * (k - 2 * X)
        if not prod:
            assert min(abs(Y + k - X), abs(Z + k - X)) == 0

    if Y + Z and X**2 != W**2:
        qx = X - 3 * a * Q(res, D_x)
        qw = W - 3 * a * Q(res, D_w)
        slope = (qx - qw) / (X**2 - W**2)
        intercept = qx - slope * X**2
        assert 1 / slope == Y + Z
        assert intercept / slope == Y * Z
    return C


def residue(x, p):
    return x.numerator * pow(x.denominator, -1, p) % p


def real_cross_test():
    src, tgt = (3, 7, 1, 5), (16, 26, 21, 23)
    assert data(src, (1, 0, 0)) == data(tgt, (1, 0, 0)) == 244
    assert len(set(src + tgt)) == 8
    Y, Z = tgt[2:]
    A, B = src[2:]
    for p in [31, 37, 41, 43, 47, 53, 59, 61]:
        x, w = tgt[:2]
        assert len({s % p for s in src + tgt}) == 8
        assert (x * x - w * w) % p
        assert (Y + Z) * (A + B) % p

        def read(t, y, z):
            return residue(Q(t * t + y * z, y + z), p)

        assert any(read(t, Y, Z) != read(t, A, B) for t in (x, w))


def critical_height_powerclass_counterexample():
    def pair_sums(words, e):
        return {a**e + b**e for a, b in combinations(words, 2)}

    # A symbolic nonidentity certificate: evaluate each polynomial
    # comparison at u=2. Its degree is at most 9.
    for e in (1, 2, 3):
        assert pair_sums((72, 180, 28, 44), e).isdisjoint(
            pair_sums((126, 162, 36, 24), e)
        )
    m = 701
    x = 36 * m**3
    roots = {72 * m**3, 180 * m**3, 126 * m**3, 162 * m**3, x}
    count = 0
    for v in range(1, m + 1):
        w, y, z = 6 * m * v**2, x - v**3, x + v**3
        assert not ({w, y, z} & roots)
        roots |= {w, y, z}
        C = data((x, w, y, z), (3, 0, 0))
        assert C == -3 * x**3
        adj = (w - y) * (w - z)
        res = adj * (x - y) * (x - z)
        assert Q(res, -18 * x * adj) == Q(v**6, 648 * m**3)
        lhs, rhs = (72 * m**3, 180 * m**3, y, z), (126 * m**3, 162 * m**3, x, w)
        assert sum(rhs) - sum(lhs) == w
        if all(pair_sums(lhs, e).isdisjoint(pair_sums(rhs, e)) for e in (1, 2, 3)):
            count += 1
    assert count >= m - 648
    return count


if __name__ == "__main__":
    n = 0
    for coeffs in [(1, 0, 0), (1, 0, -1), (2, -5, 7), (-3, 5, -2)]:
        for row in permutations(range(-5, 6), 4):
            data(row, coeffs)
            n += 1
    assert data((3, 1, 2, 0), (1, 0, -1)) == 18
    assert data((2, 3, 1, -1), (1, 0, 0)) == 35
    real_cross_test()
    print(f"{critical_height_powerclass_counterexample()} genuine same-class D8 completions")
    print(f"{n} signed cubic rows; exact pencil, zero factors and 8 modular two-head cuts passed")
