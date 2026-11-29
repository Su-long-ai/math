"""Finite sign, lift, and support-rectangle regression; not an asymptotic proof."""

from collections import defaultdict
from itertools import combinations, product


def score(block):
    x, y, c, d = block
    return x**3 - y**3 + c**3 - d**3


def lift(A, labels):
    V = defaultdict(list)
    cube_root = {x**3: x for x in A}
    for p, q in product(A, repeat=2):
        if p != q:
            V[p**3 - q**3].append((p**3, q**3))
    b = [c**3 - d**3 for c, d in labels]
    assert not len(b) % 2
    k = len(b) // 2
    ksum = sum(b[2 * i] - b[2 * i + 1] for i in range(k))
    if ksum:
        return
    for (x1, x0), (y1, y0) in product(V[b[0] - b[1]], V[b[2] - b[1]]):
        xs, ys = [x0, x1], [y0, y1]
        for i in range(1, k - 1):
            xs.append(xs[-1] + b[2 * i] - b[2 * i + 1])
            ys.append(ys[-1] + b[2 * i + 2] - b[2 * i + 1])
        if any(cube not in cube_root for cube in xs + ys):
            continue
        X = [cube_root[v] for v in xs]
        Y = [cube_root[v] for v in ys]
        if len({*X, *Y, *(x for pair in labels for x in pair)}) == 6 * k:
            yield X, Y


def rectangle_count(A):
    cubes = sorted(x**3 for x in A)
    pairs = defaultdict(int)
    for x, y in product(cubes, repeat=2):
        if x != y:
            pairs[x - y] += 1
    V = set(pairs)
    Q = sum(z - h in V and z + k in V and z - h + k in V
            for z, h, k in product(V, repeat=3))
    forced = {(r - p, q - p, s - r) for p, q, r, s in combinations(cubes, 4)}
    assert Q >= len(forced)
    assert len(forced) * max(pairs.values()) >= len(list(combinations(cubes, 4)))
    return Q


def main():
    x, y = [1, 9], [14, 7]
    labels = [(17, 12), (18, 15), (4, 2), (10, 6)]
    A = sorted({*x, *y, *(u for pair in labels for u in pair)})
    assert len(A) == 12
    blocks = []
    for i in range(len(x)):
        blocks += [(x[i], y[i], *labels[2*i]),
                   (x[(i+1) % len(x)], y[i], *labels[2*i+1])]
    assert {score(block) for block in blocks} == {442}
    assert (x, y) in list(lift(A, labels))
    for sample in ([1, 2, 3, 4], [1, 2, 3, 4, 5, 7], [2, 5, 7, 9, 12, 16]):
        print(sample, "support rectangles", rectangle_count(sample))
    print("12-root mixed-sign witness and exact recovery: PASS")


if __name__ == "__main__":
    main()
