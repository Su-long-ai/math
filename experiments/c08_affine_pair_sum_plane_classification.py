#!/usr/bin/env python3
"""Regression for the C08 affine pair-sum plane classification.

Checks the cleared coefficient system for all parameters over F_11 and
confirms that the retained-prime model has only the trivial affine solution.
Also confirms nontrivial cube-root slopes over F_7 in the pure-cube case.
"""

def coeffs(p, kappa, a, b, m, ell, d):
    return [
        -3*a*ell,
        -2*a*m - 3*b*ell + 2,
        -2*b*m,
        a**3 - a*m,
        3*a*a*b - b*m,
        3*a*b*b - 3*a*d + 2*a*kappa*m - 2*a*kappa,
        b**3 - 3*b*d + 2*b*kappa*m - 2*b*kappa,
    ]

def all_zero(p, vals):
    return all(v % p == 0 for v in vals)

def enumerate_solutions(p, kappa):
    out = []
    for a in range(1, p):
        for b in range(p):
            for m in range(p):
                for ell in range(p):
                    for d in range(p):
                        if all_zero(p, coeffs(p, kappa, a, b, m, ell, d)):
                            out.append((a,b,m,ell,d))
    return out

def main():
    # p=11 is in the retained class 11 mod 12.
    for kappa in range(11):
        sol = enumerate_solutions(11, kappa)
        assert sol == [(1,0,1,0,0)], (kappa, sol)

    # For p=7 (1 mod 3), the pure cube has nontrivial cube-root slopes.
    sol7 = enumerate_solutions(7, 0)
    expected = {(a,0,pow(a,-1,7),0,0)
                for a in range(1,7) if pow(a,3,7) == 1}
    assert set(sol7) == expected, sol7
    assert len(expected) == 3 and (1,0,1,0,0) in expected

    print("PASS: retained p=11 has only trivial affine pair-sum plane transport;")
    print("      pure cube over p=7 has the expected three cube-root slopes.")

if __name__ == "__main__":
    main()
