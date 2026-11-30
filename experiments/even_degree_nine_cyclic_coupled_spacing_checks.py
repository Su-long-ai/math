"""Exact local coupling and native quadratic checks for cyclic charts."""

from fractions import Fraction
from math import ceil, lcm

from even_degree_nine_cyclic_high_shape_checks import shape, vp


def check_tradeoff():
    # The tests require integral s and t^2, not that t^2 is an actual square.
    # This isolates precisely the valuation information used in the inequality.
    for m, d in ((1, 1), (7, 4), (5, 1), (-7, 5), (342, 1),
                 (25, 6), (19, 12), (-169, 8), (24, 5), (652, 327)):
        D, N, a, mu, lam, b = shape(m, d)
        for u in (Fraction(2, 3), Fraction(-3, 49), Fraction(19, 75),
                  Fraction(3, 125), Fraction(7, 169)):
            s0 = 4*lam*(u**3-mu)
            z0 = u*(s0+1)
            t0 = -(s0-a)**2*(s0-b)/(3*lam)
            c = lcm(s0.denominator, z0.denominator,
                    t0.denominator, mu.denominator)
            s, t2 = c*s0, c*c*t0
            assert s.denominator == t2.denominator == 1
            for p in (5, 7, 11, 13, 17, 19, 23, 31):
                f = vp(c, p)
                eD, eN = vp(D,p), vp(N,p)
                assert not (eD and eN)
                w = vp(3*lam*c,p)
                if eD:
                    pitch = ceil(min(f, Fraction(eD+f, 3)))
                    assert s == 0 or vp(s,p) >= pitch
                elif eN:
                    pitch = ceil(Fraction(2*eN+f,3))
                    assert s == c*a or vp(s-c*a,p) >= pitch
                else:
                    pitch = max(0,ceil(Fraction(w,3)))
                    assert s == 0 or vp(s,p) >= pitch
                assert 9*vp(u.denominator,p) <= 6*pitch+eD+2*eN


def check_native_ratios():
    for q in (7, 11, 31):
        for c in (Fraction(2, 1), Fraction(2, q**2)):
            s, sp = 4, 4+q**2
            z, zp = 1, 1+2*q**2
            u, up = z/(s+c), zp/(sp+c)
            assert vp(u, q) >= 0 and vp(up, q) >= 0
            assert vp(up-u, q) >= 2

        # Same class for the shifted/normalized s implies the q-scaled u
        # residues agree even when c is a unit and actual u has q-poles.
        j, c = 2, 1
        U, Up = 2, 2+q**2
        s, sp = -c+q**j*U, -c+q**j*Up
        u, up = Fraction(z, s+c), Fraction(zp, sp+c)
        assert vp(u,q) == vp(up,q) == -j
        assert vp(sp-s,q) >= j+2
        assert vp(q**j*(up-u),q) >= 2


def check_native_quadratic():
    q = 11
    sigma, E, B, u, j = 2, 1, 1, 3, 1
    up = u + Fraction(j*q*q,E)
    sd = sigma*(up**3-u**3)
    k = sd / (B*q*q)
    assert k.denominator == 1
    poly = lambda X: sigma*Fraction(j,E)*(3*u*u
             + Fraction(3*u*j,E)*X + Fraction(j*j,E*E)*X*X) - k*B
    assert poly(q*q) == 0 and poly(q*q+1) != 0
    assert poly(2)-2*poly(1)+poly(0) != 0


if __name__ == '__main__':
    check_tradeoff()
    check_native_ratios()
    check_native_quadratic()
    print('cyclic coupled spacing and all-native recovery checks: PASS')
