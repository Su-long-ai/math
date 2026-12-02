#!/usr/bin/env python3
"""B09 finite-field regression for the anchored conic normal form.

Standard-library only. This is a deterministic smoke test, not the asymptotic proof.
Run: python auxiliary/B09/test_conic_regression.py
"""

from collections import Counter
from itertools import combinations
import random


def g(p, K, W, alpha, Z, Y):
    return (
        alpha**3 * (Z - W) ** 2
        + 3 * alpha**2 * Y * (Z - W)
        + alpha * (3 * Y**2 + K)
        - (Z**2 + W**2 + Z * W + K)
    ) % p


def det3_mod(matrix, p):
    a, b, c = matrix[0]
    d, e, f = matrix[1]
    g0, h, i = matrix[2]
    return (a * (e * i - f * h) - b * (d * i - f * g0)
            + c * (d * h - e * g0)) % p


def conic_det_formula(p, K, W, alpha):
    # 4 det(M) = 3 alpha(alpha-1) D_alpha(W).
    D = (K * (alpha**3 - 4)
         - 3 * W**2 * (alpha**2 + alpha + 1)) % p
    return (3 * alpha * (alpha - 1) * pow(4, -1, p) * D) % p


def conic_det_matrix(p, K, W, alpha):
    # Homogeneous matrix for G(Z,Y;W,alpha)=0, using 2*M to avoid fractions.
    matrix2 = [
        [2 * (alpha**3 - 1), 3 * alpha**2, -(2 * alpha**3 + 1) * W],
        [3 * alpha**2, 6 * alpha, -3 * alpha**2 * W],
        [-(2 * alpha**3 + 1) * W, -3 * alpha**2 * W,
         2 * ((alpha**3 - 1) * W**2 + (alpha - 1) * K)],
    ]
    # det(2M)=8 det(M); divide by 8 in F_p.
    return (det3_mod(matrix2, p) * pow(8, -1, p)) % p


def check_determinant():
    for p in (5, 7, 11, 13, 17):
        for K in range(min(p, 4)):
            for W in range(p):
                for alpha in range(2, p):
                    assert conic_det_matrix(p, K, W, alpha) == \
                           conic_det_formula(p, K, W, alpha)


def check_two_anchor_concurrency(p, K):
    points = [(z, y) for z in range(p) for y in range(p)]
    incidence = {}
    for Z, Y in points:
        params = set()
        for W in range(p):
            if W == Z:  # the physical gap Z-W is required to be nonzero
                continue
            for alpha in range(2, p):  # exclude alpha=0,1
                if g(p, K, W, alpha, Z, Y) == 0:
                    params.add((W, alpha))
        incidence[(Z, Y)] = params

    exceptional_t = set()
    if K % p == 0:
        exceptional_t = {
            t for t in range(p)
            if (t**3 + 1) % p == 0 and t != p - 1
        }

    max_codegree = 0
    for q, q2 in combinations(points, 2):
        codegree = len(incidence[q] & incidence[q2])
        exceptional_pair = any(
            q[0] == t * q[1] % p and q2[0] == t * q2[1] % p
            for t in exceptional_t
        )
        if not exceptional_pair:
            assert codegree <= 27, (p, K, q, q2, codegree)
            max_codegree = max(max_codegree, codegree)
    return max_codegree


def check_singular_conic_incidence(p, K):
    split = set()
    if K % p == 0:
        split = {a for a in range(p) if (a * a + a + 1) % p == 0}

    maximum = 0
    for Z in range(p):
        for Y in range(p):
            count = 0
            for W in range(p):
                if W == Z:
                    continue
                for alpha in range(2, p):
                    if alpha in split:
                        continue
                    D = (K * (alpha**3 - 4)
                         - 3 * W**2 * (alpha**2 + alpha + 1)) % p
                    if D == 0 and g(p, K, W, alpha, Z, Y) == 0:
                        count += 1
            maximum = max(maximum, count)

    # K != 0: the degree-10 elimination gives at most 20.
    # K == 0: outside the split slopes, W=0 and at most 3 alpha.
    assert maximum <= (20 if K % p else 3), (p, K, maximum)
    return maximum


def sparse_root_modular_example():
    p = 101
    n = 10
    lift_count = 6
    K = 2

    def P_int(x):
        return x**3 + 2 * x + 1

    image = {}
    for r in range(p):
        image.setdefault(P_int(r) % p, []).append(r)

    # A length-30 interval with at least n image values.
    interval = None
    for left in range(0, p, 30):
        values = sorted(v for v in image if left <= v < min(left + 30, p))
        if len(values) >= n:
            interval = values[:n]
            break
    assert interval is not None
    B = interval

    # One preimage per distinct image value; lifts make every physical root positive.
    roots = {b: image[b][0] for b in B}
    rng = random.Random(0)
    lifts = {b: rng.randint(1, lift_count) for b in B}
    A = {b: roots[b] + lifts[b] * p for b in B}

    Bset = set(B)
    quadruples = []
    for b1 in B:
        for b2 in B:
            for b3 in B:
                b4 = (b1 + b2 - b3) % p
                if b4 in Bset and len({b1, b2, b3, b4}) == 4:
                    quadruples.append((b1, b2, b3, b4))

    pair_sums = Counter((u + v) % p for u in B for v in B)
    additive_energy = sum(m * m for m in pair_sums.values())

    nonzero_exact = 0
    nonsingular = 0
    alpha_one = 0
    split_slope = 0
    bad_conic_identity = 0

    for b1, b2, b3, b4 in quadruples:
        x, w, y, z = A[b1], A[b2], A[b3], A[b4]
        t = P_int(x) - P_int(y) - P_int(z) + P_int(w)
        assert t % p == 0

        # Exact lift/carry identity from the main cofactor bridge.
        j, jp = x - y, z - w
        alpha0 = (j * pow(jp % p, -1, p)) % p
        u = (j - alpha0 * jp) // p
        q1 = x*x + x*y + y*y + K
        q2 = z*z + z*w + w*w + K
        assert (q2 - alpha0*q1) % p == 0
        v = (q2 - alpha0*q1) // p
        assert t // p == u*q1 - jp*v

        # The first p-adic carry digit is affine in the four lift digits.
        rx, ry, rz, rw = x % p, y % p, z % p, w % p
        kx, ky, kz, kw = (x-rx)//p, (y-ry)//p, (z-rz)//p, (w-rw)//p
        t0 = P_int(rx) - P_int(ry) - P_int(rz) + P_int(rw)
        assert t0 % p == 0
        carry_digit = (t0//p + kx*(3*rx*rx+2) - ky*(3*ry*ry+2)
                       - kz*(3*rz*rz+2) + kw*(3*rw*rw+2)) % p
        assert carry_digit == (t//p) % p

        if t != 0:
            nonzero_exact += 1

        alpha = ((x - y) * pow((z - w) % p, -1, p)) % p
        if alpha == 1:
            alpha_one += 1
        if (alpha * alpha + alpha + 1) % p == 0:
            split_slope += 1

        if g(p, K, w % p, alpha, z % p, y % p) != 0:
            bad_conic_identity += 1

        D = (K * (alpha**3 - 4)
             - 3 * (w % p)**2 * (alpha**2 + alpha + 1)) % p
        if alpha not in (0, 1) and D != 0:
            nonsingular += 1

    assert len(quadruples) >= 300
    assert nonzero_exact == len(quadruples)
    assert nonsingular == len(quadruples)
    assert alpha_one == 0
    assert split_slope == 0
    assert bad_conic_identity == 0

    return {
        "p": p,
        "n": n,
        "M_over_p_at_most": max(A.values()) // p + 1,
        "B": B,
        "additive_energy": additive_energy,
        "four_distinct_modular_records": len(quadruples),
        "nonzero_exact_t": nonzero_exact,
        "nonsingular_conic_records": nonsingular,
        "alpha_eq_1": alpha_one,
        "split_slopes": split_slope,
        "conic_identity_failures": bad_conic_identity,
    }


def main():
    check_determinant()
    concurrency = {}
    singular = {}
    for p in (7, 11, 13):
        for K in (0, 1):
            concurrency[(p, K)] = check_two_anchor_concurrency(p, K)
            singular[(p, K)] = check_singular_conic_incidence(p, K)

    example = sparse_root_modular_example()
    print("determinant identity: PASS")
    print("two-anchor max codegrees:", concurrency)
    print("singular-incidence maxima:", singular)
    print("sparse-root modular example:", example)


if __name__ == "__main__":
    main()
