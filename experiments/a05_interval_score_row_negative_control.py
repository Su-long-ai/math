#!/usr/bin/env python3
"""A05 critical-height interval-score-row negative control.

Take p == 2 mod 3, choose cubic roots x_r of consecutive score residues
r=1,...,n modulo p, and use the actual integer roots x_r in [1,p-1].
Thus P(A) mod p is an interval and the score-row difference graph is as
additively structured as possible.

We measure the exact lifted carry support
    R_p(t) = # score rows containing exact nonzero carry t
and the genuine row-normalized zero-mode statistic
    sum_t W_p(t)^2,
where W_p(t)=n^-2 sum_g C_g(t)/N_g.

This is a finite regression / obstruction search, not a proof.
"""

from collections import defaultdict, Counter
from math import isqrt


def is_prime(q: int) -> bool:
    if q < 2:
        return False
    if q % 2 == 0:
        return q == 2
    d = 3
    while d * d <= q:
        if q % d == 0:
            return False
        d += 2
    return True


def next_prime_2mod3(q: int) -> int:
    q = max(q, 5)
    while True:
        if q % 3 == 2 and is_prime(q):
            return q
        q += 1


def cube_root_mod_for_2mod3(a: int, p: int) -> int:
    assert p % 3 == 2
    e = pow(3, -1, p - 1)
    x = pow(a % p, e, p)
    assert pow(x, 3, p) == a % p
    return x


def audit(n: int):
    p = next_prime_2mod3(n * n)
    roots = {r: cube_root_mod_for_2mod3(r, p) for r in range(1, n + 1)}
    assert len(set(roots.values())) == n

    rows = defaultdict(list)
    chord_meta = defaultdict(list)
    for r in range(1, n + 1):
        x = roots[r]
        X = x ** 3
        for s in range(1, n + 1):
            if r == s:
                continue
            y = roots[s]
            v = X - y ** 3
            g = (r - s) % p
            rows[g].append(v)
            chord_meta[g].append((r, s, x, y, v))

    carry_counts_by_row = {}
    R = Counter()
    W_numer = defaultdict(float)

    for g, vals in rows.items():
        N = len(vals)
        c = Counter()
        for a in vals:
            for b in vals:
                if a == b:
                    continue
                t = a - b
                if t:
                    c[t] += 1
        carry_counts_by_row[g] = c
        for t, mult in c.items():
            R[t] += 1
            W_numer[t] += mult / N

    I = sum(v * v for v in R.values())
    J = sum(v * (v - 1) for v in R.values())
    sumW2 = sum((z / (n * n)) ** 2 for z in W_numer.values())
    maxR = max(R.values(), default=0)

    # Strongest fixed-chord fan in any row, counting only carries
    # that are simultaneously realized in at least two rows.
    best_fan = 0
    best_row = None
    best_chord = None
    for g, chords in chord_meta.items():
        scores = [q[-1] for q in chords]
        for i, v0 in enumerate(scores):
            T = set()
            for j, v1 in enumerate(scores):
                if i == j:
                    continue
                t = v0 - v1
                if R[t] >= 2:
                    T.add(t)
            if len(T) > best_fan:
                best_fan = len(T)
                best_row = g
                best_chord = chords[i][:4]

    # Synchronous high-support carries.
    hist = Counter(R.values())
    return {
        "n": n,
        "p": p,
        "p_over_n2": p / (n * n),
        "rows": len(rows),
        "carries": len(R),
        "max_R": maxR,
        "I": I,
        "I_over_n3": I / (n ** 3),
        "J": J,
        "J_over_n3": J / (n ** 3),
        "sumW2": sumW2,
        "n2_sumW2": (n ** 2) * sumW2,
        "best_crossrow_fixed_chord_fan": best_fan,
        "best_fan_row": best_row,
        "best_fan_chord": best_chord,
        "R_hist_tail": sorted(hist.items())[-8:],
    }


def main():
    for n in [16, 24, 32, 48, 64, 96, 128]:
        out = audit(n)
        print(out)


if __name__ == "__main__":
    main()
