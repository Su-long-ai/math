#!/usr/bin/env python3
"""Exact B08 bipartite high-high C10 certificate.

Run:
    python auxiliary/B08/bipartite_high_high_c10.py

The exhaustive scan is restricted to P(x)=x^3+x, p=20231, t=2p,
roots 1..2000, g0=1, h0=2, eta=0. It finds 265 high-high physical
four-root supports (four orientations each) and verifies one genuinely
support-distinct, 5-colour-rainbow bipartite C10 with 30 distinct roots.
"""
from collections import defaultdict
from math import gcd, isqrt

P = 20231
T_LEVEL = 2 * P
M_SCAN = 2000
CYCLE = [
    (117, 165, 151, 80),
    (400, 165, 771, 803),
    (400, 549, 497, 277),
    (743, 549, 752, 875),
    (743, 784, 517, 405),
    (633, 784, 1367, 1325),
    (633, 669, 364, 134),
    (947, 669, 1097, 1232),
    (947, 890, 368, 579),
    (117, 890, 972, 599),
]
CYCLE_VERTICES = [
    ("L", 117), ("R", 165), ("L", 400), ("R", 549),
    ("L", 743), ("R", 784), ("L", 633), ("R", 669),
    ("L", 947), ("R", 890),
]


def f(x):
    return x*x*x + x


def inv(x):
    x %= P
    if x == 0:
        raise AssertionError("unexpected p-nonunit")
    return pow(x, -1, P)


def projective_height(num, den):
    """min max(k, |m|), k*num/den == m (mod p), primitive k,m."""
    alpha = (num * inv(den)) % P
    best = P
    for k in range(1, isqrt(P) + 2):
        m = (k * alpha) % P
        if m > P // 2:
            m -= P
        m = abs(m)
        if m and gcd(k, m) == 1:
            best = min(best, max(k, m))
    return best


def edge_data(D, C, A, B):
    # Exact primitive determinant selector.
    s, r = A + D, B + C
    a = A*A - A*D + D*D + 1
    b = B*B - B*C + C*C + 1
    g0, h0 = gcd(s, r), gcd(a, b)
    assert (g0, h0) == (1, 2)
    assert all(v % P for v in (s, r, a, b))
    assert f(A) - f(B) - f(C) + f(D) == T_LEVEL

    # Exact first-prime borrow and lifted shift.
    rho = [f(x) % P for x in (A, D, B, C)]
    eta_num = rho[0] + rho[1] - rho[2] - rho[3]
    assert eta_num == 0
    quotient = (
        f(A)//P + f(D)//P - f(B)//P - f(C)//P
    )
    assert quotient == 2

    # Two actual projective switch ratios and their heights.
    alpha = ((A-B) * inv(C-D)) % P
    L = ((B-D) * inv(C-D)) % P
    beta = ((L + alpha - 1) * inv(L)) % P
    # Support-two-switch-conic §3 discriminant; for P=X^3+X, w0=D and K=1.
    anchor_discriminant = (
        (alpha-1) * (3*(alpha*alpha+alpha+1)*D*D-(alpha**3-4))
    ) % P
    assert anchor_discriminant != 0
    H1 = projective_height(A-B, C-D)
    H2 = projective_height(A-C, B-D)
    assert 16*H1*H1 >= P and 16*H2*H2 >= P

    # Actual switch conic at W=3D, W'=3C and its unramified tangent.
    A1 = (2*alpha*L + alpha*alpha - 1) % P
    A2 = (3*alpha*L*L + 3*alpha*alpha*L + alpha**3 - 1) % P
    W, Wp = (3*D) % P, (3*C) % P
    delta = (Wp - W) % P
    residual = (
        A2*delta*delta + 3*A1*W*delta
        + 3*(alpha-1)*(W*W+3)
    ) % P
    assert residual == 0
    mu = (Wp * inv(W)) % P
    Q = (
        A2*(mu-1)**2 + 3*A1*(mu-1) + 3*(alpha-1)
    ) % P
    Qp = (2*A2*(mu-1) + 3*A1) % P
    assert Qp != 0
    ell = (mu - 2*Q*inv(Qp)) % P

    # Five B04 palette colours and exact integer cofactor.
    g = (f(A)-f(B)) % P
    cross = (f(C)-f(A)) % P
    q = lambda x, y: x*x+x*y+y*y+1
    Omega = (A-B)*q(C,D) - (C-D)*q(A,B)
    phase = (Omega * inv(g)) % P

    # Full A05 palette coordinates (h is the remaining collision).
    h = D-C-B+A
    A05_A = (D-C)*(A-B)
    A05_B = (D-B)*(A-C)
    A05_C = (D+A)*(C+B)
    A05_R = A05_A*A05_B
    j, k, S, U = D-C, A-B, D+C, A+B
    A05_N = j*S*S+k*U*U

    return {
        "D": D, "C": C, "A": A, "B": B,
        "support": tuple(sorted((A,B,C,D))),
        "g0": g0, "h0": h0, "T": T_LEVEL//(g0*h0),
        "eta": 0, "lift": (0, quotient),
        "alpha": alpha, "L": L, "beta": beta,
        "H1": H1, "H2": H2,
        "anchor_discriminant": anchor_discriminant,
        "g": g, "cross": cross, "Omega": Omega,
        "phase": phase, "ell": ell,
        "h": h, "A05_A": A05_A, "A05_B": A05_B, "A05_C": A05_C,
        "A05_R": A05_R, "A05_N": A05_N,
        "conic_residual": residual, "tangent_denominator": Qp,
    }


def exhaustive_high_high_supports():
    pairs = defaultdict(list)
    values = [f(x) for x in range(M_SCAN+1)]
    for x in range(1, M_SCAN+1):
        fx = values[x]
        for y in range(1, M_SCAN+1):
            if x != y:
                pairs[fx-values[y]].append((x,y))

    by_support = defaultdict(list)
    total = 0
    for score, left_pairs in pairs.items():
        right_pairs = pairs.get(score-T_LEVEL, ())
        for A, B in left_pairs:
            for C, D in right_pairs:
                if len({A,B,C,D}) != 4:
                    continue
                s, r = A+D, B+C
                a = A*A-A*D+D*D+1
                b = B*B-B*C+C*C+1
                if (gcd(s,r), gcd(a,b)) != (1,2):
                    continue
                if any(v % P == 0 for v in (s,r,a,b)):
                    continue
                if f(A)%P + f(D)%P - f(B)%P - f(C)%P != 0:
                    continue
                H1 = projective_height(A-B,C-D)
                H2 = projective_height(A-C,B-D)
                if 16*H1*H1 < P or 16*H2*H2 < P:
                    continue
                e = edge_data(D,C,A,B)
                by_support[e["support"]].append(e)
                total += 1

    assert total == 1060
    assert len(by_support) == 265
    assert all(len(es) == 4 for es in by_support.values())
    assert len({
        (e["D"],e["C"])
        for es in by_support.values() for e in es
    }) == 1060
    return by_support


def verify_cycle(by_support):
    edges = [edge_data(*record) for record in CYCLE]
    # Every certificate edge occurs in the exhaustive high-high scan.
    for e in edges:
        assert e["support"] in by_support
        assert any(
            (v["D"],v["C"],v["A"],v["B"])
            == (e["D"],e["C"],e["A"],e["B"])
            for v in by_support[e["support"]]
        )

    # A true simple bipartite cycle, preserving left/right copies.
    assert len(CYCLE_VERTICES) == 10
    assert len(set(CYCLE_VERTICES)) == 10
    assert all(CYCLE_VERTICES[i][0] != CYCLE_VERTICES[(i+1)%10][0]
               for i in range(10))
    endpoint_values = [v for _,v in CYCLE_VERTICES]
    assert len(set(endpoint_values)) == 10
    for i,e in enumerate(edges):
        u, v = CYCLE_VERTICES[i], CYCLE_VERTICES[(i+1)%10]
        if u[0] == "L":
            assert (e["D"],e["C"]) == (u[1],v[1])
        else:
            assert (e["D"],e["C"]) == (v[1],u[1])

    # One distinct four-root support per edge; no orientations double-counted.
    supports = [e["support"] for e in edges]
    assert len(set(supports)) == 10
    assert all(len(s) == 4 for s in supports)

    # Each edge has two private companions; all 30 physical roots are distinct.
    companions = [x for e in edges for x in (e["A"],e["B"])]
    assert len(companions) == len(set(companions)) == 20
    assert set(companions).isdisjoint(endpoint_values)
    physical_roots = set(endpoint_values) | set(companions)
    assert len(physical_roots) == 30
    assert max(physical_roots) == 1367

    # Both switch ratios vary on all ten edges; all five colours are rainbow.
    for key in ("alpha","beta","g","cross","phase","ell","Omega",
                "A05_A","A05_B","A05_C","A05_R","A05_N"):
        vals = [e[key] for e in edges]
        assert len(set(vals)) == 10, (key, vals)
    h_values = [e["h"] for e in edges]
    assert h_values == [23,203,71,71,71,-109,194,143,-154,-400]
    assert len(set(h_values)) == 8 and h_values.count(71) == 3
    assert min(e["H1"] for e in edges) == 59
    assert min(e["H2"] for e in edges) == 37
    assert max(e["H1"] for e in edges) == 127
    assert max(e["H2"] for e in edges) == 123
    assert all(e["conic_residual"] == 0 for e in edges)
    assert all(e["tangent_denominator"] != 0 for e in edges)
    assert all(e["anchor_discriminant"] != 0 for e in edges)

    # Native exact selector and common lifted shift.
    assert all((e["g0"],e["h0"],e["T"],e["eta"],e["lift"])
               == (1,2,P,0,(0,2)) for e in edges)

    # Convert alternating native orientations into the actual A05 traversal.
    traversal = []
    for i,e in enumerate(edges):
        D,C,A,B = e["D"],e["C"],e["A"],e["B"]
        if i % 2 == 0:       # L -> R, native forward
            traversal.append((D,C,B,A))
        else:                # R -> L, native backward
            traversal.append((C,D,A,B))
    sigmas = []
    for i,(X,Y,c,d) in enumerate(traversal):
        signed_level = f(X)-f(Y)-f(c)+f(d)
        assert signed_level == (1 if i%2 == 0 else -1)*T_LEVEL
        sigmas.append(f(X)+f(Y)-f(c)-f(d))

    turns = []
    for i,(_,_,c,d) in enumerate(traversal):
        c_next = traversal[(i+1)%10][2]
        numerator = sigmas[(i+1)%10]-sigmas[i]
        assert numerator % 2 == 0
        turn = numerator//2
        assert turn == f(d)-f(c_next)
        assert turn != 0 and turn % P != 0
        turns.append(turn)
    turn_gcd = 0
    for turn in turns:
        turn_gcd = gcd(turn_gcd,turn)
    assert turn_gcd == 2

    return {
        "p": P, "t": T_LEVEL, "T": P, "eta": 0, "lift": (0,2),
        "supports": 10, "bipartite_cycle_length": 10,
        "left_endpoints": [v for side,v in CYCLE_VERTICES if side=="L"],
        "right_endpoints": [v for side,v in CYCLE_VERTICES if side=="R"],
        "physical_roots": 30, "max_root": max(physical_roots),
        "H1": [e["H1"] for e in edges],
        "H2": [e["H2"] for e in edges],
        "alpha": [e["alpha"] for e in edges],
        "beta": [e["beta"] for e in edges],
        "g": [e["g"] for e in edges],
        "cross": [e["cross"] for e in edges],
        "phase": [e["phase"] for e in edges],
        "ell": [e["ell"] for e in edges],
        "A05_h": [e["h"] for e in edges],
        "A05_A": [e["A05_A"] for e in edges],
        "A05_B": [e["A05_B"] for e in edges],
        "A05_C": [e["A05_C"] for e in edges],
        "A05_R": [e["A05_R"] for e in edges],
        "A05_N": [e["A05_N"] for e in edges],
        "anchor_discriminants": [e["anchor_discriminant"] for e in edges],
        "Omega": [e["Omega"] for e in edges],
        "turns": turns, "turn_gcd": turn_gcd,
        "traversal_sigmas": sigmas,
        "critical_scale_ratios": {
            "M_over_n2": max(physical_roots)/30**2,
            "p_over_n2": P/30**2,
        },
    }


def main():
    by_support = exhaustive_high_high_supports()
    result = verify_cycle(by_support)
    print("exhaustive high-high supports:", len(by_support))
    print("oriented high-high records:", sum(map(len,by_support.values())))
    print("verified bipartite high-high C10:", result)
    print("B08 bipartite high-high C10 regression: PASS")


if __name__ == "__main__":
    main()
