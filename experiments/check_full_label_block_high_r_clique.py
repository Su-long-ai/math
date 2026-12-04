"""Finite regression for the full-label-block -> high-R clique bridge.

Checks the exact combinatorial inequality
  #chains(D-word), #full-label-words(D-word)
    <= L^(m-1) min_{i<j,p_i!=p_j} R_{p_j-p_i}
for m=3 on a small true cubic root set.
"""

from collections import Counter, defaultdict
from itertools import product


def P(x: int) -> int:
    return x**3 + 2*x


A = [1, 2, 4, 7, 11]
chords = []
r = Counter()
for u in A:
    for v in A:
        if u == v:
            continue
        d = P(u) - P(v)
        J = u - v
        Q = u*u - v*v
        tag = (J, Q, d)
        chords.append((u, v, tag))
        r[d] += 1

L = max(r.values())


def R(t: int) -> int:
    return sum(r[d] * r[d - t] for d in r)


chains = Counter()
label_words = defaultdict(set)

for c0, c1, c2, c3 in product(chords, repeat=4):
    tags = [c0[2], c1[2], c2[2], c3[2]]
    D = tuple(tags[i + 1][2] - tags[i][2] for i in range(3))
    if any(x == 0 for x in D):
        continue

    Ls = tuple(
        tuple(tags[i + 1][k] - tags[i][k] for k in range(3))
        for i in range(3)
    )
    chains[D] += 1
    label_words[D].add(Ls)

checked = 0
k4_cases = 0
for D, count in chains.items():
    partial = [0]
    for x in D:
        partial.append(partial[-1] + x)

    diffs = [
        partial[j] - partial[i]
        for i in range(4)
        for j in range(i + 1, 4)
        if partial[j] != partial[i]
    ]
    assert diffs
    bound = (L ** 2) * min(R(t) for t in diffs)
    assert count <= bound, (D, count, bound)
    assert len(label_words[D]) <= bound, (D, len(label_words[D]), bound)

    if len(set(partial)) == 4:
        k4_cases += 1
        K = len(label_words[D])
        for t in diffs:
            assert R(t) * (L ** 2) >= K

    checked += 1

print(
    f"checked {checked} nonzero cubic increment words; "
    f"{k4_cases} have four distinct partial sums; L={L}"
)
