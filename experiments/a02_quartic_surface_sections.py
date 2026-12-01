#!/usr/bin/env python3
"""Exact regressions for A02 quartic-resultant low-degree geometry.

No third-party packages are required.  These checks are not proofs; the proof
is in notes/a02-quartic-resultant-low-degree-geometry.md.
"""

from fractions import Fraction
from itertools import product


def F(t, h, q, R):
    return h**4 + 3*q**2 - 4*t*h - 12*R


def tangent_excess_12(t, h, q, H, Q):
    """12 * (surface height at (H,Q) - tangent plane at (h,q))."""
    Rt = Fraction(h**4 + 3*q**2 - 4*t*h, 12)
    RHQ = Fraction(H**4 + 3*Q**2 - 4*t*H, 12)
    tangent = Rt + Fraction(h**3 - t, 3) * (H-h) + Fraction(q, 2) * (Q-q)
    lhs = 12 * (RHQ - tangent)
    rhs = (H-h)**2 * (H**2 + 2*h*H + 3*h**2) + 3*(Q-q)**2
    assert lhs == rhs
    assert rhs >= 0
    if rhs == 0:
        assert (H, Q) == (h, q)


def discriminant_coeffs(t, u, v, w):
    """Coefficients h^0,...,h^4 of the q-discriminant for R=uh+vq+w."""
    return [
        144*(w+v*v),
        12*(4*t+12*u),
        0,
        0,
        -12,
    ]


def exceptional_plane(t, u, v, w):
    return 3*u == -t and w == -v*v


def check_exceptional_factor_identity(t, v, h, q):
    u = Fraction(-t, 3)
    w = -v*v
    lhs = h**4 + 3*q**2 - (4*t + 12*u)*h - 12*v*q - 12*w
    rhs = h**4 + 3*(q-2*v)**2
    assert lhs == rhs


def line_substitution_coeffs(t, h0, q0, R0, a, b, c):
    """Return coefficients in s^0,...,s^4 after substituting an affine line."""
    # (h0+as)^4
    out = [0]*5
    out[0] += h0**4
    out[1] += 4*h0**3*a
    out[2] += 6*h0*h0*a*a
    out[3] += 4*h0*a**3
    out[4] += a**4
    # 3(q0+bs)^2
    out[0] += 3*q0*q0
    out[1] += 6*q0*b
    out[2] += 3*b*b
    # -4t(h0+as)-12(R0+cs)
    out[0] += -4*t*h0 - 12*R0
    out[1] += -4*t*a - 12*c
    return out


def main():
    # Tangent/Bregman identity on a dense exact box.
    for t, h, q, H, Q in product(range(-3, 4), repeat=5):
        tangent_excess_12(t, h, q, H, Q)

    # Any contained affine line must have a=b=c=0 from top coefficients.
    # Random/exhaustive small search confirms no nonconstant example.
    for vals in product(range(-2, 3), repeat=7):
        t, h0, q0, R0, a, b, c = vals
        coeffs = line_substitution_coeffs(t, h0, q0, R0, a, b, c)
        if all(x == 0 for x in coeffs):
            assert a == b == c == 0

    # Nonvertical reducible-plane criterion and its exact factor identity.
    for t in range(-6, 7):
        for u in range(-3, 4):
            for v in range(-3, 4):
                for w in range(-9, 10):
                    coeffs = discriminant_coeffs(t, u, v, w)
                    assert coeffs[4] == -12 and coeffs[3] == coeffs[2] == 0
                    if exceptional_plane(t, u, v, w):
                        for h in range(-3, 4):
                            for q in range(-3, 4):
                                check_exceptional_factor_identity(t, Fraction(v), h, q)

    # Degree-four threshold is real: q=q0 gives a genuine h^4 term.
    for t in range(-3, 4):
        for q0 in range(-3, 4):
            values = [Fraction(h**4 - 4*t*h + 3*q0*q0, 12) for h in range(5)]
            # fourth forward difference of a monic quartic / 12 is 4! / 12 = 2
            for _ in range(4):
                values = [values[i+1]-values[i] for i in range(len(values)-1)]
            assert values == [2]

    print("A02 quartic-resultant low-degree regressions: PASS")


if __name__ == "__main__":
    main()
