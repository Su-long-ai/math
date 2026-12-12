"""Finite checks for the entropy-interpolation and physical-modulus arguments.

No asymptotic conclusion, CI-only; all polynomial arithmetic is integral.
"""
from collections import Counter, defaultdict
from itertools import combinations, combinations_with_replacement, product
from math import fsum, log2


def prod_roots(roots):
    a = [1]
    for x in roots:
        a = [u - x * v for u, v in zip([0] + a, a + [0])]
    return a


def rem(a, g):
    assert g[-1] == 1
    b = list(a) + [0] * max(0, len(g) - 1 - len(a))
    while len(b) >= len(g):
        c = b.pop()
        for i, x in enumerate(g[:-1]):
            b[len(b) - len(g) + 1 + i] -= c * x
    return tuple(b)


def ev(a, q):
    return sum(x * q**i for i, x in enumerate(a))


def det(rows):
    if not rows:
        return 1
    return sum((-1)**i * x * det([r[:i] + r[i+1:] for r in rows[1:]])
               for i, x in enumerate(rows[0]) if x)


def columns(k, h, R):
    g = prod_roots(list(range(1, k + 1)) * h)
    return [rem([0] * i + [1], g) for i in range(R)]


def D(T, s, P):
    return tuple(sum(s**i * x * c[i] for i, x in enumerate(T))
                 for c in zip(*P))


def plus(*vectors):
    return tuple(map(sum, zip(*vectors)))


def mul(c, v):
    return tuple(c * x for x in v)


def ent(c):
    n = sum(c.values())
    return log2(n) - fsum(x * log2(x) for x in c.values()) / n


def algebra():
    for k, h, R in [(1, 3, 8), (2, 3, 10), (3, 2, 9)]:
        P = columns(k, h, R)
        minors = [det(list(S)) for S in combinations(P, h*k)]
        assert all(minors)
        assert any(m % 2 == 0 for m in minors)  # real rank, not rank mod 2
        q = 256
        T = [tuple((j*j*(i+1) + 9*i*j + 211) % q for i in range(R))
             for j in range(14)]
        Y = {ev(t, q) for t in T}
        U = [plus(*v) for v in combinations_with_replacement(T, 3)]
        assert any(max(v) >= q for v in U)
        four = {ev(plus(*v), q) for v in combinations_with_replacement(T, 4)}
        for s in (1, 2, 4):
            G = prod_roots(list(range(s, (k+1)*s, s)))
            d = ev(G, q)
            Gh = prod_roots(list(range(s, (k+1)*s, s)) * h)
            assert ev(Gh, q) == d**h
            classes = defaultdict(set)
            for v in U:
                W = rem(v, Gh)
                assert D(v, s, P) == tuple(x * s**i for i, x in enumerate(W))
                assert ev(W, q) % (d**h) == ev(v, q) % (d**h)
                classes[ev(v, q) % (d**h)].add(W)
            assert len(classes) * len(Y) <= len(four) * len({x % d**h for x in Y})
        print("column check", k, h, R, "minors", len(minors), "carry", max(map(max, U)))


def interpolation():
    # All three low bits of the first input digit vary; all higher digits
    # are determined by that digit.  Every physical value collapses for s=1.
    q, k, h, R, copies = 32, 1, 3, 4, 5
    P = columns(k, h, R)
    T = [(x, 3*(7-x), 3*x, 7-x) for x in range(8)]
    Y = {ev(v, q) for v in T}
    assert len({D(v, 1, P) for v in T}) == len({x % (q-1)**3 for x in Y}) == 1
    assert len({D(v, 2, P) for v in T}) == len({x % (q-2)**3 for x in Y}) == len(Y)
    count = R + copies - 1
    poly, values = Counter(), [Counter() for _ in range(count)]
    maps = [[D(v, s, P) for v in T] for s in range(1, count+1)]
    for indices in product(range(len(T)), repeat=copies):
        coeffs = []
        for t in range(count):
            coeffs.append(plus(*(mul(T[indices[t-i]][i], P[i])
                                 for i in range(R) if 0 <= t-i < copies)))
        poly[tuple(coeffs)] += 1
        for s in range(1, count+1):
            out = plus(*(mul(s**l, maps[s-1][j]) for l, j in enumerate(indices)))
            if sum(indices) % 19 == 0:
                assert out == plus(*(mul(s**t, v) for t, v in enumerate(coeffs)))
            values[s-1][out] += 1
    assert len(poly) == len(T)**copies
    assert ent(poly) <= fsum(ent(x) for x in values) + 1e-9
    prefix = Counter({(): sum(poly.values())})
    cond = []
    for t in range(count):
        nxt = Counter()
        for x, n in poly.items():
            nxt[x[:t+1]] += n
        cond.append(ent(nxt) - ent(prefix))
        prefix = nxt
    assert all(cond[t] >= log2(len(T))-1e-9 for t in range(R-1, copies))
    assert all(len(values[s-1]) > 1 for s in range(2, count+1))
    print("interpolation check", "samples", sum(poly.values()), "joint H", ent(poly),
          "conditional H", cond, "image sizes", [len({x % (q-s)**3 for x in Y})
                                                  for s in range(1, count+1)])


def bit_check():
    # Low and high free blocks separated by an arbitrary deterministic block.
    r, m = 5, 7
    Y = [a + (((a*a + 5) % 32) << r) + (b << (2*r))
         for a in range(2**r) for b in range(2**r)]
    prev, e = 0, []
    for j in range(3*r):
        h = ent(Counter(y % (1 << (j+1)) for y in Y))
        e.append(h-prev)
        prev = h
    E = set(range(r)) | set(range(2*r, 3*r))
    assert all(abs(h - (j in E)) < 1e-9 for j, h in enumerate(e))
    c = [sum(j % m == l for j in E) for l in range(m)]
    assert sum(c) == len(E)
    assert sum(min(a, 2) for a in c) >= min(len(E), 2*m)-sum(abs(x-len(E)/m) for x in c)
    print("fold check", "active", sorted(E), "multiplicities", c)


def fifth():
    n = 32
    for b in [0, 2]:
        S = [x**3+b*x for x in range(1, n+1)]
        Y = Counter(x+y for x in S for y in S)
        Z = Counter()
        for x, v in Y.items():
            for y, w in Y.items():
                Z[x+y] += v*w
        T = sum(z*z for z in Z.values())
        assert T * (4*max(S)+1) >= n**8
        assert T * 5 >= n**5
        readings = []
        for d in range(9, 17):
            table = defaultdict(list)
            for x in Y:
                table[x % d**3].append(x)
            multiples = {x-y for c in table.values() for x in c for y in c}
            assert all(t % d**3 == 0 for t in multiples)
            reps = [c[0] for c in table.values()]
            assert len({x+t for x in reps for t in multiples}) == len(table)*len(multiples)
            readings.append((d, len(reps), len(multiples)))
        print("fifth-scale check", n, b, "T8", T, "nonnegative stock ratio", T/n**5,
              "(d, image, differences)", readings)


if __name__ == "__main__":
    algebra()
    interpolation()
    bit_check()
    fifth()
