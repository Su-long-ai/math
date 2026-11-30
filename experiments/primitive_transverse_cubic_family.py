"""Exact standard-library certificates for the long primitive cubic line.

No statistical search. The finite CRT regressions verify simultaneous
noncube triple scores and unequal cube classes for disjoint signed triples.
"""

from collections import defaultdict
from fractions import Fraction
from itertools import combinations, permutations, product
from math import gcd

D = 250
S = (2, 16, 9, 15)
H = (-68, 164, -129, 139)
SIG = (1, 1, -1, -1)
# Ascending powers of t.
X = tuple((2 * sign * h, D * s + sign * h)
          for s, h in zip(S, H) for sign in (1, -1))
PLUS, MINUS = tuple(range(4)), tuple(range(4, 8))


def trim(f):
    f = list(f)
    while f and not f[-1]:
        f.pop()
    return tuple(f)


def add(f, g, sign=1):
    a = list(f) + [0] * max(0, len(g) - len(f))
    for i, c in enumerate(g):
        a[i] += sign * c
    return trim(a)


def mul(f, g):
    a = [0] * (len(f) + len(g) - 1)
    for i, c in enumerate(f):
        for j, d in enumerate(g):
            a[i + j] += c * d
    return trim(a)


def total(fs):
    z = ()
    for f in fs:
        z = add(z, f)
    return z


def ev(f, t):
    ans = 0
    for c in reversed(f):
        ans = ans * t + c
    return ans


def coprime(f, g):
    """Exact Euclidean algorithm over Q[t]."""
    a, b = tuple(map(Fraction, f)), tuple(map(Fraction, g))
    while b:
        while a and len(a) >= len(b):
            lead, shift = a[-1] / b[-1], len(a) - len(b)
            a = add(a, (0,) * shift + tuple(lead * c for c in b), -1)
        a, b = b, a
    return len(a) == 1


def determinant(rows):
    """Fraction-free Bareiss determinant with exact row pivots."""
    rows = [list(row) for row in rows]
    sign, last = 1, 1
    for k in range(len(rows) - 1):
        pivot = next((j for j in range(k, len(rows)) if rows[j][k]), None)
        if pivot is None:
            return 0
        if pivot != k:
            rows[pivot], rows[k] = rows[k], rows[pivot]
            sign = -sign
        p = rows[k][k]
        for i in range(k + 1, len(rows)):
            for j in range(k + 1, len(rows)):
                a = rows[i][j] * p - rows[i][k] * rows[k][j]
                assert a % last == 0
                rows[i][j] = a // last
            rows[i][k] = 0
        last = p
    return sign * rows[-1][-1]


def resultant(f, g):
    a, b = len(f) - 1, len(g) - 1
    f, g = tuple(reversed(f)), tuple(reversed(g))
    return determinant([[0] * i + list(f) + [0] * (b - i - 1)
                        for i in range(b)]
                       + [[0] * i + list(g) + [0] * (a - i - 1)
                          for i in range(a)])


def primes_to(n):
    a = bytearray(b'\1') * (n + 1)
    a[:2] = b'\0\0'
    for p in range(2, int(n**0.5) + 1):
        if a[p]:
            a[p * p::p] = b'\0' * ((n - p * p) // p + 1)
    yield from (p for p, val in enumerate(a) if val)


X2 = tuple(mul(f, f) for f in X)
X3 = tuple(mul(f, f2) for f, f2 in zip(X, X2))
TRIPLES = tuple((I, (1, s, t)) for I in combinations(range(8), 3)
                for s, t in product((1, -1), repeat=2))


def triple_score(A, item):
    I, signs = item
    return sum(s * A[i]**3 for i, s in zip(I, signs))


def triple_product(A, item):
    I, signs = item
    a, b, c = (s * A[i] for i, s in zip(I, signs))
    return (a + b) * (a + c) * (b + c)


def symbolic_checks():
    assert sum(e*s**3 for e, s in zip(SIG, S)) == 0
    assert sum(e*s*h**2 for e, s, h in zip(SIG, S, H)) == 0
    assert tuple(f[-1] for f in X) == (432, 568, 4164, 3836,
                                       2121, 2379, 3889, 3611)
    for ps, expected in ((X, (0, -3000)),
                         (X2, (-35536, -35536, -5758884)),
                         (X3, ())):
        assert add(total(ps[i] for i in PLUS), total(ps[i] for i in MINUS),
                   -1) == expected
    # Not just across the two sign sides: every distinct equal-sized subset.
    for k in (1, 2, 3, 4):
        for j, ps in enumerate((X, X2, X3), 1):
            seen = defaultdict(list)
            for I in combinations(range(8), k):
                seen[sum(ps[i][-1] for i in I)].append(I)
            repetitions = [v for v in seen.values() if len(v) > 1]
            assert repetitions == ([[PLUS, MINUS]] if (j, k) == (3, 4) else [])

    # Stronger than unsigned 3+3 comparisons: no proper +/- combination
    # on at most six distinct roots is an identically zero moment.
    for w in product((0, 1, -1), repeat=8):
        if 0 < sum(c != 0 for c in w) <= 6:
            assert all(any(sum(c * f[k] for c, f in zip(w, ps))
                           for k in range(j + 1))
                       for j, ps in enumerate((X, X2, X3), 1))

    # A genuinely nonconstant, family-adapted score form still vanishes.
    c = (42336, 783, 4864, 0)
    assert len(set(c)) > 1
    assert not total(tuple(SIG[i // 2] * c[i // 2] * a for a in X3[i])
                     for i in range(8))

    chords = tuple(add(X3[i], X3[j], -1) for i, j in product(PLUS, MINUS))
    resultants = tuple(abs(resultant(v, w)) for v, w in combinations(chords, 2))
    assert len(resultants) == 120 and all(resultants)
    for J in permutations(MINUS):
        lead = tuple(X3[i][-1] - X3[j][-1] for i, j in zip(PLUS, J))
        assert len(set(lead)) == 4 and sum(lead) == 0
        assert all(sum(v) for k in (1, 2, 3) for v in combinations(lead, k))

    # Compare primitive linear factors of every signed pair sum, up to a
    # common sign. Exactly the same-group factors share t=0 or t=-2.
    factor_roots = defaultdict(list)
    for i, j in combinations(range(8), 2):
        for s in (1, -1):
            f = add(X[i], X[j], s)
            assert len(f) == 2
            factor_roots[Fraction(-f[0], f[1])].append((i, j, s))
    repeated = {r: v for r, v in factor_roots.items() if len(v) > 1}
    assert repeated == {
        0: [(i, i + 1, 1) for i in range(0, 8, 2)],
        -2: [(i, i + 1, -1) for i in range(0, 8, 2)],
    }

    # The exact signed triple cubics, modulo global sign, are squarefree
    # as polynomials (but need not have squarefree values).
    for I, signs in TRIPLES:
        g = total(tuple(s * c for c in X3[i]) for i, s in zip(I, signs))
        assert len(g) == 4 and coprime(g, tuple(i * g[i] for i in (1, 2, 3)))
    return chords, resultants


def numeric_checks(chords, resultants):
    assert all(triple_score([ev(f, t) for f in X], ((0, 1, 2), (1, 1, 1))) % 7
               not in (0, 1, 6) for t in (3, 5))
    for t in (703, 14143, 700003):
        A = tuple(ev(f, t) for f in X)
        assert len(set(A)) == 8 and min(A) >= t and max(A) <= 5000 * t
        assert min(abs(a - b) for a, b in combinations(A, 2)) >= t
        v = tuple(ev(f, t) for f in chords)
        assert all(w % gcd(abs(a), abs(b)) == 0
                   for (a, b), w in zip(combinations(v, 2), resultants))


def block_resultant(A, item):
    I, J = item
    r = 1
    for i, j in product(I, J):
        r *= A[i] - A[j]
    return r


def matching_product(A, item):
    return (A[item[0][0]] - A[item[0][1]]) * (A[item[1][0]] - A[item[1][1]])


def matching_choices(block):
    I, J = block
    return tuple(tuple(zip(I, K)) for K in permutations(J))


def crt_checks():
    """One fixed progression enforces triple and resultant power checks."""
    pairs = tuple((a, b) for a, b in combinations(TRIPLES, 2)
                  if set(a[0]).isdisjoint(b[0]))
    assert len(TRIPLES) == 224 and len(pairs) == 4480
    splits = []
    for a in product(combinations(PLUS, 2), combinations(MINUS, 2)):
        b = tuple(tuple(x for x in group if x not in sel)
                  for group, sel in zip((PLUS, MINUS), a))
        if a < b:
            splits.append((a, b))
    assert len(splits) == 18
    slopes = tuple(f[-1] for f in X)

    prime_list = iter(p for p in primes_to(200000) if p > 7 and p % 3 == 1)
    marks = [(7, 3)]
    strategies = ([("score", a, None, 3) for a in TRIPLES]
                  + [("product", a, b, 3) for a, b in pairs]
                  + [("resultant", a, b, m) for a, b in splits for m in (2, 3)]
                  + [("matching", a, b, m) for A, B in splits
                     for a, b in product(matching_choices(A), matching_choices(B))
                     for m in (2, 3)])
    for mode, a, b, m in strategies:
        value = {"product": triple_product, "resultant": block_resultant,
                 "matching": matching_product}.get(mode)
        ab_sign = 1
        if mode in ("resultant", "matching"):
            # Compare absolute values, using the sign at large positive t.
            ab_sign = 1 if value(slopes, a) * value(slopes, b) > 0 else -1
        for p in prime_list:
            def witness(t):
                A = [ev(f, t) % p for f in X]
                if mode == "score":
                    v = triple_score(A, a) % p
                else:
                    u, v = value(A, a) % p, value(A, b) % p
                    # u*v**(m-1) has the same mth-power class as u/v.
                    v = ab_sign * u * pow(v, m - 1, p) % p
                return v != 0 and pow(v, (p - 1) // m, p) != 1

            r = next((t for t in range(p) if witness(t)), None)
            if r is not None:
                marks.append((p, r))
                break
        else:
            raise AssertionError("Finite prime catalogue did not certify a case")
    root, modulus = 0, 1
    for p, res in marks:
        root += modulus * ((res - root) * pow(modulus, -1, p) % p)
        modulus *= p
    assert 0 <= root < modulus and all(root % p == r for p, r in marks)
    assert len(marks) == 4885
    return marks[-1][0], modulus.bit_length()


if __name__ == "__main__":
    chords, resultants = symbolic_checks()
    numeric_checks(chords, resultants)
    p, bits = crt_checks()
    print("8 distinct slopes; all equal-size 1/2/3 moment sums distinct")
    print("120 nonzero chord resultants; 24 fully transverse matchings")
    print("224 signed triple cubics; 4480 disjoint triple cube-class tests; 180 resultant and matching checks")
    print(f"simultaneous CRT certified: largest chosen prime {p}, modulus {bits} bits")
