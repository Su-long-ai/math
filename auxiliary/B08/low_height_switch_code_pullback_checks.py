#!/usr/bin/env python3
"""Exact finite-field regression for low-height switch hypersurfaces.

The identities are used in B08 checkpoint 13 to pull each fixed low-height
middle-edge ratio back to a bounded-degree hypersurface in B03's
(D1,Q1,D2,Q2) path code.  Standard library only.
"""
from itertools import product

PRIMES = (101, 103, 107, 127)


def inv(x, p):
    return pow(x % p, -1, p)


def P(x, kappa, p):
    return (x*x*x + kappa*x) % p


def alpha_coefficients(X, c, lam, kappa, p):
    """Coefficients of G_alpha(c,d) as a polynomial in d, high to low."""
    X, c, lam, kappa = (v % p for v in (X, c, lam, kappa))
    A = (X - lam*c) % p
    return (
        (lam**3 - 1) % p,
        (3*lam**2*A) % p,
        (3*lam*A*A + kappa*(lam-1)) % p,
        (A**3 + kappa*A - P(X,kappa,p) + P(c,kappa,p)) % p,
    )


def beta_coefficients(X, c, lam, kappa, p):
    """Coefficients of G_beta(c,d) as a polynomial in d, high to low."""
    X, c, lam, kappa = (v % p for v in (X, c, lam, kappa))
    B = ((X-c)*inv(lam,p)) % p
    return (
        0,
        (3*B) % p,
        (3*B*B) % p,
        (B**3 + kappa*B - P(X,kappa,p) + P(c,kappa,p)) % p,
    )


def evaluate(coeffs, d, p):
    a,b,c,e = coeffs
    return (((a*d+b)*d+c)*d+e) % p


def check_one(p, X, kappa):
    checked = 0
    for lam in range(1,p):
        for c in range(p):
            ac = alpha_coefficients(X,c,lam,kappa,p)
            bc = beta_coefficients(X,c,lam,kappa,p)

            alpha_exception = (
                pow(lam,3,p)==1
                and (kappa*(lam-1))%p==0
                and c==(X*inv(lam,p))%p
            )
            # G_alpha is identically zero in d exactly on the displayed
            # exceptional c-slice; otherwise its degree is at most 3.
            assert (all(v==0 for v in ac)) == alpha_exception

            beta_exception = (c==X%p)
            assert (all(v==0 for v in bc)) == beta_exception

            if not alpha_exception:
                roots=[d for d in range(p) if evaluate(ac,d,p)==0]
                assert len(roots)<=3
            if not beta_exception:
                roots=[d for d in range(p) if evaluate(bc,d,p)==0]
                assert len(roots)<=2

            # Verify the implication from an actual middle edge to G=0.
            for d in range(p):
                for Y in range(p):
                    if (P(X,kappa,p)-P(Y,kappa,p)-P(c,kappa,p)+P(d,kappa,p))%p:
                        continue
                    if c==d or Y==d:
                        continue
                    alpha=((X-Y)*inv(c-d,p))%p
                    beta=((X-c)*inv(Y-d,p))%p if Y!=d else None
                    if alpha==lam:
                        assert evaluate(ac,d,p)==0
                    if beta==lam:
                        assert evaluate(bc,d,p)==0
            checked += 1
    return checked


def main():
    total=0
    for p in PRIMES:
        for X,kappa in ((7,0),(11,3),(19,17)):
            total += check_one(p,X,kappa)
    print({
        "prime_fields":len(PRIMES),
        "anchor_kappa_cases":len(PRIMES)*3,
        "lambda_anchor_slices_checked":total,
        "alpha_exception":"lambda^3=1, kappa(lambda-1)=0, c=X/lambda",
        "beta_exception":"c=X (excluded by the two-unit chart)",
        "result":"PASS",
    })


if __name__=="__main__":
    main()
