"""Finite algebra / incidence checks; no asymptotic inference."""
from itertools import combinations, product
from math import gcd


def check_triple(x, y, z, k):
    s = x + y + z
    d = (x + y) * (y + z) * (z + x)
    t = sum(a**3 + k*a for a in (x, y, z))
    e = 3*d - k*s
    assert s**3 == t + e
    a, b = 7, -23
    assert (a*s)**3 - a*a*(a*e-b) == a*a*(a*t+b)
    return s, t, d


def check_slots(positive, negative):
    assert sum(x**3 for x in positive) == sum(x**3 for x in negative)
    if len(set(positive + negative)) != 8 or sum(positive) == sum(negative):
        return False
    for power in (1, 2):
        plus = {a**power + b**power for a, b in combinations(positive, 2)}
        minus = {a**power + b**power for a, b in combinations(negative, 2)}
        if plus & minus:
            return False
    return True


def main():
    for k in (-8, -1, 0, 2, 11):
        for x, y, z in product(range(-4, 6), repeat=3):
            check_triple(x, y, z, k)
    fixed = [2, 4, 11, 20, 21]
    signed = {abs(a**3 + s*b**3 + t*c**3)
              for a, b, c in combinations(fixed, 3) for s, t in product((-1, 1), repeat=2)}
    assert not signed & {m**3 for m in range(27)}
    assert 709520373288000 % 19 == 13
    assert 13 not in {m**3 % 19 for m in range(19)}
    for q in (100, 1000, 6000):
        r = q//10
        x0, y0, z0 = 9*r**4, 3*r*q**3-9*r**4, q**4-9*r**3*q
        k1 = k2 = 0
        for i in range(r, 2*r+1):
            x, y, z = 9*i**4, 3*i*q**3-9*i**4, q**4-9*i**3*q
            assert check_triple(x,y,z,0)[1] == q**12
            k1 += check_slots((x0, y0, 9*z0, 10*z0), (12*z0, x, y, z))
            a,b,c = q**3+6*i**3, q**3-6*i**3, 6*i*i*q
            assert check_triple(a,b,-c,0)[1] == 2*q**9
            k2 += check_slots((2*q**3, 4*q**3, 21*q**3, c), (11*q**3, 20*q**3, a, b))
            for b1,b2 in ((9,27),(-4,19), (3,31)):
                if z != b1 and z != b2:
                    assert gcd(abs(z-b1), abs(z-b2)) <= abs(b1-b2)
        assert k1 >= r-10 and k2 >= r-10
    print("PASS: 5000 depressed/affine identities, both fixed-five true witness families, and fixed sign labels")


if __name__ == '__main__':
    main()
