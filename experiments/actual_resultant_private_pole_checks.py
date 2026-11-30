"""Exact real resultants at the two private genuine ordinary poles."""
from math import gcd
from sympy import factorint

blocks = ((9, 402, 317, 249), (13, 261, 46, 23))
d = blocks[0][0]**3 + blocks[0][1]**3 - blocks[0][2]**3 - blocks[0][3]**3
h = [a+b-c-e for a,b,c,e in blocks]
resultants = [(a-c)*(a-e)*(b-c)*(b-e) for a,b,c,e in blocks]
assert len(set(resultants)) == 2
assert d == 17672275 and h == [-155, 205]
for i,(a,b,c,e) in enumerate(blocks):
    assert a**3+b**3-c**3-e**3 == d
    eligible = [p for p in factorint(abs(h[i])) if gcd(p,6*d*h[1-i]) == 1]
    assert eligible == [[31], [41]][i]
    for ell in eligible:
        assert (a+b-c-e) % ell == 0 and (a+b) % ell != 0
        square_root = d*pow(3*(a+b), -1, ell) % ell
        assert square_root and (square_root* square_root-resultants[i]) % ell == 0
        for z in range(-ell,ell+1):
            H = h[i]
            a_value = 3*H*z*z-3*H*H*z+H**3-d
            b_value = d*d+H*(H*(H*H+3*z*z)*(H*H+3*H*z+3*z*z)
                                -d*(2*H*H+3*H*z-3*z*z))
            assert (a_value+d) % ell == (b_value-d*d) % ell == 0
print('31 and 41 are actual private pole primes with unit resultant roots.')
