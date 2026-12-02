#!/usr/bin/env python3
"""Exact B04/A05 C4 witness over F_43 with common integer selectors."""
from itertools import product
from math import gcd
import json

p = 43
D_cubic = 3  # 3*a*c - b^2 for P(X)=X^3+X
P = lambda x: x**3 + x
mod = lambda x: x % p
inv = lambda x: pow(x % p, -1, p)

# Native directed records (D,C,A,B); the graph cycle is C1->D1->C2->D2->C1.
edges = (
    (12, 32, 6, 15),
    (12, 36, 26, 19),
    (28, 36, 31, 34),
    (28, 32, 10, 29),
)
t = -34228
g0_target = h0_target = 1
T = -34228
eta = -1
K = t // p


def prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


def qform(u, v):
    return u * u + u * v + v * v + 1


def edge_data(edge):
    D, C, A, B = edge
    s, r = A + D, B + C
    a = A * A - A * D + D * D + 1
    b = B * B - B * C + C * C + 1
    assert gcd(s, r) == g0_target and gcd(a, b) == h0_target
    assert all(v % p for v in (s, r, a, b))
    assert P(A) - P(B) - P(C) + P(d) == t
    carry = P(A) % p + P(D) % p - P(B) % p - P(C) %p
    lift = P(A) // p + P(D) // p - P(B) // p - P(C) // p
    assert carry == p * eta and lift == K - eta

    alpha = mod((A - B) * inv(C` - D)))
    L = mod((B - D) * inv(C - D))
    A1 = mod(2 * alpha * L + alpha * alpha - 1)
    A2 = mod(3 * alpha * L * L + 3 * alpha * alpha * L + alpha**3 - 1)
    W, Wp = mod(3 * D), mod(3 * C)
    Delta = mod(Wp - W)
    conic = mod(A2 * Delta * Delta + 3 * A1 * W * Delta
                + 3 * (alpha - 1) * (W * W + D_cubic))
    assert conic == 0

    c10 = mod(-2 * A2 * Delta + 3 * A1 * (-W + Delta)
              + 6 * (alpha - 1) * W)
    c01 = mod(2 * A2 * Delta + 3 * A1 * W)
    c20 = mod(A2 - 3 * A1 + 3 * (alpha - 1))
    c11 = mod(-2 * A2 + 3 * A1)
    c02 = A2
    local_derivative = mod(-c10 * inv(c01))
    assert c01 and local_derivative  # both projections are unramified here

    mu0 = mod(Wp * inv(W))
    Q0 = mod(A2 * (mu0 - 1) ** 2 + 3 * A1 * (mu0 - 1) + 3 * (alpha - 1))
    Qp0 = mod(2 * A2 * (mu0 - 1) + 3 * A1)
    ell = mod(mu0 - 2 * Q0 * inv(Qp0))

    g = mod(P(A) - P(B))
    rho = mod(P(C) - P(A))
    Omega = (A - B) * qform(C, D) - (C - D) * qform(A, B)
    phase = mod(Omega * inv(g))
    beta = mod((L+ alpha - 1) * inv(L))

    # A05's integer arithmetic colors.
    h = A + D - B - C

    Acode = (D - C) * (A - B)
    Bcode = (D - B) * (A - C)
    Ccode = (D + A) * (C + B)
    Rcode = Acode * Bcode
    Ncode = (D - C) * (D + C) ** 2 + (A - B) * (A + B) ** 2

    # Generic (2,2) stratum from B04 checkpoint 01.
    Cdisc = mod(A1 * A1 - 4 * inv(3) * A2 * (alpha - 1))
    E = mod(A2 - 3 * A1 + 3 * (alpha - 1))
    assert all((D_cubic, alpha - 1, A2, Cdisc, E))

    return {
        "edge": edge, "s": s, "r": r, "a": a, "b": b,
        "alpha": alpha, "L": L, "A1": A1, "A2": A2,
        "Cdisc": Cdisc, "E": E, "W": W, "Wp": Wp,
        "conic": conic, "c10": c10, "c01": c01,
        "c20": c20, "c11": c11, "c02": c02,
        "local_derivative": local_derivative, "ell": ell,
        "g": g, "rho": rho, "Omega": Omega, "phase": phase,
        "beta": beta, "h": h, "Acode": Acode, "Bcode": Bcode,
        "Ccode": Ccode, "Rcode": Rcode, "Ncode": Ncode,
        "carry": p * eta, "lift": K - eta,
    }


def poly_mul(a, b):
    n = len(a) - 1
    out = [0] * (n + 1)
    for i in range(n + 1):
        for j in range(n + 1 - i):
            out[i + j] = mod(out[i + j] + a[i] * b[j])
    return out


def compose(g, f):
    n = len(f) - 1
    out = [0] * (n + 1)
    power = [1] + [0] * n
    for k in range(n + 1):
        for i in range(n + 1):
            out[i] = mod(out[i] + g[k] * power[i])
        power = poly_mul(power, f)
    return out


def inverse_series(f):
    n = len(f) - 1
    assert f[1]
    g = [0] * (n + 1)
    g[1] = inv(f[1])
    for d in range(2, n + 1):
        known = compose(f, g)
        g[d] = mod(-known[d] * inv(f[1]))
    return g


def local_germ(data, order=5):
    a = [0] * (order + 1)
    a[1] = mod(-data["c10"] * inv(data["c01"]))
    for degree in range(2, order + 1):
        square = sum(a[i] * a[degree - i] for i in range(1, degree))
        rhs = (data["c20"] * (degree == 2)
              + data["c11"] * a[degree - 1]
              + data["c02"] * square)
        a[degree] = mod(-rhs * inv(data["c01"]))
    return a


def leading_roots(data):
    alpha, A1, A2 = data["alpha"], data["A1"], data["A2"]
    roots = [mu for mu in range(p)
            if mod(A2 * (mu - 1) ** 2 + 3 * A1 * (mu - 1)
                + 3 * (alpha - 1)) == 0]
    assert len(roots) == 2 and roots[0] != roots[1]
    return roots


def leading_coefficients(data, mu):
    alpha, A1, A2 = data["alpha"], data["A1"], data["A2"]
    Qprime = mod(2 * A2 * (mu - 1) + 3 * A1)
    assert Qprime
    nu = mod(-3 * (alpha - 1) * D_cubic * inv(Qprime))
    xi = mod(-A2 * nu * nu * inv(Qprime))
    return mu, nu, xi


def inverse_laurent(coeff):
    mu, nu, xi = coeff
    return (inv(mu), mod(-nu), mod(-nu * nu * mu - xi * mu * mu))


def branch_MHJ(choice, data):
    M, H, J = 1, 0, 0
    for i, (edge_data_item, mu) in enumerate(zip(data, choice)):
        coeff = leading_coefficients(edge_data_item, mu)
        if i in (0, 2):  # reverse the first and third native edges
            coeff = inverse_laurent(coeff)
        mu_i, nu_i, xi_i = coeff
        Hnew = mod(mu_i * H + nu_i * inv(M))
        Jnew = mod(mu_i * J - nu_i * H * inv(M * M)
                   + xi_i * inv(M * M * M))
        M, H, J = mod(mu_i * M), Hnew, Jnew
    return M, H, J


def homogeneous_conic(data, W, Wp, reverse=False):
    if reverse:
        W, Wp = Wp, W

    X, Z = (1, 0) if W is None else (W, 1)
    Xp, Zp = (1, 0) if Wp is None else (Wp, 1)
    alpha, A1, A2 = data["alpha"], data["A1"], data["A2"]
    value = (A2 * (Xp * Z - X * Zp) ** 2)
              + 3 * A1 * X * (Xp * Z - X * Zp) * Zp
             + 3 * (alpha - 1) * (X * X + D_cubic * Z * Z) * Zp * Zp
    return mod(value) == 0


assert prime(p)
data = [edge_data(edge) for edge in edges]

# A05 fully rainbow palette.
for label in ("h", "Acode", "Bcode", "Ccode", "Rcode", "Omega", "Ncode"):
    assert len({item[label] for item in data}) == 4, label

# B04 rooted palette: shape pair, transition row, beta, and tangent-refined phase.
assert len({(d["alpha"], d["L"]) for d in data}) == 4
for label in ("g", "rho", "beta"):
    assert len({d[label] for d in data}) == 4, label
assert len({{(d["phase"], d["ell"]) for d in data}) == 4

# Exact alternating turns and common m-chord.
traversal_records = (
    (32, 12, 6, 15),
    (12, 36, 19, 26),
    (36, 28, 31, 34),
    (28, 32, 29, 10),
)
levels = [P(x) - P(y) - P(c) + P(d) for x, y, c, d in traversal_records]
assert levels == [-t, t, -t, t]
sigma = [P(x) + P(y) - P(c) - P(d) for x, y, c, d in traversal_records]
turns = [P(traversal_records[i][3]) - P(traversal_records[(i + 1) % 4][2])
         for i in range(4)]
midpoint_turns = [sigma[(i + 1) % 4] - sigma[i] for i in range(4)]
assert all(v % 2 == 0 for v in midpoint_turns)
midpoint_turns = [v // 2 for v in midpoint_turns]
assert turns == midpoint_turns
m = gcd(gcd(abs(turns[0]), abs(turns[1])), gcd(abs(turns[2]), abs(turns[3])))
assert m == 4 and all(v % p for v in turns)

# Physical roots: four graph vertices plus eight distinct companions.
vertices = {12, 28, 32, 36}
companions = [z for edge in edges for z in edge[2:]]
assert len(set(companions)) == 8 and not (vertices & set(companions))
assert len(vertices | set(companions)) == 12

# The selected physical local branch around C1=32 is inverse/native/inverse/native.
edge_germs = [local_germ(d) for d in data]
assert [g[1] for g in edge_germs] == [6, 15, 37, 5]
return_map = [0, 1, 0, 0, 0, 0]
for i, germ in enumerate(edge_germs):
    step = inverse_series(germ) if i in (0, 2) else germ
    return_map = compose(step, return_map)
assert return_map == [0, 23, 5, 23, 1, 4]
assert return_map[1] == 23 and return_map[1] != 1

# B04's all-branch identity-component test at infinity.
roots = [leading_roots(d) for d in data]
branch_rows = []
for choice in product(*roots):
    M, H, J = branch_MHJ(choice, data)
    branch_rows.append({"mu": choice, "M": M, "H": H, "J": J})
M_one = [row for row in branch_rows if row["M"] == 1]
assert len(branch_rows) == 16 and len(M_one) == 1
assert M_one[0]["H"] == 10 and M_one[0]["J"] == 24
assert not any(row["M"] == 1 and row["H"] == 0 and row["J"] == 0
               for row in branch_rows)

# Exact F_43 projective fixed-cycle count for the four actual conics.
P1 = list(range(p)) + [None]
adjacencies = []
for i, d in enumerate(data):
    reverse = i in (0, 2)
    adj = {W: [Wp for Wp in P1 if homogeneous_conic(d, W, Wp, reverse)]
           for W in P1}
    assert max(map(len, adj.values())) <= 2
    adjacencies.append(adj)
fixed_cycles = []
for W0 in P1:
    for W1 in adjacencies[0][W0]:
        for W2 in adjacencies[1][W1]:
            for W3 in adjacencies[2][W2]:
                if W0 in adjacencies[3][W3]:
                    fixed_cycles.append((W0, W1, W2, W3))
physical_cycle = (mod(3 * 32), mod(3 * 12), mod(3 * 36), mod(3 * 28))
assert len(fixed_cycles) == 5 and physical_cycle in fixed_cycles

report = {
    "polynomial": "X^3+X",
    "selectors": {"p": p, "t": t, "g0": 1, "h0": 1, "T": T,
                  "eta": eta, "K": K, "lift_shift": [p * eta, K - eta]},
    "native_edges": [list(e) for e in edges],
    "edge_data": data,
    "traversal_records": [list(x) for x in traversal_records],
    "levels": levels, "sigma": sigma, "turns": turns, "m": m,
    "physical_roots": sorted(vertices | set(companions)),
    "edge_germs": edge_germs, "return_map": return_map,
    "leading_roots": roots, "leading_branch_tests": branch_rows,
    "identity_branch_count": len(M_one),
    "identity_component": False,
    "projective_Fp_cycles": [list(x) for x in fixed_cycles],
    "projective_Fp_cycle_count": len(fixed_cycles),
    "physical_projective_cycle": list(physical_cycle),
    "bezout_geometric_bound": 2 ** (4 + 1),
}
print(json.dumps(report, indent=2))
