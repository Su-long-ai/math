"""Two true six-distinct pure-cube holdouts to the unweighted score-support claim."""

from fractions import Fraction
from sympy import resultant, symbols

V = symbols("V")


def vd(x, prime):
    value = Fraction(x)
    assert value
    if value.denominator != 1:
        return vd(value.numerator, prime) - vd(value.denominator, prime)
    answer = 0
    n = abs(value.numerator)
    while n % prime == 0:
        n //= prime
        answer += 1
    return answer


def setup(p, q):
    assert all(x > 0 for x in p + q)
    assert len(set(p + q)) == 6
    assert sum(x**3 for x in p) == sum(x**3 for x in q)
    u, v, w = (b - a for a, b in zip(p, q))
    a0 = u**3 + V**3
    b0 = 3 * (p[0] * u**2 + p[1] * V**2)
    c0 = 3 * (p[0] ** 2 * u + p[1] ** 2 * V)
    g = a0 + b0 + c0
    assert g.as_poly(V).is_irreducible
    a = int(a0.subs(V, v)) + w**3
    b = int(b0.subs(V, v)) + 3 * p[2] * w**2
    d = 3 * p[2] ** 2 + 3 * p[2] * w + w**2
    gv = int(g.subs(V, v))
    assert gv == -w * d != 0
    r = -1 - Fraction(b, a)
    k = Fraction(w, d) * (3 * p[2] + (1 + r) * w)
    return a0, c0, g, gv, a, w, r, k


def residues(g, polynomials, prime):
    return tuple(int(resultant(g, polynomial, V)) % prime for polynomial in polynomials)


a0, c0, g, gv, a, w, r, k = setup((1, 2, 10), (4, 6, 9))
assert (r, k) == (Fraction(-27, 10), Fraction(-317, 2710))
assert (10 * r + 2737) * k + 317 == 0
prime = 271
assert w % prime and 317 % prime
assert (vd(gv, prime), vd(r, prime), vd(k, prime)) == (1, 0, -1)
assert residues(g, [a0, c0**2 - c0*a0 + a0**2, 10*c0 + 2737*a0], prime) == (60, 130, 213)

a0, c0, g, gv, a, w, r, k = setup((4, 14, 48), (15, 42, 33))
assert (r, k) == (Fraction(-344, 79), Fraction(-3655, 6241))
assert k - 991 * r**2 + 18791 == 0
prime = 79
assert w % prime
assert (vd(gv, prime), vd(a, prime), vd(r, prime), vd(k, prime)) == (1, 1, -1, -2)
assert residues(g, [a0, c0**2 - c0*a0 + a0**2, 991*c0**2 - 18791*a0**2], prime) == (51, 26, 6)
print("two actual six-root pure-cube conics realize the residual K-pole types")
