"""Exact finite calibration for guarded raw paths at a true native lag."""

from collections import Counter, defaultdict
from fractions import Fraction


def blocks(roots, prime):
    cap = (len(roots) + prime - 1) // prime
    fibers = defaultdict(list)
    for x in roots:
        fibers[x % prime].append(x)
    lists, label = {}, {}
    for residue, row in fibers.items():
        for i in range(0, len(row), cap):
            key = residue, i // cap
            lists[key] = tuple(row[i:i + cap])
            label.update((x, key) for x in lists[key])
    assert len(lists) <= 2 * prime
    return lists, label


def correlation(out, poly, scale):
    for v, a in poly.items():
        for w, b in poly.items():
            out[v - w] += scale * a * b


def fixture(roots, f, outer, middle, native, planted=(), native_middle=False):
    nout, nmid = len(outer), len(middle)
    L, tags = {}, {}
    for p in outer + middle:
        L[p], tags[p] = blocks(roots, p)
    score = {x: f(x) for x in roots}
    if native_middle:
        assert middle == (native,) and native not in outer
        middle_rows = defaultdict(list)
        for x in roots:
            middle_rows[x % native].append(x)
        L[native] = dict(middle_rows)
        tags[native] = {x: x % native for x in roots}

    def guarded(x, p, q):
        return sum(tags[q][y] == tags[q][x]
                   for y in L[p][tags[p][x]]) == 1

    def endpoint(x, p):
        row = L[p][tags[p][x]]
        return (sum((score[y] - score[x]) % native == 0 for y in row) == 1
                and (not native_middle
                     or sum((y - x) % native == 0 for y in row) == 1))

    J = {(x, p): endpoint(x, p) for x in roots for p in outer}
    G = {(x, p, q): guarded(x, p, q)
         for x in roots for p in outer for q in middle}
    outer_gaps, rejected = Counter(), Counter()
    # The integer feature normalization is sqrt(q/|V|)/|U| for each row.
    feature, same_internal, arms = defaultdict(Counter), defaultdict(Counter), defaultdict(list)
    for b in roots:
        for p in outer:
            for a in L[p][tags[p][b]]:
                if a == b or not (J[a, p] and J[b, p]):
                    continue
                gap = score[a] - score[b]
                outer_gaps[gap] += p
                for q in middle:
                    if not G[b, p, q]:
                        rejected[gap] += p
                        continue
                    key = q, tags[q][b]
                    feature[key][gap] += p
                    same_internal[b, q][gap] += p
                    arms[b, q].append((a, p, gap))

    # Exact test against the unit class-feature vector, before squaring.
    collapse = Counter()
    for row in feature.values():
        collapse.update(row)
    assert all(collapse[v] == nmid * outer_gaps[v] - rejected[v]
               for v in collapse.keys() | outer_gaps.keys())
    assert 0 not in outer_gaps and 0 not in rejected
    if native_middle:
        assert not rejected
        assert collapse == outer_gaps

    for parity in (0, 1):
        def phase(v):
            return -1 if parity and v % 2 else 1
        row_values = [(q, sum(z * phase(v) for v, z in poly.items()))
                      for (q, _), poly in feature.items()]
        assert 2 * nmid * sum(q * z**2 for q, z in row_values) >= sum(
            z for q, z in row_values)**2

    squared, equal_middle, direct = Counter(), Counter(), Counter()
    for (q, _), poly in feature.items():
        correlation(squared, poly, q)
    for (b, q), poly in same_internal.items():
        correlation(equal_middle, poly, q)

    def decode(a, c, p, q, r):
        pair = [b for b in L[p][tags[p][a]] if tags[q][b] == tags[q][c]]
        assert len(pair) == 1
        b = pair[0]
        endpoint_score = (score[a] - score[b] + score[c]) % native
        tail = [d for d in L[r][tags[r][c]] if score[d] % native == endpoint_score]
        assert len(tail) == 1
        return b, tail[0]

    native_records = defaultdict(set)
    for q in middle:
        for row in L[q].values():
            for b in row:
                for c in row:
                    if b == c:
                        continue
                    for a, p, ab in arms[b, q]:
                        for d, r, dc in arms[c, q]:
                            v = ab - dc
                            direct[v] += p * q * r
                            if v and v % native == 0 and len({a, b, c, d}) == 4:
                                if native_middle:
                                    assert (b - c) % native == 0
                                    assert (score[a] - score[d]) % native == 0
                                assert decode(a, c, p, q, r) == (b, d)
                                assert decode(d, b, r, q, p) == (c, a)
                                native_records[v].add(((a, b, c, d), (p, q, r)))
    assert direct == squared - equal_middle
    assert all(squared[v] >= equal_middle[v] for v in squared.keys() | equal_middle.keys())
    assert all(v not in direct or direct[v] == direct[-v] for v in direct)

    proper = sum(1 for row in native_records.values() for X, _ in row
                 for Y, _ in row if set(X).isdisjoint(Y))
    for (X, mark_x), (Y, mark_y) in planted:
        v = score[X[0]] - score[X[1]] + score[X[2]] - score[X[3]]
        assert (X, mark_x) in native_records[v] and (Y, mark_y) in native_records[v]
        assert set(X).isdisjoint(Y)

    # Compare exact normalized Fourier coefficients, not sample magnitudes.
    bnum = Counter()
    correlation(bnum, outer_gaps, 1)
    den_c, den_b = nout**2 * nmid, nout**2
    for K in (1, 3, 7):
        for v in direct.keys() | bnum.keys():
            if not v or v % native:
                continue
            c, b = Fraction(direct[v], den_c), Fraction(bnum[v], den_b)
            loss = c * b - min(Fraction(K) * c**2, c * b)
            assert 0 <= loss <= b**2 / (4 * K)
    certificate_count = sum(len(row) for row in native_records.values())
    assert sum(direct.values()) > 0 and certificate_count > 0
    print(f"n={len(roots)} native={native} native-middle={native_middle} "
          f"paths={sum(direct.values())} "
          f"marked-native-paths={certificate_count} proper-pairs={proper} "
          f"internal-guard-rejections={sum(rejected.values())} "
          f"endpoint-guard-rejections={sum(not keep for keep in J.values())}")
    return proper


def main():
    planted = ((((1, 14, 31, 18), (13, 17, 13)),
                ((21, 6, 23, 4), (5, 17, 19))),)
    a = fixture(tuple(range(1, 49)), lambda x: x**3 + 2*x,
                (5, 13, 19), (7, 11, 17), 17, planted)
    c = fixture(tuple(range(1, 49)), lambda x: x**3 + 2*x,
                (5, 13, 19), (17,), 17, planted, native_middle=True)
    b = fixture(tuple(range(1, 37)), lambda x: x**3,
                (3, 5, 7), (11, 13), 19)
    assert a >= 2 and c >= 2 and a + b + c >= 4
    print("PASS: exact feature subtraction, native phase, forward/reverse CRT and clipping")


if __name__ == "__main__":
    main()
