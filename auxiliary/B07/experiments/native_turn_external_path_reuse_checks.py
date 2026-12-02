#!/usr/bin/env python3
"""Finite regression for B07's external native-turn path reuse lemma.

This checks local exact turn identities on the published P(X)=X^3 fixtures,
then checks the purely combinatorial weighted reuse statement for a
vertex-disjoint family of ten-root paths. It does not verify the asymptotic
A05 cycle extraction.
"""

from collections import Counter


P = lambda x: x**3
P0 = 101
T = 187759

# (x, y, c, d), with the same traversal orientation as
# experiments/support_native_modulus_turns.js on main.
FIXTURES = {
    2: (
        (1, 57, 113, 122),
        (54, 57, 8, 60),
        (54, 17, 16, 34),
    ),
    3: (
        (1, 57, 113, 122),
        (79, 57, 50, 17),
        (79, 22, 74, 48),
    ),
    5: (
        (1, 113, 57, 122),
        (96, 113, 32, 92),
        (96, 89, 2, 20),
    ),
    7: (
        (1, 57, 113, 122),
        (79, 57, 50, 17),
        (79, 74, 22, 48),
    ),
    11: (
        (3, 18, 125, 129),
        (96, 18, 98, 63),
        (96, 94, 32, 55),
    ),
}


def check_turn_fixture(modulus, records):
    assert len(records) == 3
    assert all(P(x) - P(y) - P(c) + P(d) == T
               for x, y, c, d in records)

    # The three records form the oriented path used by the source regression.
    assert records[0][1] == records[1][1]
    assert records[1][0] == records[2][0]

    physical_roots = [root for edge in records for root in edge]
    assert len(set(physical_roots)) == 10

    # Two exact companion-turn score differences.
    turn_pairs = (
        (records[0][3], records[1][3]),
        (records[1][2], records[2][2]),
    )
    increments = []
    for a, b in turn_pairs:
        gap = a - b
        delta = P(a) - P(b)
        assert gap != 0
        assert delta == gap * (a*a + a*b + b*b)
        assert delta % modulus == 0
        assert delta % P0 != 0
        increments.append(delta)
    return tuple(increments)


def maximal_vertex_disjoint_paths(paths):
    used = set()
    matching = []
    for path in paths:
        vertices = set(path)
        assert len(vertices) == len(path)
        if not (vertices & used):
            matching.append(path)
            used.update(vertices)
    return matching


def check_weighted_reuse():
    # Overlapping ten-root paths; the greedy family is a maximal matching.
    paths = [
        tuple((3*i + j) % 160 for j in range(10))
        for i in range(45)
    ]
    matching = maximal_vertex_disjoint_paths(paths)
    assert len(matching) > 8

    incidence = Counter(root for path in paths for root in path)
    max_degree = max(incidence.values())

    # A maximal matching's endpoint union is a vertex cover.
    assert len(paths) <= 10 * len(matching) * max_degree

    pools = (
        set(range(8)),
        set(range(50, 58)),
        set(range(120, 128)),
        set(range(152, 160)),
    )
    weights = (1, 2, 3, 5)

    weighted_external = 0
    for weight, block in zip(weights, pools):
        external = sum(not (set(path) & block) for path in matching)
        assert external >= len(matching) - 8
        weighted_external += weight * external

    assert weighted_external >= (len(matching) - 8) * sum(weights)
    return len(paths), len(matching), max_degree, weighted_external



def check_root_incidence_externality():
    # A deliberately overlapping path family: each of ten hot roots occurs
    # in ten paths, while the remaining nine roots of each path are private.
    paths = []
    for i in range(100):
        common = i % 10
        private = [1000 + 9*i + j for j in range(9)]
        paths.append(tuple([common] + private))

    incidence = Counter(root for path in paths for root in path)
    max_incidence = max(incidence.values())
    assert max_incidence == 10

    blocks = (
        set(range(8)),
        set(range(2, 10)),
        set(paths[0][1:]),
    )
    weights = (2, 3, 5)
    lower = len(paths) - 8 * max_incidence
    assert lower == 20

    weighted_external = 0
    for weight, block in zip(weights, blocks):
        external = sum(not (set(path) & block) for path in paths)
        assert external >= lower
        weighted_external += weight * external

    assert weighted_external >= lower * sum(weights)
    return len(paths), max_incidence, lower, weighted_external


def main():
    for modulus, records in FIXTURES.items():
        increments = check_turn_fixture(modulus, records)
        print("turn-fixture", modulus, increments)

    result = check_weighted_reuse()
    print("weighted-reuse-vertex-disjoint", result)
    incidence_result = check_root_incidence_externality()
    print("weighted-reuse-edge-disjoint", incidence_result)
    print("B07 external-turn regression: PASS")


if __name__ == "__main__":
    main()
