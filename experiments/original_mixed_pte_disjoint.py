"""Finite exact checks for mixed rows, not an asymptotic fit."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product


def sq(hist):
    return sum(w*w for w in hist.values())


def plus(u, v):
    return tuple(x+y for x, y in zip(u, v))


def audit(weights, t, f, q, width, moduli, tag, exact=False):
    assert q >= 1 and width >= 1 and (not exact or q == 1)
    mass = sum(weights.values())
    pair_mass = sq(weights)
    m = len(moduli)
    r = {x: tuple(y % d for y, d in zip(tag(x), moduli)) for x in weights}
    assert all(len(v) == m for v in r.values())

    def full(x):
        return (x, x*x // q, *r[x], f(x) // width)

    def pi(label):
        return (*label[:2], *(y % d for y, d in zip(label[2:], moduli)))

    # Unnormalized squared masses of additive lower rows at every order.
    p = Counter({(0,)*(3+m): 1})
    b = []
    for j in range(t+1):
        projected = Counter()
        for u, w in p.items():
            projected[pi(u)] += w
        b.append(sq(projected))
        assert sum(p.values()) == mass**j
        if j < t:
            nxt = Counter()
            for y, a in p.items():
                for x, w in weights.items():
                    nxt[plus(y, full(x))] += a*w
            p = nxt
    assert all(b[j]**2 <= b[j-1]*b[j+1] for j in range(1, t))
    assert b[t-1]**t <= b[t]**(t-1)
    assert b[t-2]**t <= b[t]**(t-2)
    a = sq(p)

    # Direct independent ordered words; retain repeated letters and signs.
    groups = defaultdict(list)
    floors = Counter()
    for word in product(weights, repeat=t):
        w = 1
        for x in word:
            w *= weights[x]
        s = sum(word)
        v = sum(x*x for x in word)
        z = sum(f(x) for x in word)
        rsum = tuple(sum(r[x][j] for x in word) % d for j, d in enumerate(moduli))
        row = (s, v // q, *rsum)
        floors[row] += w
        groups[s, *rsum].append((word, v, z, w))
    B = sq(floors)
    assert b[t] <= (t+1)*B and B <= (t+1)*b[t]
    lower = close = row_mass = disjoint_far = fractional = 0
    pos = Counter()
    for block in groups.values():
        for u, v, z, weight in block:
            for other, v2, z2, weight2 in block:
                if (exact and v != v2) or (not exact and abs(v-v2) > q):
                    continue
                same = v // q == v2 // q
                w = weight*weight2
                lower += w
                row_mass += w*same
                if abs(z-z2) <= width:
                    close += w
                both = u+other
                for j in range(2*t):
                    for k in range(j):
                        if both[j] == both[k]:
                            pos[k, j] += w
                if len(set(both)) == 2*t and same and abs(z-z2) > width:
                    disjoint_far += w
                    fractional += w * (v != v2)
    assert B == row_mass <= lower
    assert close <= (2*t+3)**(m+2)*a
    for (k, j), hits in pos.items():
        budget = pair_mass*(2*t+3)
        if k < t <= j:
            assert hits <= budget*b[t-1]
        else:
            assert hits**2 <= budget**2*b[t-2]*b[t]
    print('PASS mixed', 't', t, 'q', q, 'W', width, 'mod', moduli,
          'a', a, 'b', b[-1], 'B', B, 'relaxed', lower, 'close', close,
          'disjoint-far', disjoint_far, 'unequal squares', fractional)
    return disjoint_far, fractional


def main():
    f = lambda x: x**3
    g = lambda x: -2*x**3 + 5*x*x - x + 3
    colors = lambda x: (-3*x**5 + 7, x*x+2*x-1)
    signed = {-5: 3, -2: 4, -1: 1, 2: 3, 4: 2}
    audit(signed, 4, g, F(9, 2), F(13, 3), (2, 3), colors)
    audit(signed, 3, g, 1, 1, (7,), lambda x: (g(x),), True)
    direct = dict.fromkeys(range(1, 8), 1)
    hits, _ = audit(direct, 3, f, 1, 1, (6,), lambda x: (f(x),), True)
    assert hits >= 72  # permutations of (1,5,6) and (2,3,7), both orientations
    hits, _ = audit(direct, 3, f, F(13, 2), F(25, 2), (6,), lambda x: (f(x),))
    assert hits >= 72
    # 1+4=2+3, squares 17 vs 13, cubes 65 vs 35.
    _, neq = audit(direct, 2, f, F(21, 2), F(17, 2), (10,), lambda x: (f(x),))
    assert neq >= 8
    for n in (6, 10, 14):
        vals = Counter(sum((n*x)**3 for x in w)
                       for w in product(range(1, n+1), repeat=4))
        moment = sq(vals)
        assert 4*moment >= n**5
        assert len(vals) <= 4*n**3
        print('PASS genuine fifth-scale dilation', n, moment)


if __name__ == '__main__':
    main()
