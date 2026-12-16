"""Finite replay for the genuine smooth-shell window, not an exponent fit."""

from collections import Counter, defaultdict
from cmath import exp
from fractions import Fraction as F
from math import gcd, pi, prod


def smooth_part(n, primes):
    assert n > 0
    out = 1
    for p in primes:
        while n % p == 0:
            n //= p
            out *= p
    return out


def greedy(n, bound, primes):
    assert bound <= n and smooth_part(n, primes) == n
    z = 1
    for p in primes:
        while z < bound and n % p == 0:
            n //= p
            z *= p
    assert bound <= z <= bound * primes[-1]
    return z


def shell():
    ps = (2, 3, 5, 7, 11, 13)
    D, U, H, A = 480, 7, 5, 40
    assert A > U * H and A <= D
    T = 2 * D * U + H
    roots = [x for x in range(1, T + 1) if smooth_part(x, ps) == x]
    r = Counter(x - y for x in roots for y in roots if x > y and gcd(x, y) == 1)
    scores = [(d, k) for d in range(D, 2 * D) if smooth_part(d, ps) == d
              for k in range(1, U + 1)]
    recovered = {}
    near = defaultdict(set)
    W = Counter()
    detail = Counter()
    for d, k in scores:
        assert greedy(d, A, ps) >= A
        m = d * k
        for delta in range(-H, H + 1):
            h = m + delta
            hB = smooth_part(h, ps)
            if hB < A:
                assert delta
                continue
            if delta == 0:
                detail["true"] += r[h]
                continue
            a = greedy(hB, A, ps)
            g = smooth_part(a, [p for p in ps if delta % p == 0])
            e = gcd(d, g)
            assert delta % e == 0
            Z = max(1, F(U * e, g))
            l = greedy(a // g, Z, ps)
            assert gcd(l, delta) == gcd(l, d) == 1
            modulus = g * l // e
            assert modulus >= U
            v = ((-delta // e) * pow(d // e, -1, modulus)) % modulus
            assert v == k % modulus
            assert recovered.setdefault((delta, d, g, l), k) == k
            mark = greedy(d, 2 * H + 1, ps)
            near[h, mark].add(m)
            W[h] += 1
            detail["g>1"] += g > 1
            detail["e>1"] += e > 1
            detail["l=1"] += l == 1
            detail["false"] += r[h]
    assert all(len(values) == 1 for values in near.values())
    assert all(detail[name] for name in ("g>1", "e>1", "l=1", "true", "false"))
    low = sum(r[h] * w for h, w in W.items() if r[h] <= 2)
    high = sum(r[h] * w for h, w in W.items() if r[h] > 2)
    high2 = sum(r[h] ** 2 for h in W if r[h] > 2)
    assert low <= 2 * sum(W.values())
    assert high ** 2 <= high2 * max(W.values()) * sum(W.values())
    assert low + high == detail["false"]
    return len(scores), len(recovered), len(near), dict(detail)


def mu(n, ps):
    return (0 if any(n % (p*p) == 0 for p in ps)
            else prod(-1 for p in ps if n % p == 0))


def e(t):
    return exp(2j * pi * t)


def band():
    ps, T, A = (2, 3, 5, 7), 90, 4
    roots = [x for x in range(1, T + 1) if smooth_part(x, ps) == x]
    marks = [x for x in roots if A <= x <= ps[-1] * A]
    r = Counter(x - y for x in roots for y in roots if gcd(x, y) == 1)
    R = {h: n * sum(h % a == 0 for a in marks) for h, n in r.items()}
    assert R[0] == len(marks)
    for theta in (0.0, .0348, -.1516, .413, .759):
        direct = sum(c * e(h * theta) for h, c in R.items())
        expanded = sum(mu(g, ps) * abs(sum(e(g * x * (theta + u / a))
                                          for x in roots if g * x <= T)) ** 2 / a
                       for a in marks for u in range(a) for g in roots)
        assert abs(direct - expanded) < 1e-7
    scores = [d * k for d in (16, 18, 20, 21, 24) for k in (1, 2, 3)]
    diff = Counter()
    for h, c in R.items():
        for m in scores:
            diff[h-m] += c
    assert diff[0] == sum(R.get(m, 0) for m in scores) > 0
    # Test one finite smooth bump away from zero by identical quadrature nodes.
    H, steps = 11, 192
    nodes = [1 + (i + .5) / steps for i in range(steps)]
    weights = [exp(-1 / ((v-1)*(2-v))).real for v in nodes]
    total = sum(weights)
    weights = [v / total for v in weights]
    for center in (0., .236, -.887):
        physical = sum(c * e(d * center) * sum(w * e(v * d / H)
                       for w, v in zip(weights, nodes)) for d, c in diff.items())
        fourier = sum(w * sum(c * e(h * (center + v/H)) for h, c in R.items())
                      * sum(e(-m * (center + v/H)) for m in scores)
                      for w, v in zip(weights, nodes))
        assert abs(physical - fourier) < 1e-7
    return len(R), diff[0]


def exponents():
    margins = []
    for nu in (F('.62'), F('.754')):
        for lam, sigma in ((F(1, 2), F('.055')), (nu, F('.12'))):
            e_nu = F('.7496') - F('.334') * nu
            assert lam > 1 - nu + sigma + F('.0001')
            m = e_nu - F(1, 6) - (F('.7498') - F('.334') * lam)/2 - 2*sigma/3
            assert m - F('.0001') * 2/3 > F('.002')
            assert e_nu - (F(1, 3) + sigma + F('.0001')) > F('.002')
            margins.append(m)
    return min(margins)


if __name__ == "__main__":
    print("scores, recovered tuples, fixed-gap marks, detail:", shell())
    print("primitive Fourier rows, true gated hits:", band())
    print("minimum exact exponent margin before enlargement:", exponents())
