#!/usr/bin/env python3
"""Integer bracket-lattice checks. No asymptotic estimate follows from these."""

from fractions import Fraction
from itertools import combinations, product
from math import comb, gcd, prod


def subsets(n, t):
    if not 0 <= t <= n:
        return []
    return [sum(1 << i for i in positions) for positions in combinations(range(n), t)]


def determinant(rows):
    """Fraction-free elimination, with exact divisibility at every step."""
    a = [row[:] for row in rows]
    n, sign, divisor = len(a), 1, 1
    if not n:
        return 1
    for j in range(n-1):
        pivot = next((i for i in range(j, n) if a[i][j]), None)
        if pivot is None:
            return 0
        if pivot != j:
            a[pivot], a[j] = a[j], a[pivot]
            sign *= -1
        for i in range(j+1, n):
            for u in range(j+1, n):
                numerator = a[j][j]*a[i][u]-a[i][j]*a[j][u]
                assert numerator % divisor == 0
                a[i][u] = numerator // divisor
        divisor = a[j][j]
    return sign*a[-1][-1]


def rank(rows):
    """Exact rank; input entries are integers."""
    pivots = {}
    for row in rows:
        for j in range(len(row)):
            x = row[j]
            if not x:
                continue
            if j not in pivots:
                pivots[j] = row
                break
            old = pivots[j]
            row = [old[j]*a-x*b for a, b in zip(row, old)]
            den = gcd(*row)
            if den > 1:
                row = [a // den for a in row]
    return len(pivots)


def ballot_columns(n, t):
    return [sum(1 << (a-1) for a in terms)
            for i in range(min(t, n-t)+1)
            for terms in combinations(range(1, n+1), i)
            if all(a >= 2*j for j, a in enumerate(terms, 1))]


def check_bases():
    cases = 0
    for n in range(9):
        for t in range(n+1):
            layer = subsets(n, t)
            columns = ballot_columns(n, t)
            assert len(columns) == len(layer)
            matrix = [[int(a & s == a) for a in columns] for s in layer]
            assert abs(determinant(matrix)) == 1
            if n == 2*t and t:
                before = subsets(n, t-1)
                for a in ballot_columns(n, t-1):
                    for s in layer:
                        count = sum(a & b == a and b & s == b for b in before)
                        assert count == (t-a.bit_count())*int(a & s == a)
            cases += 1
    return cases


def matchings(n):
    for left in subsets(n, n//2):
        pairs, stack = [], []
        for i in range(n):
            if (left >> i) & 1:
                stack.append(i)
            elif stack:
                pairs.append((stack.pop(), i))
            else:
                break
        if len(pairs) == n//2:
            yield pairs


def expand(pairs):
    return {sum(1 << pair[side] for pair, side in zip(pairs, sides)): (-1)**sum(sides)
            for sides in product((0, 1), repeat=len(pairs))}


def multiplicity(n, twice_spin):
    if twice_spin > n or (n-twice_spin) % 2:
        return 0
    i = (n-twice_spin)//2
    return comb(n, i) - (comb(n, i-1) if i else 0)


def check_lattice(n):
    layer = subsets(n, n//2)
    words = [expand(pairs) for pairs in matchings(n)]
    assert len(words) == multiplicity(n, 0)
    for t in subsets(n, n//2-1):
        assert all(sum(c for s, c in word.items() if s & t == t) == 0 for word in words)
    gram = [[sum(c*v.get(s, 0) for s, c in u.items()) for v in words] for u in words]
    expected = prod(Fraction(j+1, j)**multiplicity(n, 2*j)
                    for j in range(1, n//2+1))
    assert determinant(gram) == expected
    cases = 0
    for size in range(n+1):
        scope = (1 << size)-1
        for twice_threshold in range(min(size, n-size)+1):
            rows = [[word.get(s, 0) for word in words] for s in layer
                    if abs(2*(s & scope).bit_count()-size) > twice_threshold]
            predicted = sum(multiplicity(size, j)*multiplicity(n-size, j)
                            for j in range(twice_threshold+1, min(size, n-size)+1))
            assert rank(rows) == predicted
            cases += 1
    return n, len(words), expected.numerator, cases


def check_jets():
    h, n = 35, 6
    m = n//2
    xs = (1, 2, 3, 4, 6, 8)
    assert all(gcd(x, h) == 1 for x in xs)
    tests = snaps = 0
    for powers in ((0,)*n, (1,)*n, (2,)*n, (0, 0, 0, 0, 1, 2), (1, 2, 0, 3, 1, 0)):
        x = [a**r for a, r in zip(xs, powers)]
        y = [-(a-h)**r for a, r in zip(xs, powers)]
        for pairs in matchings(n):
            word = expand(pairs)
            values = {s: prod(x[i] if (s >> i) & 1 else y[i] for i in range(n))
                      for s in word}
            common = gcd(*values.values())
            assert gcd(common, h) == 1
            for v in range(1, m+1):
                for pin in subsets(n, m-v):
                    keep = [s for s in word if s & pin == pin]
                    assert len(keep) <= comb(m+v, v) <= n**v
                    value = sum(word[s]*values[s] for s in keep)
                    ypin = [0 if (pin >> i) & 1 else y[i] for i in range(n)]
                    assert value == prod(x[i]*ypin[j]-x[j]*ypin[i] for i, j in pairs)
                    assert value % (common*h**v) == 0
                    tests += 1
                    if keep and len(keep)*max(abs(values[s]) for s in keep) < common*h**v:
                        assert value == 0
                        snaps += 1
    assert snaps
    return tests, snaps


if __name__ == "__main__":
    print("unimodular layers:", check_bases())
    for slots in range(2, 11, 2):
        print("slots, dimension, squared covolume, rank checks:", check_lattice(slots))
    print("pinned identities, strict snaps:", check_jets())
