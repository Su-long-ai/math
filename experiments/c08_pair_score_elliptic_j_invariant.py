#!/usr/bin/env python3
"""Regression for the pair-score elliptic j-invariant and pure-cubic isotriviality.

For the depressed cubic pair-score row
    X^3+Y^3+kappa(X+Y)=Lambda
with Lambda != 0, put s=X+Y and d=X-Y.  The birational change
    x=1/s,  y=(sqrt(3)*?)-free scaled coordinate
gives the generalized Weierstrass invariants
    c4 = 16 kappa^2/Lambda^2
    Delta = -(16 kappa^3+27 Lambda^2)/Lambda^4
and hence
    j = -4096 kappa^6/(Lambda^2(16 kappa^3+27 Lambda^2)).

The script verifies the algebraic equal-j factorization and, for pure cubic,
the explicit F_p scaling isomorphism on primes p == 2 mod 3.
"""

from fractions import Fraction


def j_numden(kappa, lam):
    # Return exact rational j as Fraction for nonsingular nonzero row.
    if lam == 0 or 16*kappa**3 + 27*lam**2 == 0:
        raise ValueError("singular row")
    return Fraction(
        -4096*kappa**6,
        lam**2 * (16*kappa**3 + 27*lam**2),
    )


def equal_j_factor(k, a, b):
    # Denominator equality after cancelling the common nonzero numerator.
    lhs = a*a * (16*k**3 + 27*a*a)
    rhs = b*b * (16*k**3 + 27*b*b)
    factored = (a*a-b*b) * (16*k**3 + 27*(a*a+b*b))
    assert lhs-rhs == factored
    return factored


def cube_root_mod(a, p):
    # p == 2 mod 3: cube is a permutation.
    e = pow(3, -1, p-1)
    r = pow(a % p, e, p)
    assert pow(r, 3, p) == a % p
    return r


def verify_pure_scaling(p, lam, mu):
    assert p % 3 == 2
    assert lam % p and mu % p
    rho = cube_root_mod(mu * pow(lam, -1, p), p)
    # Check on every point of the first Fermat row.
    count = 0
    for x in range(p):
        for y in range(p):
            if (x**3 + y**3 - lam) % p:
                continue
            X = rho*x % p
            Y = rho*y % p
            assert (X**3 + Y**3 - mu) % p == 0
            count += 1
    assert count > 0
    return rho, count


def main():
    # Nonpure exact j formula / equal-j factorization controls.
    k = 5
    vals = [a for a in range(1, 30) if 16*k**3 + 27*a*a != 0]
    for a in vals:
        for b in vals:
            eq = j_numden(k,a) == j_numden(k,b)
            factor_zero = equal_j_factor(k,a,b) == 0
            assert eq == factor_zero

    # Pure cubic: j=0 for every nonzero row, and over p == 2 mod 3
    # every nonzero row is F_p-isomorphic by uniform scaling.
    for p,lam,mu in [(11,1,5),(23,2,17),(59,7,31)]:
        rho,count = verify_pure_scaling(p,lam,mu)
        print("pure_scaling", p, lam, mu, rho, count)

    print("pair_score_elliptic_j_invariant=PASS")


if __name__ == "__main__":
    main()
