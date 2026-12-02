#!/usr/bin/env python3
"""Independent exact-record compatibility checks for Issue #20 (B10).

Standard-library only.  This is a finite regression for the sign convention,
common (p,t,T), lifted-root shift, and physical-cycle selector.  It does not
prove the asymptotic scalar-eighth target.
"""
from math import gcd, isqrt
from fractions import Fraction
import random
from collections import defaultdict


def score(X):
    x, y, z, w = X
    return x**3 - y**3 - z**3 + w**3


# ---------------------------------------------------------------------------
# 1. A08 critical-height affine family, using A05's exact pair-sum variables.
# ---------------------------------------------------------------------------
P1 = 10007
V = (289, 78, 2809, 2808)
A0 = (5661696, 10893168, 54336, 2808)
C0 = -1111111014653925143040


def affine_record(r):
    X = tuple(P1 * A0[i] + r * V[i] for i in range(4))
    x, y, z, w = X
    t = score(X)
    assert t == P1**3 * C0

    # Correct factorization of x^3 + w^3 - y^3 - z^3.
    s, rr = x + w, y + z
    aa = x*x - x*w + w*w
    bb = y*y - y*z + z*z
    assert s * aa - rr * bb == t

    g0, h0 = gcd(s, rr), gcd(aa, bb)
    rho = [pow(u, 3, P1) for u in X]
    carry0 = rho[0] + rho[3] - rho[1] - rho[2]
    assert carry0 % P1 == 0
    eta = carry0 // P1
    L = [(u**3 - residue) // P1 for u, residue in zip(X, rho)]
    K = t // P1
    shift = (carry0, L[0] + L[3] - L[1] - L[2])
    assert shift == (P1 * eta, K - eta)
    assert eta in (-1, 0, 1)

    j, jp = x - y, z - w
    q, qp = x*x + x*y + y*y, z*z + z*w + w*w
    omega = j * qp - jp * q
    row = (x**3 - y**3) % P1
    N = 4*t - s**3 + rr**3
    return {
        "r": r, "X": X, "t": t, "s": s, "rr": rr, "a": aa, "b": bb,
        "g0": g0, "h0": h0, "eta": eta, "K": K,
        "shift": shift, "T": t // (g0*h0), "row": row,
        "omega": omega, "N": N,
    }


affine = [affine_record(r) for r in range(1, 101)]
correct = [
    d for d in affine
    if (d["g0"], d["h0"], d["eta"]) == (1, 37, 0)
]
expected_r = [5, 13, 17, 19, 23, 29, 37, 43, 47, 55, 59, 65, 85, 89, 97]
assert [d["r"] for d in correct] == expected_r
assert len(correct) == 15

T1 = correct[0]["T"]
assert T1 == -30093134635108135273963259266560
assert all(d["T"] == T1 for d in correct)
assert T1 % P1 == 0
assert all(d["N"] != 0 for d in correct)
assert all(
    all(value % P1 for value in (d["s"], d["rr"], d["a"] // 37, d["b"] // 37))
    for d in correct
)
assert all(d["shift"] == (0, correct[0]["K"]) for d in correct)

roots1 = [root for d in correct for root in d["X"]]
assert len(roots1) == len(set(roots1)) == 60
assert len({pow(root, 3, P1) for root in roots1}) == 60
assert len({d["row"] for d in correct}) == 15
assert len({d["omega"] for d in correct}) == 15

# The 15 selected graph edges (x,y) are pairwise vertex-disjoint: a matching.
graph_endpoints = [endpoint for d in correct for endpoint in d["X"][:2]]
assert len(graph_endpoints) == len(set(graph_endpoints)) == 30

# ---------------------------------------------------------------------------
# 2. The conic's second root is a universal Vieta reflection.
# ---------------------------------------------------------------------------
for d in correct:
    x, y, z, w = d["X"]
    reflected = (-y, -x, z, w)
    assert score(reflected) == d["t"]
    assert reflected[0] - reflected[1] == x - y
    q = x*x + x*y + y*y
    q_reflected = reflected[0]**2 + reflected[0]*reflected[1] + reflected[1]**2
    assert q_reflected == q
    assert reflected[0] < 1 and reflected[1] < 1  # outside the positive root set

# ---------------------------------------------------------------------------
# 3. Calibrate B02's supplied (alpha,J,Q,kappa) fibre on the same A08 records.
# ---------------------------------------------------------------------------
b02_codes = []
for d in correct:
    x, y, z, w = d["X"]
    j, J = x - y, z - w
    q = x*x + x*y + y*y
    qp = z*z + z*w + w*w
    assert (j * pow(J, -1, P1)) % P1 == 211
    u_lift = (j - 211*J) // P1
    v_lift = (qp - 211*q) // P1
    assert (j - 211*J) % P1 == 0
    assert (qp - 211*q) % P1 == 0
    assert d["t"] // P1 == u_lift*q - J*v_lift
    b02_codes.append((J, q))
assert len(set(b02_codes)) == 15
assert len({J for J, q in b02_codes}) == 15
assert len({q for J, q in b02_codes}) == 15

# The main Jacobi phase Omega_cofactor/g is also constant on this affine line.
cofactor_ratios = []
for d in correct:
    x, y, z, w = d["X"]
    j, jp = x-y, z-w
    q = x*x+x*y+y*y
    qp = z*z+z*w+w*w
    g = (x**3-y**3) % P1
    assert g != 0
    cofactor_ratios.append((d["omega"] * pow(g, -1, P1)) % P1)
assert set(cofactor_ratios) == {3436}

# ---------------------------------------------------------------------------
# 4. Same-record compatibility of A02's mixed resultant and A05's center.
# ---------------------------------------------------------------------------
def natural_record(X):
    x, y, z, w = X
    return (
        x + y + z + w,
        x - y - z + w,
        x*x + y*y + z*z + w*w,
        x*x - y*y - z*z + w*w,
        x**3 + y**3 + z**3 + w**3,
    )


def pair_resultant(U, V):
    x, w = U
    y, z = V
    h = x + w - y - z
    q = x*x + w*w - y*y - z*z
    t = x**3 + w**3 - y**3 - z**3
    return Fraction(h**4 + 3*q*q - 4*h*t, 12)


def mixed_resultant(X0, X1):
    x0, y0, z0, w0 = X0
    x1, y1, z1, w1 = X1
    U0, U1 = (x0, w0), (x1, w1)
    V0, V1 = (y0, z0), (y1, z1)
    return (
        pair_resultant(U0, V0) - pair_resultant(U0, V1)
        - pair_resultant(U1, V0) + pair_resultant(U1, V1)
    )


center_checks = 0
delta_R_values = []
for i in range(len(correct)):
    for j in range(i + 1, len(correct)):
        X0, X1 = correct[i]["X"], correct[j]["X"]
        S0, h0, Tau0, q0, Omega0 = natural_record(X0)
        S1, h1, Tau1, q1, Omega1 = natural_record(X1)
        assert score(X0) == score(X1)
        u, v = S1 - S0, h1 - h0
        zshift, yshift = Tau1 - Tau0, q1 - q0
        omega = Omega1 - Omega0
        assert u != 0

        # A02 row/column increments and centered square product.
        a, b = (u + v) // 2, (v - u) // 2
        c, d0 = (zshift + yshift) // 2, (yshift - zshift) // 2
        Wsquare = 9*c*d0
        assert Wsquare == Fraction(9*(yshift*yshift-zshift*zshift), 4)

        # A05 affine center, rewritten in A02's W_square coordinate.
        theta = Fraction(omega, 2) + Fraction(Wsquare, 6*u)
        theta_direct = Fraction(omega, 2) + Fraction(
            3*(yshift*yshift-zshift*zshift), 8*u
        )
        assert theta == theta_direct

        # A02 mixed-resultant identity is exactly the same center numerator.
        delta_R = mixed_resultant(X0, X1)
        delta_R_values.append(delta_R)
        lhs = 96*delta_R
        base = (v*v-u*u) * (
            24*h0*h0 + 24*h0*v + u*u + 7*v*v
        )
        rhs_A02 = base + 16*u*omega + 12*(yshift*yshift-zshift*zshift)
        rhs_center = base + 32*u*theta
        assert lhs == rhs_A02 == rhs_center
        center_checks += 1
assert center_checks == 105
assert len(set(delta_R_values)) == 105
assert len({int(value) % P1 for value in delta_R_values}) == 104

# ---------------------------------------------------------------------------
# 5. The A08 physical affine family has a constant quadratic W_square phase.
# ---------------------------------------------------------------------------
Sv = sum(u*u for u in V)
Qv = V[0]**2 - V[1]**2 - V[2]**2 + V[3]**2
Cstar = 9 * ((Qv*Qv - Sv*Sv) // 4)
assert Sv == 15864950 and Qv == 71820
assert Cstar == -566305830877725
phase_pairs = 0
for i in range(len(affine)):
    for j in range(i + 1, len(affine)):
        r0, r1 = affine[i]["r"], affine[j]["r"]
        X0, X1 = affine[i]["X"], affine[j]["X"]
        _, _, Tau0, q0, _ = natural_record(X0)
        _, _, Tau1, q1, _ = natural_record(X1)
        zshift, yshift = Tau1 - Tau0, q1 - q0
        Wsquare = 9 * ((zshift + yshift)//2) * ((yshift - zshift)//2)
        dr, Rsum = r1 - r0, r1 + r0

        # Exact polarized moment identities, reduced only after expansion.
        assert Wsquare % P1 == (Cstar * (dr*Rsum)**2) % P1
        assert zshift % P1 == (Sv * dr * Rsum) % P1
        assert zshift % P1 != 0
        assert pow(Wsquare % P1, (P1-1)//2, P1) == pow(Cstar % P1, (P1-1)//2, P1)
        phase_pairs += 1
assert phase_pairs == 4950

# ---------------------------------------------------------------------------
# 6. Abstract potential-code zero-mode stress test (not a physical counterexample).
# ---------------------------------------------------------------------------
n0 = 100
m0 = n0*n0
p0 = 10007
atom0 = Fraction(1, 2*m0)
mu0 = 2*m0*atom0
assert mu0 == 1 and atom0 <= Fraction(1, n0*n0)

# Records are indexed by i.  The scalar codes are potentials
# C_i=i, A_i=i, B_i=2i, Sigma_i=i, Omega_i=0.
# For every exact shift tau, connect i to i+tau when both are in range.
# Then DeltaTau=tau, W_square=-2*tau^2, and Theta=-tau/3.
nu_by_tau = []
for tau in range(1, m0):
    edge_count = m0 - tau
    delta_A, delta_B = tau, 2*tau
    delta_tau = (delta_A + delta_B)//3
    Wsquare = -delta_A*delta_B
    assert delta_tau == tau and Wsquare == -2*tau*tau
    assert pow(Wsquare % p0, (p0-1)//2, p0) == pow((-2) % p0, (p0-1)//2, p0)
    u_shift = tau
    theta = Fraction(Wsquare, 6*u_shift)
    assert theta == Fraction(-tau, 3)
    # One target per source for each shift; center fibre is exactly one.
    assert len({(i, i+tau) for i in range(edge_count)}) == edge_count
    nu_by_tau.append(edge_count * atom0 * atom0)

hybrid_energy = sum(value*value for value in nu_by_tau)
zero_mode = sum(nu_by_tau)
assert hybrid_energy <= Fraction(1, n0*n0)
assert zero_mode == Fraction(m0-1, 8*m0)
assert zero_mode > Fraction(1, 9)

# ---------------------------------------------------------------------------
# 7. Reproduce and diagnose the plus-sign regression in the integrator bridge.
# ---------------------------------------------------------------------------
wrong_plus = []
for r in range(1, 101):
    X = tuple(P1 * A0[i] + r * V[i] for i in range(4))
    x, y, z, w = X
    s, rr = x + w, y + z
    ap = x*x + x*w + w*w
    bp = y*y + y*z + z*z
    rho = [pow(u, 3, P1) for u in X]
    eta = (rho[0] + rho[3] - rho[1] - rho[2]) // P1
    if (gcd(s, rr), gcd(ap, bp), eta) == (1, 1, 0):
        wrong_plus.append(r)
assert wrong_plus == [
    7, 13, 17, 19, 23, 29, 35, 37, 43, 47, 49, 55, 59, 65, 85, 89, 97
]
wrong_roots = []
for r in wrong_plus:
    wrong_roots.extend(tuple(P1 * A0[i] + r * V[i] for i in range(4)))
assert len(wrong_roots) == len(set(wrong_roots)) == 4 * len(wrong_plus)

X10 = tuple(P1 * A0[i] + 10 * V[i] for i in range(4))
x, y, z, w = X10
t10 = score(X10)
ap10, bp10 = x*x + x*w + w*w, y*y + y*z + z*z
hplus10 = gcd(ap10, bp10)
assert hplus10 == 268 and t10 % hplus10 == 96
assert (x + w) * ap10 - (y + z) * bp10 != t10

# ---------------------------------------------------------------------------
# 8. Fixed-companion Vieta branch stitching (not B04's fixed-shape correspondence).
# ---------------------------------------------------------------------------
for _ in range(1000):
    kappa = random.randrange(P1)
    alpha = random.randrange(1, P1)
    radius = random.randrange(1, P1)
    anchor = random.randrange(P1)
    y = random.randrange(P1)

    def conic_polynomial(Y):
        return (
            3*alpha*Y*Y + 3*alpha*alpha*radius*Y
            + (alpha**3-1)*radius*radius
            + kappa*(alpha-1) - 3*anchor*anchor
            - 3*anchor*radius
        ) % P1

    y_star = (-alpha*radius-y) % P1
    x = (y+alpha*radius) % P1
    x_star = (y_star+alpha*radius) % P1
    assert conic_polynomial(y_star) == conic_polynomial(y)
    assert y_star == (-x) % P1 and x_star == (-y) % P1

# A cyclic binary branch word can switch only at a vertex fixed by reflection.
for ell in range(3, 9):
    for fixed_count in range(ell+1):
        fixed_vertices = set(range(fixed_count))
        valid_words = []
        for mask in range(1 << ell):
            bits = [(mask >> i) & 1 for i in range(ell)]
            transitions = {
                i for i in range(ell) if bits[(i-1) % ell] != bits[i]
            }
            if transitions <= fixed_vertices:
                valid_words.append(bits)
        expected = 2 if fixed_count == 0 else 2**fixed_count
        assert len(valid_words) == expected

# ---------------------------------------------------------------------------
# 9. B08 depth-one physical cycle: exact second digit and reflection lift.
# ---------------------------------------------------------------------------
B08_p = 51343
B08_n = 300
B08_t0 = 4672213
B08_t = B08_n**3 * B08_t0
B08_kappa = B08_t // B08_p
B08_records = [
    (8, 1, 69, 171),
    (8, 100, 251, 278),
    (158, 100, 155, 176),
    (158, 123, 34, 138),
    (123, 181, 9, 206),
    (181, 7, 292, 287),
    (21, 7, 121, 186),
    (21, 1, 63, 170),
]
B08_path = [1, 8, 100, 158, 123, 181, 7, 21, 1]
assert B08_t0 == 91 * B08_p
assert B08_t == 126149751000000
assert B08_kappa == 2457000000 and B08_kappa % B08_p == 32078
assert B08_t % B08_p == 0 and B08_t % (B08_p**2) != 0
assert B08_p > 2*B08_n and gcd(B08_p, B08_n) == 1

B08_root_set = {B08_n*i for i in range(1, B08_n+1)}
B08_graph_vertices = {B08_n*i for i in B08_path[:-1]}
B08_companions = {
    B08_n*v for record in B08_records for v in record[2:]
}
B08_all_roots = {
    B08_n*v for record in B08_records for v in record
}
assert len(B08_all_roots) == 24
assert len(B08_graph_vertices) == 8
assert len(B08_companions) == 16
assert B08_graph_vertices.isdisjoint(B08_companions)
assert B08_graph_vertices | B08_companions == B08_all_roots
B08_edges = {frozenset(record[:2]) for record in B08_records}
B08_path_edges = {
    frozenset((B08_path[i], B08_path[i+1]))
    for i in range(len(B08_path)-1)
}
assert B08_edges == B08_path_edges
assert len({tuple(sorted(record)) for record in B08_records}) == 8

B08_alpha, B08_J, B08_Q = [], [], []
for record in B08_records:
    x0, y0, z0, w0 = record
    X = tuple(B08_n*v for v in record)
    assert score(X) == B08_t
    x, y, z, w = X
    j, J = x-y, z-w
    q, qp = x*x+x*y+y*y, z*z+z*w+w*w
    assert j % B08_p and J % B08_p
    assert q % B08_p and qp % B08_p
    alpha = (j * pow(J, -1, B08_p)) % B08_p
    u_lift = (j-alpha*J)//B08_p
    v_lift = (qp-alpha*q)//B08_p
    assert (j-alpha*J) % B08_p == 0
    assert (qp-alpha*q) % B08_p == 0
    assert u_lift*q-J*v_lift == B08_kappa
    B08_alpha.append(alpha)
    B08_J.append(J)
    B08_Q.append(q)
assert len(set(B08_alpha)) == len(B08_records)
assert len(set(B08_J)) == len(B08_records)
assert len(set(B08_Q)) == len(B08_records)

# For X^3, the fixed-companion Vieta alternative is (x,y)->(-y,-x).
# No reflected positive root belongs to A_n because p>2n and p does not
# divide n: p | n(i+j) would force 2 <= i+j <= 2n < p.
assert all(
    (root + candidate) % B08_p != 0
    for root in B08_root_set for candidate in B08_root_set
)

# B04's distinct fixed-(alpha,L) slice: hold the normalized shape, vary r.
# The alternate Delta root is generally NOT the fixed-companion reflection.
B08_A_mod = {root % B08_p for root in B08_root_set}
B08_path_shape_data = []
for edge_index in range(len(B08_path)-1):
    path_x, path_y = B08_path[edge_index], B08_path[edge_index+1]
    stored = next(record for record in B08_records
                  if set(record[:2]) == {path_x, path_y})
    if stored[:2] == (path_x, path_y):
        oriented_record, sign = stored, 1
    else:
        sx, sy, sz, sw = stored
        oriented_record, sign = (sy, sx, sw, sz), -1
    x, y, z, w = (B08_n*v for v in oriented_record)
    assert score((x, y, z, w)) == sign*B08_t
    assert score((x, y, z, w)) % B08_p == 0

    r = (y-x) % B08_p
    alpha = ((w-z) * pow(r, -1, B08_p)) % B08_p
    L = ((z-x) * pow(r, -1, B08_p)) % B08_p
    A1 = (2*alpha*L + alpha*alpha - 1) % B08_p
    A2 = (3*alpha*L*L + 3*alpha*alpha*L + alpha**3 - 1) % B08_p
    W = (3*x) % B08_p
    Delta = (3*(y-x)) % B08_p
    conic_value = (
        A2*Delta*Delta + 3*A1*W*Delta
        + 3*(alpha-1)*W*W
    ) % B08_p
    assert A2 != 0 and conic_value == 0

    # The other root in B04's fixed-(alpha,L) Delta correspondence.
    Delta_alt = (-3*A1*W*pow(A2, -1, B08_p)-Delta) % B08_p
    assert Delta_alt != Delta
    r_alt = (Delta_alt * pow(3, -1, B08_p)) % B08_p
    alt_roots = (
        (x+r_alt) % B08_p,
        (x+L*r_alt) % B08_p,
        (x+(L+alpha)*r_alt) % B08_p,
    )
    assert all(root not in B08_A_mod for root in alt_roots)

    # In the pure-cube split case this alternative branch is homogeneous
    # in the anchor. Exhaust all 300 possible anchors in A, not only this edge.
    coeffs = tuple((root*pow(x, -1, B08_p)) % B08_p for root in alt_roots)

    # The actual branch has exactly its observed anchor as a physical lift.
    actual_coeffs = tuple(
        (root*pow(x, -1, B08_p)) % B08_p for root in (y, z, w)
    )
    actual_hits = []
    for index in range(1, B08_n+1):
        anchor = (B08_n*index) % B08_p
        if all((coefficient*anchor) % B08_p in B08_A_mod
               for coefficient in actual_coeffs):
            actual_hits.append(index)
    assert actual_hits == [path_x]

    anchor_hits = []
    pair_hits = []
    for index in range(1, B08_n+1):
        anchor = (B08_n*index) % B08_p
        membership = [
            (coefficient*anchor) % B08_p in B08_A_mod
            for coefficient in coeffs
        ]
        if all(membership):
            anchor_hits.append(index)
        if any(membership[a] and membership[b]
               for a in range(3) for b in range(a+1, 3)):
            pair_hits.append(index)
    assert not anchor_hits and not pair_hits
    B08_path_shape_data.append((path_x, path_y, sign, alpha, L, A2, coeffs))
assert len(B08_path_shape_data) == 8
# ---------------------------------------------------------------------------
# 10. Modular subgroup identity component: high-height root-disjoint cycles
#     exist on a sparse positive root set, but exact t and T do not match.
# ---------------------------------------------------------------------------
B10_p = 1009
B10_H_generator = 670
B10_H = {pow(B10_H_generator, k, B10_p) for k in range(28)}
assert all(B10_p % d for d in range(2, 32))
assert len(B10_H) == 28
assert pow(B10_H_generator, 28, B10_p) == 1
assert all(pow(B10_H_generator, k, B10_p) != 1 for k in range(1, 28))
B10_A = B10_H
B10_M = max(B10_A)
B10_n = len(B10_A)
assert B10_M == 1008 and B10_M < B10_p and B10_M < 2*B10_n*B10_n

B10_alpha, B10_L = 836, 395
B10_mu, B10_lc, B10_ld = 431, 339, 615
B10_A1 = (2*B10_alpha*B10_L+B10_alpha**2-1) % B10_p
B10_A2 = (
    3*B10_alpha*B10_L*B10_L
    + 3*B10_alpha*B10_alpha*B10_L
    + B10_alpha**3-1
) % B10_p
assert (B10_A1, B10_A2) == (212, 305)
assert B10_lc == (1+B10_L*(B10_mu-1)) % B10_p
assert B10_ld == (1+(B10_L+B10_alpha)*(B10_mu-1)) % B10_p
assert (
    B10_A2*(B10_mu-1)**2
    + 3*B10_A1*(B10_mu-1)
    + 3*(B10_alpha-1)
) % B10_p == 0

def B10_projective_height(num, den, prime):
    ratio = (num*pow(den, -1, prime)) % prime
    best = prime
    for k in range(1, isqrt(prime)+2):
        m = (k*ratio) % prime
        if m > prime//2:
            m -= prime
        m = abs(m)
        if m and gcd(k, m) == 1:
            best = min(best, max(k, m))
    return best

B10_beta = ((B10_ld-B10_mu)*pow(B10_lc-1, -1, B10_p)) % B10_p
assert B10_beta == 514
assert B10_projective_height(B10_alpha, 1, B10_p) == 29
assert B10_projective_height(B10_ld-B10_mu, B10_lc-1, B10_p) == 19
assert 16*29*29 >= B10_p and 16*19*19 >= B10_p

B10_mu_other = (
    2-3*B10_A1*pow(B10_A2, -1, B10_p)-B10_mu
) % B10_p
assert B10_mu_other == 128 and B10_mu_other not in B10_H
B10_K = {pow(B10_mu, k, B10_p) for k in range(7)}
B10_C = {B10_lc*k % B10_p for k in B10_K}
B10_D = {B10_ld*k % B10_p for k in B10_K}
assert len(B10_K) == len(B10_C) == len(B10_D) == 7
assert B10_K.isdisjoint(B10_C)
assert B10_K.isdisjoint(B10_D)
assert B10_C.isdisjoint(B10_D)
assert pow(B10_mu, 7, B10_p) == 1
assert all(pow(B10_mu, k, B10_p) != 1 for k in range(1, 7))

def B10_cycle_for_rep(rep):
    cycle = [rep]
    for _ in range(7):
        cycle.append(cycle[-1]*B10_mu % B10_p)
    records = [
        (cycle[i], cycle[i+1],
         B10_lc*cycle[i] % B10_p,
         B10_ld*cycle[i] % B10_p)
        for i in range(7)
    ]
    return cycle, records

B10_cycle, B10_records = B10_cycle_for_rep(1)
assert B10_cycle == [1, 431, 105, 859, 935, 394, 302, 1]
B10_cycle_support = {root for record in B10_records for root in record}
assert len(B10_cycle_support) == 21
B10_exact_t, B10_exact_T = [], []
B10_g1, B10_g2, B10_omega = [], [], []
for x, z, c, d in B10_records:
    assert all(root in B10_A for root in (x, z, c, d))
    assert len({x, z, c, d}) == 4
    assert ((d-c)*pow(z-x, -1, B10_p)) % B10_p == B10_alpha
    assert ((c-x)*pow(z-x, -1, B10_p)) % B10_p == B10_L
    t_exact = x**3-z**3-c**3+d**3
    assert t_exact != 0 and t_exact % B10_p == 0
    assert t_exact % (B10_p**2) != 0
    s, rr = x+d, z+c
    aa, bb = x*x-x*d+d*d, z*z-z*c+c*c
    g0, h0 = gcd(s, rr), gcd(aa, bb)
    assert all(value % B10_p for value in (s, rr, aa, bb, g0, h0))
    assert t_exact % (g0*h0) == 0
    T_exact = t_exact // (g0*h0)
    assert T_exact % B10_p == 0 and T_exact % (B10_p**2) != 0
    omega = (d-c)*(z*z+z*x+x*x) - (z-x)*(d*d+d*c+c*c)
    B10_exact_t.append(t_exact)
    B10_exact_T.append(T_exact)
    B10_g1.append((x**3-z**3) % B10_p)
    B10_g2.append((x**3-c**3) % B10_p)
    B10_omega.append(omega % B10_p)
assert len(set(B10_exact_t)) == 7
assert len(set(B10_exact_T)) == 7
assert len(set(B10_g1)) == len(set(B10_g2)) == len(set(B10_omega)) == 7

# Reconcile the new main-agent two-transition coordinates on this same cycle.
B10_transitions = []
for x, z, c, d in B10_records:
    u = z**3-d**3
    v = x**3-c**3
    t_exact = v-u
    sigma = u+v
    rho = u % B10_p
    k = (u-rho)//B10_p
    kp = (v-rho)//B10_p
    kappa = t_exact//B10_p
    theta = k+kp
    assert v-u == t_exact and u+v == sigma
    assert kp-k == kappa
    assert sigma == 2*rho+B10_p*theta
    B10_transitions.append((u,v,t_exact,sigma,rho,kappa,theta))
assert len({row[4] for row in B10_transitions}) == 7
assert len({row[3] for row in B10_transitions}) == 7
assert len({row[6] for row in B10_transitions}) == 7
assert len({row[5] for row in B10_transitions}) == 7
assert [row[4] for row in B10_transitions] == B10_g2

B10_adjacent_residues = []
for i in range(7):
    d_i = B10_records[i][3]
    c_next = B10_records[(i+1) % 7][2]
    lhs = 2*(d_i**3-c_next**3)
    rhs = (
        B10_transitions[(i+1) % 7][3]-B10_transitions[i][3]
        + B10_transitions[i][2]+B10_transitions[(i+1) % 7][2]
    )
    assert lhs == rhs
    B10_adjacent_residues.append((d_i**3-c_next**3) % B10_p)
assert all(B10_adjacent_residues)
assert len(set(B10_adjacent_residues)) == 7

# Exhaust every possible lift r or r+p for the 21 used residue classes.
# No choice yields one common exact t on the whole directed C7.
B10_used_residues = sorted(B10_cycle_support)
B10_residue_index = {r: i for i, r in enumerate(B10_used_residues)}
B10_cube_choices = [(r**3, (r+B10_p)**3) for r in B10_used_residues]
B10_record_indices = [
    tuple(B10_residue_index[r] for r in record)
    for record in B10_records
]
B10_common_second_digit_found = False
for mask in range(1 << len(B10_used_residues)):
    edge_digits = []
    for ia, ib, ic, id0 in B10_record_indices:
        ca = B10_cube_choices[ia][(mask >> ia) & 1]
        cb = B10_cube_choices[ib][(mask >> ib) & 1]
        cc = B10_cube_choices[ic][(mask >> ic) & 1]
        cd = B10_cube_choices[id0][(mask >> id0) & 1]
        edge_level = ca-cb-cc+cd
        edge_digits.append((edge_level // B10_p) % B10_p)
    if len(set(edge_digits)) == 1:
        B10_common_second_digit_found = True
        break
assert not B10_common_second_digit_found

# The 28 anchors split into four K-cosets, each giving a root-disjoint C7.
B10_remaining = set(B10_H)
B10_cycle_count = 0
while B10_remaining:
    rep = min(B10_remaining)
    coset = {rep*k % B10_p for k in B10_K}
    B10_remaining -= coset
    cyc, recs = B10_cycle_for_rep(rep)
    support = {root for record in recs for root in record}
    assert len(coset) == 7 and len(support) == 21
    assert set(cyc[:-1]) == coset
    ts = [x**3-z**3-c**3+d**3 for x,z,c,d in recs]
    assert all(t % B10_p == 0 and t % (B10_p**2) != 0 for t in ts)
    assert len(set(ts)) == 7
    B10_cycle_count += 1
assert B10_cycle_count == 4

# ---------------------------------------------------------------------------
# 11. A08 six-way taxicab amplifier: raw graph cycles are not fully rainbow.
# ---------------------------------------------------------------------------
S = [
    (582162, 28906206),
    (3064173, 28894803),
    (8519281, 28657487),
    (16218068, 27093208),
    (17492496, 26590452),
    (18289922, 26224366),
]
Ttax = 24153319581254312065344
P2 = 1000000007
A, B = P2 + 31, 31
assert P2 % 3 == 2
assert all(u**3 + v**3 == Ttax for u, v in S)

tax = []
for i, (ui, vi) in enumerate(S):
    for j, (uj, vj) in enumerate(S):
        if i == j:
            continue
        x, y, z, w = A*ui, B*uj, B*vj, A*vi
        t = score((x, y, z, w))
        assert t == (A**3 - B**3) * Ttax
        s, rr = x + w, y + z
        aa, bb = x*x - x*w + w*w, y*y - y*z + z*z
        assert s*aa - rr*bb == t
        rho = [pow(u, 3, P2) for u in (x, y, z, w)]
        carry0 = rho[0] + rho[3] - rho[1] - rho[2]
        assert carry0 % P2 == 0
        eta = carry0 // P2
        g0, h0 = gcd(s, rr), gcd(aa, bb)
        row = (x**3 - y**3) % P2
        N = 4*t - s**3 + rr**3
        assert N != 0 and row != 0
        assert all(value % P2 for value in (s, rr, aa, bb))
        tax.append({
            "i": i, "j": j, "x": x, "y": y, "z": z, "w": w,
            "t": t, "g0": g0, "h0": h0, "eta": eta,
            "row": row, "T": t // (g0*h0),
        })

assert len(tax) == 30
assert len({d["t"] for d in tax}) == 1
assert len({d["row"] for d in tax}) == 30
tax_groups = defaultdict(list)
for d in tax:
    tax_groups[(d["T"], d["eta"])].append((d["i"], d["j"]))
assert max(map(len, tax_groups.values())) == 2
common_tax = [(key, value) for key, value in tax_groups.items() if len(value) == 2]
assert common_tax == [
    ((931000106134004033092023350411, 0), [(1, 2), (2, 1)])
]
assert common_tax[0][0][0] % P2 == 0

# There are 24 physical roots (12 A-scaled and 12 B-scaled).
physical_roots = set()
for u, v in S:
    physical_roots.update((A*u, A*v, B*u, B*v))
assert len(physical_roots) == 24

# The raw graph is K_{6,6} minus its diagonal and contains this C4.
cycle = [(0, 1), (2, 1), (2, 3), (0, 3)]
lookup = {(d["i"], d["j"]): d for d in tax}
assert all(edge in lookup for edge in cycle)
companions = [(lookup[e]["z"], lookup[e]["w"]) for e in cycle]
assert companions[0][0] == companions[1][0]  # B*v_1 repeats
assert companions[1][1] == companions[2][1]  # A*v_2 repeats
assert companions[2][0] == companions[3][0]  # B*v_3 repeats
assert companions[3][1] == companions[0][1]  # A*v_0 repeats

# The only common (T,eta) pair is itself a disjoint matching, not a cycle.
pair = [lookup[(1, 2)], lookup[(2, 1)]]
assert set((pair[0]["x"], pair[0]["y"], pair[0]["z"], pair[0]["w"])).isdisjoint(
    set((pair[1]["x"], pair[1]["y"], pair[1]["z"], pair[1]["w"]))
)

print("PASS")
print("A08 critical affine: 15 root-disjoint records; (g0,h0,eta)=(1,37,0)")
print("common T:", T1)
print("common lifted shift:", correct[0]["shift"])
print("distinct row colors / integer Omega:", 15, 15)
print("plus-sign false group:", len(wrong_plus), "records; at r=10, gcd=268 but 268 does not divide t")
print("A08 taxicab amplifier: 30 common-level records; max common (T,eta) fibre=2")
print("raw C4 companion labels repeat:", companions)
print("B02 supplied-coordinate calibration: alpha=211, 15 distinct (J,Q) codes")
print("A08 Jacobi phase Omega_cofactor/g is constant:", cofactor_ratios[0])
print("A08 mixed resultant transitions: 105 distinct exact values")
print("fixed-companion Vieta branch tests: 1000 conics and cycle words PASS")
print("B08 depth-one cycle: p||t, 8 unique supports, 24 physical roots; reflection has no positive lift")
print("B08 B04 fixed-(alpha,L): each original shape has exactly one physical anchor; alternatives have no pairwise lift")
print("B10 subgroup control: 4 high-height root-disjoint C7s; cross rows, Sigma, theta and adjacent companion differences are rainbow")
print("B10 subgroup one-carry audit: no common second digit t/p mod p among 2^21 lifts")
print("A08 physical affine switches: 4950 pairs share one quadratic W_square character")
print("abstract potential-code model: hybrid L2 =", hybrid_energy, "but beta=0 =", zero_mode)
print("A02/A05 affine-center identity: checked", center_checks, "same-level record pairs")
