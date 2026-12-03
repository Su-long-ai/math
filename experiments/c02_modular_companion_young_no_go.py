#!/usr/bin/env python3
"""C02 modular companion/root-private Young-critical regression.

P(X)=X^3+X over several prime fields.
Fixed source chords: (19,4), (5,8).

For the densest quotient-phase slice:
- choose target chords deterministically;
- complete each target by a companion of opposite chord score;
- require all full records root-disjoint and q-columns distinct;
- print additive energy of the distinct relative voltages.

This is a modular no-go, not an integer heavy-strip construction.
"""

from collections import Counter, defaultdict


SOURCES = ((19, 4), (5, 8))


def additive_energy(values, p):
    cnt = Counter((a-b) % p for a in values for b in values)
    return sum(v*v for v in cnt.values())


def run_prime(p):
    def inv(a):
        a %= p
        if not a:
            raise ZeroDivisionError
        return pow(a, p-2, p)

    def P(x):
        return (x**3+x) % p

    def score(c):
        return (P(c[0])-P(c[1])) % p

    def theta(c, d):
        x, y = c
        z, w = d
        if len({x,y,z,w}) < 4:
            return None

        j = (x-y) % p
        q = (z-w) % p
        if not j or not q:
            return None

        g = score(c)
        h = score(d)
        if not g or not h:
            return None

        delta = (g-h) % p
        alpha = j*inv(q) % p
        lam = (
            alpha*(1-delta*inv(g)) - inv(alpha)
        ) % p

        kk = (z-x) % p
        kp = (w-y) % p
        rho = (P(z)-P(x)) % p
        if not kk or not kp or not rho or (rho+delta) % p == 0:
            return None

        beta = kk*inv(kp) % p
        mu = (
            beta*(1+delta*inv(rho)) - inv(beta)
        ) % p

        if not lam or not mu:
            return None
        return lam*inv(mu) % p

    def voltage(c, d):
        j = (c[0]-c[1]) % p
        q = (d[0]-d[1]) % p
        den = (j-q) % p
        if not q or not den:
            return None
        return (score(c)-score(d))*q*inv(den) % p

    c1, c2 = SOURCES
    by_q = defaultdict(lambda: defaultdict(list))

    for z in range(p):
        for w in range(p):
            if z == w:
                continue
            d = (z,w)
            t1 = theta(c1,d)
            t2 = theta(c2,d)
            if t1 is None or t2 is None:
                continue
            v1 = voltage(c1,d)
            v2 = voltage(c2,d)
            if v1 is None or v2 is None:
                continue
            qphase = t2*inv(t1) % p
            hvoltage = (v1-v2) % p
            by_q[qphase][hvoltage].append(d)

    q0, by_h = max(by_q.items(), key=lambda kv: len(kv[1]))

    source_roots = set(c1+c2)

    # Ordered companion chords by prescribed score.
    score_chords = defaultdict(list)
    for a in range(p):
        if a in source_roots:
            continue
        for b in range(p):
            if b == a or b in source_roots:
                continue
            score_chords[score((a,b))].append((a,b))

    used_roots = set(source_roots)
    used_columns = set()
    chosen = []

    # Deterministic, deliberately unoptimized greedy.
    for H in sorted(by_h):
        found = False
        for d in sorted(by_h[H]):
            if set(d) & used_roots:
                continue
            for e in score_chords[(-score(d)) % p]:
                roots = set(d+e)
                if len(roots) < 4 or roots & used_roots:
                    continue
                column = (P(d[0])+P(e[0])) % p
                column2 = (P(d[1])+P(e[1])) % p
                assert column == column2
                if column in used_columns:
                    continue

                chosen.append((H,d,e,column))
                used_roots |= roots
                used_columns.add(column)
                found = True
                break
            if found:
                break

    hs = [x[0] for x in chosen]
    energy = additive_energy(hs,p)

    assert len(hs) == len(set(hs))
    assert len(used_columns) == len(chosen)

    return q0, len(chosen), energy


def main():
    expected = {
        23: (14, 3, 19),
        29: (12, 4, 28),
        41: (24, 6, 86),
        59: (12, 11, 407),
        71: (3, 13, 661),
        83: (32, 16, 1188),
        89: (79, 18, 1790),
        101: (92, 22, 2902),
    }

    for p, want in expected.items():
        got = run_prime(p)
        assert got == want, (p, got, want)
        print(p, got)

    print("C02 modular companion/root-private Young-critical regression: PASS")


if __name__ == "__main__":
    main()
