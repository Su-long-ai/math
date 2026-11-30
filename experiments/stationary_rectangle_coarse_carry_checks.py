"""A real 12-root, two-level stationary rectangle with nonzero coarse carry."""

from fractions import Fraction as Q
from itertools import chain
from math import gcd, lcm


def f(x):
    return x**3


def score(triple):
    z, u, v = triple
    return f(z) + f(u) - f(v)


def vp(x, p):
    x = Q(x)
    assert x
    def exponent(n):
        ans = 0
        while n % p == 0:
            n //= p
            ans += 1
        return ans
    return exponent(x.numerator) - exponent(x.denominator)


def main():
    p, q = 19, 101
    g = q**2
    a = (3078657021550599, 3700035502264388, 3700033025900231)
    b = (3078673194348612, 3239968955026464, 3239980327958148)
    c, d, e = b
    w = score(a)
    assert score(b) == w > 0

    t = Q(13115175020652366025025485234586425716, 10**40 + 3)
    direction = (g*t, Q(1), (c*c*g*t+d*d)/(e*e))
    v0, v1, v2 = direction
    assert c*c*v0+d*d*v1-e*e*v2 == 0
    quad = 3*(c*v0*v0+d*v1*v1-e*v2*v2)
    cubic = v0**3+v1**3-v2**3
    sigma = -quad/cubic
    assert vp(sigma, p) == vp(sigma, q) == 1
    b_alt = tuple(x+sigma*y for x, y in zip(b, direction))
    assert score(b_alt) == w
    scale = lcm(*(x.denominator for x in b_alt))
    rho = 1+p*g
    assert gcd(scale, p*q*rho) == 1

    def integral(triple, s):
        scaled = tuple(Q(s*x) for x in triple)
        assert all(x.denominator == 1 for x in scaled)
        return tuple(map(int, scaled))

    a1, b1 = integral(a, scale), integral(b, scale)
    a2, b2 = integral(a, scale*rho), integral(b_alt, scale*rho)
    roots = tuple(chain(a1, b1, a2, b2))
    assert len(set(roots)) == 12 and min(roots) > 0
    for A, B in ((a1, b1), (a2, b2)):
        x, u, v = A
        y, s, t0 = B
        assert score(A) == score(B)
        assert all(vp(x0-y0, q) == 2 for x0, y0 in ((x,y),(u,v),(s,t0)))
        assert all((x0-y0) % p == 0 for x0, y0 in ((x,v),(y,t0),(u,s)))
        assert len({x % p, y % p, u % p}) == 3
        assert len({x*x % q, u*u % q, s*s % q}) == 3
        assert all(i % q for i in (x, u, s))
        assert x+u+t0 != y+s+v
        assert x*x+u*u+t0*t0 != y*y+s*s+v*v

    diffs = tuple(x-y for x,y in zip(a1+b1, a2+b2))
    assert tuple(vp(d0, q) for d0 in diffs) == (2,2,2,2,1,1)
    assert gcd(*diffs) == p*q
    assert all(d0 % p == 0 for d0 in diffs)
    assert score(a1)-score(a2) == score(b1)-score(b2) != 0
    assert (score(a1)-score(a2))%(p*g) == 0

    def exact_div(x, d):
        assert x % d == 0
        return x//d

    def horizontal(T):
        return exact_div(T[1]-T[2],g)

    Z_A = exact_div(a1[0]-a2[0],g)
    Z_B = exact_div(b1[0]-b2[0],g)
    H_A = horizontal(a1)-horizontal(a2)
    H_B1, H_B2 = horizontal(b1), horizontal(b2)
    r, j, b0 = a1[0]%g, a1[1]%g, b1[1]%q
    d1, d2 = ((B[1]%g-b0)//q for B in (b1,b2))
    linear_A = 3*r*r*Z_A + 3*j*j*H_A
    linear_B = 3*r*r*Z_B + 3*b0*b0*(H_B1-H_B2)
    carry = q*6*b0*(d1*H_B1-d2*H_B2)
    assert (d1-d2)%q and carry%g
    assert (linear_A-linear_B-carry)%g == 0
    assert (exact_div(score(a1)-score(a2),g)-linear_A)%g == 0
    print("12 distinct true roots; two stationary levels; nonzero coarse carry; gcd=pq")


if __name__ == "__main__":
    main()
