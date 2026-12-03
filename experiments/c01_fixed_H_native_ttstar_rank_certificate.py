#!/usr/bin/env python3
"""Exact standard-library certificate for the two fixed-H native TT* Jacobian witnesses.

The two degree-13 numerator polynomials N1,N2 and degree-8 denominator
polynomials D1,D2 are the exact symbolic outputs recorded in
checkpoints/c01-fixed-H-native-ttstar-generic-s4.md.

This regression checks that the primitive gcd of (N1*D1) and (N2*D2)
over Q[kappa] is 1, so the two witnesses have no common algebraic bad
parameter.
"""

from fractions import Fraction
from math import gcd
from functools import reduce


# Coefficients are descending powers.
N1 = [
84276412416000,
31279058925649920,
4494735062277488640,
352565724258467020800,
17242201516401323016192,
559946081119733483151360,
12427218531138723353536000,
189568703925589220871501952,
1955976491605433261618829408,
13028190384249046766479625172,
49992794954680619228974412751,
73925956837735602155050811310,
-109319948289561553998340449024,
-335995613454786704174261600640,
]

N2 = [
5267275776000,
1289909714042880,
104200387029688320,
3224695658095890432,
13217718425459816448,
-1404708695415800602944,
-28353657012720042438464,
-61710359902112431030208,
3609594957112188864513364,
40421524263938944922779984,
120894496983352796025136587,
-351575321412424627487065599,
-2347817958326902323883275459,
-2383063303536059150047290165,
]


def trim(p):
    p = list(p)
    while p and p[0] == 0:
        p.pop(0)
    return p or [Fraction(0)]


def mul(p, q):
    p = [Fraction(x) for x in p]
    q = [Fraction(x) for x in q]
    out = [Fraction(0)] * (len(p) + len(q) - 1)
    for i, a in enumerate(p):
        for j, b in enumerate(q):
            out[i + j] += a * b
    return trim(out)


def divmod_poly(a, b):
    a = trim([Fraction(x) for x in a])
    b = trim([Fraction(x) for x in b])
    if b == [0]:
        raise ZeroDivisionError
    if len(a) < len(b):
        return [Fraction(0)], a
    q = [Fraction(0)] * (len(a) - len(b) + 1)
    r = a[:]
    while r != [0] and len(r) >= len(b):
        coeff = r[0] / b[0]
        shift = len(r) - len(b)
        q[len(q) - shift - 1] = coeff
        sub = [coeff * x for x in b] + [Fraction(0)] * shift
        r = trim([x - y for x, y in zip(r, sub)])
    return trim(q), trim(r)


def monic(p):
    p = trim([Fraction(x) for x in p])
    if p == [0]:
        return p
    lead = p[0]
    return [x / lead for x in p]


def gcd_poly(a, b):
    a, b = trim(a), trim(b)
    while b != [0]:
        _, r = divmod_poly(a, b)
        a, b = b, r
    return monic(a)


def lin(a, b):
    return [Fraction(a), Fraction(b)]


# D1 = constant*(k+12)(3k+4)(4k+87)(4k+123)
#       *(20k+371)(20k+679)(2392k+33531)(2648k+42171)
D1 = [Fraction(1)]
for f in [
    lin(1, 12), lin(3, 4), lin(4, 87), lin(4, 123),
    lin(20, 371), lin(20, 679),
    lin(2392, 33531), lin(2648, 42171),
]:
    D1 = mul(D1, f)

# D2 = constant*(2264k+45843)(2776k+58515)
#       *(4k^2-833)(20k^2-3589)(3k^2-26k+675)
D2 = [Fraction(1)]
for f in [
    lin(2264, 45843), lin(2776, 58515),
    [Fraction(4), 0, -833],
    [Fraction(20), 0, -3589],
    [Fraction(3), -26, 675],
]:
    D2 = mul(D2, f)

B1 = mul(N1, D1)
B2 = mul(N2, D2)
g = gcd_poly(B1, B2)

assert len(N1) == 14
assert len(N2) == 14
assert len(D1) == 9
assert len(D2) == 9
assert g == [Fraction(1)]

print("deg N1=13, deg D1=8: PASS")
print("deg N2=13, deg D2=8: PASS")
print("primitive gcd((N1 D1),(N2 D2)) = 1: PASS")
print("fixed-H native TT* universal rank witness certificate: PASS")
