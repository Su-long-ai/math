#!/usr/bin/env python3
"""Exact B03 regressions for fixed-anchor lift-pair fibres and K=0.

Standard-library only. This is a finite regression, not an asymptotic proof.
"""
from collections import Counter, defaultdict
from math import isqrt
import random


def inv(x, p):
    return pow(x % p, -1, p)


def prime(n):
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


def square_roots(p):
    out = defaultdict(list)
    for x in range(p):
        out[x * x % p].append(x)
    return out


def divisor_count(n):
    n = abs(n)
    if n == 0:
        raise ValueError("divisor_count(0)")
    ans = 1
    d = 2
    while d * d <= n:
        e = 0
        while n % d == 0:
            n //= d
            e += 1
        ans *= e + 1
        d = 3 if d == 2 else d + 2
    if n > 1:
        ans *= 2
    return ans


def exceptional_records(A, p, K):
    """Enumerate actual residue representatives on the B03 conic."""
    A = set(A)
    roots = square_roots(p)
    P = lambda x: x**3 + K*x
    out = set()
    inv2, inv4 = inv(2, p), inv(4, p)
    for W in A:
        for alpha in range(2, p):
            S = (alpha*alpha + alpha + 1) % p
            den = (pow(alpha, 3, p) - 4) % p
            if (3*S*W*W - K*den) % p:
                continue
            inv3alpha = inv(3*alpha, p)
            for z in A:
                r = (z-W) % p
                if not r:
                    continue
                rhs = (
                    (1-pow(alpha, 3, p)*inv4)*r*r
                    + 3*W*r + 3*W*W + (1-alpha)*K
                ) % p
                square = rhs*inv3alpha % p
                for s in roots.get(square, ()):
                    y = (s-alpha*r*inv2) % p
                    x = (y+alpha*r) % p
                    if x not in A or y not in A:
                        continue
                    if len({x, y, z, W}) != 4:
                        continue
                    if (P(x)-P(y)) % p == 0:
                        continue
                    t = P(x)-P(y)-P(z)+P(W)
                    if t and t % p == 0:
                        out.add((x, y, z, W, alpha, t))
    return sorted(out)


def check_fixed_anchor_lift_pair_fibre():
    """Check the exact (w,k,m,U,V,t) fibre bound on finite root sets."""
    reports = []
    for p, K in (
        (101, 1), (103, 7), (107, 29), (109, 11),
        (127, 29), (151, 29), (1009, 929),
    ):
        n = isqrt(p)
        rng = random.Random(p+K)
        sets = {
            "interval": set(range(1, n+1)),
            "geometric": {pow(2, i, p) for i in range(n)},
            "quadratic": set(sorted({x*x % p for x in range(1, (p+1)//2)})[:n]),
            "random": set(rng.sample(range(1, p), n)),
        }
        for name, A in sets.items():
            records = exceptional_records(A, p, K)
            fibres = Counter()
            rooted = Counter()
            rooted_slot = Counter()
            for x, y, z, W, alpha, t in records:
                # (k,m)=(1,alpha) is primitive and represents this slope.
                k, m = 1, alpha
                j, jp = x-y, z-W
                q = x*x+x*y+y*y+K
                qp = z*z+z*W+W*W+K
                assert (k*j-m*jp) % p == 0
                assert (k*qp-m*q) % p == 0
                U = (k*j-m*jp)//p
                V = (k*qp-m*q)//p
                assert U*q-jp*V == t//p
                fibres[(W, k, m, U, V, t)] += 1
                label = (k, m, U, V, t)
                for slot, root in enumerate((x, y, z, W)):
                    rooted[(label, root)] += 1
                    rooted_slot[(label, slot, root)] += 1
            maximum = max(fibres.values(), default=0)
            rooted_maximum = max(rooted.values(), default=0)
            slot_maximum = max(rooted_slot.values(), default=0)
            assert maximum <= 4
            assert rooted_maximum <= 16
            assert slot_maximum <= 4
            reports.append((p, K, name, len(A), len(records), len(fibres),
                            maximum, rooted_maximum, slot_maximum))

    # Published genuine two-record cell: same anchor, slope and exact t,
    # but distinct exact lift pairs, so the second lift cannot be discarded.
    p, K, t = 1009, 929, 36324
    records = ((21, 6, 1, 13), (29, 19, 5, 13))
    labels = []
    for x, y, z, W in records:
        j, jp = x-y, z-W
        q = x*x+x*y+y*y+K
        qp = z*z+z*W+W*W+K
        U = (j-251*jp)//p
        V = (qp-251*q)//p
        assert (x**3+K*x)-(y**3+K*y)-(z**3+K*z)+(W**3+K*W) == t
        assert U*q-jp*V == t//p
        labels.append((W, 1, 251, U, V, t))
    assert labels == [
        (13, 1, 251, 3, -380, t),
        (13, 1, 251, 2, -666, t),
    ]
    assert len(set(labels)) == 2

    # Cross-anchor rooted witness: the same (k,m,U,V,t) label occurs
    # twice, with root 40 in different slots and different anchors.
    p, K, t = 101, 8, 292698
    A = {16, 17, 18, 20, 31, 33, 34, 36, 37, 38, 39, 40, 45, 46,
         49, 54, 55, 57, 59, 61, 71, 75, 81, 82, 86, 88, 91, 92, 98, 100}
    rooted_records = ((75, 33, 54, 40), (82, 40, 75, 61))
    rooted_labels = []
    for x, y, z, W in rooted_records:
        alpha = 3
        j, jp = x-y, z-W
        q = x*x+x*y+y*y+K
        qp = z*z+z*W+W*W+K
        U = (j-alpha*jp)//p
        V = (qp-alpha*q)//p
        carry = (x**3+K*x)-(y**3+K*y)-(z**3+K*z)+(W**3+K*W)
        assert carry == t and carry % p == 0
        assert len({x, y, z, W}) == 4
        assert (x**3+K*x-y**3-K*y) % p != 0
        rooted_labels.append((1, alpha, U, V, carry))
    assert rooted_labels == [(1, 3, 0, -207, t), (1, 3, 0, -207, t)]
    assert rooted_records[0][3] == rooted_records[1][1] == 40
    return reports, labels, rooted_records, rooted_labels


def affine_exceptional_intersections(p, K, coeffs):
    """Count moving-exceptional hits on one affine endpoint lane."""
    A1, A0, B1, B0, W1, W0 = coeffs
    hits = []
    for s in range(p):
        den = (B1*s+B0) % p
        if den == 0:
            continue
        alpha = (A1*s+A0)*inv(den, p) % p
        if alpha in (0, 1):
            continue
        W = (W1*s+W0) % p
        S = (alpha*alpha+alpha+1) % p
        if (3*S*W*W-K*(pow(alpha, 3, p)-4)) % p == 0:
            hits.append(s)
    alpha_constant = (A1*B0-A0*B1) % p == 0
    W_constant = W1 % p == 0
    return hits, alpha_constant, W_constant


def check_affine_line_rigidity():
    """The genus-two parameter curve allows at most five moving hits."""
    reports = []
    for p, K in ((101, 29), (103, 29), (107, 29),
                 (109, 11), (127, 29), (151, 29)):
        rng = random.Random(p+K)
        for _ in range(1000):
            coeffs = tuple(rng.randrange(p) for _ in range(6))
            hits, alpha_constant, W_constant = affine_exceptional_intersections(
                p, K, coeffs
            )
            if not (alpha_constant and W_constant):
                assert len(hits) <= 5

        # A constant (alpha,W) point on the curve is the ruling exception.
        found = None
        for alpha in range(2, p):
            S = (alpha*alpha+alpha+1) % p
            for W in range(p):
                if (3*S*W*W-K*(pow(alpha, 3, p)-4)) % p == 0:
                    found = (alpha, W)
                    break
            if found is not None:
                break
        assert found is not None
        alpha, W = found
        hits, alpha_constant, W_constant = affine_exceptional_intersections(
            p, K, (0, alpha, 0, 1, 0, W)
        )
        assert alpha_constant and W_constant and len(hits) == p
        reports.append((p, K, 1000, "nonconstant_max<=5", len(hits)))
    return reports


def k0_two_branch_family(q):
    """A genuine quadratic-size aggregate family on the K=0 component."""
    p = q*q+q+1
    assert prime(p) and pow(q, 3, p) == 1 and q % p != 1
    B = set(range(1, q))
    plus = {q*r for r in B}
    minus = {p-q*r for r in B}
    assert B.isdisjoint(plus) and B.isdisjoint(minus) and plus.isdisjoint(minus)
    A = B | plus | minus
    carries = Counter()
    plus_fibres = Counter()
    minus_fibres = Counter()
    total = 0

    for W in B:
        for z in B:
            if W == z:
                continue

            # Split branch x=qz, y=qW.
            x, y = q*z, q*W
            t = x**3-y**3-z**3+W**3
            assert t == (q-1)*p*(z**3-W**3)
            assert t and t % p == 0 and len({x, y, z, W}) == 4
            assert (x**3-y**3) % p != 0
            assert (x-q*z) % p == (y-q*W) % p == 0
            carries[t] += 1
            plus_fibres[(t, W, y)] += 1
            total += 1

            # Reciprocal split branch x=-qW, y=-qz (least positive lifts).
            x, y = p-q*W, p-q*z
            t = x**3-y**3-z**3+W**3
            assert t and t % p == 0 and len({x, y, z, W}) == 4
            assert (x**3-y**3) % p != 0
            assert (x+q*W) % p == (y+q*z) % p == 0
            carries[t] += 1
            minus_fibres[(t, W, x)] += 1
            total += 1

    # Exact divisor completions on each fixed anchor/one-endpoint slice.
    # For X^3-Z^3=D or Y^3+Z^3=D, each signed divisor of D
    # gives a quadratic with at most two roots: <=4*tau(|D|).
    for (t, W, Y), count in plus_fibres.items():
        D = t+Y**3-W**3
        assert D != 0
        assert count <= 4*divisor_count(D)
    for (t, W, X), count in minus_fibres.items():
        D = X**3+W**3-t
        assert D != 0
        assert count <= 4*divisor_count(D)

    n, M = len(A), max(A)
    assert total == 2*(q-1)*(q-2)
    return {
        "q": q, "p": p, "n": n, "M": M,
        "M_over_n2": M/(n*n),
        "records": total, "records_over_n2": total/(n*n),
        "distinct_exact_carries": len(carries),
        "max_fixed_exact_carry": max(carries.values()),
        "plus_anchor_endpoint_fibres": len(plus_fibres),
        "minus_anchor_endpoint_fibres": len(minus_fibres),
    }


def check_k0_horizontal_component():
    """Finite check of the W=0-mod-p exact difference-of-cubes cut."""
    p = 101
    A = set(range(1, 16)) | {p, 2*p}
    carries = Counter()
    slices = Counter()
    for W in A:
        if W % p:
            continue
        for X in A:
            for Y in A:
                if X == Y:
                    continue
                for Z in A:
                    if len({X, Y, Z, W}) != 4:
                        continue
                    if (X**3-Y**3) % p == 0:
                        continue
                    t = X**3-Y**3-Z**3+W**3
                    if t and t % p == 0:
                        carries[t] += 1
                        slices[(t, W, Z)] += 1
    for (t, W, Z), count in slices.items():
        D = t+Z**3-W**3
        assert D != 0  # D=0 would force X=Y, excluded.
        assert count <= 4*divisor_count(D)
    return {
        "p": p, "roots": len(A), "anchors_with_W_zero_mod_p": 2,
        "records": sum(carries.values()), "fixed_carries": len(carries),
        "max_fixed_carry": max(carries.values(), default=0),
    }


def main():
    lift_reports, witness, rooted_records, rooted_labels = check_fixed_anchor_lift_pair_fibre()
    print("FIXED-ANCHOR EXACT LIFT-PAIR FIBRE <= 4: PASS")
    print("finite root-set reports:", lift_reports)
    print("same-(w,alpha,t), distinct-(U,V) witness:", witness)
    print("cross-anchor rooted same-label witness:", rooted_records, rooted_labels)

    print("K!=0 affine-line rigidity:", check_affine_line_rigidity())
    print("K=0 W=0 component:", check_k0_horizontal_component())
    q_values = (14, 15, 17, 20, 24, 27, 33, 38, 41, 50, 54, 57, 59, 62, 66, 69, 71, 75)
    family_reports = [k0_two_branch_family(q) for q in q_values]
    print("K=0 two-branch exact-carry families:", family_reports)
    print("B03 fixed-anchor / K=0 regressions: PASS")


if __name__ == "__main__":
    main()
