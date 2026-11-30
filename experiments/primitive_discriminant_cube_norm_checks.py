"""Exact witnesses for the marked primitive quadratic-cube norm cut."""

from math import gcd, isqrt


def chord(x, y):
    h = x-y
    c = x*x+x*y+y*y
    return h, c, h*c


def prove_identity(x, y, d, e, a, b):
    h, c, v = chord(x, y)
    u = v+d
    assert gcd(c, d) == 1
    e_discriminant = 4*c**3-u*u
    assert e_discriminant > 0 and e_discriminant % e == 0
    y0 = isqrt(e_discriminant//e)
    assert e*y0*y0 == e_discriminant
    assert 4*c == a*a+e*b*b
    assert 4*u == a**3-3*e*a*b*b
    assert 4*y0 == abs(3*a*a*b-e*b**3)
    assert 4*d == a**3-h*a*a-e*(3*a+h)*b*b
    if 3*a+h:
        assert 4*(h**3+27*d) % (3*a+h) == 0
    else:
        assert d == -h**3//27 and h % 3 == 0
        assert 9*(e*b*b-3*(x+y)**2) == 8*h*h
    return h, e_discriminant


# A real eight-root witness on the e=1, relatively prime branch.
pairs = ((3, 41), (18, 49), (5, 40), (10, 28))
assert len({z for pair in pairs for z in pair}) == 8
e1, e2, s, e4 = [chord(*pair) for pair in pairs]
d = e1[2]-e2[2]
assert d == e4[2]-s[2] == 42923 and e2[0] != s[0]
H, e_square = prove_identity(*pairs[2], d, 1, 72, 46)
assert e_square == 23_874_576_196
U = d-H*(e1[1]-e2[1])
V = H*e1[0]
assert (U*U+V*V) > 0 and e4[2] != 0

# A genuine positive chord in the resonant e=2 branch.
H, e_square = prove_identity(11, 5, -8, 2, -2, 20)
assert H == 6 and e_square == 31_047_200
print("verified eight-root primitive square witness and exact resonance identity")
