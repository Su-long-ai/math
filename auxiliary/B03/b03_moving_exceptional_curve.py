#!/usr/bin/env python3
"""Exact finite-field and integer-root regressions for B03.

This is a regression harness, not an asymptotic proof. It uses only the
Python standard library.
"""
from collections import Counter
import math
import random


def inv(x, p):
    return pow(x % p, -1, p)


def square_roots_table(p):
    table = {}
    for x in range(p):
        table.setdefault(x * x % p, []).append(x)
    return table


def projective_pair(a, b, p):
    a %= p
    b %= p
    if b:
        return (a * inv(b, p) % p, 1)
    if a:
        return (1, 0)
    raise AssertionError("undefined projective ratio")


def check_parameterization(p, K):
    """Exhaustively verify split-line and reciprocal-switch identities."""
    roots = square_roots_table(p)
    inv2, inv12 = inv(2, p), inv(12, p)
    exceptional_pairs = split_pairs = nonsplit_pairs = 0
    line_points_checked = reciprocal_roots_max = 0
    sigma_values_checked = max_sigma_fibre = slope_identity_checks = 0
    max_slopes_per_anchor = constant_beta_branches = 0
    branch_counts_theta = Counter()
    branch_counts_alpha = Counter()

    for W in range(p):
        slopes_here = 0
        for alpha in range(2, p):
            S = (alpha * alpha + alpha + 1) % p
            den = (pow(alpha, 3, p) - 4) % p
            if (3 * S * W * W - K * den) % p:
                continue
            exceptional_pairs += 1
            slopes_here += 1
            assert S != 0

            q = (4 - pow(alpha, 3, p)) * inv12 * inv(alpha, p) % p
            us = roots.get(q, [])
            if W == 0:
                # Then alpha^3=4, u=0, and v^2=-K/(alpha*S):
                # there are two parallel lines or no rational points.
                assert den == 0 and q == 0
                vs = roots.get((-K * inv(alpha*S, p)) % p, [])
                if not vs:
                    continue
                u, v = 0, vs[0]
                split_pairs += 1
            elif not us:
                # Anisotropic square equation: only r=r0 and Y=-alpha*r/2.
                nonsplit_pairs += 1
                r0 = 6 * W * inv(den, p) % p
                Y = -alpha * r0 * inv2 % p
                assert (Y + alpha * r0 * inv2) % p == 0
                continue
            else:
                split_pairs += 1
                u = us[0]
                v = W * inv(2 * alpha * u, p) % p

            assert (u * u - q) % p == 0
            assert (v * v + K * inv(alpha * S, p)) % p == 0
            assert (2 * alpha * u * v - W) % p == 0

            constant_branch = (
                W != 0 and (alpha * alpha + 2 * alpha + 3) % p == 0
            )
            if constant_branch:
                assert (3 * W * W + K) % p == 0
                assert any((eps * v - W) % p == 0 for eps in (1, -1))
            else:
                assert all((eps * v - W) % p != 0 for eps in (1, -1))

            for eps in (1, -1):
                slope_y = (eps * u - alpha * inv2) % p
                intercept = eps * v % p
                Acoef = (eps * u + alpha * inv2 - 1) % p
                Bcoef = (eps * u - alpha * inv2) % p
                C = (eps * v - W) % p
                if C == 0:
                    constant_beta_branches += 1

                beta_values = set()
                reciprocal_roots = 0
                m = (eps * u + alpha * inv2) % p
                n_slope = (eps * u - alpha * inv2) % p
                c_intercept = eps * v % p
                assert n_slope != 0
                assert (pow(m, 3, p) - pow(n_slope, 3, p) - 1) % p == 0
                theta = (m + n_slope) % p
                assert (pow(alpha, 3, p) + 3*alpha*theta*theta - 4) % p == 0
                branch_counts_theta[theta] += 1
                branch_counts_alpha[alpha] += 1
                assert (c_intercept * (m*m - n_slope*n_slope) - W) % p == 0
                assert (alpha * (3*c_intercept*c_intercept + K) - (3*W*W + K)) % p == 0
                slope_identity_checks += 1
                sigma_fibres = Counter()
                for r_sigma in range(p):
                    x_sigma = (m * r_sigma + eps * v) % p
                    z_sigma = (W + r_sigma) % p
                    sigma = (
                        2 * (
                            z_sigma**3 + K*z_sigma
                            - x_sigma**3 - K*x_sigma
                        )
                    ) % p
                    sigma_fibres[sigma] += 1
                assert len(sigma_fibres) > 1
                assert max(sigma_fibres.values()) <= 3
                sigma_values_checked += p
                max_sigma_fibre = max(
                    max_sigma_fibre, max(sigma_fibres.values())
                )
                for r in range(1, p):
                    Y = (slope_y * r + intercept) % p
                    lhs = 3 * alpha * (Y + alpha * r * inv2) ** 2
                    rhs = (
                        (1 - pow(alpha, 3, p) * inv(4, p)) * r * r
                        + 3 * W * r + 3 * W * W + (1 - alpha) * K
                    )
                    assert (lhs - rhs) % p == 0

                    beta_values.add(
                        projective_pair(Acoef * r + C, Bcoef * r + C, p)
                    )
                    reciprocal_condition = (
                        3 * alpha * S * Y * Y
                        - (1 - 4 * pow(alpha, 3, p)) * K
                    ) % p
                    reciprocal_roots += reciprocal_condition == 0
                    line_points_checked += 1

                if C and alpha != 1:
                    # Nonconstant projective Mobius map is injective on F_p^*.
                    assert len(beta_values) == p - 1
                    assert (Acoef * C - Bcoef * C) % p != 0
                else:
                    assert constant_branch
                    assert (alpha * alpha + 2 * alpha + 3) % p == 0
                    assert (3 * W * W + K) % p == 0

                assert reciprocal_roots <= 2
                reciprocal_roots_max = max(
                    reciprocal_roots_max, reciprocal_roots
                )
        max_slopes_per_anchor = max(max_slopes_per_anchor, slopes_here)

    assert max_slopes_per_anchor <= 3
    assert max(branch_counts_theta.values(), default=0) <= 6
    assert max(branch_counts_alpha.values(), default=0) <= 4
    return {
        "exceptional_pairs": exceptional_pairs,
        "split_pairs": split_pairs,
        "nonsplit_pairs": nonsplit_pairs,
        "line_points_checked": line_points_checked,
        "sigma_values_checked": sigma_values_checked,
        "max_sigma_fibre": max_sigma_fibre,
        "slope_identity_checks": slope_identity_checks,
        "reciprocal_roots_max": reciprocal_roots_max,
        "max_slopes_per_anchor": max_slopes_per_anchor,
        "constant_beta_branches": constant_beta_branches,
        "max_branches_per_theta": max(branch_counts_theta.values(), default=0),
        "max_branches_per_alpha": max(branch_counts_alpha.values(), default=0),
    }


def exact_root_fibres(A, p, K):
    """Count actual integer records on the modular exceptional branches.

    P(X)=X^3+KX and A is represented by integers in [1,p-1].
    The exact integer carry t=P(x)-P(y)-P(z)+P(w) is retained.
    """
    A = sorted(set(A))
    aset = set(A)
    roots = square_roots_table(p)
    inv2, inv12 = inv(2, p), inv(12, p)
    fibres = Counter()
    four_distinct_fibres = Counter()
    stats = Counter()

    def record(x, y, z, W):
        if x not in aset or y not in aset or z not in aset:
            return
        if ((x**3 + K*x) - (y**3 + K*y)) % p == 0:
            return
        t = (
            (x**3 + K*x) - (y**3 + K*y)
            - (z**3 + K*z) + (W**3 + K*W)
        )
        if t and t % p == 0:
            fibres[t] += 1
            stats["actual_nonzero_carries"] += 1
            if len({x, y, z, W}) == 4:
                four_distinct_fibres[t] += 1
                stats["four_distinct_records"] += 1

    for W in A:
        for alpha in range(2, p):
            S = (alpha*alpha + alpha + 1) % p
            den = (pow(alpha, 3, p) - 4) % p
            if (3*S*W*W - K*den) % p:
                continue
            stats["anchor_slope_pairs"] += 1

            q = (4-pow(alpha, 3, p)) * inv12 * inv(alpha, p) % p
            us = roots.get(q, [])
            if W == 0:
                assert den == 0 and q == 0
                vs = roots.get((-K*inv(alpha*S, p)) % p, [])
                if not vs:
                    continue
                u, v = 0, vs[0]
            elif not us:
                stats["nonsplit_pairs"] += 1
                r = 6*W*inv(den, p) % p
                if not r:
                    continue
                Y = -alpha*r*inv2 % p
                x = (Y + alpha*r) % p
                z = (W+r) % p
                record(x, Y, z, W)
                continue
            else:
                u = us[0]
                v = W*inv(2*alpha*u, p) % p

            stats["split_pairs"] += 1
            for eps in (1, -1):
                for z in A:
                    r = (z-W) % p
                    if not r:
                        continue
                    Y = ((eps*u-alpha*inv2)*r + eps*v) % p
                    x = (Y+alpha*r) % p
                    record(x, Y, z, W)

    stats["fixed_t_cells"] = len(fibres)
    stats["max_fixed_t_fibre"] = max(fibres.values(), default=0)
    stats["max_four_distinct_fixed_t_fibre"] = max(
        four_distinct_fibres.values(), default=0
    )
    return dict(stats), fibres


def candidate_sets(p):
    n = math.isqrt(p)
    interval = set(range(1, n+1))
    geometric = set(pow(2, i, p) for i in range(n))
    quadratic = set(
        sorted({x*x % p for x in range(1, (p+1)//2)})[:n]
    )
    rng = random.Random(p)
    random_set = set(rng.sample(range(1, p), n))
    return {
        "interval": interval,
        "geometric": geometric,
        "quadratic-residue-prefix": quadratic,
        "random": random_set,
    }






def check_exact_lift_code(p, K):
    """Full-field exact-integer regression for the p-adic lift-pair fibre code."""
    roots = square_roots_table(p)
    inv2, inv12 = inv(2, p), inv(12, p)
    by_branch, by_theta, by_alpha = Counter(), Counter(), Counter()
    split_branches = nonsplit_records = 0
    P = lambda X: X**3 + K*X

    for W in range(p):
        for alpha in range(2, p):
            S = (alpha*alpha + alpha + 1) % p
            den = (pow(alpha, 3, p) - 4) % p
            if (3*S*W*W - K*den) % p:
                continue
            q_u = (4 - pow(alpha, 3, p)) * inv12 * inv(alpha, p) % p

            if W == 0:
                if den != 0:
                    continue
                v2 = (-K * inv(alpha*S, p)) % p
                vs = roots.get(v2, [])
                if not vs:
                    continue
                u, v = 0, vs[0]
                branches = [(eps, v) for eps in (1, -1)]
            else:
                if den == 0:
                    continue
                us = roots.get(q_u, [])
                if not us:
                    r0 = 6 * W * inv(den, p) % p
                    if r0 == 0:
                        continue
                    y = -alpha * r0 * inv2 % p
                    x = (y + alpha*r0) % p
                    z = (W + r0) % p
                    if len({x, y, z, W}) < 4 or (P(x)-P(y)) % p == 0:
                        continue
                    t = P(x)-P(y)-P(z)+P(W)
                    if not t or t % p:
                        continue
                    j, jp = x-y, z-W
                    qv = x*x+x*y+y*y+K
                    qpv = z*z+z*W+W*W+K
                    assert (j-alpha*jp) % p == 0
                    assert (qpv-alpha*qv) % p == 0
                    U = (j-alpha*jp)//p
                    V = (qpv-alpha*qv)//p
                    assert U*qv-jp*V == t//p
                    by_alpha[(t,U,V,alpha)] += 1
                    nonsplit_records += 1
                    continue
                u = us[0]
                v = W * inv(2*alpha*u, p) % p
                branches = [(eps, v) for eps in (1, -1)]

            for eps, v0 in branches:
                split_branches += 1
                mu = (eps*u + alpha*inv2) % p
                nu = (eps*u - alpha*inv2) % p
                theta = (mu + nu) % p
                for r in range(1, p):
                    x = (mu*r + eps*v0) % p
                    y = (nu*r + eps*v0) % p
                    z = (W+r) % p
                    if len({x,y,z,W}) < 4 or (P(x)-P(y)) % p == 0:
                        continue
                    t = P(x)-P(y)-P(z)+P(W)
                    if not t or t % p:
                        continue
                    j, jp = x-y, z-W
                    qv = x*x+x*y+y*y+K
                    qpv = z*z+z*W+W*W+K
                    assert (j-alpha*jp) % p == 0
                    assert (qpv-alpha*qv) % p == 0
                    U = (j-alpha*jp)//p
                    V = (qpv-alpha*qv)//p
                    assert U*qv-jp*V == t//p
                    by_branch[(W,alpha,eps,t,U,V)] += 1
                    by_theta[(t,U,V,theta)] += 1
                    by_alpha[(t,U,V,alpha)] += 1

    stats = {
        "p":p, "K":K, "split_branches":split_branches,
        "nonsplit_records":nonsplit_records,
        "max_per_branch_tUV":max(by_branch.values(), default=0),
        "max_per_theta_tUV":max(by_theta.values(), default=0),
        "max_per_alpha_tUV":max(by_alpha.values(), default=0),
    }
    assert stats["max_per_branch_tUV"] <= 2
    assert stats["max_per_theta_tUV"] <= 12
    assert stats["max_per_alpha_tUV"] <= 10
    return stats

def check_projective_height_exclusion(p):
    """No nontrivial small projective lift of an F_p Fermat-cubic point."""
    H = 0
    while 3 * (H + 1)**3 < p:
        H += 1
    checked = 0
    for M in range(-H, H+1):
        for N in range(-H, H+1):
            for Q in range(-H, H+1):
                if Q == 0 or Q % p == 0:
                    continue
                checked += 1
                if (M**3 - N**3 - Q**3) % p == 0:
                    alpha = (M-N) * inv(Q, p) % p
                    assert alpha == 1
    return {"p":p, "height_cut":H, "triples_checked":checked}

def check_integer_slope_height():
    """The only integer solutions to m^3-n^3=1 are the two alpha=1 cases."""
    solutions = [
        (m, n)
        for m in range(-100, 101)
        for n in range(-100, 101)
        if m**3 - n**3 == 1
    ]
    assert set(solutions) == {(1, 0), (0, -1)}
    return solutions

def check_two_record_witness():
    """A genuine two-record fixed-carry cell; rules out false uniqueness claims."""
    p, K = 1009, 929
    A = set(range(1, 32))
    records = (
        (21, 6, 1, 13, 862, 782, -19356, 824, 3, -380),
        (29, 19, 5, 13, 4, 586, -56796, 717, 2, -666),
    )
    P = lambda X: X**3 + K*X
    for x, y, z, W, beta_expected, g_expected, sigma_expected, sigma_mod, U_expected, V_expected in records:
        assert {x, y, z, W} <= A and len({x, y, z, W}) == 4
        t = P(x) - P(y) - P(z) + P(W)
        Ucross, Vcross = P(z)-P(x), P(W)-P(y)
        Sigma = Ucross+Vcross
        alpha = (x-y) * inv(z-W, p) % p
        beta = (x-z) * inv(y-W, p) % p
        S = (alpha*alpha + alpha + 1) % p
        j, jp = x-y, z-W
        qv = x*x+x*y+y*y+K
        qpv = z*z+z*W+W*W+K
        U = (j-alpha*jp)//p
        V = (qpv-alpha*qv)//p
        assert t == 36324 == 36*p
        assert (P(x)-P(y)) % p == (P(z)-P(W)) % p == g_expected
        assert alpha == 251
        assert (3*S*W*W - K*(pow(alpha,3,p)-4)) % p == 0
        assert beta == beta_expected
        assert Sigma == sigma_expected and Sigma % p == sigma_mod
        assert (U,V) == (U_expected,V_expected)
        assert U*qv-jp*V == t//p
    assert ({21,6,1,13} & {29,19,5,13}) == {13}
    stats, fibres = exact_root_fibres(A, p, K)
    assert fibres[36324] == 2
    assert stats["max_four_distinct_fixed_t_fibre"] == 2
    return {
        "p": p, "K": K, "n": len(A), "t": 36324,
        "records": [(21,6,1,13), (29,19,5,13)],
        "shared_endpoints": [13], "alpha": 251,
        "beta_values": [862,4], "sigma_values": [-19356,-56796],
        "exact_lift_pairs": [(3,-380),(2,-666)],
    }

def main():
    print("FINITE-FIELD ALGEBRA")
    totals = Counter()
    for p in (101, 103, 107, 109, 127, 131, 137, 139, 149, 151):
        K = (17*p + 29) % p or 1
        result = check_parameterization(p, K)
        print(p, K, result)
        totals.update(result)
    print("FINITE-FIELD TOTALS", dict(totals))

    print("INTEGER SLOPE HEIGHT", check_integer_slope_height())
    print("PROJECTIVE HEIGHT CUTS", [check_projective_height_exclusion(p) for p in (101,103,107,109,127,131,137,139,149,151)])
    print("EXACT LIFT-PAIR CODE", [check_exact_lift_code(p, 29) for p in (101,103,107,109,127,131,137,139,149,151)])
    print("EXACT TWO-RECORD WITNESS", check_two_record_witness())

    print("EXACT ROOT-SET REGRESSION")
    for p in (1009, 2003, 4001, 10007, 20011):
        for name, A in candidate_sets(p).items():
            best = (0, 0, 0, 0, 0)
            for K in (1, 2, 3, 5, 11, 17, 31, 101, p-1):
                stats, _ = exact_root_fibres(A, p, K)
                candidate = (
                    stats["max_fixed_t_fibre"],
                    stats["max_four_distinct_fixed_t_fibre"],
                    K,
                    stats.get("actual_nonzero_carries", 0),
                    stats["fixed_t_cells"],
                )
                if candidate > best:
                    best = candidate
            print(
                p, name, "n=", len(A),
                "best(max_fibre,max_4distinct,K,total,cells)=", best
            )


if __name__ == "__main__":
    main()
