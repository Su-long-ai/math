#!/usr/bin/env python3
"""B09 finite-field regression for the anchored conic normal form.

Standard-library only. This is a deterministic smoke test, not the asymptotic proof.
Run: python auxiliary/B09/test_conic_regression.py
"""

from collections import Counter, defaultdict
from cmath import exp
from itertools import combinations, permutations
from math import gcd, isqrt, pi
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



def paired_phase_code(p, K, x, y, z, w):
    """Original and switched Jacobi phases for one four-root conic record."""
    def P(t):
        return t**3 + K * t

    def q(u, v):
        return u*u + u*v + v*v + K

    j, jp = (x-y) % p, (z-w) % p
    k, kp = (z-x) % p, (w-y) % p
    g0 = (P(x)-P(y)) % p
    rho = (P(z)-P(x)) % p
    if 0 in (j, jp, k, kp, g0, rho):
        return None

    alpha = j * pow(jp, -1, p) % p
    beta = k * pow(kp, -1, p) % p
    if alpha == 1 or beta == 1:
        return None

    omega = (j*q(z, w) - jp*q(x, y)) % p
    omega_cross = (k*q(w, y) - kp*q(z, x)) % p
    lam = omega * pow(g0, -1, p) % p
    mu = omega_cross * pow(rho, -1, p) % p

    assert lam == (alpha - pow(alpha, -1, p)) % p
    assert mu == (beta - pow(beta, -1, p)) % p
    assert (omega + omega_cross) % p == (
        (x-w)*(y-z)*(x+w-y-z)
    ) % p

    # A02 pair-sum / pair-norm coordinates.
    s, r = (x+w) % p, (y+z) % p
    A = (x*x-x*w+w*w+K) % p
    B = (y*y-y*z+z*z+K) % p
    lhs = 9 * (omega + omega_cross)**2 % p
    rhs = ((s-r)**2 * (4*(A-K)-s*s)
           * (4*(B-K)-r*r)) % p
    assert lhs == rhs

    # A02's pair-square-sum coordinates Q(U)=x^2+w^2, Q(V)=y^2+z^2.
    Q_U, Q_V = (x*x+w*w) % p, (y*y+z*z) % p
    assert (omega + omega_cross)**2 % p == (
        (s-r)**2 * (2*Q_U-s*s) * (2*Q_V-r*r)
    ) % p

    return (g0, rho, lam, mu, alpha, beta, omega, omega_cross)


def legendre_symbol(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p-1)//2, p) == 1 else -1


def paired_phase_code_level(p, K, x, y, z, w):
    """Paired cofactor phases on a possibly nonzero conic level delta."""
    def P(t):
        return t**3 + K*t

    def q(u, v):
        return u*u + u*v + v*v + K

    delta = (P(x)-P(y)-P(z)+P(w)) % p
    g = (P(x)-P(y)) % p
    g2 = (P(z)-P(w)) % p
    rho = (P(z)-P(x)) % p
    rho2 = (P(w)-P(y)) % p
    j, jp = (x-y) % p, (z-w) % p
    k, kp = (z-x) % p, (w-y) % p
    h = (x+w-y-z) % p
    if 0 in (g, g2, rho, rho2, j, jp, k, kp, h):
        return None

    alpha = j * pow(jp, -1, p) % p
    beta = k * pow(kp, -1, p) % p
    omega = (j*q(z, w) - jp*q(x, y)) % p
    omega_cross = (k*q(w, y) - kp*q(z, x)) % p
    lam = omega * pow(g, -1, p) % p
    mu = omega_cross * pow(rho, -1, p) % p

    assert g2 == (g-delta) % p
    assert rho2 == (rho+delta) % p
    assert lam == (alpha*(1-delta*pow(g, -1, p))
                   - pow(alpha, -1, p)) % p
    assert mu == (beta*(1+delta*pow(rho, -1, p))
                  - pow(beta, -1, p)) % p
    S = (omega+omega_cross) % p
    assert (g*lam+rho*mu) % p == S
    assert S == ((x-w)*(y-z)*(x+w-y-z)) % p

    s, r = (x+w) % p, (y+z) % p
    A = (x*x-x*w+w*w+K) % p
    B = (y*y-y*z+z*z+K) % p
    assert 9*(omega+omega_cross)**2 % p == (
        (s-r)**2*(4*(A-K)-s*s)*(4*(B-K)-r*r)
    ) % p
    return (g, rho, delta, lam, mu, alpha, beta,
            omega, omega_cross, S)


def check_complete_jacobi_line_sum():
    """Complete-line cancellation and the S=0 resonance."""
    p = 101
    for g0, rho0, S0 in ((3, 5, 7), (11, 29, 47), (2, 9, 0)):
        total = 0
        for lam in range(p):
            mu = (S0-g0*lam) * pow(rho0, -1, p) % p
            total += legendre_symbol(lam, p) * legendre_symbol(mu, p)
        if S0:
            expected = (-legendre_symbol(-1, p)
                        * legendre_symbol(rho0, p)
                        * legendre_symbol(g0, p))
        else:
            expected = ((p-1)
                        * legendre_symbol(-g0*pow(rho0, -1, p), p))
        assert total == expected
    return "PASS"


def check_paired_bessel_bound():
    """Physical rank-one weights obey the paired line-kernel Bessel bound."""
    p, K = 101, 2
    def P_int(x):
        return x**3 + 2*x + 1

    image = {}
    for r in range(p):
        image.setdefault(P_int(r) % p, []).append(r)
    B = None
    for left in range(0, p, 30):
        values = sorted(v for v in image if left <= v < min(left+30, p))
        if len(values) >= 10:
            B = values[:10]
            break
    roots = {b: image[b][0] for b in B}
    rng = random.Random(0)
    lifts = {b: rng.randint(1, 6) for b in B}
    A = {b: roots[b] + lifts[b]*p for b in B}

    records = []
    Bset = set(B)
    for b1 in B:
        for b2 in B:
            for b3 in B:
                b4 = (b1+b2-b3) % p
                if b4 in Bset and len({b1,b2,b3,b4}) == 4:
                    x, w, y, z = A[b1], A[b2], A[b3], A[b4]
                    records.append((x, y, z, w))

    coeff = {
        root: complex(1 + root % 5, root % 7 - 3)
        for root in A.values()
    }
    groups = defaultdict(list)
    for x, y, z, w in records:
        phase = paired_phase_code(p, K, x, y, z, w)
        assert phase is not None
        g0, rho, lam, mu = phase[:4]
        S = (phase[6] + phase[7]) % p
        assert (g0*lam + rho*mu) % p == S
        groups[(g0, rho, S)].append((x, y, z, w, lam, mu))

    max_ratio = 0.0
    max_arbitrary_phase_ratio = 0.0
    for (g0, rho, S), group in groups.items():
        total = 0j
        arbitrary_total = 0j
        left_energy = 0.0
        right_energy = 0.0
        for x, y, z, w, lam, mu in group:
            weight = (coeff[x] * coeff[w]
                      * coeff[y].conjugate() * coeff[z].conjugate())
            total += (weight * legendre_symbol(lam, p)
                      * legendre_symbol(mu, p))
            phi = exp(2j*pi*((lam*lam + 3*lam + 1) % p)/p)
            psi = exp(2j*pi*((mu*mu + 7*mu + 2) % p)/p)
            arbitrary_total += weight * phi * psi
            left_energy += abs(coeff[x])**2 * abs(coeff[w])**2
            right_energy += abs(coeff[y])**2 * abs(coeff[z])**2
        bound = (left_energy * right_energy) ** 0.5
        assert abs(total) <= bound + 1e-9
        assert abs(arbitrary_total) <= bound + 1e-9
        if bound:
            max_ratio = max(max_ratio, abs(total)/bound)
            max_arbitrary_phase_ratio = max(
                max_arbitrary_phase_ratio, abs(arbitrary_total)/bound
            )

    # Full-field stress test exercises nontrivial joint-code fibres.
    p2, K2 = 11, 1
    def P2(t):
        return t**3 + K2*t

    full_groups = defaultdict(list)
    joint_counts = Counter()
    full_records = 0
    for x, y, z, w in permutations(range(p2), 4):
        if (P2(x)-P2(y)-P2(z)+P2(w)) % p2:
            continue
        phase = paired_phase_code(p2, K2, x, y, z, w)
        if phase is None:
            continue
        g0, rho, lam, mu = phase[:4]
        S = (phase[6]+phase[7]) % p2
        assert (g0*lam+rho*mu) % p2 == S
        full_groups[(g0, rho, S)].append((x, y, z, w, lam, mu))
        joint_counts[phase[:4]] += 1
        full_records += 1

    coeff2 = {
        root: complex(1+root, root % 3 - 1)
        for root in range(p2)
    }
    full_max_ratio = 0.0
    full_arbitrary_phase_ratio = 0.0
    for group in full_groups.values():
        total = 0j
        arbitrary_total = 0j
        left_energy = 0.0
        right_energy = 0.0
        for x, y, z, w, lam, mu in group:
            weight = (coeff2[x] * coeff2[w]
                      * coeff2[y].conjugate() * coeff2[z].conjugate())
            total += (weight * legendre_symbol(lam, p2)
                      * legendre_symbol(mu, p2))
            phi = exp(2j*pi*((lam*lam + 3*lam + 1) % p2)/p2)
            psi = exp(2j*pi*((mu*mu + 7*mu + 2) % p2)/p2)
            arbitrary_total += weight * phi * psi
            left_energy += abs(coeff2[x])**2 * abs(coeff2[w])**2
            right_energy += abs(coeff2[y])**2 * abs(coeff2[z])**2
        bound = (left_energy*right_energy) ** 0.5
        assert abs(total) <= bound + 1e-9
        assert abs(arbitrary_total) <= bound + 1e-9
        if bound:
            full_max_ratio = max(full_max_ratio, abs(total)/bound)
            full_arbitrary_phase_ratio = max(
                full_arbitrary_phase_ratio, abs(arbitrary_total)/bound
            )

    return {
        "records": len(records),
        "line_groups": len(groups),
        "max_records_per_line": max(len(group) for group in groups.values()),
        "max_bessel_ratio": max_ratio,
        "max_arbitrary_phase_ratio": max_arbitrary_phase_ratio,
        "full_field_records": full_records,
        "full_field_joint_max_fibre": max(joint_counts.values()),
        "full_field_max_records_per_line": max(len(g) for g in full_groups.values()),
        "full_field_max_bessel_ratio": full_max_ratio,
        "full_field_max_arbitrary_phase_ratio": full_arbitrary_phase_ratio,
    }


def check_nonzero_level_paired_bessel():
    """Nonzero delta, opposite exact lift, bounded fibres and Bessel bound."""
    p, K = 11, 1
    def P(t):
        return t**3 + K*t

    records = []
    joint_codes = Counter()
    groups = defaultdict(list)
    for x, y, z, w in permutations(range(p), 4):
        phase = paired_phase_code_level(p, K, x, y, z, w)
        if phase is None:
            continue
        g, rho, delta, lam, mu = phase[:5]
        if delta == 0:
            continue
        omega, omega_cross, S = phase[7], phase[8], phase[9]
        assert S != 0
        assert (g*lam+rho*mu) % p == S
        joint_codes[phase[:5]] += 1
        groups[(g, rho, delta, S)].append(
            (x, y, z, w, lam, mu)
        )
        records.append((x, y, z, w, delta))

    coeff = {
        root: complex(1+root, root % 3 - 1)
        for root in range(p)
    }
    max_ratio = 0.0
    for group in groups.values():
        total = 0j
        left_energy = 0.0
        right_energy = 0.0
        for x, y, z, w, lam, mu in group:
            weight = (coeff[x]*coeff[w]
                      * coeff[y].conjugate()*coeff[z].conjugate())
            total += (weight*legendre_symbol(lam, p)
                      * legendre_symbol(mu, p))
            left_energy += abs(coeff[x])**2*abs(coeff[w])**2
            right_energy += abs(coeff[y])**2*abs(coeff[z])**2
        bound = (left_energy*right_energy)**0.5
        assert abs(total) <= bound + 1e-9
        if bound:
            max_ratio = max(max_ratio, abs(total)/bound)

    return {
        "records": len(records),
        "joint_code_count": len(joint_codes),
        "max_joint_fibre": max(joint_codes.values()),
        "line_groups": len(groups),
        "max_records_per_line": max(len(g) for g in groups.values()),
        "max_bessel_ratio": max_ratio,
    }


def check_carry_determinant_gcds():
    """The exact p-adic determinant lift preserves both row gcds."""
    p, K = 11, 2
    A = tuple(range(1, 9))
    P = lambda x: x**3 + K*x
    q = lambda x, y: x*x + x*y + y*y + K
    records = 0
    max_abs_u = max_abs_v = max_abs_det = 0

    for x, y, z, w in permutations(A, 4):
        j, jp = x-y, z-w
        t = P(x)-P(y)-P(z)+P(w)
        g = P(x)-P(y)
        if t % p or j % p == 0 or jp % p == 0 or g % p == 0:
            continue

        alpha0 = (j * pow(jp % p, -1, p)) % p
        q1, q2 = q(x, y), q(z, w)
        assert (q2-alpha0*q1) % p == 0
        u = (j-alpha0*jp)//p
        v = (q2-alpha0*q1)//p

        assert t//p == u*q1-jp*v
        assert gcd(u, jp) == gcd(j, jp)
        assert gcd(v, q1) == gcd(q2, q1)
        assert q1 % p != 0

        records += 1
        max_abs_u = max(max_abs_u, abs(u))
        max_abs_v = max(max_abs_v, abs(v))
        max_abs_det = max(max_abs_det, abs(t//p))

    assert records > 0
    return {
        "records": records,
        "max_abs_u": max_abs_u,
        "max_abs_v": max_abs_v,
        "max_abs_t_over_p": max_abs_det,
    }


def check_veronese_conic_lift():
    """Exact five-coordinate Veronese lift of the anchored conic family."""
    p, K = 101, 2
    A = (1, 2, 4, 7, 9)
    inv = lambda x: pow(x % p, -1, p)
    inv3 = inv(3)
    coefficient_vectors = {}
    checks = 0
    incidences = 0

    for W in A:
        for alpha in range(1, p):
            ia = inv(alpha)
            i3a2 = inv(3*alpha*alpha)
            a1 = ((alpha**3 - 1) * i3a2) % p
            a2 = ia
            a3 = (-(2*alpha**3 + 1)*W*i3a2) % p
            a4 = (-W) % p
            a0 = (((alpha**3 - 1)*W*W + (alpha - 1)*K)*i3a2) % p
            coeff = (a1, a2, a3, a4, a0)

            # The parameter map is injective: a2=alpha^{-1}, a4=-W.
            assert coeff not in coefficient_vectors
            coefficient_vectors[coeff] = (W, alpha)

            # Same coefficient surface, now in coordinates u=alpha^{-1}, v=-W.
            u, v = ia, (-W) % p
            graph_coeff = (
                ((inv(u) - u*u) * inv3) % p,
                u,
                (v * (2*inv(u) + u*u) * inv3) % p,
                v,
                (v*v*(1-u**3)*inv(3*u) + K*u*(1-u)*inv3) % p,
            )
            assert graph_coeff == coeff

            for Z in A:
                for Y in A:
                    G = (
                        alpha**3*(Z-W)**2
                        + 3*alpha**2*Y*(Z-W)
                        + alpha*(3*Y**2 + K)
                        - (Z**2 + W**2 + Z*W + K)
                    ) % p
                    lifted = (
                        Z*Y + a1*Z**2 + a2*Y**2
                        + a3*Z + a4*Y + a0
                    ) % p
                    assert lifted == (G * i3a2) % p
                    checks += 1
                    incidences += (G == 0)

    assert len(coefficient_vectors) == len(A)*(p-1)
    return {
        "p": p,
        "root_set_size": len(A),
        "lifted_point_count": len(A)**2,
        "coefficient_surface_size": len(coefficient_vectors),
        "expected_surface_size": len(A)*(p-1),
        "veronese_identity_checks": checks,
        "modular_incidences": incidences,
    }


def check_a08_joint_phase_matching():
    """A08 negative control: fixed two phases, distinct rows, root-disjoint records."""
    p = 10007
    A0 = (5661696, 10893168, 54336, 2808)
    direction = (289, 78, 2809, 2808)
    C0 = -1111111014653925143040
    assert p % 3 == 2

    L = isqrt(p)
    selected = []
    occupied = set()
    for r in range(1, L+1):
        residues = {r*v % p for v in direction}
        if not (residues & occupied):
            selected.append(r)
            occupied.update(residues)
    assert len(selected) >= L // 17
    assert len(occupied) == 4 * len(selected)

    a, b, c, d = direction
    alpha = (a-b) * pow(c-d, -1, p) % p
    beta = (c-a) * pow(d-b, -1, p) % p
    lam = (alpha - pow(alpha, -1, p)) % p
    mu = (beta - pow(beta, -1, p)) % p
    assert alpha == 211
    assert beta == 3080  # 12/13 in F_10007
    assert lam == 3436
    assert mu == 2245

    row_g, row_rho, omega_values, omega_cross_values = [], [], [], []
    seen_roots = set()
    for r in selected:
        X = tuple(p*A0[i] + r*direction[i] for i in range(4))
        x, y, z, w = X
        assert min(X) > 0
        assert x**3-y**3-z**3+w**3 == p**3*C0

        residues = {value % p for value in X}
        assert len(residues) == 4
        assert not (residues & seen_roots)
        seen_roots |= residues

        j, jp = x-y, z-w
        k, kp = z-x, w-y
        q = lambda u, v: u*u + u*v + v*v
        g0 = (x**3-y**3) % p
        rho = (z**3-x**3) % p
        omega = j*q(z, w) - jp*q(x, y)
        omega_cross = k*q(w, y) - kp*q(z, x)

        assert omega * pow(g0, -1, p) % p == lam
        assert omega_cross * pow(rho, -1, p) % p == mu
        assert omega + omega_cross == (x-w)*(y-z)*(x+w-y-z)

        row_g.append(g0)
        row_rho.append(rho)
        omega_values.append(omega)
        omega_cross_values.append(omega_cross)

    assert len(set(row_g)) == len(selected)
    assert len(set(row_rho)) == len(selected)
    assert len(set(omega_values)) == len(selected)
    assert len(set(omega_cross_values)) == len(selected)

    return {
        "p": p,
        "parameters_tested": L,
        "root_disjoint_records": len(selected),
        "fixed_alpha": alpha,
        "fixed_beta": beta,
        "fixed_lambda": lam,
        "fixed_mu": mu,
        "distinct_g_rows": len(set(row_g)),
        "distinct_rho_rows": len(set(row_rho)),
        "distinct_integer_omega": len(set(omega_values)),
        "distinct_integer_cross_omega": len(set(omega_cross_values)),
        "common_exact_t": p**3*C0,
    }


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
    joint_phase_codes = Counter()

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

        phase = paired_phase_code(p, K, x, y, z, w)
        assert phase is not None
        joint_phase_codes[phase[:4]] += 1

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
    assert max(joint_phase_codes.values()) <= 24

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
        "joint_phase_code_count": len(joint_phase_codes),
        "joint_phase_max_fibre": max(joint_phase_codes.values()),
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
    a08 = check_a08_joint_phase_matching()
    jacobi = check_complete_jacobi_line_sum()
    bessel = check_paired_bessel_bound()
    nonzero_bessel = check_nonzero_level_paired_bessel()
    veronese = check_veronese_conic_lift()
    carry_gcds = check_carry_determinant_gcds()
    print("determinant identity: PASS")
    print("two-anchor max codegrees:", concurrency)
    print("singular-incidence maxima:", singular)
    print("sparse-root modular example:", example)
    print("A08 paired-phase matching negative control:", a08)
    print("complete Jacobi line sum:", jacobi)
    print("paired physical Bessel bound:", bessel)
    print("nonzero-level paired Bessel bound:", nonzero_bessel)
    print("Veronese point-variety lift:", veronese)
    print("primitive carry determinant:", carry_gcds)


if __name__ == "__main__":
    main()
