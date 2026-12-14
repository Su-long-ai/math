"""Exact finite bookkeeping for retuned quadratic readings, not an exponent fit."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product


def sq(p):
    return sum(c*c for c in p.values())


def readings(X, f, k):
    p = Counter({(0, 0, 0): 1})
    for _ in range(k):
        out = Counter()
        for (s, z, t), c in p.items():
            for x in X:
                out[s+x, z+x*x, t+f(x)] += c
        p = out
    assert sum(p.values()) == len(X)**k
    return p


def rot(x, theta, Q):
    u = x*x*theta
    return int(Q*(u - u//1))


def run(X, f, k, Q, denominator=71):
    raw = readings(X, f, k)
    rows = defaultdict(Counter)
    for (s, z, t), c in raw.items():
        rows[s, t][z] += c
    exact = sq(raw)
    joint = sum(sum(g.values())**2 for g in rows.values())
    pair = Counter()
    for g in rows.values():
        for z, c in g.items():
            for w, d in g.items():
                pair[abs(z-w)] += c*d
    assert pair[0] == exact and sum(pair.values()) == joint

    def digit(word, r):
        return (sum(word), sum(r[x] for x in word), sum(f(x) for x in word))

    words = list(product(X, repeat=k))
    total_reduced = 0
    tags = []
    for q in range(Q, 2*Q+1):
        r = {x: x*x % q for x in X}
        actual = Counter(digit(word, r) for word in words)
        reduced = Counter()
        for (s, z, t), c in actual.items():
            reduced[s, z % q, t] += c
        count = sum(c for v, c in pair.items() if v % q == 0)
        assert sq(actual) <= sq(reduced) == count
        assert count <= (k+1)*sq(actual)
        total_reduced += count
        tags.append((q, sq(actual), count))
        # Uniform row identity with D not necessarily coprime to q.
        lower = Counter()
        refined = Counter()
        frow = defaultdict(Counter)
        for (s, z, t), c in reduced.items():
            lower[s, z] += c
            frow[s, z][t] += c
        for D in (1, q, q+1, q*q):
            refined.clear()
            for (s, z, t), c in reduced.items():
                refined[s, z, t % D] += c
            assert D*sq(refined) >= sq(lower)
            for W in (0, D-1, D, 3*D+1):
                near = 0
                for j in range(-(W//D), W//D+1):
                    hit = sum(c*g.get(t+j*D, 0)
                              for g in frow.values() for t, c in g.items())
                    assert hit <= count
                    near += hit
                assert near*sq(lower) <= (D+2*W)*count*sq(refined)
    assert total_reduced == (Q+1)*exact + sum(
        c*sum(v % q == 0 for q in range(Q, 2*Q+1))
        for v, c in pair.items() if v)
    # A finite rational angle audit, without replacing it by Haar measure.
    total_rotate = 0
    for j in range(denominator):
        theta = F(j, denominator)
        r = {x: rot(x, theta, Q) for x in X}
        actual = Counter(digit(word, r) for word in words)
        possible = sum(c for v, c in pair.items()
                       if min((j*v) % denominator, (-j*v) % denominator)*Q
                       <= k*denominator)
        assert sq(actual) <= possible
        total_rotate += sq(actual)
    print('PASS digit audit', X, 'k', k, 'exact', exact, 'joint', joint,
          'q/actual/reduced', tags[:3], 'rotated integer total', total_rotate)
    return tags


def main():
    run((-3, -1, 0, 1, 2, 4), lambda x: 2*x**3+x*x-3*x+5, 4, 7)
    run(tuple(range(-3, 4)), lambda x: x**3, 4, 9)
    for n in (6, 10, 14):
        X = [n*x for x in range(1, n+1)]
        p = readings(X, lambda x: x**3, 4)
        scalar, proj = Counter(), Counter()
        for (s, z, t), c in p.items():
            scalar[t] += c
            proj[s, t] += c
            assert z % (n*n) == 0
        assert 4*sq(scalar) >= n**5
        assert len(proj) <= 16*n**4
        assert len(proj) == len({(s, z % (n*n), t) for s, z, t in p})
        print('PASS true fifth scale and exceptional square modulus',
              n, 'scalar', sq(scalar), 'linear+cubic support', len(proj))


if __name__ == '__main__':
    main()
