#!/usr/bin/env python3
"""Exact magnetic-filter and changed-chart tests; not asymptotic height bounds."""
from collections import Counter, defaultdict
from math import comb, prod
from random import Random


def falling(x, n):
    return prod(x-i for i in range(n))


def draw_matching(m, j, rng):
    aa, bb = list(range(m)), list(range(m, 2*m))
    rng.shuffle(aa)
    rng.shuffle(bb)
    edges = list(zip(aa[:2*j], bb[:2*j]))
    for group in (aa, bb):
        edges.extend(zip(group[2*j::2], group[2*j+1::2]))
    return edges


def coeffs(m, j, rng):
    c = Counter()
    for s in [j, *[rng.randrange(j+1) for _ in range(3)]]:
        tmp = {0: rng.choice([-3, -2, -1, 1, 2, 3])}
        for x, y in draw_matching(m, s, rng):
            tmp = {mask | (1 << z): sign*v for mask, v in tmp.items()
                   for z, sign in ((x, 1), (y, -1))}
        c.update(tmp)
    return {k: v for k, v in c.items() if v}


def diagonal_array(m, c):
    a = (1 << m)-1
    return {s: (s & a).bit_count() - m//2 for s in c}


def transformed(m, b, h, filtered, target, gap):
    # Unscaled columns (b+gap,h-b-gap), (b,h-b). Columns chosen by target.
    ans = 0
    for src, v in filtered.items():
        same = (src & target).bit_count()
        cond = ((b+gap)**same * (h-b-gap)**(target.bit_count()-same)
                * b**(m-same) * (h-b)**(m-target.bit_count()+same))
        ans += v*cond
    return ans


def check_scalar(j, a, pos, neg):
    n, d = 2*j, 2*a-1
    f = sum(comb(n, b)*falling(b-j+a-1, d)
            * pos**b * (-neg)**(n-b) for b in range(n+1))
    g = sum(comb(n, b)*falling(d, n-b)
            * falling(b-j+a-1, d-n+b) * (pos-neg)**b * neg**(n-b)
            for b in range(n-d, n+1))
    assert f == g >= falling(n, d) * neg**d * (pos-neg)**(n-d) > 0
    return f


def check_one(m, c, q, j, a, rng, counts):
    d = 2*a-1
    low = (1 << m)-1
    h, b, gap = 211, 63, rng.randrange(1, 55)
    pos = (b+gap)*(h-b)
    neg = b*(h-b-gap)
    scalar = check_scalar(j, a, pos, neg)
    f = {s: v*falling(q[s]+a-1, d) for s, v in c.items() if abs(q[s]) >= a}
    # Arithmetic divisibility for integer row inputs. No smoothness needed.
    x = [49 + 2*i + (60 if i < m else 0) for i in range(2*m)]
    true = {s: v*prod(u if s >> i & 1 else h-u for i, u in enumerate(x))
            for s, v in f.items()}
    for n_pin in sorted({0, (m-d)//2, m-d-1}):
        pins = sum(1 << i for i in rng.sample(range(2*m), n_pin))
        vals = Counter()
        for s, v in true.items():
            vals[s & pins] += v
        for v in vals.values():
            assert v % h**(m-d-n_pin) == 0
            counts['pinned sums'] += 1
    # Exact rank-one-column gap: derivative orders below m-d vanish.
    for target in [0, low, (1 << (2*m))-1, *[rng.randrange(1 << (2*m)) for _ in range(5)]]:
        # Aggregate by number of first components falling in column one.
        by = Counter()
        for src, v in f.items():
            by[(src & target).bit_count()] += v
        k = target.bit_count()
        for t in range(m-d):
            ans = 0
            for same, v in by.items():
                for i in range(max(0, t-k+same), min(same, t)+1):
                    ans += (v*comb(same, i)*comb(k-same, t-i)*(-1)**(t-i)
                            * b**(m-i) * (h-b)**(m-t+i))
            assert ans == 0
            counts['gap coefficients'] += 1
    # Harmonic shell identities, then filtered highest-shell coefficient.
    top = [s for s in c if q[s] == j]
    assert top
    cols = defaultdict(dict)
    for s in top:
        cols[s >> m][low ^ (s & low)] = c[s]
    r = m//2-j
    for s in rng.sample(top, min(7, len(top))):
        miss = low ^ (s & low)
        sums = Counter()
        for other, v in cols[s >> m].items():
            sums[(miss & ~other).bit_count()] += v
        assert all(sums[ell] == (-1)**ell*comb(r, ell)*c[s] for ell in range(r+1))
        assert transformed(m, b, h, f, s, gap) == c[s]*(h*gap)**(m-2*j)*scalar
        counts['recovered coordinates'] += 1
    counts['filters'] += 1


def main():
    counts, rng = Counter(), Random(19763)
    for m in (2, 4, 6, 8, 10):
        for j in range(1, m//2+1):
            for _ in range(3):
                c = coeffs(m, j, rng)
                q = diagonal_array(m, c)
                if not c or max(q.values()) < j:
                    continue
                for a in range(1, j+1):
                    check_one(m, c, q, j, a, rng, counts)
    for j in range(1, 26):
        for a in range(1, j+1):
            for p, n in ((101, 100), (11, 3), (8, 7)):
                check_scalar(j, a, p, n)
                counts['positive scalars'] += 1
    print('PASS', dict(counts))


if __name__ == '__main__':
    main()
