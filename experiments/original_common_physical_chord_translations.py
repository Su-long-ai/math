"""Finite integer checks of the simultaneous chord alphabet identities."""
from collections import Counter, defaultdict
from functools import reduce
from itertools import product
from operator import mul
from random import Random


def prod(xs):
    return reduce(mul, xs, 1)


def diff_hist(B):
    return Counter(a - b for a in B for b in B)


def cells(B, D):
    ans = defaultdict(set)
    for b in B:
        ans[b % D].add(b)
    return list(ans.values())


def formula(X, coeffs, primes, anchored):
    f = lambda x: sum(a * x**j for j, a in enumerate(coeffs))
    S = {f(x) for x in X}
    D = prod(primes)
    alphabets = [
        {f(a) - f(b) for a in X for b in X if a % p == b % p} - {0}
        for p in primes
    ]
    if anchored:
        alphabets.insert(0, {s - min(S) for s in S})
    local = [cells(B, D) for B in alphabets]
    hist = [diff_hist(B) for B in alphabets]
    folded = [Counter() for _ in alphabets]
    for H, groups in zip(folded, local):
        for B in groups:
            H.update(diff_hist(B))
    for H, full in zip(folded, hist):
        assert H == Counter({h: u for h, u in full.items() if h % D == 0})
    inter = set.intersection(*(set(H) for H in folded))
    observed = sum(prod(H[h] for H in folded) for h in inter)
    assert prod(H[0] for H in folded) == prod(map(len, alphabets))
    base = {a - b for a in S for b in S}
    Z = {a - b for a in base for b in base}
    max_cell = max(Counter(z % D for z in Z).values())
    levels = [sum(len(B) ** 2 for B in groups) for groups in local]
    assert observed * max_cell ** (len(alphabets) - 1) >= prod(levels)
    if anchored and coeffs == (0, 0, 0, 1) and all(p % 3 == 2 for p in primes):
        for h in inter - {0}:
            assert any(f(a) - f(b) == h and (a - b) % D == 0 for a in X for b in X)
    return len(inter - {0}), observed


def local_fixture(groups):
    H = [diff_hist(B) for B in groups]
    shifts = sum(prod(h[t] for h in H) for t in set.intersection(*(set(h) for h in H)))
    images = Counter(tuple(b[0] - u for u in b[1:]) for b in product(*groups))
    assert sum(c * c for c in images.values()) == shifts
    assert shifts * len(images) >= prod(len(B) ** 2 for B in groups)


if __name__ == "__main__":
    rng = Random(0x64D8)
    for _ in range(60):
        k = rng.choice((2, 3, 4))
        groups = [{rng.randrange(-100, 100) for _ in range(5)} for _ in range(k)]
        local_fixture(groups)
    count_checks = count_nz = count_words = 0
    for coeffs in ((0, 0, 0, 1), (5, 3, -2, 1), (-1, 3, 2, -2)):
        for primes in ((2, 3), (2, 5), (3, 5), (2, 3, 5)):
            for X in (list(range(1, 16)), sorted(rng.sample(range(-18, 28), 14))):
                for anchored in (False, True):
                    shifts, pairs = formula(X, coeffs, primes, anchored)
                    count_checks += 1
                    count_nz += shifts
                    count_words += pairs
    assert count_nz > 0 and count_words > count_nz
    print(f"60 local Cauchy identities; {count_checks} actual joint bank/anchor checks; "
          f"{count_nz} nonzero shifts; {count_words} correlated score tuples")
