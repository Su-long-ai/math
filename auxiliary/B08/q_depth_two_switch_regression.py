#!/usr/bin/env python3
"""Exact q-adic depth and two-switch regression for B08.

Standard library only. Run:
    python auxiliary/B08/q_depth_two_switch_regression.py

The script has two complementary controls:
  (1) a scaled B04 common-selector cycle pair, with deep q-adic score level
      and a common borrow, but low projective heights;
  (2) a scaled A08.20 non-affine depth-one family, with both switch heights
      high, both endpoint-gap pairs q-divisible, common exact T/borrow, but
      only a root-disjoint matching.

The A08.20 full exact-level join is transferred by the exact scaling identity
P(2x)=8*x^3 from the independently audited B08 checkpoint-05 model.
"""
from collections import Counter, defaultdict
from math import gcd, isqrt, sqrt


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def valuation(n, q):
    if n == 0:
        return 10**9
    n = abs(n)
    v = 0
    while n % q == 0:
        n //= q
        v += 1
    return v


def h_projective(num, den, p):
    """min max(|k|,|m|), primitive k,m with k*num/den = m mod p."""
    den %= p
    if den == 0:
        raise AssertionError("projective denominator is zero")
    alpha = (num * pow(den, -1, p)) % p
    best = p
    for k in range(1, isqrt(p) + 2):
        m = (k * alpha) % p
        if m > p // 2:
            m -= p
        m = abs(m)
        if m and gcd(k, m) == 1:
            best = min(best, max(k, m))
    return best


def quadratic_packet(u, b):
    x = 2*u*u + 4*b*u + 4*u + 7*b + 1
    y = 2*u*u + 4*b*u + 3*u + 5*b
    z = 2*u*u + 4*b*u + 5*u + 7*b + 2
    w = 2*u*u + 4*b*u + 4*u + 5*b + 2
    return x, y, z, w


def select_quadratic_packets(b):
    """Reproduce B01's deterministic minimum-current-degree selection."""
    p = 3*b*b - 3*b + 1
    if not is_prime(p):
        raise ValueError("p_b=3b^2-3b+1 must be prime for this sample")
    packets = {u: quadratic_packet(u, b) for u in range(1, b + 1)}
    cube_rows = {
        u: tuple(pow(x, 3, p) for x in packets[u])
        for u in packets
    }
    row1 = {
        u: (cube_rows[u][0] - cube_rows[u][1]) % p
        for u in packets
    }
    exceptional = [
        u for u in packets
        if (1 + 3*(2*u + 3)**2) % p == 0
    ]
    conflicts = {u: set() for u in packets}
    for u in range(1, b + 1):
        left = set(cube_rows[u])
        for v in range(u + 1, b + 1):
            if left.intersection(cube_rows[v]) or row1[u] == row1[v]:
                conflicts[u].add(v)
                conflicts[v].add(u)

    remaining = set(packets) - set(exceptional)
    chosen = []
    while remaining:
        u = min(
            remaining,
            key=lambda a: (len(conflicts[a].intersection(remaining)), a),
        )
        chosen.append(u)
        remaining.remove(u)
        remaining.difference_update(conflicts[u])
    return p, packets, chosen, exceptional


def audit_a0820_scaled(b):
    """Scale the A08.20 X^3 family by 2; keep p,T and both switch channels."""
    p, packets, chosen, exceptional = select_quadratic_packets(b)
    K = 8
    t = K * p
    eta_counts = Counter()
    high_by_eta = defaultdict(list)
    all_roots = []
    row1_by_eta = defaultdict(list)
    row2_by_eta = defaultdict(list)
    maximum_root = 0

    for u in chosen:
        x, y, z, w = packets[u]
        X, Y, Z, W = (2*x, 2*y, 2*z, 2*w)
        assert X**3 - Y**3 - Z**3 + W**3 == t
        assert len({X, Y, Z, W}) == 4
        maximum_root = max(maximum_root, X, Y, Z, W)

        # The two genuine switch gap pairs.
        j1, j1p = X - Y, Z - W
        j2, j2p = X - Z, Y - W
        assert min(valuation(j1, 2), valuation(j1p, 2)) == 1
        assert min(valuation(j2, 2), valuation(j2p, 2)) == 1

        # Exact primitive determinant: g0=2, h0=4, T=t/(g0*h0)=p.
        S, R = X + W, Y + Z
        a = X*X - X*W + W*W
        bb = Y*Y - Y*Z + Z*Z
        g0, h0 = gcd(S, R), gcd(a, bb)
        assert (g0, h0) == (2, 4)
        assert t // (g0*h0) == p
        assert all(v % p for v in (S//g0, R//g0, a//h0, bb//h0))

        # Full first-prime local unit package used by B01/B08.
        h = j1 - j1p
        q2 = X*X - Y*Y - Z*Z + W*W
        R4 = (X-Y)*(X-Z)*(W-Y)*(W-Z)
        Delta = j1*(Z*Z-W*W) - j1p*(X*X-Y*Y)
        Omega = j1*(Z*Z+Z*W+W*W) - j1p*(X*X+X*Y+Y*Y)
        g1 = (X**3 - Y**3) % p
        g2 = (X**3 - Z**3) % p
        assert all(v % p for v in (
            X, Y, Z, W, j1, j1p, j2, j2p, h, q2,
            R4, Delta, Omega, g1, g2,
        ))

        residues = [v**3 % p for v in (X, Y, Z, W)]
        eta_numerator = residues[0] + residues[3] - residues[1] - residues[2]
        assert eta_numerator % p == 0
        eta = eta_numerator // p
        assert eta in (-1, 0, 1)
        eta_counts[eta] += 1
        row1_by_eta[eta].append(g1)
        row2_by_eta[eta].append(g2)

        H1 = h_projective(j1, j1p, p)
        H2 = h_projective(j2, j2p, p)
        high_high = 16*H1*H1 >= p and 16*H2*H2 >= p
        if high_high:
            high_by_eta[eta].append((u, H1, H2, g1, g2))

        all_roots.extend((X, Y, Z, W))

    assert len(all_roots) == 4*len(chosen)
    assert len(set(all_roots)) == len(all_roots)
    assert valuation(t, 2) == 3
    assert all(eta in (-1, 0, 1) for eta in eta_counts)
    assert all(len(set(row1_by_eta[e])) == len(row1_by_eta[e])
               for e in row1_by_eta)

    # For b=400 this is the fully audited checkpoint-05 fixture.
    if b == 400:
        assert exceptional == [398]
        assert len(chosen) == 392
        assert eta_counts == Counter({0: 257, -1: 85, 1: 50})
        assert len(high_by_eta[0]) == 136
        assert len({r[3] for r in high_by_eta[0]}) == 136
        assert len({r[4] for r in high_by_eta[0]}) == 136
        assert (
            min(r[1] for r in high_by_eta[0]),
            max(r[1] for r in high_by_eta[0]),
        ) == (217, 649)
        assert (
            min(r[2] for r in high_by_eta[0]),
            max(r[2] for r in high_by_eta[0]),
        ) == (173, 393)
        # On the upper half u>=b/2, eta=0 retains 117 high-high supports.
        upper = [r for r in high_by_eta[0] if r[0] >= b//2]
        assert len(upper) == 117
        assert len({r[3] for r in upper}) == len(upper)
        assert len({r[4] for r in upper}) == len(upper)
        assert maximum_root == 1_910_410

    # The exact pair-score join transfers from the unscaled A08.20 model:
    # (2x)^3=8*x^3, so every score and exact level is multiplied by 8.
    # Thus the checkpoint-05 exhaustive 392-support join is unchanged.
    return {
        "b": b,
        "p": p,
        "n": 4*len(chosen),
        "M": maximum_root,
        "selected_packets": len(chosen),
        "eta_counts": dict(eta_counts),
        "eta0_high_high": len(high_by_eta[0]),
        "eta0_high_high_upper_half": sum(
            r[0] >= b//2 for r in high_by_eta[0]
        ),
        "q_depth_t": valuation(t, 2),
        "q_depth_switch_1": 1,
        "q_depth_switch_2": 1,
        "common_eta0_shift": (0, K),
        "g0_h0_T": (2, 4, p),
    }


def P_lambda(x, lam):
    return x*x*x + lam*lam*x


def audit_scaled_b04_cycles():
    """Scale B04's exact common-selector cycles by lambda=24."""
    p = 20231
    lam = 24
    assert is_prime(p)
    cycle_F = [
        (29, 6, 44, 41),
        (6, 35, 45, 20),
        (35, 29, 28, 2),
    ]
    cycle_G = [
        (29, 41, 44, 6),
        (41, 48, 50, 35),
        (48, 29, 17, 37),
    ]
    K = 2*lam**3
    t = p*K
    eta_values = []
    depth1 = []
    depth2 = []
    all_roots_F = set()
    all_roots_G = set()
    graph_F = []
    graph_G = []
    heights = []

    for name, cycle in (("F", cycle_F), ("G", cycle_G)):
        graph = []
        roots = set()
        for D, C, A, B in cycle:
            X, Y, Z, W = lam*A, lam*B, lam*C, lam*D
            assert P_lambda(X, lam) - P_lambda(Y, lam) \
                - P_lambda(Z, lam) + P_lambda(W, lam) == t
            assert len({X, Y, Z, W}) == 4

            S, R = X + W, Y + Z
            a = X*X - X*W + W*W + lam*lam
            bb = Y*Y - Y*Z + Z*Z + lam*lam
            g0, h0 = gcd(S, R), gcd(a, bb)
            assert (g0, h0) == (lam, 2*lam*lam)
            assert t // (g0*h0) == p
            assert all(v % p for v in (
                S//g0, R//g0, a//h0, bb//h0,
            ))

            residues = [
                P_lambda(v, lam) % p for v in (X, Y, Z, W)
            ]
            eta_numerator = residues[0] + residues[3] - residues[1] - residues[2]
            assert eta_numerator % p == 0
            eta_values.append(eta_numerator // p)

            j1, j1p = X-Y, Z-W
            j2, j2p = X-Z, Y-W
            depth1.append(min(valuation(j1, 2), valuation(j1p, 2)))
            depth2.append(min(valuation(j2, 2), valuation(j2p, 2)))

            # The two projective heights are invariant under common scaling.
            H1 = h_projective(A-B, C-D, p)
            H2 = h_projective(A-C, B-D, p)
            heights.append((H1, H2))
            roots.update((X, Y, Z, W))
            graph.append(lam*D)

        assert len(graph) == 3 and len(set(graph)) == 3
        assert all(cycle[i][1] == cycle[(i+1) % 3][0] for i in range(3))
        if name == "F":
            graph_F = graph
            all_roots_F = roots
        else:
            graph_G = graph
            all_roots_G = roots

    assert set(eta_values) == {0}
    assert set(depth1) == {3, 4}
    assert set(depth2) == {3, 4}
    assert valuation(t, 2) == 10
    assert K == 27_648
    assert set(graph_F).intersection(graph_G) == {lam*29}
    assert all_roots_F.intersection(all_roots_G) == {
        lam*v for v in (6, 29, 35, 41, 44)
    }
    assert max(max(pair) for pair in heights) == 33
    assert 16*33*33 < p  # both switch heights remain below sqrt(p)/4
    scaled_commutator_quadratic = (728 * pow(lam, -1, p)) % p
    assert scaled_commutator_quadratic == 6774

    return {
        "p": p,
        "polynomial": "X^3+576X",
        "t": t,
        "T": p,
        "g0_h0": (lam, 2*lam*lam),
        "eta": 0,
        "common_lift_shift": (0, K),
        "q_depth_t": valuation(t, 2),
        "minimum_q_depth_switch_1": min(depth1),
        "minimum_q_depth_switch_2": min(depth2),
        "switch_height_maxima": (
            max(h[0] for h in heights),
            max(h[1] for h in heights),
        ),
        "graph_anchor": lam*29,
        "physical_root_intersection": sorted(all_roots_F.intersection(all_roots_G)),
        "scaled_commutator_quadratic": scaled_commutator_quadratic,
        "scope": "two finite length-three cycles; not high-high; five physical roots reused",
    }


def main():
    b04 = audit_scaled_b04_cycles()
    samples = [
        audit_a0820_scaled(50),
        audit_a0820_scaled(120),
        audit_a0820_scaled(400),
    ]
    print("B04 scaled common-selector cycle control:", b04)
    print("A08.20 scaled high-height matching samples:")
    for sample in samples:
        print(sample)
    print("B08 q-depth/two-switch regression: PASS")


if __name__ == "__main__":
    main()
