"""Exact arithmetic regression for a real, open four-exclusive pair.

The holdout uses the split-quadric construction with fixed parameters and
does not test the asymptotic mass, the rich-fibre hypothesis, or its trims.
"""
from fractions import Fraction
from itertools import combinations
from math import gcd, isqrt, prod


def check():
    blocks = (
        (243483087, 1599900428, 484218236, 1587148863),
        (483771116, 1586816223, 242511567, 1600064372),
    )
    p = 19
    primes = ((41, 61), (37, 223))
    scores, h, resultants = [], [], []
    for i, (a, b, c, e) in enumerate(blocks):
        t, u, v, w = a - c, a - e, b - c, b - e
        R, H = prod((t, u, v, w)), a + b - c - e
        d = a**3 + b**3 - c**3 - e**3
        Q = a * a + b * b - c * c - e * e
        q, s = primes[i]
        assert p not in primes[0] + primes[1] and all(x % p for x in (a, b, c, e))
        assert t % p == w % p == u % q == v % s == 0
        assert gcd(H * d, q * s) == 1
        assert 3 * (Q * Q - 4 * R) == 4 * H * d - H**4
        upper, lower = Fraction(Q + H * H, 2 * H), Fraction(Q - H * H, 2 * H)
        assert upper**3 - lower**3 == d + Fraction(3 * R, H)
        assert upper - b == Fraction(t * u, H)
        assert upper - a == Fraction(w * v, H)
        assert c - lower == Fraction(w * u, H)
        assert e - lower == Fraction(t * v, H)
        for prime, actual_pair in ((q, (b, c)), (s, (a, e))):
            assert tuple((y.numerator * pow(y.denominator, -1, prime)) % prime
                         for y in (upper, lower)) == tuple(x % prime for x in actual_pair)
        scores.append(d)
        h.append(H)
        resultants.append(R)
    assert scores[0] == scores[1] != 0
    assert len(set(primes[0] + primes[1])) == 4
    assert gcd(resultants[0], prod(primes[1])) == gcd(resultants[1], prod(primes[0])) == 1
    # The first native q has depth >=2 before shifting; the certificate repairs it.
    assert resultants[0] % (primes[0][0] ** 2) == 0

    length = 20
    b = [prod(ps) * H for ps, H in zip(primes, h)]
    delta = resultants[0] * b[1] - resultants[1] * b[0]
    assert delta
    A = [(resultants[0] + j * b[0], resultants[1] + j * b[1])
         for j in range(1, length + 1)]
    assert all(x > 0 and y > 0 for x, y in A)
    min_product = min(x * y for x, y in A)
    # Integer version of the curvature-times-cube-of-length estimate.
    assert delta**2 * length**3 < 4 * min_product * isqrt(min_product)
    # For this fixture the observed ratio classes are even all different.
    for left, right in combinations(A, 2):
        whole = prod(left + right)
        assert isqrt(whole) ** 2 != whole
    admissible = [
        j for j, values in enumerate(A, 1)
        if all(all(x % r == 0 and x % (r*r) != 0 for r in primes[i])
               and gcd(x, prod(primes[1-i])) == 1
               for i, x in enumerate(values))
    ]
    assert len(admissible) >= length - 8
    assert all(A[j-1][0] % (41**2) for j in admissible)
    print(f"Verified a real q^2 depth repair and all {len(A)} shift classes; "
          f"{len(admissible)} shifts carry all four exact native parities.")


if __name__ == "__main__":
    check()
