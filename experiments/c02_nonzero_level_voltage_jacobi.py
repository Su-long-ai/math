#!/usr/bin/env python3
"""Regression for the nonzero-level C02 voltage/Jacobi extension.

Checks:
1. lambda_q(alpha) equals the c-coordinate rational formula.
2. phase-zero ratio fibres have size <= 2.
3. the multiplicative-convolution Mellin eigenvalues stay at O(sqrt(p))
   on small primes for sampled/all q, chi, eta, xi.
4. the exact double-Plancherel identity holds for deterministic complex
   gap vectors.

Finite regression only; the proof is in
checkpoints/c02-nonzero-level-voltage-jacobi-extension.md.
"""

import cmath
import math
from collections import Counter


def prime_factors(n):
    out = []
    d = 2
    while d*d <= n:
        if n % d == 0:
            out.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        out.append(n)
    return out


def primitive_root(p):
    fs = prime_factors(p-1)
    for g in range(2, p):
        if all(pow(g, (p-1)//q, p) != 1 for q in fs):
            return g
    raise AssertionError("no primitive root")


def logs_table(p):
    g = primitive_root(p)
    logs = [None]*p
    x = 1
    for k in range(p-1):
        logs[x] = k
        x = x*g % p
    return logs


def char_values(p, k, logs):
    vals = [0j]*p
    for x in range(1, p):
        vals[x] = cmath.exp(2j*math.pi*k*logs[x]/(p-1))
    return vals


def lam_alpha(alpha, q, p):
    return ((1-q)*alpha - pow(alpha, -1, p)) % p


def c_of_alpha(alpha, p):
    assert alpha % p != 1
    return pow((alpha-1) % p, -1, p)


def lam_c(c, q, p):
    den = c*(c+1) % p
    assert den
    num = (-q*c*c + 2*(1-q)*c + (1-q)) % p
    return num * pow(den, -1, p) % p


def check_dictionary_and_zero_fibres(p):
    for q in range(p):
        zeros = []
        for alpha in range(1, p):
            if alpha == 1:
                continue
            c = c_of_alpha(alpha, p)
            assert lam_alpha(alpha, q, p) == lam_c(c, q, p)
            if lam_alpha(alpha, q, p) == 0:
                zeros.append(alpha)
        assert len(zeros) <= 2
        if q == 1:
            assert not zeros


def mellin_eigenvalue(p, q, chi, eta, xi):
    total = 0j
    for alpha in range(1, p):
        if alpha == 1:
            continue
        lam = lam_alpha(alpha, q, p)
        c = c_of_alpha(alpha, p)
        total += (
            chi[lam]
            * eta[alpha].conjugate()
            * cmath.exp(2j*math.pi*xi*c/p)
        )
    return total


def check_mellin_bounds(p):
    logs = logs_table(p)
    chars = [char_values(p,k,logs) for k in range(p-1)]
    # p=17,23 are small enough to check all q, all nontrivial chi,
    # all eta, all xi. The proven asymptotic constant is a fixed O(1);
    # finite checks use a generous 6*sqrt(p) envelope.
    worst = 0.0
    for q in range(p):
        for k in range(1, p-1):
            chi = chars[k]
            for ell in range(p-1):
                eta = chars[ell]
                for xi in range(p):
                    v = mellin_eigenvalue(p,q,chi,eta,xi)
                    worst = max(worst, abs(v)/math.sqrt(p))
                    assert abs(v) <= 6*math.sqrt(p) + 1e-8
    return worst


def deterministic_vectors(p):
    a = [0j]*p
    b = [0j]*p
    for x in range(1,p):
        # deliberately nonuniform complex weights
        if (3*x+1) % 5:
            a[x] = complex((x*x+2*x+3) % 7 - 3, (2*x+1) % 5 - 2)
        if (5*x+2) % 7:
            b[x] = complex((3*x+4) % 11 - 5, (x*x+1) % 7 - 3)
    return a,b


def corr(a,b,p,alpha):
    return sum(a[alpha*r % p]*b[r].conjugate() for r in range(1,p))


def B_value(a,b,p,q,chi,xi):
    total = 0j
    for alpha in range(1,p):
        if alpha == 1:
            continue
        total += (
            corr(a,b,p,alpha)
            * chi[lam_alpha(alpha,q,p)]
            * cmath.exp(2j*math.pi*xi*c_of_alpha(alpha,p)/p)
        )
    return total


def check_double_plancherel(p):
    logs = logs_table(p)
    chars = [char_values(p,k,logs) for k in range(p-1)]
    a,b = deterministic_vectors(p)
    C2 = {alpha: abs(corr(a,b,p,alpha))**2 for alpha in range(1,p)}
    for q in (0,1,2,p-1):
        lhs = 0.0
        for chi in chars:
            for xi in range(p):
                lhs += abs(B_value(a,b,p,q,chi,xi))**2

        rhs = p*(p-1)*sum(
            C2[alpha]
            for alpha in range(1,p)
            if alpha != 1 and lam_alpha(alpha,q,p) != 0
        )
        scale = max(1.0, abs(rhs))
        assert abs(lhs-rhs) <= 2e-8*scale, (p,q,lhs,rhs)


def main():
    for p in (17,23,29,43):
        check_dictionary_and_zero_fibres(p)
    reports = []
    for p in (17,23):
        reports.append((p, check_mellin_bounds(p)))
    for p in (17,23,29):
        check_double_plancherel(p)
    print("C02 nonzero-level voltage/Jacobi regression: PASS")
    print("worst sampled |eigenvalue|/sqrt(p):", reports)


if __name__ == "__main__":
    main()
