"""Exact finite checks for the signed actual third-chord cofactor-score shear."""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import factorial


def chord_rows(A, k, q):
    edges = []
    scores = Counter()
    rows = defaultdict(Counter)
    for x, y in product(A, repeat=2):
        h = x - y
        c = x*x + x*y + y*y + k
        v = h*c
        assert v == (x**3 + k*x) - (y**3 + k*y)
        edges.append((h, c, v))
        scores[v] += 1
        rows[x % q, y % q][v, c] += 1
    mixed = Counter()
    for row in rows.values():
        for (v1, c1), a in row.items():
            for (v2, c2), b in row.items():
                mixed[v1 - v2, c1 - c2] += a*b
    return edges, scores, mixed


def transform_counts(A, k, q, synchronized=True):
    edges, scores, mixed = chord_rows(A, k, q)
    full, diagonal, direct = Counter(), Counter(), Counter()
    z_three = 0
    z_four = 0
    for (dv, dc), pairs in mixed.items():
        for h, c, v in edges:
            slope = h if synchronized else abs(h)
            tag = dv - slope*dc
            completions = pairs*scores[dv + v]
            if not completions:
                continue
            full[tag] += completions
            if not h:
                diagonal[tag] += completions
                continue
            assert tag % q == 0
            direct[tag] += completions
            if tag == 0:
                if dv + v:
                    z_four += completions
                else:
                    orientation = 1 if synchronized or h > 0 else -1
                    assert dc + orientation*c == 0 and c % q == 0
                    z_three += pairs
    assert direct == full - diagonal
    assert direct[0] == z_four + len(A)*z_three
    assert all(direct[t] == direct[-t] for t in direct)
    for p in (2, 3, 5, 7):
        if q % p and q > 0:
            assert sum(k for t, k in direct.items() if t and not t % (p*q)) == sum(
                k for t, k in direct.items() if t and not t % p
            )
    return direct


def residue_counts(counts, modulus):
    out = [0]*modulus
    for t, n in counts.items():
        out[t % modulus] += n
    return out


def atan_bounds(x, terms=16):
    lo = sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(terms))
    return lo, lo + x**(2*terms+1)/(2*terms+1)


def prime_mode_bounds(residues, numerator):
    # Machin's identity and alternating series; all interval arithmetic is rational.
    lo5, hi5 = atan_bounds(Fraction(1, 5))
    lo239, hi239 = atan_bounds(Fraction(1, 239))
    pi_lo, pi_hi = 16*lo5 - 4*hi239, 16*hi5 - 4*lo239
    midpoint = (pi_lo + pi_hi)/2
    modulus = len(residues)
    approx = Fraction(0)
    error = Fraction(0)
    for r, count in enumerate(residues):
        reduced = (numerator*r) % modulus
        reduced = min(reduced, modulus - reduced)
        coeff = Fraction(2*reduced, modulus)
        xx = coeff*midpoint
        assert 0 <= xx <= 4
        approx += count*sum((-1)**j*xx**(2*j)/factorial(2*j) for j in range(19))
        error += count*(xx**38/factorial(38) + coeff*(pi_hi - pi_lo)/2)
    return approx - error, approx + error


def main():
    for A, k in [([1, 2, 3, 4, 5], 0), ([1, 2, 4, 7, 8, 9], 10), ([2, 9, 17, 31, 58], -5)]:
        for q in (1, 2, 3):
            a = transform_counts(A, k, q, True)
            b = transform_counts(A, k, q, False)
            assert sum(a.values()) == sum(b.values())
    counts = residue_counts(transform_counts([2, 5, 6, 8], 11, 1), 12)
    assert counts == [416, 36, 96, 194, 104, 16, 384, 16, 104, 194, 96, 36]
    # At theta=5/12 the exact value is 24 - 20*sqrt(3).
    assert 24**2 < 20**2*3
    counts = residue_counts(transform_counts([5, 8, 15], 21, 1), 31)
    assert counts == [
        54, 7, 10, 14, 2, 12, 8, 3, 14, 16, 12, 16, 10, 10, 3, 16,
        16, 3, 10, 10, 16, 12, 16, 14, 3, 8, 12, 2, 14, 10, 7,
    ]
    lo, hi = prime_mode_bounds(counts, 9)
    assert Fraction(-164, 1000) < lo <= hi < Fraction(-163, 1000)
    print("signed shear, exact triangle/CRT checks, and prime sign counterexample: PASS")


if __name__ == "__main__":
    main()
