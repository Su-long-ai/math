# Exact regression for a hereditary-private hollow rectangle with no
# twelve-score-distinct witness lift.

from collections import defaultdict
from itertools import combinations

A = list(range(2, 15))
def P(x):
    return x**3 - 3*x

S = sorted({P(x) for x in A})
Sset = set(S)

X0, X1, Y0, Y1 = P(2), P(3), P(4), P(7)
t = 162

ds = [
    t - X0 + Y0,
    t - X0 + Y1,
    t - X1 + Y0,
    t - X1 + Y1,
]

reps = defaultdict(list)
for u in S:
    for v in S:
        if u != v:
            reps[u-v].append((u, v))

expected = [
    [(P(7), P(5))],
    [(P(10), P(8))],
    [(P(6), P(2))],
    [(P(13), P(12))],
]
assert [reps[d] for d in ds] == expected

# Reflection classes for the odd depressed cubic: s ~ -s.
def cls(s):
    return abs(s)

Ws = []
for d in ds:
    w = set()
    for u, v in reps[d]:
        w.add(cls(u))
        w.add(cls(v))
    Ws.append(w)

for i in range(4):
    for j in range(i):
        assert Ws[i].isdisjoint(Ws[j])

anchors = {cls(X0), cls(X1), cls(Y0), cls(Y1)}
assert Ws[0] & anchors == {cls(Y1)}
assert Ws[2] & anchors == {cls(X0)}

# Normalized four positions.
h = X1 - X0
z = t - X0 + Y0
g = Y1 - Y0
positions = [0, h, z, z+g]
assert positions == [0, 16, 212, 482]

def common_translate(vals, reflected=False):
    pools = []
    for vv in vals:
        if not reflected:
            pools.append({vv-s for s in S})
        else:
            pools.append({vv+s for s in S})
    return set.intersection(*pools)

for inds in combinations(range(4), 3):
    vals = [positions[i] for i in inds]
    assert not common_translate(vals, False)
    assert not common_translate(vals, True)

# The unique witnesses reuse two graph anchor scores, so no alternative
# twelve-score-distinct lift exists.
witness_scores = [s for pairlist in expected for pair in pairlist for s in pair]
all_twelve = [X0, X1, Y0, Y1] + witness_scores
assert len(all_twelve) == 12
assert len(set(all_twelve)) == 10
assert witness_scores.count(Y1) == 1
assert witness_scores.count(X0) == 1

print({
    "anchors": [X0, X1, Y0, Y1],
    "t": t,
    "edge_marks": ds,
    "witness_pairs": expected,
    "positions": positions,
    "distinct_of_twelve_scores": len(set(all_twelve)),
    "hereditary_private": True,
    "hollow": True,
    "twelve_score_distinct_lift": False,
})
