#!/usr/bin/env python3
"""Physical witness: A01 native (gamma,chi) labels do not resolve exact DeltaT lifts."""

P = lambda x: x**3
p = 47

# For each x below, w is the unique residue with x^3+w^3 == 1 (mod p).
# Store literal integer score S=x^3+w^3 and pure-cubic pair potential Phi.
pairs = {
    2:  (2, 31),
    25: (25, 3),
    24: (24, 8),
    5:  (5, 4),
    8:  (8, 24),
    4:  (4, 5),
    3:  (3, 25),
}

def data(i):
    x, w = pairs[i]
    S = P(x) + P(w)
    Phi = (3 * (x*x + w*w)) % p
    assert S % p == 1
    return x, w, S, Phi

def record(i, j):
    xi, wi, Si, Ai = data(i)
    xj, wj, Sj, Bj = data(j)
    # A01 physical order (x_i, x_j, w_j, w_i).
    roots = (xi, xj, wj, wi)
    assert len(set(roots)) == 4
    assert 0 not in roots
    t = Si - Sj
    row = (P(xi) - P(xj)) % p
    assert row != 0
    return {
        "outer_index": i,
        "inner_index": j,
        "roots": roots,
        "t": t,
        "row": row,
        "S_outer": Si,
        "code": (1, Ai, Bj),
    }

def covariance_atom(q_ij, r_ij):
    q = record(*q_ij)
    r = record(*r_ij)
    assert q["t"] == r["t"] != 0
    roots = q["roots"] + r["roots"]
    assert len(set(roots)) == 8
    Cq, Aq, Bq = q["code"]
    Cr, Ar, Br = r["code"]
    tau = (Cr - Cq) % p
    prod = ((Ar - Aq) * (Br - Bq)) % p
    W = (-prod) % p
    DeltaT = r["S_outer"] - q["S_outer"]
    assert DeltaT % p == tau
    return q, r, tau, prod, W, DeltaT

# Atom A.
qA, rA, tauA, prodA, WA, dTA = covariance_atom((2, 25), (24, 5))
# Atom B.
qB, rB, tauB, prodB, WB, dTB = covariance_atom((8, 4), (2, 3))

assert qA["t"] == rA["t"] == qB["t"] == rB["t"] == 14147 == 301 * p
assert (tauA, tauB) == (0, 0)
assert (prodA, prodB) == (37, 37)
assert (WA, WB) == (10, 10)
assert dTA == -15463 == -329 * p
assert dTB ==  15463 ==  329 * p
assert dTA != dTB

# Native A01 gamma and Mellin chi see only (tau, W), so the two atoms
# receive exactly the same spectral multiplier e_p(-gamma*tau) chi(W)
# for every gamma and every multiplicative character chi.
assert (tauA, WA) == (tauB, WB)

print("fixed_level", qA["t"])
print("rows_A", qA["row"], rA["row"])
print("rows_B", qB["row"], rB["row"])
print("native_labels", tauA, WA)
print("exact_outer_shifts", dTA, dTB)
print("a01_gamma_chi_exact_shift_blindness=PASS")


# Stronger cofactor/Jacobi blindness fixture.
# Use q=(2,25), r=(24,4); reverse the covariance direction for the
# second atom. Both records have the same normalized cofactor ratio Omega/g.
def cofactor_ratio(rec):
    x, y, z, w = rec["roots"]
    j = x - y
    jp = z - w
    q = x*x + x*y + y*y
    qp = z*z + z*w + w*w
    Omega = j*qp - jp*q
    lam = (Omega % p) * pow(rec["row"], -1, p) % p
    return Omega, lam

qC, rC, tauC, prodC, WC, dTC = covariance_atom((2, 25), (24, 4))
Omega_qC, lam_qC = cofactor_ratio(qC)
Omega_rC, lam_rC = cofactor_ratio(rC)

assert qC["t"] == rC["t"] == 14147
assert (tauC, WC) == (0, 10)
assert dTC == -15463 == -329 * p
assert (lam_qC, lam_rC) == (35, 35)

# Reverse the covariance pair. Native (tau,W) and both per-record
# normalized cofactor ratios stay unchanged, while DeltaT changes sign.
qD, rD, tauD, prodD, WD, dTD = covariance_atom((24, 4), (2, 25))
Omega_qD, lam_qD = cofactor_ratio(qD)
Omega_rD, lam_rD = cofactor_ratio(rD)

assert (tauD, WD) == (0, 10)
assert dTD == 15463 == 329 * p
assert (lam_qD, lam_rD) == (35, 35)
assert (tauC, WC, lam_qC, lam_rC) == (tauD, WD, lam_qD, lam_rD)
assert dTC == -dTD

print("cofactor_ratios", lam_qC, lam_rC)
print("exact_shifts_with_same_gamma_chi_jacobi_labels", dTC, dTD)
print("a01_gamma_chi_cofactor_exact_shift_blindness=PASS")


# Stronger full paired-B09 quotient-holonomy blindness witness.
def Q(a, b):
    return (a*a + a*b + b*b) % p

def theta_chord(source, target):
    x, y = source
    z, w = target
    j = (x-y) % p
    k = (z-w) % p
    q = Q(x, y)
    qd = Q(z, w)
    assert j and q and (z-x) % p and Q(z, x)
    lam = (qd * pow(q, -1, p) - k * pow(j, -1, p)) % p
    N = (((z-x) % p) * Q(w, y) - ((w-y) % p) * Q(z, x)) % p
    D = (((z-x) % p) * Q(z, x)) % p
    mu = N * pow(D, -1, p) % p
    assert lam and mu
    theta = lam * pow(mu, -1, p) % p
    return lam, mu, theta

def opposite_b09(record_q, record_d):
    x, y, xp, yp = record_q["roots"]
    u, v, up, vp = record_d["roots"]
    # R_+=(x,y,u,v), R_-=(u',v',x',y')
    plus = theta_chord((x, y), (u, v))
    minus = theta_chord((up, vp), (xp, yp))
    return plus, minus

qE, dE, tauE, prodE, WE, dTE = covariance_atom((2, 44), (7, 21))
qF, dF, tauF, prodF, WF, dTF = covariance_atom((7, 21), (2, 44))

assert qE["t"] == dE["t"] == qF["t"] == dF["t"] == -55601 == -1183 * p
assert (tauE, WE) == (tauF, WF) == (0, 17)
assert dTE ==  21197 ==  451 * p
assert dTF == -21197 == -451 * p

b09_E = opposite_b09(qE, dE)
b09_F = opposite_b09(qF, dF)
assert b09_E == b09_F == ((28, 31, 10), (14, 24, 28))

print("paired_b09_labels", b09_E)
print("paired_b09_exact_shifts", dTE, dTF)
print("paired_b09_quotient_exact_shift_blindness=PASS")


# Literal B04/C04 graph voltage DOES distinguish the paired-B09 blindness fixture.
def graph_voltage(record_q, record_d):
    x, y, z, w0 = record_q["roots"]
    a, b, c, d0 = record_d["roots"]
    g = record_q["row"]
    h = record_d["row"]
    den1 = ((x-y) - (a-b)) % p
    den2 = ((z-w0) - (c-d0)) % p
    assert den1 and den2
    W1 = ((a-x) * (g-h)) % p * pow(den1, -1, p) % p
    W2 = ((c-z) * (g-h)) % p * pow(den2, -1, p) % p
    return (W1-W2) % p

H_E = graph_voltage(qE, dE)
H_F = graph_voltage(qF, dF)
assert H_E == 27
assert H_F == 20 == (-H_E) % p
assert H_E != H_F

print("literal_graph_voltages", H_E, H_F)
print("graph_voltage_separates_exact_shift_blindness_fixture=PASS")
