#!/usr/bin/env python3
"""Exact regression for B07's two-native-level theta transfer.

Standard library only.  The first fixture is a root-private common-q theta.
The second is a distinct-q common-root CRT check; it is not claimed to be a
full asymptotic common-root trichotomy fixture.
"""

from math import prod

P = lambda x: x**3


def score(pair):
    x, y = pair
    gap = x - y
    cofactor = x*x + x*y + y*y
    return gap * cofactor


def jet(pair):
    x, y = pair
    gap = x - y
    cofactor = x*x + x*y + y*y
    assert score(pair) == P(x) - P(y)
    # For x^3, 4*kappa-g^2 = 3*(x+y)^2.
    assert 4*cofactor - gap*gap == 3*(x+y)*(x+y)
    return gap, cofactor


def crt_pair(a, m, b, n):
    assert m > 1 and n > 1 and m != n
    assert (a-b) % 1 == 0
    inv = pow(m, -1, n)
    k = ((b-a) * inv) % n
    x = a + m*k
    return x % (m*n), m*n


def check_strip(anchor, rows):
    a, b1, b2, p1, p2 = anchor
    t1, t2 = a-b1, a-b2
    t3 = t1-t2
    assert t1 and t2 and t3
    assert t1 % p1 == 0 and t2 % p2 == 0

    for row in rows:
        c, q, d1, d2, pc, pd1, pd2 = row
        u = a-c
        assert d1 == b1+c-a and d2 == b2+c-a
        assert c-d1 == t1 and c-d2 == t2
        assert d2-d1 == t3
        assert u % q == 0
        assert t1 % q and t2 % q
        assert u % p1 and u % p2
        assert score(pc) == c
        assert score(pd1) == d1
        assert score(pd2) == d2
        assert len(set(pc + pd1 + pd2)) == 6

    # The two row differences agree in all three translated columns.
    for j in range(len(rows)):
        for k in range(j+1, len(rows)):
            cj, qj, d1j, d2j, *_ = rows[j]
            ck, qk, d1k, d2k, *_ = rows[k]
            delta = cj-ck
            assert delta != 0
            assert delta == d1j-d1k == d2j-d2k
            assert delta == (a-ck)-(a-cj)
            assert delta % p1 and delta % p2
            if qj == qk:
                assert delta % qj == 0
    return t1, t2, t3


def check_common_q_theta():
    anchor = (-103796, -148869, -123669, 137, 167)
    # Two rows from the exact [1,55] cubic score fixture.
    rows = [
        (19208, 191, -25865, -665,
         (28,14), (39,44), (4,9)),
        (33724, 191, -11349, 13851,
         (55,51), (34,37), (27,18)),
    ]
    t1, t2, t3 = check_strip(anchor, rows)
    c1, q, d11, d21, pc1, pd11, pd21 = rows[0]
    c2, _, d12, d22, pc2, pd12, pd22 = rows[1]
    delta = c1-c2
    assert (t1, t2, t3) == (45073, 19873, 25200)
    assert delta == -14516 and delta % q == 0
    assert delta % 137 and delta % 167

    # All three chord-vertices in each row and the two anchors are
    # pairwise endpoint-disjoint across this selected two-row theta.
    anchor_roots = [(3,47), (2,53), (11,50)]
    roots = [z for pair in anchor_roots + [
        pc1,pd11,pd21,pc2,pd12,pd22
    ] for z in pair]
    assert len(roots) == 18 and len(set(roots)) == 18

    # The two long paths have the exact level lists (t_i, delta, -t_i).
    assert sum((t1, delta, -t1, -delta)) == 0
    assert sum((t2, delta, -t2, -delta)) == 0
    assert sum((t1, delta, -t1, -t2, -delta, t2)) == 0

    codes = []
    for jpair, kpair in ((pd11, pd12), (pd21, pd22)):
        J1, J2 = jet(jpair), jet(kpair)
        omega = J1[0]*J2[1] - J2[0]*J1[1]
        assert omega != 0
        codes.append((J1, J2, omega))
    return t1, t2, delta, codes


def check_common_root_crt():
    anchor = (12103, 999, 3904, 347, 911)
    # Rows 1 and 3 of the [1,55] fixture share the second endpoint r=24
    # in the C-column. Other overlaps in this small fixture are allowed.
    rows = [
        (3752, 1193, -7352, -4447,
         (26,24), (34,36), (38,39)),
        (45495, 2087, 34391, 37296,
         (39,24), (34,17), (38,26)),
    ]
    t1, t2, t3 = check_strip(anchor, rows)
    r = 24
    residues = []
    moduli = []
    for c, q, d1, d2, pc, pd1, pd2 in rows:
        assert pc[1] == r
        partner = pc[0]
        # c=P(partner)-P(r), and q | a-c, hence
        # P(r) == P(partner)-a (mod q).
        residue = (P(partner)-anchor[0]) % q
        assert residue == P(r) % q
        residues.append(residue)
        moduli.append(q)
    assert moduli == [1193, 2087]
    recovered, modulus = crt_pair(residues[0], moduli[0],
                                  residues[1], moduli[1])
    assert modulus == prod(moduli)
    assert modulus > 2*abs(P(r))
    assert recovered == P(r)
    delta = rows[0][0] - rows[1][0]
    assert delta == rows[0][2] - rows[1][2]
    assert delta == rows[0][3] - rows[1][3]
    assert delta % anchor[3] and delta % anchor[4]
    assert t3 == 2905
    return t1, t2, t3, delta, modulus, recovered


def main():
    common_q = check_common_q_theta()
    print("common-q-theta", common_q)
    common_root = check_common_root_crt()
    print("common-root-crt", common_root)
    print("B07 two-native strip theta regression: PASS")


if __name__ == "__main__":
    main()
