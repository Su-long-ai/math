"""Exact finite checks for the six-direction discriminant formula.

Run from the repository root with Python 3 and SymPy. These examples
check the formula, not the general specialization or ramification proof.
"""

from itertools import combinations
from math import isqrt, prod

import sympy as sp


def rational_square(value):
    numerator, denominator = map(int, sp.Rational(value).as_numer_denom())
    return (
        numerator > 0
        and isqrt(numerator) ** 2 == numerator
        and isqrt(denominator) ** 2 == denominator
    )


def check(point):
    v2, v3 = sp.symbols("v2 v3")
    x1, x2, x3, x4 = point
    v4 = -(x1**2 + x2**2 * v2 + x3**2 * v3) / sp.Integer(x4**2)
    v = (sp.Integer(1), v2, v3, v4)
    q = sp.expand(sum(x * y**2 for x, y in zip(point, v)))
    f = sp.expand(sum(y**3 for y in v))

    # Check that v1=0 contains no solutions: the directions in this
    # projective line have either v2=1 or v2=0,v3=1.
    vinf = (0, 1, v3, -(x2**2 + x3**2 * v3) / sp.Integer(x4**2))
    qinf = sp.Poly(sum(x * y**2 for x, y in zip(point, vinf)), v3)
    finf = sp.Poly(sum(y**3 for y in vinf), v3)
    assert sp.gcd(qinf, finf).degree() == 0
    endpoint_v4 = -sp.Rational(x3**2, x4**2)
    assert x3 + x4 * endpoint_v4**2 != 0 or 1 + endpoint_v4**3 != 0

    # Project the affine intersection to v2. In these four examples the
    # resultant is squarefree of degree six and separates all directions.
    elimination = sp.Poly(sp.resultant(q, f, v3), v2).monic()
    assert elimination.degree() == 6
    assert sp.gcd(elimination, elimination.diff()).degree() == 0
    assert q.coeff(v3, 2) != 0 and f.coeff(v3, 3) != 0

    subset_product = prod(
        sum(x**3 for x in subset)
        for size in (2, 3)
        for subset in combinations(point, size)
    )
    disc = elimination.discriminant()
    assert rational_square(disc / -subset_product)
    print(f"{point}: squarefree degree 6; discriminant ratio is a rational square")


if __name__ == "__main__":
    for sample in (
        (1, 2, 3, 4),
        (3, 7, -11, -19),
        (2, 5, -7, -13),
        (1, -2, 3, -4),
    ):
        check(sample)
