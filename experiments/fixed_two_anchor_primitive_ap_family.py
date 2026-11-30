"""Exact certificates for the fixed two-anchor primitive AP obstruction."""

from fractions import Fraction
from itertools import combinations, permutations, product
from math import isqrt

from primitive_transverse_cubic_family import add, coprime, ev, mul, resultant, total

# Ascending powers of z=u/T. The physical roots are T*X_i(z).
X = ((115460,), (-115460, 223560), (127765, 613548),
     (-127765, 858452), (232300,), (-232300, 445280),
     (-45180, 773760), (45180, 686280))
P, N = tuple(range(4)), tuple(range(4, 8))
E = (1, 1, -1, -1)
S = (243, 1600, 484, 1587)
D = 460


def diff(p, q):
    return add(p, q, -1)


def times(p, a):
    return tuple(a * x for x in p)


def homogeneous(f, degree, T, u):
    return sum(a * T**(degree - j) * u**j for j, a in enumerate(f))


def main():
    assert sum(e * s**3 for e, s in zip(E, S)) == 0
    w1, w3 = (251, -243), (505, -484)
    w2, w4 = times(w3, Fraction(11, 20)), times(w1, -Fraction(9, 23))
    w = (w1, w2, w3, w4)
    assert not total(times(mul(a, a), e * s) for a, e, s in zip(w, E, S))
    model = tuple(times(add((0, s), a, sign), D)
                  for s, a in zip(S, w) for sign in (1, -1))
    assert model == X
    assert [i for i, x in enumerate(X) if len(x) == 1] == [0, 4]
    assert len({a[1] if len(a) == 2 else 0 for a in X}) == 7

    X2 = tuple(mul(f, f) for f in X)
    X3 = tuple(mul(f, g) for f, g in zip(X, X2))
    assert not diff(total(X3[i] for i in P), total(X3[i] for i in N))
    assert diff(total(X[i] for i in P), total(X[i] for i in N)) == (0, -209760)
    assert diff(total(X2[i] for i in P), total(X2[i] for i in N)) == (
        -52699231150, 100576986480, -104598996192)
    gaps = tuple(diff(X[i], X[j]) for i, j in product(P, N))
    chords = tuple(diff(X3[i], X3[j]) for i, j in product(P, N))
    for collection in (gaps, chords):
        assert len(collection) == 16
        assert sum(len(x) == 1 for x in collection) == 1
        # The absolute resultant of two constant polynomials is not used:
        # each set contains only one constant polynomial, which is nonzero.
        assert all(coprime(a, b) and resultant(a, b) != 0
                   for a, b in combinations(collection, 2))

    forms = list(X) + [diff(a, b) for a, b in combinations(X, 2)]
    for pp in (X, X2, X3):
        for k in (2, 3):
            forms.extend(diff(total(pp[i] for i in I), total(pp[j] for j in J))
                         for I, J in product(combinations(P, k), combinations(N, k)))
    for J in permutations(N):
        local = tuple(diff(X3[i], X3[j]) for i, j in zip(P, J))
        forms.extend(diff(a, b) for a, b in combinations(local, 2))
        forms.extend(total(a) for k in (1, 2, 3) for a in combinations(local, k))

    marked_level = diff(add(X3[0], X3[2]), add(X3[4], X3[6]))
    assert marked_level == (-8818628314409875, 25308207857052900,
                            225436422965485680, -232288909353753408)
    for I, J in product(combinations(P, 2), combinations(N, 2)):
        level = diff(total(X3[i] for i in I), total(X3[j] for j in J))
        assert len(level) == 4
        forms.append(level)
        forms.append(tuple(k * level[k] for k in (1, 2, 3)))

    # Prove a fixed compact interval uniformly avoids every zero. For 1<=z<=2,
    # sum k*abs(coeff_k)*2**(k-1) bounds the derivative of each form.
    bound = Fraction(1, 2)
    for f in forms:
        assert ev(f, 1)
        slope = sum(k * abs(c) * 2**(k-1) for k, c in enumerate(f) if k)
        if slope:
            bound = min(bound, Fraction(abs(ev(f, 1)), 2 * slope))
    delta = Fraction(1, 1000000)
    assert 2 * delta <= bound

    first_triple = add(add(X3[0], X3[1]), X3[2])
    assert ev(first_triple, 2) % 7 == 2
    assert 2 not in {pow(k, 3, 7) for k in range(7)}

    # One numerical regression (not used to justify the asymptotic estimates).
    T = 7_000_021
    while T % 7 != 1 or any(T % p == 0 for p in range(2, isqrt(T)+1)):
        T += 1
    u = (T * (1 + delta)).__ceil__()
    u += (2 - u) % 7
    assert 1 + delta <= Fraction(u, T) <= 1 + 2*delta
    A = tuple(homogeneous(f, 1, T, u) for f in X)
    assert A[0] == 115460*T and A[4] == 232300*T
    assert min(A) > 0 and len(set(A)) == 8
    assert sum(t**3 for t in A[:3]) % 7 == 2
    assert sum(t**3 for t in A[:4]) == sum(t**3 for t in A[4:])
    assert sum(homogeneous(v, 3, T, u) % T == 0 for v in chords) == 1
    assert sum(homogeneous(v, 1, T, u) % T == 0 for v in gaps) == 1
    print("240 nonzero polynomial resultants; all 24 matchings transverse on certified interval")
    print("two shared opposite-sign anchors; exact public checks, derivative, and modular certificate")
    print("positive normalized interval [1+10^-6,1+2·10^-6] certified")


if __name__ == "__main__":
    main()
