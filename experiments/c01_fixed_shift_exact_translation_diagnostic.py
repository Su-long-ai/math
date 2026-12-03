#!/usr/bin/env python3
"""C01 diagnostic: exact outer translation splits translated one-port overlaps.

Hard-coded inputs:
- five genuine two-prime literal-integer-h books from C08;
- the q-only self-book counterexample at q=59.

For every two DISTINCT ordered center pairs and each port:
1. build the genuine all-boundary relative one-port label (H,nu) on an outer
   record using the same first-live target-chord rule as the C08 batch test;
2. compare two center-pair label maps on ordered outer-record pairs (s,s');
3. record the translated group shift
       a = L_e0(s) L_f(s')^{-1}
   and literal upper pair-score translation
       U = S(s') - S(s).

Observed on all fixtures:
- the shift a alone has real multiplicity two;
- the joint code (a,U) has fibre exactly one.

This is finite evidence only. It is NOT a proof of the terminal fixed-(a,U)
fibre theorem.
"""
from collections import Counter

P0 = 251

BOOKS = [
    (347, [(91,350,276,331),(7,89,96,238),(106,227,124,291),
           (18,108,34,246),(2,225,142,281),(164,228,214,272),
           (174,198,79,297),(224,234,49,335)]),
    (389, [(136,420,252,426),(21,155,179,245),(213,307,3,381),
           (12,280,90,336),(162,190,9,303),(40,134,92,264),
           (215,265,146,348)]),
    (389, [(223,302,184,332),(79,350,242,322),(282,343,36,406),
           (23,60,78,158),(7,56,104,148),(106,146,72,201)]),
    (317, [(54,232,225,237),(88,201,135,264),(87,246,173,282),
           (170,420,287,407),(153,361,212,376),(73,196,42,271)]),
    (233, [(66,412,52,408),(13,152,38,109),(69,132,45,72),
           (46,143,4,95),(62,148,50,106),(174,186,22,212)]),
]

Q_NATIVE = (
    59,
    [(17,5,15,52),(38,36,46,49),(57,47,58,20),
     (31,56,4,32),(45,22,24,6),(48,19,29,51)],
)


def inv(a, p):
    a %= p
    if not a:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def build_relative_maps(q, records):
    def P(x):
        return x**3 % q

    def Q(a, b):
        return (a*a + a*b + b*b) % q

    def voltage(source, target):
        x, y = source
        z, w = target
        j = (x - y) % q
        r = (z - w) % q
        if not j or not r or (j - r) % q == 0:
            return None
        return ((P(x)-P(y)-P(z)+P(w)) * r * inv(j-r, q)) % q

    def theta(source, target):
        x, y = source
        z, w = target
        if len({x % q, y % q, z % q, w % q}) < 4:
            return None
        j = (x-y) % q
        r = (z-w) % q
        if not j or not r or not Q(x,y) or not Q(z,x) or (z-x) % q == 0:
            return None
        lam = (Q(z,w)*inv(Q(x,y),q) - r*inv(j,q)) % q
        mu = (Q(w,y)*inv(Q(z,x),q) - (w-y)*inv(z-x,q)) % q
        if not lam or not mu:
            return None
        return lam * inv(mu, q) % q

    def source_ports(R):
        x, w, y, z = R
        return (x,y), (x,z)

    def outer_chords(R):
        a, b, c, d = R
        return [(a,c), (a,d), (b,c), (b,d)]

    def select(source, R):
        for target in outer_chords(R):
            zeta = voltage(source, target)
            nu = theta(source, target)
            if zeta is not None and nu is not None:
                return target, zeta, nu
        return None

    K = len(records)
    choice = {}
    for r, R in enumerate(records):
        for port_i, port in enumerate(source_ports(R)):
            for s, S in enumerate(records):
                if s != r:
                    choice[(r,port_i,s)] = select(port, S)

    maps = {}
    for r in range(K):
        for rp in range(K):
            if r == rp:
                continue
            for port_i in (0,1):
                labels = {}
                for s in range(K):
                    if s in (r,rp):
                        continue
                    a = choice[(r,port_i,s)]
                    b = choice[(rp,port_i,s)]
                    if not a or not b:
                        continue
                    # The C08 word construction retains the common graph
                    # boundary root, not necessarily the same full chord.
                    if (a[0][0] - b[0][0]) % q:
                        continue
                    H = (b[1] - a[1]) % q
                    nu = b[2] * inv(a[2], q) % q
                    labels[s] = (H, nu)
                maps[(r,rp,port_i)] = labels

    # Literal upper pair score of one book record.
    scores = [R[0]**3 + R[1]**3 for R in records]
    return maps, scores


def analyze(q, records):
    maps, scores = build_relative_maps(q, records)
    keys = list(maps)

    max_shift_fibre = 0
    max_joint_fibre = 0
    witness_shift = None

    for e0 in keys:
        for f in keys:
            if e0 == f or e0[2] != f[2]:
                continue

            count_a = Counter()
            count_aU = Counter()

            for s, L0 in maps[e0].items():
                for sp, L1 in maps[f].items():
                    a = (
                        (L0[0] - L1[0]) % q,
                        L0[1] * inv(L1[1], q) % q,
                    )
                    U = scores[sp] - scores[s]
                    count_a[a] += 1
                    count_aU[(a,U)] += 1

            if count_a:
                local = max(count_a.values())
                if local > max_shift_fibre:
                    max_shift_fibre = local
                    witness_shift = (e0, f)

            if count_aU:
                max_joint_fibre = max(max_joint_fibre, max(count_aU.values()))

    return {
        "q": q,
        "K": len(records),
        "max_a_fibre": max_shift_fibre,
        "max_aU_fibre": max_joint_fibre,
        "witness": witness_shift,
    }


def main():
    rows = [analyze(q, records) for q, records in BOOKS]
    rows.append(analyze(*Q_NATIVE))

    for row in rows:
        print(row)

    # All six fixtures have genuine translated-label collisions at a alone,
    # but literal exact translation splits them completely.
    assert all(row["max_a_fibre"] == 2 for row in rows)
    assert all(row["max_aU_fibre"] == 1 for row in rows)

    print("fixed_shift_exact_translation_diagnostic=PASS")


if __name__ == "__main__":
    main()
