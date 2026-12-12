"""Exact carry and entropy bookkeeping for shifted moduli (finite CI only)."""
from collections import Counter, defaultdict
from itertools import product
from math import fsum, gcd, log2


def ent(counter):
    n = sum(counter.values())
    return log2(n) - fsum(c * log2(c) for c in counter.values()) / n


def digits(u, q, r):
    v = []
    for _ in range(r):
        u, a = divmod(u, q)
        v.append(a)
    assert not u
    return tuple(v)


def poly(roots):
    a = [1]
    for t in roots:
        a = [u - t * v for u, v in zip([0] + a, a + [0])]
    return a


def rem(a, g):
    v = list(a) + [0] * max(0, len(g)-1-len(a))
    while len(v) >= len(g):
        t = v.pop()
        for i, a_i in enumerate(g[:-1]):
            v[len(v)-len(g)+1+i] -= t*a_i
    return tuple(v)


def ev(p, v):
    return sum(x*v**j for j, x in enumerate(p))


def codomain_data():
    q0, h = 5, 3
    z = tuple(range(-13, 9, 2))
    y = {q0**h*b + c for j, c in enumerate((1, 2, 4, 21, 96))
         for b in z[j:]}
    fibres = defaultdict(list)
    for a in y:
        b, c = divmod(a, q0**h)
        fibres[c].append(b)
    assert max(map(len, fibres.values())) * len(fibres) <= len({a+b for a in y for b in y})
    for t in range(7, 13):
        weighted = sum(x*x for xs in fibres.values() for x in Counter(b % t for b in xs).values())
        actual = sum(x*x for x in Counter(a % (q0**h*t) for a in y).values())
        assert weighted == actual
        assert ent(Counter(a % (q0*t)**h for a in y)) >= ent(Counter(a % (q0**h*t) for a in y))-1e-12
    print("physical_normalized_fibre_collision_check", q0, h, sorted(map(len, fibres.values())))


def interpolation(q):
    h, r, d = 3, 4, 5
    y = [j + q*(2*j+5) + q*q*((j+2)**2 % q) + q**3*(3*j+1)
         for j in range(6)]
    ts = [digits(u, q, r) for u in y]
    gs = poly([1]*h)
    cols = [rem([0]*i+[1], gs) for i in range(r)]
    assert cols[:h] == [(1,0,0), (0,1,0), (0,0,1)]
    dtotal = d+r-1
    joint = Counter()
    evals = [Counter() for _ in range(dtotal)]
    for tup in product(range(len(y)), repeat=d):
        out = tuple(tuple(sum(cols[i][j]*ts[tup[t-i]][i] for i in range(r)
                              if 0 <= t-i < d) for j in range(h))
                    for t in range(dtotal))
        joint[out] += 1
        for s in range(1, dtotal+1):
            v = [sum(s**l*ts[tup[l]][i] for l in range(d)) for i in range(r)]
            wr = rem(v, poly([s]*h))
            res = tuple(a*s**j for j, a in enumerate(wr))
            if sum(tup) % 23 == 0:
                assert res == tuple(ev([p[j] for p in out], s) for j in range(h))
                assert ev(wr, q) % ((q-s)**h) == ev(v, q) % ((q-s)**h)
            evals[s-1][res] += 1
    assert ent(joint) <= fsum(map(ent, evals)) + 1e-9
    prefix = 0
    target = ent(Counter(a % (q**h) for a in y))
    for j in range(dtotal):
        curr = Counter()
        for x, n in joint.items():
            curr[x[:j+1]] += n
        en = ent(curr)
        if r-1 <= j <= d-1:
            assert en >= prefix + target - 1e-10
        prefix = en
    print("non_dyadic_full_digit_interpolation", q, "samples", sum(joint.values()),
          "lower_digit_entropy", round(target, 8), "joint_output_entropy", round(ent(joint),8))


def gcd_bank():
    q0 = 105
    bank = [(t, 1 + ((3*t+1) % 7)) for t in range(27, 49)]
    kept, zero = [], 0
    for t, s in bank:
        if any(t*s1 == t1*s for t1, s1 in kept):
            zero += 1
            continue
        for t1, s1 in kept:
            minor = t*s1 - t1*s
            g = gcd(q0*t-s, q0*t1-s1)
            assert minor and minor % g == 0
        kept.append((t,s))
    assert len({q0*t-s for t,s in kept}) == len(kept)
    print("shifted_modulus_nonshared_factor", "size", len(kept), "zero_minors_excluded", zero,
          "largest_pairwise_gcd", max(gcd(q0*t-s, q0*u-v)
                                      for (t,s),(u,v) in product(kept, repeat=2) if t!=u))


if __name__ == "__main__":
    codomain_data()
    for q in (35, 42, 55):
        interpolation(q)
    gcd_bank()
    print("PASS: actual normalized collision counts, arbitrary radix entropy transfer, and gcd minor")
