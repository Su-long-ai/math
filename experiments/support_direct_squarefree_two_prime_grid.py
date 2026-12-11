"""Independent true-root squarefree physical-grid and crossed native phases."""

from collections import Counter, defaultdict
from itertools import combinations
from math import ceil, cos, gcd, sin, sqrt, tau


A = tuple(range(1, 17))
B = A[:-2]
A3, B3 = tuple(x**3 for x in A), tuple(x**3 for x in B)
ca, cb = 0.48 * len(A), 0.48 * len(B)


def assert_close(x, y, scale=1.0):
    assert abs(x - y) < 2e-8 * max(scale, abs(x), abs(y)), (x, y)


def lag_hist(scores):
    pairs = Counter(x + y for x in scores for y in scores)
    r = Counter()
    for x, a in pairs.items():
        for y, b in pairs.items():
            r[x - y] += a * b
    return r


def proper_hist(scores):
    # Fix each of the four 2-root cells as unordered; exactly 2^4 orders.
    pair_data = [(i, j, scores[i] + scores[j])
                 for i, j in combinations(range(len(scores)), 2)]
    by_lag = defaultdict(list)
    for i, j, s in pair_data:
        for k, l, t in pair_data:
            if s != t and len({i, j, k, l}) == 4:
                by_lag[s - t].append((i, j, k, l))

    def proper(positive, negative):
        left = {0}
        right = {0}
        for i, j in zip(positive, negative):
            left |= {s + scores[i] for s in left}
            right |= {s + scores[j] for s in right}
        return left & right == {0, sum(scores[i] for i in positive)}

    result = Counter()
    for t, presentations in by_lag.items():
        for a, b, c, d in presentations:
            real = {a, b, c, d}
            for e, f, g, h in presentations:
                if not real.intersection((e, f, g, h)):
                    if proper((a, b, g, h), (c, d, e, f)):
                        result[t] += 16
    assert result and result == Counter({-t: v for t, v in result.items()})
    return result


def filt(hist, p, q=None):
    return {t: v for t, v in hist.items() if t and t % p == 0
            and (q is None or t % q)}


def realft(hist, ell, y):
    return sum(v * cos(tau * ((t * ell) % y) / y) for t, v in hist.items())


def fsq(scores, l, y):
    phases = [tau * ((x * l) % y) / y for x in scores]
    return sum(cos(z) for z in phases)**2 + sum(sin(z) for z in phases)**2


def physical_grid(p, q, ell):
    y = p * q
    # Strictly above the difference of any two Fourier frequencies of U.
    N = y * ceil((8 * (max(B3) - min(B3)) + 1) / y)
    vals_a = [fsq(A3, 2 * i + 1, 2 * N) for i in range(N)]
    vals_b = [fsq(B3, 2 * i + 1, 2 * N) for i in range(N)]
    cut = [a > ca**2 and b > cb**2 for a, b in zip(vals_a, vals_b)]
    g = [b**2 if ok else 0.0 for b, ok in zip(vals_b, cut)]
    U = [b**4 / cb**4 for b in vals_b]
    assert all(u + 1e-10 >= z for u, z in zip(U, g))

    def corr(v, l):
        step = l * (N // y)
        return sum(z * v[(i + step) % N] for i, z in enumerate(v) if z) / N

    step = ell * (N // y)
    hits = [i for i in range(N) if cut[i] and cut[(i + step) % N]]
    da, db = tau * sum(A3), tau * sum(B3)
    certified_overlap = 0.0
    for i in hits:
        j = (i + step) % N
        margin = min((vals_a[i]**0.5 - ca) / da,
                     (vals_a[j]**0.5 - ca) / da,
                     (vals_b[i]**0.5 - cb) / db,
                     (vals_b[j]**0.5 - cb) / db)
        # Strict inequalities and disjoint open arcs of half-width at most 1/(4N).
        certified_overlap += 2 * min(margin / 2, 1 / (4 * N))
    return N, corr, g, U, len(hits), certified_overlap


def whole_generator(p, q, ell):
    # Fixed proper 3-by-2 box on three literal cube scores of the same A.
    # This is an engineered arithmetic regression, not a box supplier.
    g = (2072, 3250)
    H = (3, 2)
    root_box = (5, 13, 15)
    box = {j*g[0] + k*g[1] for j in range(H[0]) for k in range(H[1])}
    assert len(box) == H[0]*H[1]
    assert {x**3 - 5**3 for x in root_box} <= box
    y = p*q
    assert (p, q, ell) == (23, 47, 925)
    radii = [min((v*ell) % y, (-v*ell) % y) / y for v in g]
    assert all(0 < (h-1)*r < 0.025 for h, r in zip(H, radii))

    def dirprod(j):
        out = 1.0
        for v, h in zip(g, H):
            phase = [tau * ((a*v*j) % y) / y for a in range(h)]
            out *= (sum(cos(z) for z in phase)**2
                    + sum(sin(z) for z in phase)**2) / h**2
        return out

    m = 64
    output = []
    probs = []
    for h in H:
        step = Counter(j-k for j in range(h) for k in range(h))
        cur = {0: 1.0}
        for _ in range(2*m):
            new = defaultdict(float)
            for j, u in cur.items():
                for k, v in step.items():
                    new[j+k] += u * v / h**2
            cur = new
        assert_close(sum(cur.values()), 1)
        var = sum(j*j*w for j, w in cur.items())
        assert_close(var, 2*m*(h*h-1)/6)
        inside = sum(w for j, w in cur.items() if abs(j) <= sqrt(2*m)*h)
        probs.append(inside)
        output.append(cur)
    mean_direct = sum(dirprod(j)**(2*m) for j in range(y)) / y
    mean_fold = sum(u*v for i,u in output[0].items() for j,v in output[1].items()
                    if (g[0]*i + g[1]*j) % y == 0)
    assert_close(mean_direct, mean_fold)
    assert probs[0]*probs[1] > 0.75

    real_lag = lag_hist(tuple(x**3 for x in root_box))
    assert min(realft({t: 1}, ell, y) for t in real_lag) > 0.98
    print(f"whole generator widths={[(h-1)*r for h,r in zip(H,radii)]}; "
          f"D={dirprod(ell):.8f}; exact Fourier-folded 128th mean={mean_fold:.8f}; "
          f"one true root box={root_box}")


def main():
    ra, rb = lag_hist(A3), lag_hist(B3)
    assert sum(ra.values()) == len(A)**4 and sum(rb.values()) == len(B)**4
    full = {t: v*v for t, v in ra.items()}
    proper = proper_hist(A3)
    assert all(v <= full[t] for t, v in proper.items())
    primes = [z for z in range(3, 120) if
              all(z % a for a in range(2, int(z**0.5) + 1))]
    fixtures = []
    diagnostics = Counter()
    for p, q in combinations(primes, 2):
        left, right = filt(proper, p, q), filt(proper, q, p)
        common = {t: v for t, v in proper.items() if t % (p*q) == 0}
        if not (left and right and common):
            continue
        diagnostics["three disjoint/nonempty supports"] += 1
        best = []
        for ell in range(1, p*q):
            if gcd(ell, p*q) != 1 or fsq(A3, ell, p*q) < ca**2:
                continue
            diagnostics["unit with physical A amplitude"] += 1
            s1, s2 = realft(left, ell, p*q), realft(right, ell, p*q)
            if min(s1, s2) <= 0:
                continue
            diagnostics["positive two exclusive proper stocks"] += 1
            # Deliberately wrong quotients (putting the marking prime in
            # the denominator) must differ from BOTH correct readings.
            wrong1 = realft({t//p: v for t, v in left.items()}, ell, p)
            wrong2 = realft({t//q: v for t, v in right.items()}, ell, q)
            if min(abs(wrong1-s1), abs(wrong2-s2)) < 1e-6:
                continue
            discriminating = (int(wrong1 < 0) + int(wrong2 < 0), min(s1, s2))
            best.append((discriminating, ell, s1, s2, wrong1, wrong2))
        if best:
            fixtures.append((max(best), p, q, left, right, common))
    print(f"searched squarefree cases: {dict(diagnostics)}")
    assert fixtures, "Need two proper mutually exclusive marks plus real overlap"

    chosen = None
    for row, p, q, left, right, common in sorted(
            fixtures, key=lambda a: a[0], reverse=True):
        _, ell, s1, s2, wrong1, wrong2 = row
        sample = physical_grid(p, q, ell)
        if sample[4] > 1 and sample[5] > 0:
            chosen = (p, q, ell, left, right, common, s1, s2, wrong1, wrong2,
                      sample)
            break
    assert chosen, "No synchronized physical witness"
    p, q, ell, left, right, common, s1, s2, wrong1, wrong2, sample = chosen
    y = p * q
    N, corr, g, U, hits, cert_overlap = sample

    # Fourier coefficients of U=|F_B|^8/cb^4 before modular folding.
    cu = Counter()
    for t, a in rb.items():
        for u, b in rb.items():
            cu[t + u] += a * b
    assert N > 2 * max(map(abs, cu))
    full_u = sum(a*a for a in cu.values()) / cb**8
    mean_u = cu[0] / cb**4
    assert_close(corr(U, 0), full_u)
    assert_close(sum(U) / N, mean_u)
    assert full_u <= sum(v*v for v in rb.values()) * len(B)**8 / cb**8 + 1e-7

    axis = {}
    # Include translated congruence fibres, not merely the two unit axes.
    for marked, v in ((p, q), (q, p)):
        alias = v * sum(a*a for t, a in cu.items() if t % v == 0) / cb**8
        for shift in (0, 1, ell % marked):
            names = [shift + j * marked for j in range(v)]
            ug = sum(corr(U, x) for x in names)
            gg = sum(corr(g, x) for x in names)
            exact = v * sum(a*a * cos(tau * ((t * shift) % y) / y)
                            for t, a in cu.items() if t % v == 0) / cb**8
            assert_close(ug, exact)
            assert gg <= ug + 1e-7 and ug <= alias + 1e-7
            if shift == 0:
                assert_close(ug, alias)
                axis[v] = gg
    nonunits = {j for j in range(y) if gcd(j, y) != 1}
    all_axes = sum(corr(g, j) for j in nonunits)
    assert_close(all_axes, axis[p] + axis[q] - corr(g, 0))
    assert_close((sum(corr(g, j) for j in nonunits) / y), all_axes / y)

    for marked, active, stock, actual in ((p, q, left, s1), (q, p, right, s2)):
        exact = {t//marked: a for t, a in stock.items()}
        assert_close(actual, realft(exact, ell, active))
        assert all((t * ell) % y for t in stock)
        assert all((t * marked) % y for t in stock)
        assert_close(realft(stock, active, y), sum(stock.values()))
        # Crossed equality also holds for all counted octets and all grid points.
        native = {t: a for t, a in full.items() if t % marked == 0}
        collapsed = {t//marked: a for t, a in native.items()}
        for j in range(y):
            assert_close(realft(native, j, y), realft(collapsed, j, active))
        assert realft(native, ell, y) > 0
        assert_close(realft(filt(proper, marked), ell, y),
                     actual + sum(common.values()))

    assert all((ell*t) % y == 0 for t in common)
    assert common and hits > 1 and cert_overlap > 0
    print(f"A={A}; B={B}; full T={sum(full.values())}; proper={sum(proper.values())}")
    print(f"p={p},q={q},y={y},ell={ell},unit=1; N={N}; common proper={sum(common.values())}")
    print(f"same-shift exclusive p,q proper={s1:.8f},{s2:.8f}; wrong={wrong1:.8f},{wrong2:.8f}")
    print(f"|F_A(d)|={fsq(A3,ell,y)**0.5:.8f}; |F_B(d)|={fsq(B3,ell,y)**0.5:.8f}")
    print(f"Hprime={corr(g,ell):.8f}; sampled hits={hits}; certified overlap={cert_overlap:.8g}")
    print(f"axis p,q charge={axis[p]:.8f},{axis[q]:.8f}; union={all_axes:.8f}")
    whole_generator(p, q, ell)


if __name__ == "__main__":
    main()
