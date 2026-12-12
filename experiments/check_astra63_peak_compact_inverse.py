"""Finite exact-integer checks for the physical peak/compact host receiver.

This checks the shifted alias identities, greedy residual sign bookkeeping, and
the comb block receiver using actual cubic score counts. It does not test the
asymptotic Balog-Szemeredi-Gowers conclusion on these small samples.
"""
from collections import Counter
from math import ceil, cos, floor, pi, sin, sqrt
from fractions import Fraction
import json


def complex_phase(x, q):
    a = 2 * pi * (x % q) / q
    return complex(cos(a), sin(a))


def convolution(a, b):
    out = Counter()
    for x, m in a.items():
        for y, n in b.items():
            out[x + y] += m * n
    return out


def polynomial(scores):
    return Counter(scores)


def pair_ledger(scores):
    return convolution(polynomial(scores), polynomial(-s for s in scores))


def fourth_ledger(scores):
    rr = pair_ledger(scores)
    return convolution(rr, rr)


def t8(scores):
    rr = fourth_ledger(scores)
    return sum(t * t for t in rr.values())


def phase_values(coeff, modulus, offset=Fraction(0)):
    d = offset.denominator
    denom = d * modulus
    w = [0j] * modulus
    z = sum(coeff.values())
    # The rational offset is kept even when its denominator is coprime to q.
    if not z:
        return [0j] * modulus
    for t, c in coeff.items():
        w[t % modulus] += (c / z) * complex_phase(t * offset.numerator, d)
    return [sum(c * complex_phase(j * a, modulus) for j, c in enumerate(w))
            for a in range(modulus)]


def inverse_arithmetic(b):
    roots = [1, 2, 3, 4, 6]
    r = fourth_ledger([x ** 3 + b * x for x in roots])
    # Positive but deliberately asymmetric: this is the true count of all
    # equal-lag ordered pairs of actual four-slot records on a fixed mask.
    mu = Counter({t: m * m for t, m in r.items() if t and t % 5 != 3 and m >= 2})
    bank = [11 * 19, 11 * 23, 13 * 19, 13 * 23]
    offsets = [Fraction(2 + i, 3 * q + 1) for i, q in enumerate(bank)]
    rho = Counter({0: 1})
    denom = sum(mu.values())
    values = [phase_values(mu, q, alpha) for q, alpha in zip(bank, offsets)]
    alias_hits = 0
    identity_checks = 0
    for m in range(1, 4):
        rho = convolution(rho, mu)
        c = sum(v * v for v in rho.values())
        for q, alpha, samples in zip(bank, offsets, values):
            # Exact integer-fold coefficients; quadratic residues are
            # computed within buckets, but the v=0 term is recorded apart.
            buckets = [[] for _ in range(q)]
            for x, z in rho.items():
                buckets[x % q].append((x, z))
            fold = 0j
            for block in buckets:
                for x, z in block:
                    for y, w in block:
                        fold += (z * w / denom ** (2 * m)) * complex_phase((x - y) * alpha.numerator,
                                                                           alpha.denominator)
                        alias_hits += int(x != y)
            lhs = sum(abs(f) ** (2 * m) for f in samples)
            assert abs(lhs - q * fold) < 2e-9
            assert c <= denom ** (2 * m)
            identity_checks += 1
    assert alias_hits > 0

    # Illustrate residual sign bookkeeping with small interval pieces.
    # At finite size this is just a deterministic chopping of actual labels,
    # and not a claim to have numerically verified the flattening theorem.
    level = 0.23
    peaks = [(i, a) for i, row in enumerate(values) for a, z in enumerate(row)
             if z.real >= level]
    assert peaks
    residual = mu.copy()
    pieces = []
    while residual:
        z = sum(residual.values())
        remain = [phase_values(residual, q, a) for q, a in zip(bank, offsets)]
        passed = [p for p in peaks if remain[p[0]][p[1]].real * z / denom >= level / 2]
        if 2 * len(passed) < len(peaks):
            break
        # Only one densest short interval retained each step.
        lo = max(residual, key=lambda t: sum(residual.get(t + j, 0) for j in range(21)))
        chunk = Counter({t: residual.pop(t) for t in list(residual) if lo <= t < lo + 21})
        pieces.append(chunk)
    z = sum(residual.values())
    final = [phase_values(residual, q, a) for q, a in zip(bank, offsets)]
    lost = [p for p in peaks if final[p[0]][p[1]].real * z / denom < level / 2]
    assert 2 * len(lost) > len(peaks) and pieces
    pc = [[phase_values(k, q, a) for q, a in zip(bank, offsets)] for k in pieces]
    hits = [0] * len(pieces)
    for i, a in lost:
        contrib = [pc[j][i][a].real * sum(k.values()) / denom
                   for j, k in enumerate(pieces)]
        assert abs(values[i][a].real - final[i][a].real * z / denom - sum(contrib)) < 2e-11
        assert sum(contrib) >= level / 2 - 2e-12
        j = max(range(len(contrib)), key=contrib.__getitem__)
        assert contrib[j] >= level / (2 * len(pieces)) - 2e-12
        hits[j] += 1
    assert max(hits) * len(pieces) >= len(lost)
    return dict(b=b, actual_labels=len(mu), original_weight=denom, alias_hits=alias_hits,
                shifted_alias_identities=identity_checks, winning_indices=len(peaks),
                removed_same_winners=len(lost), chunks=len(pieces),
                best_piece_same_wins=max(hits))


def comb_test(center, pitch, width, rows):
    comb = set()
    for j in range(rows):
        x = center + pitch * j
        comb.update(range(ceil(x - width), floor(x + width) + 1))
    assert comb
    diffs = {x - y for x in comb for y in comb}
    assert len(diffs) <= 10 * len(comb)
    sums = {x + y for x in comb for y in comb}
    three = {x + y for x in sums for y in comb}
    four = {x + y for x in three for y in comb}
    max_target_size = max(len({u - v for u in three for v in three}),
                          len({u - v for u in four for v in sums}))
    roots = [1, 2, 3, 4, 6, 7, 8]
    scores = {x: x ** 3 + 3 * x for x in roots}
    centers, covered = [], set()
    for b in scores.values():
        g = {b + x for x in comb}
        if not g & covered:
            centers.append(b)
            covered |= g
    blocks = [[] for _ in centers]
    for x, t in scores.items():
        blocks[next(i for i, b in enumerate(centers) if t - b in diffs)].append(x)
    U = max(t8([scores[x] for x in B]) / len(B) ** 4 for B in blocks if B)
    T = t8(list(scores.values()))
    for sign in (-1, 1):
        edge = Counter()
        graph = set()
        for i, A in enumerate(blocks):
            for j, B in enumerate(blocks):
                for x in A:
                    for y in B:
                        d = scores[x] + sign * scores[y]
                        if d in comb:
                            edge[d] += 1
                            graph.add((i, j))
        deg = max([1] + list(Counter(i for i, _ in graph).values())
                  + list(Counter(j for _, j in graph).values()))
        assert deg * len(comb) <= max_target_size or not graph
        ee = convolution(edge, Counter({-k: v for k, v in edge.items()}))
        e4 = sum(x * x for x in ee.values())
        raw = polynomial(scores.values())
        neg = polynomial(-v for v in scores.values())
        comp = Counter({0: 1})
        signs = (1,) * (3 if sign < 0 else 2) + (-1,) * (3 if sign < 0 else 4)
        for s in signs:
            comp = convolution(comp, raw if s > 0 else neg)
        restricted = sum(m * comp[-t] for t, m in edge.items())
        assert restricted <= T ** 0.75 * e4 ** 0.25 + 1e-8
        assert e4 ** 0.25 <= deg * len(roots) * U ** 0.25 + 1e-8
    return dict(pitch=pitch, width=width, rows=rows, actual_points=len(comb), difference_points=len(diffs),
                block_sizes=[len(B) for B in blocks], total_octets=T)


if __name__ == "__main__":
    print(json.dumps(dict(
        modes=[inverse_arithmetic(0), inverse_arithmetic(5)],
        combs=[comb_test(-3.2, 1.44, 2.0, 8),
               comb_test(-30.1, sqrt(41), 1.08, 12),
               comb_test(59.9, -11.78, 1.25, 10)]), indent=2))
