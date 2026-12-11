"""Original pure-cube matched lags and actual p^3/pq physical shifts."""
from collections import Counter
from itertools import product
from math import cos, gcd, isclose, tau


def histogram(roots):
    scores = [x**3 for x in roots]
    return Counter(a + b - c - d for a, b, c, d in product(scores, repeat=4))


def matched(roots):
    return Counter({k: v**2 for k, v in histogram(roots).items()})


def convolution(a, b, j=None):
    out = Counter()
    for x, u in a.items():
        for y, v in b.items():
            out[x + y if j is None else (x + y) % j] += u * v
    return out


def wrap(a, j):
    out = Counter()
    for x, w in a.items():
        out[x % j] += w
    return out


def powers(mu, requested, j=None):
    cache = {0: Counter({0: 1}), 1: mu if j is None else wrap(mu, j)}
    for m in requested:
        for k in range(2, m + 1):
            if k not in cache:
                left = k // 2
                cache[k] = convolution(cache[left], cache[k - left], j)
    return cache


def chars(counts, modulus):
    folded = wrap(counts, modulus)
    t = sum(counts.values())
    mode = [cos(tau * i / modulus) for i in range(modulus)]
    return [
        sum(w * mode[(a * h) % modulus] for h, w in folded.items()) / t
        for a in range(modulus)
    ]


def main():
    core = (1, 2, 3, 4, 6)
    scale, extra = 7, 43
    padded = tuple(scale * x for x in core) + (extra,)
    g = scale**3
    assert gcd(*padded) == 1
    r = histogram(core)
    law = Counter({k: v**2 for k, v in r.items()})
    n = len(core)
    T = sum(law.values())
    assert r[0] >= n**2 and law == Counter({-k: v for k, v in law.items()})
    assert sum(r.values()) == n**4
    assert max(abs(x) for x in law) <= 2 * max(core)**3

    # Independent exact outlier check, without using the octet balance formula.
    ra, la = histogram(padded), matched(padded)
    true_core = Counter({g * k: v for k, v in law.items()})
    positive_tail = Counter({k: la[k] - true_core[k] for k in la})
    assert min(positive_tail.values()) >= 0
    t8 = sum(la.values())
    expected_balanced = Counter()
    for roots in product(padded, repeat=4):
        expected_balanced[sum(x**3 for x in roots), roots.count(extra)] += 1
    assert t8 == sum(v * v for v in expected_balanced.values())
    assert any(k % g for k in positive_tail if positive_tail[k])
    assert sum(positive_tail.values()) == t8 - T > 0

    # Nonzero exact wrap aliases for a real p^3 and distinct-prime pq.
    rlevels = (1, 2, 3, 4)
    exact = powers(law, (8,))
    previous = 0.0
    for m in rlevels:
        orm = exact[2 * m][0]
        assert orm == sum(v * v for v in exact[m].values())
        s = T**(2 * m) / orm
        assert s >= previous
        previous = s
    for j in [5**3, 7 * 11]:
        mod = powers(law, (8,), j)
        vals = chars(law, j)
        assert min(vals) > -1e-12 and isclose(vals[0], 1.0)
        for m in rlevels:
            actual = sum(v for k, v in exact[2 * m].items() if k % j == 0)
            assert actual > exact[2 * m][0]
            assert mod[2 * m][0] == actual
            observed = sum(v ** (2 * m) for v in vals) / j
            assert isclose(observed, actual / T ** (2 * m), rel_tol=1e-11)
        print(f"J={j} nonzero exact wraps checked at depths {rlevels}")

    checks = 0
    alpha = T / t8
    for j in [31**3, 101 * 103]:
        assert gcd(g, j) == 1
        norm, physical = chars(law, j), chars(la, j)
        m = 16
        good = [a for a in range(j) if gcd(a, j) == 1 and norm[a] >= 1 - 1 / m]
        assert len(good) >= 4
        assert 1 in good and j - 1 in good
        variance = sum(k**2 * w for k, w in law.items()) / T
        inc = pow(g, -1, j)
        for a in range(j):
            c = norm[(a * g) % j]
            assert physical[a] >= alpha * c - (1 - alpha) - 1e-12
            assert physical[a] <= alpha * c + (1 - alpha) + 1e-12
            center = min(a, j - a) / j
            assert 1 - norm[a] <= 0.5 * tau**2 * variance * center**2 + 1e-12
        for a in good:
            b = a * inc % j
            assert gcd(b, j) == 1
            assert abs(norm[b * g % j] - norm[a]) < 1e-13
        checks += j
        print(f"J={j}, actual core m={m} unit winners={len(good)}, primitive padded inverse verified")
    assert checks > 40000
    print(f"core T={T}, true padded T={t8}, finite physical samples={checks}")


if __name__ == "__main__":
    main()
