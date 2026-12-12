"""Finite determinant and original-stock checks, not tests of an asymptotic bound."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import prod


def det(rows):
    a = [list(map(Fraction, row)) for row in rows]
    v = Fraction(1)
    for i in range(len(a)):
        j = next((j for j in range(i, len(a)) if a[j][i]), None)
        if j is None:
            return 0
        if j != i:
            a[i], a[j] = a[j], a[i]
            v = -v
        v *= a[i][i]
        for j in range(i + 1, len(a)):
            c = a[j][i] / a[i][i]
            for k in range(i + 1, len(a)):
                a[j][k] -= c * a[i][k]
    assert v.denominator == 1
    return int(v)


def difference_det(points):
    return det([[v - w for v, w in zip(point, points[0])] for point in points[1:]])


def centered(a, w, q):
    return (sum(b * x for b, x in zip(a, w)) + q // 2) % q - q // 2


def small_box():
    # Strongly nonunit rows. Full fibres need not be individual points.
    d, h = 3, 3
    ps = 5, 7, 11
    points = tuple(product(range(-1, 2), repeat=d))
    checks = 0
    for normals in [[(1, 1, 0)] * 3, [(1, 1, 0), (2, 2, 0), (1, 1, 0)]]:
        groups = defaultdict(list)
        for point in points:
            key = tuple(centered(tuple(p ** (h - 1) * s for s in a), point, p**h)
                        for p, a in zip(ps, normals))
            groups[key].append(point)
        assert 1 < len(groups) < len(points) and max(map(len, groups.values())) > d + 1
        for group in groups.values():
            for choose in combinations(group, d + 1):
                delta = difference_det(choose)
                assert all(delta % p == 0 for p in ps)
                assert abs(delta) <= 48 < prod(ps)
                assert delta == 0
                checks += 1
    assert checks > 100
    return checks


def retained_minor():
    points = [(x, y) for x, y in product(range(-5, 6), repeat=2) if x or y]
    packets = [(5, (5, 10)), (7, (19, 14))]
    square = prod(p*p for p, _ in packets)
    nonzero = 0
    for indexes in combinations(range(0, len(points), 5), 4):
        retained_points = [points[i] for i in indexes]
        coords = list(map(list, zip(*retained_points)))
        residues = [[centered(a, w, p*p) for w in retained_points] for p, a in packets]
        delta = det(coords + residues)
        # p^h for each retained row, not just its effective p-power.
        assert delta % square == 0
        nonzero += bool(delta)
    assert nonzero
    return nonzero


def markoff_owners():
    H = 400
    a, d = 100 * H * H, H*H
    qs = []
    for s in range(80, 84):
        t = 100*H*s
        m = 2*t*(t+d)//a
        assert m*a == 2*t*(t+d)
        qs.append((2*a+2*t+d-m, 2*a-2*t-d-m, m+d, m-d))
    return original_owners(qs, 16)


def mahler_owners():
    H = 100
    w = 2*H**4
    qs = [(9*s**4, H**4-9*H*s**3, 3*H**3*s-9*s**4, w)
          for s in range(11, 17)]
    assert all(sum(x**3 for x in q[:3]) == H**12 for q in qs)
    return original_owners(qs, 19, expect_same_reading=True)


def original_owners(qs, size, expect_same_reading=False):
    A = set(sum(qs, ()))
    assert len(A) == size and all(x > 0 for x in A)
    z = sum(x**3 for x in qs[0])
    fibre = [q for q in product(sorted(A), repeat=4) if sum(x**3 for x in q) == z]
    assert len(fibre) >= 4*24 and all(sum(x**3 for x in q) == z for q in qs)
    owner_groups = defaultdict(list)
    for q in fibre:
        qvals = tuple(x**3 for x in q)
        owner_groups[q[3]].append((sum(x*x for x in qvals[:3]), sum(x**3 for x in qvals[:3])))
    # The exact original law weights the late owner w by the number of actual
    # ordered target triples. Do not replace its roots by finite-field lifts.
    distinct, zero, different_divisible, weighted = 0, 0, 0, 0
    for w, features in owner_groups.items():
        true_distinct = set(features)
        distinct += len(true_distinct)
        for p in (3, 5, 7, 11):
            row = (p*(1 + (w % (p-1))), p)
            groups = defaultdict(set)
            for W in true_distinct:
                groups[centered(row, W, p*p)].add(W)
            for group in groups.values():
                for triple in combinations(sorted(group), 3):
                    dd = difference_det(triple)
                    assert dd % p == 0
                    zero += not dd
                    different_divisible += bool(dd)
            winner = Counter(centered(row, W, p*p) for W in features).most_common(1)[0][1]
            weighted += len(fibre)*winner
    direct = sum(max(Counter(centered((p*(1 + (w % (p-1))), p), W, p*p)
                             for W in owner_groups[w]).values())
                 for _source in fibre for w in owner_groups for p in (3, 5, 7, 11))
    assert direct == weighted and distinct >= 16
    if expect_same_reading:
        assert different_divisible
    # An exact ray may contain a finite fixture; no power claim comes from it.
    return len(fibre), len(owner_groups), distinct, zero, different_divisible, weighted


if __name__ == "__main__":
    print("non-singleton affine-vanishing multiscale checks:", small_box())
    print("nonzero retained minors divisible by both p^2:", retained_minor())
    print("true Markoff r4, late owners, distinct owner features, zero/nonzero same-reading minors, weighted assignments:", markoff_owners())
    print("true Mahler r4, late owners, distinct owner features, zero/nonzero same-reading minors, weighted assignments:", mahler_owners())
