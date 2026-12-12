"""Exact local, arithmetic, and finite spectral checks; not an asymptotic proof."""
from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, permutations, product
from math import cos, pi, sin
from cmath import exp


def determinant_terms():
    # Normalized columns 1, s, u, s^2, su, u^2; u=P_3(s)+e.
    cols = [[(0, 0)], [(1, 0)], [(i, 0) for i in range(4)] + [(0, 1)],
            [(2, 0)], [(i, 0) for i in range(1, 5)] + [(1, 1)],
            [(i, 0) for i in range(7)] + [(i, 1) for i in range(4)] + [(0, 2)]]
    minimum = {}
    for words in product(*cols):
        if len(set(words)) < 6:
            continue
        ix, iy = map(sum, zip(*words))
        minimum[iy] = min(ix, minimum.get(iy, 100))
        assert ix >= 1
        if iy == 0:
            assert ix >= 15
        elif iy == 1:
            assert ix >= 10
        else:
            assert ix + 2 * (iy - 2) >= 7
    print("minimum horizontal powers by error count", minimum)
    assert minimum[0] == 15 and minimum[1] == 10 and minimum[2] == 7


def det(a):
    a = [[Q(x) for x in row] for row in a]
    d = 1
    for i in range(len(a)):
        j = next((j for j in range(i, len(a)) if a[j][i]), None)
        if j is None:
            return 0
        if i != j:
            a[i], a[j] = a[j], a[i]
            d *= -1
        p = a[i][i]
        d *= p
        for j in range(i + 1, len(a)):
            c = a[j][i] / p
            a[j] = [x - c*y for x, y in zip(a[j], a[i])]
    return d


def veronese(x, z):
    return 1, x, z, x*x, x*z, z*z


def exact_coordinates():
    pts = [(j, j**3 + (-1)**j) for j in range(1, 7)]
    d = det([veronese(x, z) for x, z in pts])
    X, K, h, k = 17, 53, Q(7, 3), Q(19, 13)
    e = det([veronese((x-h)/X, (z-k)/K) for x, z in pts])
    assert d == X**4 * K**4 * e != 0
    # Rank-one leading quadratic: enumerate both linear-in-x and linear-in-z forms.
    # General x(k), z(k) with integer values on integers; compare all coefficients.
    tested = 0
    for alpha, beta, gamma, x0, b, a, A, D in product(
        (1, -2), (0, 3), (0, -7), (43, 61), (0, 4, Q(5, 2)),
        (0, -2, Q(1, 2)), (0, 2, Q(-1, 2)), (23, Q(17, 3))
    ):
        if not (a or A):
            continue
        r = [x0, b, a]
        out = [Q(0) for _ in range(7)]
        for power, coeff in [(3, alpha), (2, beta), (1, gamma)]:
            for indices in product(range(3), repeat=power):
                term = Q(coeff)
                for i in indices:
                    term *= r[i]
                out[sum(indices)] += term
        out[2] -= D*A
        G, J = 3*alpha*x0+beta, 3*alpha*x0*x0+2*beta*x0+gamma
        assert out[2] == J*a+G*b*b-D*A
        assert out[3] == 2*G*a*b+alpha*b**3
        assert out[4] == G*a*a+3*alpha*a*b*b
        assert abs(alpha-Q(2*G*G, J)) > 1
        tested += 1
    print("nonzero integer sample determinant", d, "parabola triples", tested)


def occupancy_and_spectrum():
    # Enumerate EVERY possible left end of a maximizing comb of integer-indexed rows,
    # including translates crossing the negative-real axis and nonintegral pitches.
    # Counts are exact rational comparisons. Fourier diagnostic alone uses doubles.
    for M, kappa, Z, w, D, H in [
        (75, 0, 27, Q(27), Q(54), 2),           # touching rows near the origin
        (121, 5, 34, Q(33), Q(71723, 3), 255),
        (135, -19, 48, Q(32), Q(10231, 2), 126),
        (151, 0, 15, Q(3, 2), Q(11, 3), 2),
        (256, 0, 64, Q(64), Q(2**18), 4096),  # critical shell
    ]:
        scores = [x**3+kappa*x for x in range(-M, M+1)]
        assert 2*w <= D  # if equality, assign unique roots, not duplicate rows
        # Sweep the center a, where each hit contributes a closed interval.
        events = []
        for i, y in enumerate(scores):
            for j in range(Z):
                events += [(y-D*j-w, 0, i), (y-D*j+w, 1, i)]
        active = Counter()
        best, at, starts = 0, None, 0
        for pos, end, i in sorted(events):
            if not end:
                active[i] += 1
                starts += 1
                if len(active) > best:
                    best, at = len(active), pos
            else:
                active[i] -= 1
                if not active[i]:
                    del active[i]
        assert not active and starts == len(scores)*Z
        witnesses = [i for i, y in enumerate(scores)
                     if any(abs(y-at-D*j) <= w for j in range(Z))]
        assert len(witnesses) == best
        # Regression only: this compares actual examples, not the unknown implied constant.
        R = max(2, float(Z*w)**(1/3), Z**(7/12), (M*Z)**(4/15), (M*Z**3)**(1/7))
        assert best <= 10*R
        A = scores[::7]
        def phase(v):
            return exp(2j*pi*float(v % 1))
        s = Q(7, 31)
        spectral = sum(abs(sum(phase(y*(s+Q(j)/D)) for y in A))**2
                       for j in range(1, H+1))
        def kernel(t):
            t %= 1
            return 2*H if not t else (sin(2*pi*H*float(t))/sin(pi*float(t)))**2/(2*H)
        rhs = sum(phase((y-z)*s)*kernel(Q(y-z)/D) for y in A for z in A)
        assert abs(rhs.imag) < 1e-6 * (1 + spectral)
        assert spectral <= 2*rhs.real + 1e-6 * (1 + spectral)
        print("M", M, "kappa", kappa, "Z", Z, "D", D, "w", w,
              "starts", starts, "peak/scale", best, round(R, 3),
              "spectral/Fejer majorant", round(spectral/(2*rhs.real), 5))


if __name__ == "__main__":
    determinant_terms()
    exact_coordinates()
    occupancy_and_spectrum()
