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
