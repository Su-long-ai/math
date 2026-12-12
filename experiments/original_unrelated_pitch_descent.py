"""Exact finite checks for singular palette descent and unrelated raw rows."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd, isqrt
from cmath import exp, pi


def factors(n):
    out = {}
    for p in range(2, isqrt(n) + 1):
        while n % p == 0:
            out[p] = out.get(p, 0) + 1
            n //= p
    if n > 1:
        out[n] = 1
    return out


def divisors(n):
    return [d for d in range(1, n + 1) if n % d == 0]


def mu(n):
    fac = factors(n)
    return 0 if any(v > 1 for v in fac.values()) else (-1) ** len(fac)


def normalize(coeff, m, r):
    a, b, c = coeff
    raw = (a * m * m, m * (3 * a * r + b), 3 * a * r * r + 2 * b * r + c)
    G = gcd(*raw)
    g = tuple(u // G for u in raw)
    assert gcd(*g) == 1 and 6 % gcd(3 * g[0], 2 * g[1], g[2]) == 0
    return G, g


def f(C, x):
    a, b, c = C
    return ((a * x + b) * x + c) * x


def fp(C, x):
    a, b, c = C
    return (3 * a * x + 2 * b) * x + c


def classes(g, d):
    # For prime powers compress by period, then take Cartesian products.
    cs = [(0, 1)]
    for p, a in factors(d).items():
        q = p ** a
        good = {t for t in range(q) if fp(g, t) % q == 0}
        mod = q
        while mod > 1:
            residues = {x % (mod // p) for x in good}
            if len(residues) * (q // (mod // p)) != len(good):
                break
            mod //= p
        vals = sorted({x % mod for x in good})
        assert len(vals) <= 4
        cs = [((x + i * (((y - x) * pow(i, -1, mod)) % mod)) % (i * mod), i * mod)
              for x, i in cs for y in vals]
    assert len(cs) <= 4 ** len(factors(d))
    assert all(d % e == 0 and 6 * e * e >= d for v, e in cs)
    for t in range(d):
        assert sum((t - v) % e == 0 for v, e in cs) == int(fp(g, t) % d == 0)
    return cs


def congruences():
    calls = hits = 0
    for C, m, r0 in product(((1, 0, 0), (3, 2, 7), (-2, 3, 17), (4, 6, -18),
                               (5, -10, 0), (12, 0, 6)), (1, 2, 6, 25, 27), (0, 1, 2, 5)):
        r = r0 % m
        G, g = normalize(C, m, r)
        for t in range(-12, 12):
            assert G * fp(g, t) == fp(C, r + m * t)
            assert G * m * f(g, t) == f(C, r + m * t) - f(C, r)
        for d in (1, 2, 3, 5, 8, 16, 32, 64, 128, 81, 243, 125, 72, 144, 180, 600):
            cs = classes(g, d)
            calls += 1
            hits += bool(cs)
            counts = Counter((f(g, t) % d, gcd(fp(g, t), d)) for t in range(d))
            for (s, v), count in counts.items():
                assert count <= 3 ** len(factors(d)) * v
    print("quadratic class partitions", calls, "nonempty", hits)


def mobius_deletion():
    # Nonconstant complex phases on a true singular palette, not a cardinality cut.
    C = (1, 0, 0)
    m, r = 6, 0
    G, g = normalize(C, m, r)
    n = 480
    T = range(n, 2 * n)
    w = [0, 1, 1j, -1, -1j]
    a = {t: w[1 + (5 * t * t + 2 * t + 1) % 4] for t in T}
    a.update({t: 1 for t in T if t % 2 and t % 3 and t % 5})
    assert abs(sum(a.values())) > 1
    for D in (4, 6, 10, 12, 15, 20, 30):
        ds = divisors(D * D)
        cutoff = 8
        coeff = {d: sum(mu(d // u) for u in divisors(d) if u > cutoff) for d in ds}
        removed = sum(a[t] for t in T if gcd(fp(g, t), D * D) > cutoff)
        rhs = 0
        for d, c in coeff.items():
            if not c:
                continue
            assert d > cutoff
            for v, e in classes(g, d):
                cls = [t for t in T if t % e == v]
                assert all(fp(C, r + m * t) % e == 0 for t in cls)
                rhs += c * sum(a[t] for t in cls)
        assert removed == rhs
    print("singular Mobius complex subsums", 7)


def corr(H):
    return Counter({k: v for k, v in H.items() if v})


def convolution(X, Y):
    ans = Counter()
    for s, a in X.items():
        for t, b in Y.items():
            ans[s + t] += a * b
    return corr(ans)


def squaremod(X):
    return convolution(X, {-s: complex(a).conjugate() for s, a in X.items()})


def evalsum(X, theta):
    return sum(a * exp(2j * pi * theta * s) for s, a in X.items())


def check(C, m, r, signed):
    G, g = normalize(C, m, r)
    spec = ((97, 2), (101, 3), (104, 5), (98, 7), (110, 6))
    rows = []
    used = set()
    K = 7
    for start, D in spec:
        ts = [start + D * j for j in (0, 1, 2, 4, 6) if start + D * j not in used]
        rows.append((D, ts))
        used.update(ts)
    n = len(used)
    R = len(rows)
    y = lambda t: r + m * t
    B = {t: f(C, y(t)) for t in used}
    w = {t: (1, 1j, -1, -1j)[(t * t + 3 * t + t // 3) % 4] if signed else 1
         for t in used}
    F = {B[t]: w[t] for t in used}
    assert len(F) == n
    Ws = []
    Fs = []
    proper = matched = 0
    for D, ts in rows:
        good = [t for t in used if gcd(fp(g, t), D * D) <= 8]
        Fr = {B[t]: w[t] for t in good}
        Fs.append(Fr)
        J = defaultdict(Counter)
        for s, t in product(ts, repeat=2):
            if s != t:
                J[s - t][B[s] - B[t]] += w[s] * complex(w[t]).conjugate()
        W = Counter()
        for delta, line in J.items():
            for z, val in squaremod(line).items():
                W[z] += val
            h = delta * m
            starts = [t for t in ts if t + delta in ts]
            for u, v in product(starts, repeat=2):
                x, z0 = y(u), y(v)
                z = B[u+delta] - B[u] - B[v+delta] + B[v]
                assert z == h * (x - z0) * (3 * C[0] * (x + z0 + h) + 2 * C[1])
                assert z % (m * G * D ** 2) == 0
                assert (z == 0) == (u == v)
                proper += z != 0
        assert W[0] == len(ts) * (len(ts) - 1)
        Ws.append(W)
        V = squaremod(squaremod(Fr))
        pairing = sum(val * V[-z] for z, val in W.items())
        direct = 0
        for i, j, k, t in product(good, repeat=4):
            z = B[i] - B[j] + B[k] - B[t]
            if W[-z]:
                assert (f(g, i) - f(g, j) + f(g, k) - f(g, t)) % (D*D) == 0
                direct += W[-z] * w[i] * complex(w[j]).conjugate() * w[k] * complex(w[t]).conjugate()
                matched += z != 0
        assert pairing == direct and abs(complex(pairing).imag) < 1e-8 and pairing.real >= 0
    assert proper > 0
    terminals = 0
    for q in range(97):
        theta = q / 97
        Fv = abs(evalsum(F, theta))
        Wv = [evalsum(W, theta).real for W in Ws]
        assert min(Wv) >= -1e-4
        assert Fv**4 <= 2*R**2*n**2 + 4*R**3*K*sum(Wv) + 1e-3
        Frv = [abs(evalsum(U, theta)) for U in Fs]
        if min(Frv) >= Fv/2:
            terminals += 1
            assert Fv**4 * sum(Wv) <= 16 * sum(u**4 * v for u,v in zip(Frv,Wv)) + 1e-2
    assert terminals > 0
    print("disparate pitches", C, m, r, "complex", signed, "roots", n,
          "proper", proper, "matches", matched, "tested retaining angles", terminals)
    return matched


if __name__ == "__main__":
    congruences()
    mobius_deletion()
    total = sum(check(C, m, r, signed) for C, m, r in
                (((1, 0, 0), 1, 0), ((1, 2, -3), 4, 1), ((-2, -3, 1), 6, 3))
                for signed in (False, True))
    assert total > 0
