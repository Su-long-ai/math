#!/usr/bin/env python3
"""Finite checks for the physical chord near-unit supplier, not an asymptotic proof."""
from collections import Counter
from cmath import exp, pi
from itertools import product
from math import log


def e(t, grid):
    return exp(2j * pi * (t % grid) / grid)


def polynomial(x):
    return x**3 - 2*x + 7


def sample_walk(chords):
    masses = Counter({0: 1})
    for v in chords:
        nxt = Counter()
        for s, weight in masses.items():
            nxt[s] += 6 * weight
            nxt[s+v] += weight
            nxt[s-v] += weight
        masses = nxt
    assert sum(masses.values()) == 8**len(chords)
    assert masses[0] == max(masses.values())
    return masses


def true_graph():
    A = list(range(3, 15)) + [40]
    p = {x: polynomial(x) for x in A}
    radius = p[14] - p[3]
    neighbors = {x: {y for y in A if abs(p[x]-p[y]) <= radius} for x in A}
    count = sum(map(len, neighbors.values()))
    assert count >= .8*len(A)**2
    core = [x for x in A if len(neighbors[x]) > len(A)/2]
    assert len(core) == 12
    for x, y in product(core, repeat=2):
        z = min(neighbors[x] & neighbors[y])
        assert p[x] - p[y] == (p[x] - p[z]) - (p[y] - p[z])
        assert abs(p[x] - p[y]) <= 2*radius
    print(f"true common-neighbor supply: {count}/{len(A)**2} chords, {len(core)} vertices")


def uniform_phase_and_joint_readings():
    grid = 1000003
    A = list(range(3, 20))
    scores = {x: polynomial(x) for x in A}
    sample = [(3, 7), (4, 11), (6, 13), (9, 15), (12, 19), (5, 16), (8, 14)]
    chords = [scores[x]-scores[y] for x, y in sample]
    masses = sample_walk(chords)
    phases = [-4, -1, 0, 2, 3]
    for t in phases:
        mean = sum(1-e(t*(scores[x]-scores[y]), grid).real
                   for x, y in product(A, repeat=2))/len(A)**2
        value = abs(sum(e(t*s, grid) for s in scores.values()))/len(A)
        assert abs(mean-(1-value**2)) < 1e-11
        assert value > .995

    def defect(t):
        return sum(1-e(t*v, grid).real for v in chords)

    def phi(t):
        ans = 1.0
        for v in chords:
            ans *= .75 + .25 * e(t*v, grid).real
        assert log(ans) >= -defect(t)/2-1e-13
        return ans

    for t1, t2, s1, s2 in product(phases, repeat=4):
        total = t1+t2-s1-s2
        assert defect(total) <= 4*sum(defect(t) for t in (t1,t2,s1,s2)) + 1e-12
    weights = [{-4: 1/3, 2: 2/3}, {-1: 1/5, 0: 1/5, 3: 3/5}]
    denom = sum(masses.values())

    def coefficient(w, s):
        return sum(p*e(t*s, grid) for t, p in w.items())

    lhs = sum(r/denom * abs(coefficient(weights[0], s))**2
              * abs(coefficient(weights[1], s))**2 for s, r in masses.items())
    rhs = sum(w1t*w1s*w2t*w2s*phi(t1+t2-s1-s2)
              for (t1, w1t), (s1, w1s), (t2, w2t), (s2, w2s)
              in product(weights[0].items(), weights[0].items(),
                         weights[1].items(), weights[1].items()))
    assert abs(lhs-rhs) < 1e-11
    original = {scores[x]-scores[y] for x, y in product(A, repeat=2)}
    new = [s for s in masses.keys() - original
           if min(abs(coefficient(w, s)) for w in weights) > .99]
    assert len(new) >= 20
    print(f"same-frequency exact-walk calculation: {len(masses)} labels, "
          f"{len(new)} new labels after erasing all single chords; joint average {lhs:.12f}")


if __name__ == "__main__":
    true_graph()
    uniform_phase_and_joint_readings()
