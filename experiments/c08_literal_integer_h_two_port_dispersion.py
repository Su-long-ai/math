#!/usr/bin/env python3
"""Literal integer-h five-leaf CRT book: complete two-port label dispersion.

This is a finite physical regression, not an asymptotic theorem.

The five records below were found inside the genuine two-prime translated
score search.  They satisfy simultaneously

  P(X)=X^3,
  p=251, q=389,
  upper p-score plane c=1,
  lower p-score plane d=5,
  one common exact integer level h=1,300,427 with q|h,
  global signed root and signed P(root) privacy at both p and q.

At q=389 use center source ports
  c1=(x,y), c2=(x,z)
for a record R=(x,w,y,z).  For every center-port / outer-record pair, the
lexicographically first positive-negative outer chord (a,c) is already on
the live voltage/B09 chart, so the deterministic port rule is uniform:
  target(outer)=(outer_pos_1, outer_neg_1).

For every ordered triple (s,r,u) of distinct leaves form the physical
two-port half label
  Z=-zeta(c1(r),d(s)) + zeta(c2(r),d(u)),
  Q=theta(c2(r),d(u))/theta(c1(r),d(s)).
For every ordered center pair r!=r' and ordered outer pair s!=u disjoint
from the centers, form the word-relative label
  H=Z(r')-Z(r), nu=Q(r')/Q(r),
and native center shift tau=C(r')-C(r).

The regression verifies:
  * all 60 ordered walks are live;
  * all 120 ordered complete words are live and common-boundary;
  * all 120 triples (tau,H,nu) are distinct;
  * the four repeated native shifts each contain two center edges, yet their
    12 word labels are still pairwise distinct.

Thus the first available literal-integer-h synchronized fixture is strongly
dispersed exactly where the residue-only C08 sharpness fixture can be
Cauchy-saturated.
"""

from collections import Counter, defaultdict

P0 = 251
Q0 = 389
H_EXACT = 1_300_427

BOOK = [
    (128, 286, 213, 244),
    (78, 162, 37, 150),
    (32, 373, 153, 361),
    (195, 212, 26, 250),
    (168, 259, 97, 271),
]


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def cube(x):
    return x**3


def pq(x):
    return x**3 % Q0


def qdiv(a, b):
    return (a*a + a*b + b*b) % Q0


def signed_key(v, p):
    a = v % p
    return min(a, (-a) % p)


def voltage(source, target):
    x, y = source
    z, w = target
    j = (x-y) % Q0
    r = (z-w) % Q0
    if not j or not r or (j-r) % Q0 == 0:
        return None
    return (
        (pq(x)-pq(y)-pq(z)+pq(w))
        * r * inv(j-r, Q0)
    ) % Q0


def theta(source, target):
    x, y = source
    z, w = target

    if len({x % Q0, y % Q0, z % Q0, w % Q0}) < 4:
        return None

    j = (x-y) % Q0
    r = (z-w) % Q0
    if not j or not r:
        return None

    qxy = qdiv(x, y)
    qzw = qdiv(z, w)
    if not qxy:
        return None

    lam = (qzw*inv(qxy, Q0) - r*inv(j, Q0)) % Q0

    if (z-x) % Q0 == 0:
        return None
    qzx = qdiv(z, x)
    if not qzx:
        return None

    mu = (
        qdiv(w, y)*inv(qzx, Q0)
        - (w-y)*inv(z-x, Q0)
    ) % Q0

    if not lam or not mu:
        return None
    return lam*inv(mu, Q0) % Q0


def source_ports(record):
    x, w, y, z = record
    return (x, y), (x, z)


def first_outer_chord(record):
    # Lexicographically first positive-negative chord.
    x, w, y, z = record
    return x, y


def native_score(record):
    x, w, y, z = record
    c1 = (pq(x)+pq(w)) % Q0
    c2 = (pq(y)+pq(z)) % Q0
    assert c1 == c2
    return c1


def half_label(center, left_outer, right_outer):
    c1, c2 = source_ports(center)
    d1 = first_outer_chord(left_outer)
    d2 = first_outer_chord(right_outer)

    z1 = voltage(c1, d1)
    z2 = voltage(c2, d2)
    q1 = theta(c1, d1)
    q2 = theta(c2, d2)
    assert None not in (z1, z2, q1, q2)

    Z = (-z1+z2) % Q0
    Q = q2*inv(q1, Q0) % Q0
    boundary = (d1[0] % Q0, d2[0] % Q0)
    return Z, Q, boundary


def verify_book():
    assert H_EXACT % Q0 == 0

    roots = [x for r in BOOK for x in r]
    assert len(set(roots)) == 20

    # Global signed root and signed score privacy at both native primes.
    for prime in (P0, Q0):
        assert len({signed_key(x, prime) for x in roots}) == 20
        assert len({signed_key(cube(x), prime) for x in roots}) == 20

    scores = []
    for x, w, y, z in BOOK:
        assert cube(x)+cube(w)-cube(y)-cube(z) == H_EXACT
        assert (cube(x)+cube(w)) % P0 == 1
        assert (cube(y)+cube(z)) % P0 == 5
        assert (cube(x)+cube(w)) % Q0 == (cube(y)+cube(z)) % Q0
        scores.append(native_score((x,w,y,z)))

    assert scores == [27,119,275,108,183]
    assert len(set(scores)) == 5
    return scores


def main():
    C = verify_book()
    K = len(BOOK)

    walks = {}
    for r in range(K):
        for s in range(K):
            if s == r:
                continue
            for u in range(K):
                if u in (r,s):
                    continue
                walks[(r,s,u)] = half_label(BOOK[r], BOOK[s], BOOK[u])

    assert len(walks) == K*(K-1)*(K-2) == 60

    # Fixed outer pair: first-chord rule makes the boundary independent of
    # center, so all eligible center pairs form clean common-boundary words.
    words = []
    sigma = defaultdict(Counter)

    for r in range(K):
        for rp in range(K):
            if rp == r:
                continue

            tau = (C[rp]-C[r]) % Q0

            for s in range(K):
                if s in (r,rp):
                    continue
                for u in range(K):
                    if u in (r,rp,s):
                        continue

                    Z,Q,beta = walks[(r,s,u)]
                    Zp,Qp,betap = walks[(rp,s,u)]
                    assert beta == betap

                    H = (Zp-Z) % Q0
                    nu = Qp*inv(Q,Q0) % Q0
                    lab = (tau,H,nu)

                    words.append((r,rp,s,u,lab))
                    sigma[(r,rp)][(H,nu)] += 1

    # 20 ordered center pairs, 6 ordered outer pairs each.
    assert len(words) == K*(K-1)*(K-2)*(K-3) == 120

    total = Counter(w[-1] for w in words)
    assert len(total) == 120
    assert max(total.values()) == 1
    assert sum(v*v for v in total.values()) == 120

    # Every fixed center pair has six distinct word labels.
    assert len(sigma) == 20
    assert all(sum(ct.values()) == 6 for ct in sigma.values())
    assert all(len(ct) == 6 and max(ct.values()) == 1 for ct in sigma.values())

    # Native shift repeats do occur across different center pairs.
    pairs_by_tau = defaultdict(list)
    for r in range(K):
        for rp in range(K):
            if r == rp:
                continue
            tau = (C[rp]-C[r]) % Q0
            pairs_by_tau[tau].append((r,rp))

    repeated = {
        tau:pairs
        for tau,pairs in pairs_by_tau.items()
        if len(pairs) > 1
    }
    assert repeated == {
        92:[(0,1),(4,2)],
        156:[(0,4),(1,2)],
        233:[(2,1),(4,0)],
        297:[(1,0),(2,4)],
    }

    # Even after merging the two center edges in each repeated-tau matching,
    # all 12 relative word labels remain distinct.
    for tau,pairs in repeated.items():
        merged = Counter()
        for pair in pairs:
            merged.update(sigma[pair])
        assert sum(merged.values()) == 12
        assert len(merged) == 12
        assert max(merged.values()) == 1
        assert sum(v*v for v in merged.values()) == 12

    print("p q h", P0, Q0, H_EXACT)
    print("native_scores", C)
    print("ordered_walks", len(walks))
    print("ordered_words", len(words))
    print("joint_label_cells", len(total))
    print("max_joint_label_fibre", max(total.values()))
    print("repeated_tau_matchings", repeated)
    print("literal_integer_h_two_port_dispersion=PASS")


if __name__ == "__main__":
    main()
