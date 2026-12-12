"""Finite arithmetic regression for the radix PTE order obstruction."""
from collections import Counter
from itertools import combinations_with_replacement
from math import comb


def encoded(e, p, L, i):
    B = 4 * L * len(e) * p * p
    return sum(pow(i, k, p) * B ** (len(e) - 1 - j)
               for j, k in enumerate(e))


def equations(e):
    r = len(e)
    return [Counter(e[i] + e[s-i] for i in range(r) if 0 <= s-i < r)
            for s in range(2 * r - 1)]


def coefficient_checks():
    for r in range(2, 31):
        a = list(range(1, r)) + [r + 1]
        eq = equations(a)
        for s in range(r - 1):
            assert set(eq[s]) == {s + 2}
        for s in range(r - 1, 2 * r - 3):
            assert set(eq[s]) == {s + 2, s + 3}
            assert eq[s][s + 3] == 2
        assert eq[-2] == {2 * r: 2}
        assert eq[-1] == {2 * r + 2: 1}
        if r >= 4:
            b = [1] + list(range(3, r + 2))
            for s, eq_s in enumerate(equations(b)):
                if s == 0:
                    assert eq_s == {2: 1}
                elif s >= 2:
                    assert eq_s[s + 4] >= 1
                    assert eq_s.get(s + 3, 0) == (2 if s < r else 0)
                    assert sum(eq_s.values()) == eq_s[s + 4] + (2 if s < r else 0)


def blocks(r):
    a = (r - 1) // 2
    b = r - a
    e = [0] * r
    for i in range(1, a + 1):
        e[a - i] = i
    for j in range(b):
        e[r - 1 - j] = 2 * a + 1 + j
    return a, b, e


def block_coefficient_checks():
    for r in range(3, 51):
        a, b, e = blocks(r)
        eq = equations(e)
        known = set(e)
        for k in range(a + 1, 2 * a + 1):
            row = {j for j in eq[2 * a - k] if j not in known}
            assert row == {k}, (r, k, row)
            known.add(k)
        for k in range(2 * a + b + 1, 3 * a + b + 1):
            row = {j for j in eq[3 * a + r - k] if j not in known}
            assert row == {k}, (r, k, row)
            known.add(k)
        for k in range(3 * a + b + 1, 4 * a + 2 * b + 1):
            row = {j for j in eq[2 * r + 4 * a - k] if j not in known}
            assert row == {k}, (r, k, row)
            known.add(k)
        assert known == set(range(1, 4 * a + 2 * b + 1))


def witness(words, size):
    table = {}
    for w in combinations_with_replacement(words, size):
        a, b, c = (sum(x**j for x in w) for j in (1, 2, 3))
        if (a, b) in table and table[a, b] != c:
            return True
        table[a, b] = c
    return False


def exhaustive(e, p, L, indices):
    words = [encoded(e, p, L, i) for i in indices]
    assert len(words) == len(set(words))
    tested = 0
    for size in range(1, L + 1):
        seen = set()
        for w in combinations_with_replacement(words, size):
            key = (sum(w), sum(x * x for x in w))
            assert key not in seen, (e, p, size, w)
            seen.add(key)
        assert len(seen) == comb(len(words) + size - 1, size)
        tested += len(seen)
    return tested


def residue_rank(rows, p):
    rows = [[x % p for x in row] for row in rows]
    j = 0
    for col in range(len(rows[0])):
        pivot = next((k for k in range(j, len(rows)) if rows[k][col]), None)
        if pivot is None:
            continue
        rows[j], rows[pivot] = rows[pivot], rows[j]
        inv = pow(rows[j][col], -1, p)
        rows[j] = [(t * inv) % p for t in rows[j]]
        for k in range(j + 1, len(rows)):
            q = rows[k][col]
            if q:
                rows[k] = [(x - q * y) % p for x, y in zip(rows[k], rows[j])]
        j += 1
        if j == len(rows):
            return j
    return j


def even_digits(r, de, ep, lam):
    a, _, exps = blocks(r)
    D = 3 * a + 2
    co = {e: [0] * r for e in exps}
    for e in exps:
        co[e][a - e if e <= a else 2 * a + r - e] = 1
    co[D][-1] += de
    co[D - 2][-1] += ep
    co[D + 1] = [lam * u for u in co[D]]
    return co


def even_matrix(r, de, ep, lam):
    co = even_digits(r, de, ep, lam)
    L = 3 * r - 1
    rows = [[0] * (L + 1) for _ in range(L)]
    for e, row in co.items():
        for j, val in enumerate(row):
            rows[j][e - 1] = val
        for f, other in co.items():
            for j, x in enumerate(row):
                for k, y in enumerate(other):
                    rows[r + j + k][e + f - 1] += x * y
    assert all(lam * row[L - 1] - 2 * row[L] == 0 for row in rows)
    return co, rows


def even_regression():
    total = 0
    for r in range(4, 32, 2):
        L = 3 * r - 1
        large_p = 1000003
        for de in range(1, 5):
            for ep in ([0] if r == 4 else range(1, 5)):
                for lam in range(1, 5):
                    co, rows = even_matrix(r, de, ep, lam)
                    if residue_rank(rows, large_p) == L:
                        break
                else:
                    continue
                break
            else:
                continue
            break
        else:
            raise AssertionError(("no small positive rank certificate", r))
        # Independently read the same exact integer linear system in two
        # other prime fields and their ordinary CRT product.
        good = [p for p in (43, 53, 73, 101, 103, 109, 127, 131)
                if residue_rank(rows, p) == L]
        assert len(good) >= 2, (r, de, ep, lam, good)
        p1, p2 = good[:2]
        for alpha, beta in ((1, 2), (p1 - 1, p2 - 1)):
            s = alpha + p1 * ((beta - alpha) * pow(p1, -1, p2) % p2)
            mod = p1 * p2
            kernel = [0] * (L - 1) + [lam * s, -2 * s]
            assert all(sum(x * y for x, y in zip(row, kernel)) % mod == 0
                       for row in rows)
        if r > 14:
            continue
        m = large_p // (4 * lam * lam * L * (L + 1))
        indices = [1, 2, m // 2, m - 1, m]
        assert len(set(indices)) == len(indices)
        base = 4 * L * r * large_p**2
        words = []
        for i in indices:
            digits = [sum(u[j] * pow(i, e, large_p) for e, u in co.items())
                      % large_p for j in range(r)]
            words.append(sum(d * base**j for j, d in enumerate(digits)))
        assert len(words) == len(set(words))
        for size in range(1, L + 1):
            seen = set()
            for w in combinations_with_replacement(words, size):
                key = (sum(w), sum(x * x for x in w))
                assert key not in seen, (r, de, ep, lam, size)
                seen.add(key)
            total += len(seen)
    return total


def pinned_triple_checks():
    """Check the actual norm/product fibres, no same-root allowance."""
    r0 = range(-12, 13)
    cases = 0
    for s in (1, -1):
        for u in r0:
            for v in r0:
                for w in r0:
                    S, T = u + v + s * w, u**2 + v**2 + s * w**2
                    if s == 1:
                        U, V = 3 * u - S, 3 * v - S
                        assert 2 * (U**2 + U*V + V**2) == 9*T - 3*S**2
                        if 9*T == 3*S**2:
                            assert u == v == w
                    else:
                        assert -2*(u-S)*(v-S) == T-S*S
                        if T == S*S:
                            assert len({u, v, w}) < 3
                    cases += 1
    for a in range(-5, 6):
        for b in range(-5, 6):
            if not a*b:
                continue
            counts = {}
            for u in r0:
                for v in r0:
                    if u == v:
                        continue
                    key = (a*u + b*v, a*u*u + b*v*v)
                    counts[key] = counts.get(key, 0) + 1
                    cases += 1
            assert max(counts.values()) <= 2
    return cases


def main():
    cases = pinned_triple_checks()
    print(f"verified pinned quadratic fibres: {cases} exact cases")
    coefficient_checks()
    block_coefficient_checks()
    n = 0
    for r in range(2, 8):
        L = 2 * r + 1
        p = 211
        m = p // (2 * L)
        n += exhaustive(list(range(1, r)) + [r + 1], p, L,
                        [1, 2, m - 2, m - 1, m])
    for r in range(4, 10):
        L = 2 * r + 2
        p = 53
        n += exhaustive([1] + list(range(3, r + 2)), p, L,
                        [1, 2, 11, 28, 51, 52])
    for r in range(3, 10):
        a, b, e = blocks(r)
        n += exhaustive(e, 43, 4 * a + 2 * b, [1, 2, 13, 41, 42])
    even_total = even_regression()
    print(f"even full-order certificates through r=30 in multiple prime fields; {even_total} exact radix multisets")
    assert witness(range(8), 4), "2^3-cube parity must make a true cubic defect"
    print(f"triangular coefficients through r=30 and two-block coefficients through r=50; {n} exact radix multisets; "
          "positive parity witness")


if __name__ == "__main__":
    main()
