"""Finite equalities only.  No uniform exponents inferred from these ledgers."""

from collections import Counter, defaultdict
from itertools import product
from math import sqrt


def sq(c):
    return sum(v*v for v in c.values())


def fixture(X, k, p):
    n = len(X)
    assert p > 3 and len(set(X)) == n
    g = {x: x**3 + k*x for x in X}
    z = lambda S: sq(Counter(x % p for x in S))
    Y = list(product(X, repeat=2))
    D = Counter(g[x]-g[y] for x, y in Y)
    L = max(v for d, v in D.items() if d)
    T = sq(Counter(a+b for a, b in product(
        [g[x]-g[y] for x, y in Y], repeat=2)))
    assert T > 0
    data = {x: [] for x in X}
    for x, y in Y:
        u = x-y
        h, a, b = g[x]-g[y], -(3*x*x+k)*u, -u**3
        U, V, W = u**3, u*u*y, u*(3*y*y+k)
        assert (h, a, b) == (U+3*V+W, -3*U-6*V-W, -U)
        data[x].append((h, a, b))
    joint = Counter()
    jointp = Counter()
    records = defaultdict(list)
    menu = [None] + list(range(p))
    one_rule = {x: menu[(x*x+2*x) % len(menu)] for x in X}
    two_rule = {(x, t): menu[(x*t+3*x+t) % len(menu)] for x, t in Y}
    Sw = defaultdict(Counter)
    for x, t in Y:
        for (h, a, b), (j, c, d) in product(data[x], data[t]):
            key = (h+j, a+c, b+d)
            joint[key] += 1
            jointp[h+j, (a+c) % p, (b+d) % p] += 1
            records[x, t].append(key)
            Sw[two_rule[x, t]][key] += 1
    assert T == sq(Counter(h for rr in records.values() for h, a, b in rr))
    assert sq(joint) <= sq(jointp) <= T
    # Characteristic-zero joint cone, including nonzero k and zero gaps.
    gaps = Counter(x-y for x, y in Y if x != y)
    upper = Counter()
    for u, v in product(gaps, repeat=2):
        upper[u**3+v**3] += sqrt(gaps[u]*gaps[v])
    assert sq(joint) <= (n+(2*sq(upper))**.25)**4 + .01
    assert sum(map(sq, Sw.values())) <= sq(joint)
    # Exact projective directions of 2+2 chord differences.
    total = 0
    w1 = w2 = direct1 = direct2 = 0
    e1 = e2 = 0
    marks = []
    for lam in menu:
        def fn(a, b):
            return (b if lam is None else a-lam*b) % p

        def cols(x, l):
            if l is None:
                return (1, -3*x % p, 3*x*x % p)
            return ((-l) % p, 3*l*x % p, (3*(1-l)*x*x+k) % p)

        S = [x for x in X if one_rule[x] == lam]
        m = len(S)
        B = {x: [fn(a, b) for h, a, b in data[x]] for x in X}
        rs = sum(sq(Counter((c-d) % p for c, d in zip(B[x], B[t])))
                 for x, t in product(S, repeat=2))
        assert rs <= 3*n*n*z(S) + 3*m*m*z(X)
        combined = Counter()
        first = Counter()
        second = Counter()
        half = Counter()
        for (x, t), words in records.items():
            for h, a, b in words:
                j = fn(a, b)
                # Keep label arithmetic in F_p but the score over Z.
                combined[h, j] += 1
                if one_rule[x] == lam:
                    first[h, j] += 1
                if two_rule[x, t] == lam:
                    second[h, j] += 1
                if one_rule[x] == one_rule[t] == lam:
                    half[h, j] += 1
        def invdot(U, V):
            return sum(v*V[-h, (-j) % p] for (h, j), v in U.items())
        w1 += invdot(first, combined)
        w2 += invdot(second, combined)
        e1 += sq(half)
        e2 += sq(second)
        total += sq(combined)
        assert sq(half) <= 32*(L+3)*(m**3*n*n + m*m*rs)
        diffs = Counter()
        for (x, t) in Y:
            for (h, a, b), (j, c, d) in product(data[x], data[t]):
                if (h-j) % p == 0:
                    diffs[h-j, fn(a-c, b-d)] += 1
        marked = sum(v*combined[-h, -j % p] for (h, j), v in combined.items()
                     if h % p == 0)
        assert marked <= sq(diffs)
        marks.append((marked, sq(diffs)))
    assert total == T + p*sq(jointp)
    assert w1**4 <= e1 * total**3
    assert w2**2 <= e2 * total
    local = defaultdict(set)
    for x in X:
        local[cols(x, one_rule[x])].add(x % p)
    assert max(map(len, local.values())) <= 3
    # All-plus true octets, separate direct computation of both moving rules.
    # Build the whole common-direction query on the last two slots.
    targets = defaultdict(Counter)
    for (h, a, b), v in jointp.items():
        targets[h][a, b] += v
    for (x, t), words in records.items():
        for h, a, b in words:
            for (c, d), v in targets[-h].items():
                alpha, beta = (a+c) % p, (b+d) % p
                if not beta:
                    if not alpha:
                        direct1 += v
                        direct2 += v
                        continue
                    which = None
                else:
                    which = alpha*pow(beta, -1, p) % p
                direct1 += v*(which == one_rule[x])
                direct2 += v*(which == two_rule[x, t])
    assert (direct1, direct2) == (w1, w2)
    print("PASS", "n,p,k,Z,T,T/n^5", (n, p, k, z(X), T, round(T/n**5, 4)),
          "joint,jointp,one,two", (sq(joint), sq(jointp), w1, w2),
          "max marked, max upper", (max(a for a,b in marks), max(b for a,b in marks)))


if __name__ == "__main__":
    fixture(list(range(1, 18)), 0, 17)
    fixture([i+13*((i*i+2*i) % 13) for i in range(13)], 6, 13)
    fixture([0, 1, 2, 3, 4, 5, 6, 7, 11, 22, 33, 44, 55], -7, 11)
    fixture([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], -7, 13)
