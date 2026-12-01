#!/usr/bin/env python3
"""Finite checks for the A02 weighted translated-hyperbola lemma.

These checks are regressions, not proofs.  No third-party packages are used.
"""


def inv_mod(a, p):
    return pow(a % p, p - 2, p)


def hyperbola_points(center, c, p):
    a, b = center
    pts = set()
    for dx in range(1, p):
        dy = c * inv_mod(dx, p) % p
        pts.add(((a + dx) % p, (b + dy) % p))
    return pts


def weighted_count(weights, c, p):
    pts = list(weights)
    total = 0
    for a, b in pts:
        wa = weights[(a, b)]
        for x, y in pts:
            if ((x - a) * (y - b) - c) % p == 0:
                total += wa * weights[(x, y)]
    return total


def zero_product_count(weights, p):
    pts = list(weights)
    total = 0
    for a, b in pts:
        wa = weights[(a, b)]
        for x, y in pts:
            if ((x - a) * (y - b)) % p == 0:
                total += wa * weights[(x, y)]
    return total


def fixture(p):
    # Deterministic nonuniform weights with zeros allowed.
    out = {}
    for x in range(p):
        for y in range(p):
            w = (x*x + 3*x*y + 2*y*y + 2*x + 1) % 5
            if w:
                out[(x, y)] = w
    return out


def main():
    for p in (5, 7, 11, 13):
        weights = fixture(p)
        m = sum(weights.values())
        point_max = max(weights.values())

        row = {}
        col = {}
        for (x, y), w in weights.items():
            row[x] = row.get(x, 0) + w
            col[y] = col.get(y, 0) + w
        bucket = max(max(row.values()), max(col.values()))

        # Two different translated hyperbolas of the same nonzero determinant
        # meet in at most two points.
        centers = list(weights)
        for c in range(1, p):
            curves = [hyperbola_points(z, c, p) for z in centers[:12]]
            for i in range(len(curves)):
                for j in range(i):
                    assert len(curves[i] & curves[j]) <= 2

            # Weighted lemma: N_c^2 <= 3 L m^3.  The proof only needs
            # L >= maximum point weight; using the stronger bucket bound is fine.
            nc = weighted_count(weights, c, p)
            assert nc * nc <= 3 * bucket * m**3

        n0 = zero_product_count(weights, p)
        assert n0 <= 2 * bucket * m

        # The pointwise version also holds with point_max in the nonzero lemma.
        for c in range(1, p):
            nc = weighted_count(weights, c, p)
            assert nc * nc <= 3 * point_max * m**3

    print("A02 assigned-prime hyperbola incidence regressions: PASS")


if __name__ == "__main__":
    main()
