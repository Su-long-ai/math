"""Exact finite checks, not a test of any asymptotic rate."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from math import log

ZERO = (0, 0, 0)


def add(x, y):
    return tuple(a + b for a, b in zip(x, y))


def sub(x, y):
    return tuple(a - b for a, b in zip(x, y))


def convolve(p, q, op=add):
    out = Counter()
    for x, a in p.items():
        for y, b in q.items():
            out[op(x, y)] += a * b
    return out


def projection(p):
    out = Counter()
    for x, a in p.items():
        out[x[:2]] += a
    return out


def words(weights, width, m):
    letter = Counter({(x, x*x, x**3 // width): w for x, w in weights.items()})
    out = [Counter({ZERO: 1})]
    for _ in range(m):
        out.append(convolve(out[-1], letter))
    return out


def closed(weights, width, s, t):
    assert 2*s <= t and s > 0
    n = sum(weights.values())
    pos = words(weights, width, t)
    step = convolve(pos[1], pos[1], sub)
    den = [n**(2*j) for j in range(2*t+1)]
    q = [Counter({ZERO: 1})]
    for _ in range(2*t):
        q.append(convolve(q[-1], step))
    a = [F(p[ZERO], d) for p, d in zip(q, den)]
    b = [F(projection(p)[(0, 0)], d) for p, d in zip(q, den)]
    for i, p in enumerate(q):
        assert p[ZERO] == max(p.values())
        assert sum(p.values()) == den[i]
        assert a[i] <= b[i]
        if i <= t:
            assert convolve(pos[i], pos[i], sub) == p
        if 0 < i < 2*t:
            assert a[i]**2 <= a[i-1] * a[i+1]
            assert b[i]**2 <= b[i-1] * b[i+1]
    ret = q[2*t][ZERO]
    bridge = {}
    for i in (s, 2*s, t, t+s):
        v = Counter({x: w*q[2*t-i][sub(ZERO, x)] for x, w in q[i].items()})
        assert sum(v.values()) == ret
        bridge[i] = v
        # The law of x given the return is not the independent block law.
        loss = sum(-w*log(q[i][x]/den[i]) for x, w in v.items())/ret
        assert -log(a[i]) - 1e-9 <= loss <= -log(a[2*t])+1+1e-9
        for j in (i, 2*t-i):
            for eps in (F(1, 4), F(3, 4), F(1)):
                low = sum(w for x, w in v.items()
                          if q[j][x] < eps*a[2*t]*den[j])
                assert low <= eps*ret

    R = a[2*t-2*s] / a[2*t]
    joint = Counter()
    neg = 0.0
    tails = Counter()
    for x, u in q[s].items():
        for y, v in q[s].items():
            z = add(x, y)
            w = u*v*q[2*t-2*s][sub(ZERO, z)]
            joint[x] += w
            assert w*den[2*s] <= R*u*v*ret
            r = F(q[2*s][z], den[s]*u)
            neg += w*max(0, log(r))
            for T in (1, 2, 3, 5):
                if r > T:
                    tails[T] += u*v
    assert joint == bridge[s]
    assert neg <= (1 + log(R) + 1e-9)*ret
    for T, w in tails.items():
        assert T*w <= den[2*s]

    # One observed level set, not an implementation of the BSG theorem.
    B = {x for x, w in q[s].items() if 8*w >= q[s][ZERO]}
    eps = F(sum(bridge[s][x] for x in B), 2*ret)
    G = {g for g, w in q[t+s].items() if w >= eps*a[2*t]*den[t+s]}
    neighbors = {}
    p_star, p_product = 0, 0
    for z, v in q[t].items():
        good = [x for x in B if add(x, z) in G]
        if good:
            neighbors[z] = good
        for x in good:
            w = q[s][x]*v
            p_star += w*q[t-s][sub(ZERO, add(x, z))]
            p_product += w
    assert F(p_star, ret) >= eps
    assert F(p_product, den[t+s]) >= eps*a[2*t]/a[t-s]
    Z = set(neighbors)
    assert sum(q[t][z] for z in Z) <= len({z[:2] for z in Z})*b[t]*den[t]
    d = min(map(len, neighbors.values()))
    sums = {add(z, x) for z in Z for x in B}
    diffs = {sub(x, y) for x in B for y in B}
    assert d*len(sums) <= len(G)*len(diffs)
    assert len({z[:2] for z in Z}) * sum(x[:2] == (0, 0) for x in B) <= len(sums)
    print('PASS bridge', list(weights), 'width', width, 'ret', ret,
          'joint atoms', len(q[2*t]), 'q_t / lower', a[t]/b[t],
          'edges', sum(map(len, neighbors.values())), 'B', len(B))


def rows(weights, width, t):
    exact = words(weights, F(1), t)[-1]
    coarse = words(weights, width, t)[-1]
    block = defaultdict(Counter)
    for (x, y, z), w in exact.items():
        block[x, y][z] += w
    hits = lower = 0
    for p in block.values():
        hits += sum(a*b for x, a in p.items() for y, b in p.items()
                    if abs(x-y) <= width)
        lower += sum(p.values())**2
    joint = sum(x*x for x in coarse.values())
    assert hits <= (2*t+3)*joint
    assert lower == sum(x*x for x in projection(coarse).values())
    max_row = max(map(len, block.values()))
    print('PASS true rows', list(weights), 'width', width, 't', t,
          'close', hits, 'lower', lower, 'floor return', joint,
          'max row', max_row)
    return max_row, hits, lower


def main():
    u = dict.fromkeys(range(1, 6), 1)
    signed = {-4: 2, -1: 1, 0: 5, 3: 4}
    closed(u, F(1), 1, 3)
    closed(signed, F(5, 2), 2, 4)
    rows(signed, F(5, 2), 6)
    # Base-four squares have unique representations by three terms.
    assert rows(dict.fromkeys([1, 2, 4, 8, 16], 1), F(1), 3)[0] == 1
    # (1,4,4) and (2,2,5) agree at degrees one and two but not three.
    size, near, lower = rows(u, F(1), 3)
    assert size > 1 and near < lower
    for n in (6, 10, 14):
        p = Counter({0: 1})
        for _ in range(4):
            out = Counter()
            for z, w in p.items():
                for x in range(1, n+1):
                    out[z+x**3] += w
            p = out
        t8 = sum(w*w for w in p.values())
        assert 4*t8 >= n**5
        print('PASS genuine fifth-scale control', n, t8)


if __name__ == '__main__':
    main()
