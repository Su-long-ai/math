#!/usr/bin/env python3
"""C01 regression: genuine literal-h two-prime books are simultaneously
Sidon in exact scores and in every lex-first physical one-port relative label set.

The five hard-coded books are the genuine p=251 synchronized books already
used by C08's literal-integer-h batch dispersion regression.

For each book we verify:

1. exact upper pair scores S_i=x_i^3+w_i^3 have the maximal ordered-difference
   support K(K-1)+1;

2. for every ordered center pair (r,r') and each of the two physical source
   ports, take every outer leaf s distinct from r,r', choose the
   lexicographically first live outer chord independently for r and r', and
   form the genuine relative label
       (H,nu)=(zeta_{r'}-zeta_r, theta_{r'}/theta_r).
   The K-2 labels are distinct and their quotient set in
       F_q x F_q^*
   has maximal size (K-2)(K-3)+1.

This is finite evidence only, not an asymptotic theorem.
"""

P0 = 251

BOOKS = [
    dict(
        K=8, c=2, d=23, h=-13_660_696, q=347,
        records=[
            (91,350,276,331),
            (7,89,96,238),
            (106,227,124,291),
            (18,108,34,246),
            (2,225,142,281),
            (164,228,214,272),
            (174,198,79,297),
            (224,234,49,335),
        ],
    ),
    dict(
        K=7, c=13, d=24, h=-16_708_328, q=389,
        records=[
            (136,420,252,426),
            (21,155,179,245),
            (213,307,3,381),
            (12,280,90,336),
            (162,190,9,303),
            (40,134,92,264),
            (215,265,146,348),
        ],
    ),
    dict(
        K=6, c=8, d=9, h=-4_190_697, q=389,
        records=[
            (223,302,184,332),
            (79,350,242,322),
            (282,343,36,406),
            (23,60,78,158),
            (7,56,104,148),
            (106,146,72,201),
        ],
    ),
    dict(
        K=6, c=5, d=11, h=-12_058_046, q=317,
        records=[
            (54,232,225,237),
            (88,201,135,264),
            (87,246,173,282),
            (170,420,287,407),
            (153,361,212,376),
            (73,196,42,271),
        ],
    ),
    dict(
        K=6, c=5, d=23, h=2_164_104, q=233,
        records=[
            (66,412,52,408),
            (13,152,38,109),
            (69,132,45,72),
            (46,143,4,95),
            (62,148,50,106),
            (174,186,22,212),
        ],
    ),
]


def inv(a, p):
    a %= p
    if not a:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def analyze(cfg):
    q = cfg["q"]
    records = cfg["records"]
    K = len(records)
    assert K == cfg["K"]

    def P(x):
        return x**3 % q

    def Q(a, b):
        return (a*a + a*b + b*b) % q

    def score(chord):
        x, y = chord
        return (P(x) - P(y)) % q

    def voltage(source, target):
        x, y = source
        z, w = target
        j = (x-y) % q
        r = (z-w) % q
        if not j or not r or (j-r) % q == 0:
            return None
        return ((score(source)-score(target))*r*inv(j-r, q)) % q

    def theta(source, target):
        x, y = source
        z, w = target
        if len({x % q, y % q, z % q, w % q}) < 4:
            return None
        j = (x-y) % q
        r = (z-w) % q
        if not j or not r:
            return None
        qxy = Q(x, y)
        qzw = Q(z, w)
        if not qxy:
            return None
        lam = (qzw*inv(qxy, q) - r*inv(j, q)) % q
        if (z-x) % q == 0:
            return None
        qzx = Q(z, x)
        if not qzx:
            return None
        mu = (Q(w, y)*inv(qzx, q) - (w-y)*inv(z-x, q)) % q
        if not lam or not mu:
            return None
        return lam*inv(mu, q) % q

    def source_ports(R):
        x, w, y, z = R
        return (x, y), (x, z)

    def outer_chords(R):
        a, b, c, d = R
        return [(a, c), (a, d), (b, c), (b, d)]

    def select(port, outer):
        for chord in outer_chords(outer):
            zeta = voltage(port, chord)
            nu = theta(port, chord)
            if zeta is not None and nu is not None:
                return chord, zeta, nu
        raise AssertionError("no live outer chord")

    # Literal integer synchronization and fixed p-row pair.
    for x, w, y, z in records:
        assert x**3 + w**3 - y**3 - z**3 == cfg["h"]
        assert (x**3 + w**3) % P0 == cfg["c"]
        assert (y**3 + z**3) % P0 == cfg["d"]

    exact_scores = [x**3 + w**3 for x, w, y, z in records]
    score_differences = {a-b for a in exact_scores for b in exact_scores}
    score_max = K*(K-1) + 1
    assert len(score_differences) == score_max

    checks = 0
    for r in range(K):
        for rp in range(K):
            if r == rp:
                continue
            for port_index in (0, 1):
                c0 = source_ports(records[r])[port_index]
                c1 = source_ports(records[rp])[port_index]
                labels = []

                for s in range(K):
                    if s in (r, rp):
                        continue
                    _, z0, t0 = select(c0, records[s])
                    _, z1, t1 = select(c1, records[s])
                    labels.append(((z1-z0) % q, t1*inv(t0, q) % q))

                N = K-2
                assert len(labels) == N
                assert len(set(labels)) == N

                quotients = {
                    ((H1-H2) % q, Q1*inv(Q2, q) % q)
                    for H1, Q1 in labels
                    for H2, Q2 in labels
                }
                quotient_max = N*(N-1) + 1
                assert len(quotients) == quotient_max
                checks += 1

    return K, q, score_max, checks


def main():
    rows = [analyze(cfg) for cfg in BOOKS]
    total_checks = sum(row[3] for row in rows)

    for K, q, score_max, checks in rows:
        N = K-2
        quotient_max = N*(N-1)+1
        print(
            f"K={K} q={q} "
            f"exact_score_difference={score_max}/{score_max} "
            f"port_quotient={quotient_max}/{quotient_max} "
            f"ordered_center_port_checks={checks}"
        )

    assert total_checks == 376
    print("total_ordered_center_port_checks=376")
    print("literal_h_score_and_port_label_double_sidon=PASS")


if __name__ == "__main__":
    main()
