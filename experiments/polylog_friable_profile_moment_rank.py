"""Exact finite checks for short product trades and their moment vectors."""
from fractions import Fraction
from itertools import combinations_with_replacement, product
from math import comb, factorial, prod


def primes(limit):
    result = []
    for p in range(2, limit + 1):
        if all(p % q for q in result if q * q <= p):
            result.append(p)
    return result


def basis(rows, q=None):
    """Return indices of independent rows over Q or F_q."""
    pivots, indices = {}, []
    for j, row in enumerate(rows):
        v = [Fraction(z) if q is None else z % q for z in row]
        for i in range(len(v)):
            if not v[i]:
                continue
            if i not in pivots:
                pivots[i] = ([x / v[i] for x in v] if q is None
                             else [(x * pow(v[i], -1, q)) % q for x in v])
                indices.append(j)
                break
            v = [x - v[i] * y for x, y in zip(v, pivots[i])]
            if q is not None:
                v = [x % q for x in v]
        if len(pivots) == len(row):
            break
    return indices


def moment(t, d):
    return tuple(sum(x**j for x in t) for j in range(1, d + 1))


def trades(xs, s, d, profile):
    table = {}
    rows = []
    for t in combinations_with_replacement(xs, s):
        key = profile(t)
        if key not in table:
            table[key] = t
            continue
        u = table[key]
        assert profile(u) == key and len(u) == len(t)
        rows.append(tuple(a - b for a, b in zip(moment(t, d), moment(u, d))))
    return rows, len(table)


def test_lists():
    checks = count = 0
    for h in (31, 43):
        for b, s in ((1, 2), (2, 3)):
            def profile(t):
                return (prod(t),) if b == 1 else (prod(t), prod(h-x for x in t))
            rows, _ = trades(range(1, h), s, 7, profile)
            count += len(rows)
            keep = set(basis(rows))
            assert len(keep) == 7
            bank = [q for q in primes(401) if q > h]
            for q in bank:
                if len(basis([rows[i] for i in keep], q)) < 7:
                    keep.update(basis(rows, q))
            # The same integer list is retained before this loop.
            chosen = [rows[i] for i in sorted(keep)]
            for q in bank:
                assert len(basis(chosen, q)) == 7
                checks += 1
    return count, checks


def sparse_records():
    count = 0
    for n in (23, 29, 41):
        for s, d in ((2, 5), (3, 5), (3, 6)):
            rows, menu = trades(range(n), s, d, lambda t: sum(x % 2 for x in t))
            assert menu == s + 1
            assert menu * (d + 1)**s < (n - s*(d-1)) * n**(s-1)
            for q in (None, 43, 47, 53):
                assert len(basis(rows, q)) >= d - s + 1
                count += 1
    return count


def val(x, q):
    assert x
    j = 0
    while x % q == 0:
        x //= q
        j += 1
    return j


def lifting():
    # For the consecutive moment system the Jacobian is a Vandermonde
    # times s!. Check that high-precision residues separate regular tuples
    # up to order, also when small primes divide s!.
    count = 0
    for q in (2, 3, 5, 7, 11):
        for s in (2, 3):
            grid = range(15)
            w = 1
            while q**w < 4*s*s:
                w += 1
            b = 0
            while q**(b+1) <= s**s:
                b += 1
            bound = b + s*(s-1)*(w-1)
            e = max(2*bound+1, bound+5)
            cells = {}
            for z in product(grid, repeat=s):
                jac = factorial(s) * prod(z[j] - z[i] for j in range(s)
                                         for i in range(j))
                if not jac or val(jac, q) > bound:
                    continue
                key = tuple(x % q**e for x in moment(z, s))
                assert cells.setdefault(key, sorted(z)) == sorted(z)
                count += 1
    return count


def crt_check():
    count = 0
    for a, b in ((7, 11), (11, 13), (13, 17)):
        h = a*b
        cells = {}
        for i in range(h):
            for j in range(h):
                if (i-j) % a == 0 or (i-j) % b == 0:
                    continue
                key = ((i+j) % h, (i*i+j*j) % h)
                cells[key] = cells.get(key, 0) + 1
        # The two coordinate permutations can be chosen separately locally.
        assert set(cells.values()) == {4}
        count += len(cells)
    return count


def two_place():
    tests = 0
    for q in (3, 5, 7, 11):
        for d in range(1, 7):
            c = [(-1)**i * comb(d + 1, i) for i in range(d + 2)]
            ys = [10001*q + 1 + i*q for i in range(d + 2)]
            h = 2 * ys[-1] + 1
            xs = [h - y for y in ys]
            assert all(sum(t*x**j for t, x in zip(c, xs)) == 0
                       for j in range(d+1))
            r = prod(Fraction(y)**t for y, t in zip(ys, c))
            assert r != 1 and (r - 1).numerator % q**(d + 1) == 0
            assert abs(r - 1) < Fraction(1, 100)**(d + 1)
            tests += 1
    return tests


if __name__ == "__main__":
    trades_count, field_checks = test_lists()
    print(f"passed: {trades_count} actual product trades, "
          f"{field_checks} fixed-list field tests, {sparse_records()} rank tests, "
          f"{lifting()} regular prime-power tuples, {crt_check()} CRT cells, "
          f"{two_place()} two-place products")
