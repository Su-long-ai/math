"""Finite checks for the two-witness Pluecker-index argument (no CAS)."""

from collections import Counter
from itertools import combinations, product
from math import gcd

IDS = tuple(range(4))
PAIRS = tuple(combinations(IDS, 2))


def test_pencils(limit=3):
    rows = [u for u in product(range(1, limit + 1), repeat=4) if gcd(*u) == 1]
    report = Counter()
    for u, v in product(rows, repeat=2):
        if u == v:
            continue

        def minor(i, j):
            return u[i] * v[j] - u[j] * v[i]

        minors = [abs(minor(i, j)) for i, j in PAIRS]
        g, M = gcd(*minors), max(minors)
        assert 0 < g <= M
        J = M // g
        report["ordered rows"] += 1
        report["zero minor"] += 0 in minors
        report["content > 1"] += g > 1
        for i in IDS:
            assert v[i] % gcd(g, u[i]) == 0
        for i, j in PAIRS:
            det = minor(i, j)
            if abs(det) != M:
                continue
            k, l = (z for z in IDS if z not in (i, j))
            report["maximal projections"] += 1

            def solve(x, y):
                a = -minor(k, j) * x - minor(l, j) * y
                b = -minor(i, k) * x - minor(i, l) * y
                if a % det or b % det:
                    return None
                a, b = a // det, b // det
                for row in (u, v):
                    assert row[i] * a + row[j] * b + row[k] * x + row[l] * y == 0
                return a, b

            assert solve(J, 0) is not None and solve(0, J) is not None
            residues = {(x, y) for x, y in product(range(J), repeat=2)
                        if solve(x, y) is not None}
            assert len(residues) == J  # J^2 residue pairs / index J
            sk = gcd(M, minor(i, l), minor(j, l)) // g
            sl = gcd(M, minor(i, k), minor(j, k)) // g
            assert gcd(J, *(x for x, _ in residues)) == sk
            assert gcd(J, *(y for _, y in residues)) == sl
            assert J % (sk * sl) == 0
            q = J // (sk * sl)
            graph = {(x // sk % q, y // sl % q) for x, y in residues}
            A = next(x for x, y in graph if y == 1 % q)
            assert gcd(A, q) == 1
            assert graph == {(A * y % q, y) for y in range(q)}
            report["nontrivial graphs"] += q > 1
            report["stripped projections"] += sk * sl > 1

            for x, y in product(range(1, limit + 2), repeat=2):
                completion = solve(x, y)
                if completion is None or gcd(*completion, x, y) != 1:
                    continue
                t = gcd(x, y)
                assert J % t == 0
                report["primitive completions"] += 1
                report["projected gcd > 1"] += t > 1
            for t in range(1, J + 1):
                if J % t:
                    continue
                count = sum((t * x % J, t * y % J) in residues
                            for x, y in product(range(J), repeat=2))
                assert J * J % count == 0
                Jt = J * J // count
                assert J % Jt == 0 and Jt * t * t >= J
                report["scalar preimages"] += 1
    assert all(x > 0 for x in report.values())
    return dict(report)


def test_ledger():
    # All exponents scaled by 100. F is the numerator before division by 3.
    pivot, anchors, sharp = 0, 0, 0
    for m in range(201):
        for b in range(m + 1):
            r = m - b
            for a in range(101):
                e = r + min(a, b) - 100
                F = 500 - a + max(m - 100, 0) + 2 * max(e, 0) - r
                assert F <= 600
                if e > 0:
                    assert m > 100 and F == 200 + 2 * m - abs(a - b)
                if m <= 199:
                    assert F <= 599
                elif r < 10:
                    if a >= 10:
                        assert F <= 590
                    else:
                        assert 400 + 6 * r + 2 * a <= 480
                pivot += 1
                sharp += F == 600
    # For fixed b,c the uniform worst cost takes both anchor gcds equal to c.
    # Keeping the larger one free also tests the asymmetric exception.
    for b in range(201):
        for c in range(101):
            for big in range(c, 101):
                saving = c + big + 2 * min(100, max(0, b - c))
                assert saving >= 2 * min(100, b)
                rmin = max(10, 199 - b)
                if b >= 5 or big >= 10:
                    assert 800 - saving - rmin <= 596
                else:
                    assert 800 - rmin - (30 - c) <= 586
                    assert rmin - 2 * 30 >= 134
                anchors += 1
    assert 2 * 16 * 3 - 4 * 15 == 3 * 16 * 3 // 4
    return {"pivot triples": pivot, "pivot equalities": sharp,
            "anchor triples": anchors}


if __name__ == "__main__":
    print(test_pencils())
    print(test_ledger())
