#!/usr/bin/env python3
"""Symbolic/numeric checks for the crossed affine-line exceptional slope."""

from fractions import Fraction


def line_block(a, b, r, crossed):
    X1 = a*r + b*b
    X2 = b*r - a*a
    X3 = a*r - b*b
    X4 = b*r + a*a

    if crossed:
        # +--+ = X1 - X4 - X3 + X2
        return X1, X4, X3, X2
    # Parallel pairing used in A08.10.
    return X1, X3, X4, X2


def cube_level(B):
    x, y, z, w = B
    return x**3-y**3-z**3+w**3


for a, b in ((1, 47), (2, 7), (3, 11), (5, 8)):
    for r in (20, 37, 91):
        P = line_block(a, b, r, False)
        C = line_block(a, b, r, True)
        target = 2*(b**6-a**6)
        assert cube_level(P) == target
        assert cube_level(C) == target

        x,y,z,w = P
        assert (x-y, z-w) == (2*b*b, 2*a*a)

        x,y,z,w = C
        j = x-y
        jp = z-w
        assert j-jp == 2*(b*b-a*a)
        assert j+jp == 2*(a-b)*r
        assert (x+y)-(z+w) == 2*(a*a+b*b)


# Concrete first-prime instance from A08.10.
p = 103
a = 1
b = 47
assert pow(b, 6, p) == pow(a, 6, p)
assert (b*b-a*a) % p != 0

num = (a*a+b*b) % p
den = (b*b-a*a) % p
mu = num * pow(den, -1, p) % p

assert mu == 72
assert (1+3*mu*mu) % p == 0

# Exact algebra behind the finite-field identity:
# with u=b^2/a^2, (u-1)^2+3(u+1)^2 = 4(u^2+u+1).
for u in range(-20, 21):
    assert (u-1)**2 + 3*(u+1)**2 == 4*(u*u+u+1)

print("PASS")
print("p,b,mu:", p, b, mu)
print("crossed gap pair at r=50:", end=" ")
x,y,z,w = line_block(a,b,50,True)
print((x-y,z-w))
