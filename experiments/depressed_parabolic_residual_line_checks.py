"""Finite checks for the matched-line cube part and sparse form."""
from fractions import Fraction
from math import gcd
from itertools import combinations


def check_matched_lines() -> None:
    for p, r in combinations((5, 7, 11, 13, 17), 2):
        a = (r**3 - p**3) // 2
        b = (r**3 + p**3) // 2
        assert gcd(a, b) == 1 and b**2 - a**2 == (p * r)**3
        t = Fraction(4, p * r)
        h, j = b*b*t, -a*a*t
        for k in (-11, 0, 7):
            d = (h**3 + j**3) / 4 + k * (h + j)
            assert d.denominator == 1 and gcd(d.numerator, p * r) == 1
            assert 4*d == (b*b-a*a)*t*((b**4+a*a*b*b+a**4)*t*t+4*k)
            for w in (Fraction(-4, 3), 0, 7):
                z = (h/2+a*w, j/2+b*w, h/2-a*w, j/2-b*w)
                assert sum(x**3 + k*x for x in z) == d


def check_sparse_scale() -> None:
    for k in (-3, 0, 4):
        for U in range(-8, 9):
            for W in range(-8, 9):
                D = 12
                u, v = Fraction(U, D), Fraction(W, D)
                score = u**3 + v**3 + k*(u+v)
                assert D**3 * score == (U+W)*(U*U-U*W+W*W+k*D*D)
                for x in range(-2, 3):
                    assert sum(z**3+k*z for z in (x,-x,u,v)) == score


if __name__ == "__main__":
    check_matched_lines()
    check_sparse_scale()
    print("Verified exact matched cube-factor directions and sparse-line divisor normalization.")
