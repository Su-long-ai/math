"""Exact integer checks for anchored-deep-third-length-and-sharp-fibre.md."""

from math import gcd, prod


X, Y, Z = 3078657, 3700033, 3239964
A, B, C, D = 243, 1600, 1587, 484


def roots(s, u):
    return X*s, Y*s + A*u, Z*s + B*u, Y*s, X*s + C*u, Z*s + D*u


def phi(q, x, y, a, lam, c_digit, d, k):
    f = lambda t: t**3 + k*t
    numerator = f(y) - f(a)
    assert numerator % q**2 == 0
    return (q**4*c_digit**3 + 3*x*q**2*c_digit**2
            + (3*x*x + k)*c_digit - 3*lam*d*d - 3*q**2*lam*lam*d
            + numerator//q**2 - q**4*lam**3 - k*lam)


def main():
    assert A*Y*Y - C*X*X + (B-D)*Z*Z == 0
    assert A*A*Y - C*C*X + (B*B-D*D)*Z == 0
    assert A**3+B**3 == C**3+D**3 == 4110348907
    assert A+B-C-D == -228
    assert 2*(A*Y-C*X+(B-D)*Z) == -741841632
    assert A*A+B*B-C*C-D*D == -133776

    s = 1_000_000_007
    qs = (101, 103, 107)
    which = prod((6, 19, A, B, C, D, B-D, X, Y, Z,
                  X*X-Y*Y, X*X-Z*Z, Y*Y-Z*Z))
    assert all(gcd(q, which) == gcd(q, s) == 1 for q in qs)
    all_nonanchors = set()
    for q in qs:
        u = next(q*q*t for t in range((s+100*q*q-1)//(100*q*q),
                                       s//(50*q*q)+1)
                 if (q*q*t-9*s) % 19 == 0 and t % q != 0)
        x, a, b, y, c, d = roots(s, u)
        assert len({x, a, b, y, c, d}) == 6
        assert all(t > 0 for t in (x, a, b, y, c, d))
        assert not all_nonanchors.intersection((a, b, c, d))
        all_nonanchors.update((a, b, c, d))
        assert x**3+a**3+b**3 == y**3+c**3+d**3
        assert x+a+b-y-c-d == -228*u
        assert x*x+a*a+b*b-y*y-c*c-d*d == -741841632*s*u-133776*u*u
        assert (x-y) % 19 == (a-d) % 19 == (b-c) % 19 == 0
        assert len({x % 19, a % 19, b % 19}) == 3
        assert (x**3-y**3) % q != 0
        assert len({3*t*t % q for t in (x, y, d)}) == 3
        for left, right in ((x, c), (a, y), (b, d)):
            for gap in (left-right, left**3-right**3):
                assert gap % q**2 == 0 and gap % q**3 != 0

        for k in (-14, 0, 19):
            f = lambda t: t**3 + k*t
            lam = (b-d)//q**2
            c_digit = (c-x)//q**2
            assert gcd(q**4, 3*lam) == 1
            assert q*q*phi(q, x, y, a, lam, c_digit, d, k) == (
                f(c) - f(a) + f(y) - f(x) - f(b) + f(d))
    print("exact cubic identities, two-anchor fixture, and curve expansion checked")


if __name__ == "__main__":
    main()
