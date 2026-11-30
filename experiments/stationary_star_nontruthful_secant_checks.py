"""Exact check of a repeated real hub and three nontruthful third secants."""

from fractions import Fraction
from functools import reduce
from math import gcd, lcm


def main():
    p, q = 19, 101
    h = q * q
    x, a, y = 3078657021550599, 3700035502264388, 3700033025900231
    c, d, b = 3078673194348612, 3239968955026464, 3239980327958148
    score = x**3 + a**3 - y**3
    assert score == c**3 + d**3 - b**3 and score > 0

    slope = Fraction(
        2541970107327820930604414522682660733077441,
        p * (10**40 + 3),
    )
    v = (slope, 1, (c*c*slope + d*d) / (b*b))
    assert c*c*v[0] + d*d*v[1] - b*b*v[2] == 0
    quad = 3 * (c*v[0]**2 + d*v[1]**2 - b*v[2]**2)
    cubic = v[0]**3 + v[1]**3 - v[2]**3
    sigma = -quad / cubic
    cp, dp, bp = (base + sigma*step for base, step in zip((c, d, b), v))
    assert cp**3 + dp**3 - bp**3 == score
    scale = lcm(cp.denominator, dp.denominator, bp.denominator)
    assert gcd(scale, p*q) == 1
    values = tuple(Fraction(scale*t) for t in (x, a, y, c, d, b, cp, dp, bp))
    assert all(t.denominator == 1 for t in values)
    x, a, y, c, d, b, cp, dp, bp = map(int, values)
    assert len({x, a, y, c, d, b, cp, dp, bp}) == 9

    patterns = [
        ((x, a, b), (c, y, d), ((x, y), (a, d), (b, c))),
        ((x, a, bp), (cp, y, dp), ((x, y), (a, dp), (bp, cp))),
        ((b, cp, dp), (d, c, bp), ((b, c), (cp, bp), (dp, d))),
    ]
    for positive, negative, own in patterns:
        assert len(set(positive + negative)) == 6 and min(positive + negative) > 0
        assert sum(t**3 for t in positive) == sum(t**3 for t in negative)
        assert sum(positive) != sum(negative)
        assert sum(t*t for t in positive) != sum(t*t for t in negative)
        assert all(x0 % p and (x0-y0) % p == 0 for x0, y0 in own)
        assert len({x0 % p for x0, _ in own}) == 3
        assert len({t*t % q for t in positive}) == 3 and all(t % q for t in positive)
        diffs = tuple(y0-x0 for x0, y0 in zip(positive, negative))
        assert all(g % h == 0 and g % (h*q) for g in diffs)
        g = reduce(gcd, diffs, 0)
        primitive = tuple(d0//g for d0 in diffs)
        cubic = sum(t**3 for t in primitive)
        quad = 3*sum(t*v0*v0 for t, v0 in zip(positive, primitive))
        third = Fraction(-quad, cubic) - g
        assert third.numerator % q and third.denominator % q
    print("three regular matched hexagons with nontruthful third secants: PASS")


if __name__ == "__main__":
    main()
