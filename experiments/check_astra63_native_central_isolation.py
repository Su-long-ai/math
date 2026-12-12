"""Finite, genuine-cube checks for the native central/lift-coset endpoint.

This neither estimates an asymptotic exponent nor asserts that a finite
dictionary populates every asymptotic cubic-character word.
"""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import cos, pi, sin
import json


def ep(x, q):
    a = 2 * pi * (x % q) / q
    return complex(cos(a), sin(a))


def exact_moment(scores, shifts):
    pairs = Counter(x + y for x in scores for y in scores)
    quad = Counter()
    for x, a in pairs.items():
        for y, b in pairs.items():
            quad[x - y] += a * b
    moment = sum(z * z for z in quad.values())
    return moment, [sum(z * z * ep(t * j, q).real for t, z in quad.items())
                    for j, q in shifts], quad[0]


def proper(xs, ys, cube):
    def partial(row):
        z = [0]
        for x in row:
            z += [s + cube[x] for s in z]
        return set(z[1:-1])
    return len(set(xs + ys)) == 8 and not partial(xs) & partial(ys)


def transverse(xs, ys, p):
    # This finite fixture tests the 2+2 signed balanced chart; the
    # asymptotic stock cited in the proof may also use a mixed recut.
    aa = (*xs[:2], -ys[2], -ys[3])
    bb = (*ys[:2], -xs[2], -xs[3])
    t = (aa[0] ** 3 + aa[1] ** 3) % p
    s = (aa[2] ** 3 + aa[3] ** 3) % p
    if not t or not s or t == s or (t + s) % p == 0:
        return False
    assert sum(x ** 3 for x in aa) == sum(x ** 3 for x in bb)
    vec = [y - x for x, y in zip(aa, bb)]
    c1 = 3 * sum(x ** 2 * v for x, v in zip(aa, vec))
    c3 = sum(v ** 3 for v in vec)
    if c1 % p == 0 or c3 % p == 0 or (c3 - c1) % p == 0:
        return False
    lam = c1 * pow(c3, -1, p) % p
    zz = [(x + lam * v) % p for x, v in zip(aa, vec)]
    assert (sum(z ** 3 for z in zz) - t - s) % p == 0
    return (zz[0] ** 3 + zz[1] ** 3) % p != t and (zz[2] ** 3 + zz[3] ** 3) % p != s


def source_stock(n, p):
    cube = {x: x ** 3 for x in range(1, n + 1)}
    bins = defaultdict(list)
    for four in combinations(cube, 4):
        score = sum(cube[x] for x in four)
        for a, b in combinations(four, 2):
            rem = [x for x in four if x not in (a, b)]
            beta = cube[a] + cube[b]
            bins[score, beta % p].append((beta, (a, b, *rem)))
    stock = []
    for catalog in bins.values():
        for (b1, xs), (b2, ys) in combinations(catalog, 2):
            if b1 == b2 or not proper(xs, ys, cube) or not transverse(xs, ys, p):
                continue
            if len({cube[t] % p for t in xs + ys}) < 8:
                continue
            stock += [(xs, ys), (ys, xs)]
    return cube, stock


def regression(n, p):
    assert p % 3 == 1 and p > 2 * n
    cube, stock = source_stock(n, p)
    assert stock, (n, p)
    d = n
    scale = d ** 3
    modulus = p ** 3
    centre_num = [j * pow(scale, -1, modulus) % modulus for j in (1, 2)]
    assert all(a % p for a in centre_num)
    assert len({a % (p * p) for a in centre_num}) == 2
    scores = {x: scale * y for x, y in cube.items()}
    moment, hh, _ = exact_moment(list(scores.values()) + [1],
                                [(a, modulus) for a in centre_num])
    assert all(h / moment > 0.8 for h in hh), (n, p, hh, moment)

    diffs = [tuple(scores[x] - scores[y] for x, y in zip(xs, ys)) for xs, ys in stock]
    assert all(sum(t) == 0 and (t[0] + t[1]) % p == 0 and t[0] + t[1] != 0
               for t in diffs)
    binary_cap = max(Counter((scores[x] + sign * scores[y]) % p
                             for x in cube for y in cube if x != y).most_common(1)[0][1]
                     for sign in (-1, 1))
    quartet_cap = Counter(x + y for x in scores.values() for y in scores.values())
    fourth = sum(v * v for v in quartet_cap.values())
    for i in range(4):
        occup = Counter(t[i] % p for t in diffs)
        bound = binary_cap ** 2 * fourth if i < 2 else binary_cap ** 3 * n ** 2
        # For i=2,3 use exact binary divisor upper instead of the looser
        # displayed polynomial expression whenever it is smaller.
        if i >= 2:
            signed = max(max(Counter(x + y for x in cube.values() for y in cube.values()).values()),
                         max(Counter(x - y for x in cube.values() for y in cube.values()
                                     if x != y).values()))
            bound = min(bound, binary_cap ** 2 * n ** 2 * signed)
        assert max(occup.values()) <= bound
    maxima = []
    identity_checks = 0
    # Check every real native lift of both primitive centres.
    for a in centre_num:
        for i in range(4):
            by_res = [0j] * p
            for t in diffs:
                by_res[t[i] % p] += ep(a * t[i], modulus)
            samples = [sum(z * ep(u * v, p) for u, z in enumerate(by_res))
                       for v in range(p)]
            lhs = sum(abs(z) ** 2 for z in samples) / p
            rhs = sum(abs(z) ** 2 for z in by_res)
            assert abs(lhs - rhs) <= 1e-10 * max(lhs, rhs, 1)
            assert samples[0].real / len(diffs) > 0.7
            maxima.append(max(abs(z) for z in samples[1:]) / len(diffs))
            for t in diffs[:80]:
                for v in range(p):
                    num = a + v * p * p
                    z = ep(num * t[i], modulus)
                    assert abs(z - ep(a * t[i], modulus) * ep(v * t[i], p)) < 1e-11
                    mark = t[0] + t[1]
                    assert (num * mark - a * mark) % modulus == 0
                    identity_checks += 1
    # A finite actual code fixture, not a uniformity assertion.
    # Pick two ordered disjoint raw pairs without relying on the phase data.
    digits = list(product((-1, 0, 1), repeat=2))
    chosen = None
    for x, y, z, w in combinations(cube, 4):
        anchors = (scores[x] - scores[y], scores[z] - scores[w])
        shifts = {v: sum(a * t for a, t in zip(anchors, v)) % p for v in digits}
        if len(set(shifts.values())) == len(digits):
            chosen = anchors, shifts
            break
    assert chosen is not None
    anchors, shifts = chosen
    colors = defaultdict(list)
    for (xs, ys), t in zip(stock, diffs):
        pairs = [((scores[x] - j) % p, (scores[y] - j) % p)
                 for j in anchors for x, y in zip(xs, ys)]
        if any(not a or not b for a, b in pairs):
            continue
        color = tuple(pow(a * pow(b, -1, p) % p, (p - 1) // 3, p) for a, b in pairs)
        assert all(pow(h, 3, p) == 1 for h in color)
        colors[color].append(t)
    assert colors
    for block in colors.values():
        for i in range(4):
            assert sum(ep(centre_num[0] * row[i], modulus).real for row in block) > 0
    return dict(n=n, p=p, roots=list(stock[0][0] + stock[0][1]), proper_transverse=len(stock),
                T8=moment, autocorrelation_ratios=[round(h / moment, 7) for h in hh],
                maximum_nonprincipal_slot_ratios=[round(x, 7) for x in maxima],
                exact_phase_and_invariance_checks=identity_checks, nonempty_word_cells=len(colors),
                digits=len(shifts))


if __name__ == "__main__":
    print(json.dumps([regression(38, 109), regression(47, 127), regression(50, 157)],
                     indent=2))
