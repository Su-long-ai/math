#!/usr/bin/env python3
"""Finite-field regression for the two-lambda synchronized-strip obstruction.

For P(x)=x^3 over q=101 (q=2 mod 3), cubing is bijective.
A fixed nonzero lambda chord
    (a^2+a*v+v^2)/(a-v)=lambda
has q-1 nonzero-gap points via the line-through-origin parametrization.

For a score column s, cubing bijectivity uniquely completes the crossed
chord (a,v) to upper/lower pairs with common cube-sum s.

The regression greedily selects two translated score-column families:
- columns s with lambda0=3;
- columns s+30 with lambda1=7;
with all physical root residues globally disjoint.

This is a q-local obstruction only; it deliberately does not impose one
common characteristic-zero integer level after CRT lifting.
"""

Q = 101
INV3 = pow(3, -1, Q - 1)


def cubert(z):
    return pow(z % Q, INV3, Q)


def chord_points(lam):
    out = []
    for m in range(Q):
        den = (1 + m + m * m) % Q
        if den == 0:
            continue
        a = lam * (1 - m) * pow(den, -1, Q) % Q
        v = m * a % Q
        if a == v:
            continue
        assert (a * a + a * v + v * v - lam * (a - v)) % Q == 0
        out.append((a, v, m))
    return out


def records(score, lam):
    out = []
    for a, v, m in chord_points(lam):
        b = cubert(score - a**3)
        c = cubert(score - v**3)
        roots = (a, b, v, c)
        if len(set(roots)) < 4:
            continue
        assert (a**3 + b**3 - score) % Q == 0
        assert (v**3 + c**3 - score) % Q == 0
        out.append((roots, m))
    return out


def greedy_two_lambda(k=7, lam0=3, lam1=7, shift=30):
    used = set()
    chosen = []
    for s in range(1, k + 1):
        hit = None
        for roots0, m0 in records(s, lam0):
            if used.intersection(roots0):
                continue
            for roots1, m1 in records(s + shift, lam1):
                if set(roots0).intersection(roots1):
                    continue
                if used.intersection(roots1):
                    continue
                hit = (roots0, roots1, m0, m1)
                break
            if hit is not None:
                break
        assert hit is not None
        roots0, roots1, m0, m1 = hit
        used.update(roots0)
        used.update(roots1)
        chosen.append((s, roots0, roots1, m0, m1))
    return chosen


def main():
    assert len(chord_points(3)) == Q - 1
    assert len(chord_points(7)) == Q - 1

    chosen = greedy_two_lambda()
    assert len(chosen) == 7
    all_roots = []
    for _, r0, r1, _, _ in chosen:
        all_roots.extend(r0)
        all_roots.extend(r1)
    assert len(all_roots) == len(set(all_roots)) == 56

    columns = [row[0] for row in chosen]
    differences = {a - b for a in columns for b in columns}
    assert len(differences) <= 2 * len(columns) - 1

    print(
        "PASS two-lambda q-local obstruction:",
        f"q={Q}, records={len(chosen)}, distinct_roots={len(all_roots)},",
        f"column_difference_set={len(differences)}",
    )


if __name__ == "__main__":
    main()
