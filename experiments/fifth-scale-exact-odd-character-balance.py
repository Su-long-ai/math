"""Exact finite audit of the original all-positive odd-character ledger.

No surrogate roots or modular equality replace the integer equality. The
displayed-order inventory uses one representative per simultaneous within-block
swap (a constant multiplicity of four in the full ordered inventory).
"""
from collections import Counter, defaultdict
from hashlib import sha256
from itertools import combinations, product


def signed_lag_inventory(H, p):
    bins = defaultdict(list)
    for x, y in combinations(range(1, H + 1), 2):
        score = x**3 + y**3
        bins[score % p].append((x, y, score))
    chords = defaultdict(list)
    for items in bins.values():
        for x1, x2, u in items:
            for y1, y2, v in items:
                if u != v and len({x1, x2, y1, y2}) == 4:
                    chords[u - v].append(((x1, x2), (y1, y2), u))
    return chords


def good(X, Y, c, p):
    assert sum(x**3 for x in X) == sum(y**3 for y in Y) == c
    d = tuple(y - x for x, y in zip(X, Y))
    A = sum(v**3 for v in d)
    B = 3 * sum(x*x*v for x, v in zip(X, d))
    C = 3 * sum(y*y*v for y, v in zip(Y, d))
    assert A == B + C
    if A*B*C % p == 0:
        return False
    numerators = tuple(A*x + B*v for x, v in zip(X, d))
    assert sum(v**3 for v in numerators) == A**3 * c
    tp = B * pow(A, -1, p) % p
    assert tp not in (0, 1)
    Z = tuple(v * pow(A, -1, p) % p for v in numerators)
    assert sum(z**3 for z in Z) % p == c % p
    return (sum(z**3 for z in Z[:2]) - sum(x**3 for x in X[:2])) % p != 0 and (
        sum(z**3 for z in Z[2:]) - sum(x**3 for x in X[2:])
    ) % p != 0


def swap(X):
    return X[2:] + X[:2]


def run(H, p):
    assert p > 4*H and p % 12 == 7
    chars = next(
        {pow(g, e, p): e % 6 for e in range(p-1)}
        for g in range(2,p)
        if len({pow(g,e,p) for e in range(p-1)}) == p-1
    )
    assert chars[p-1] == 3
    ledgers = (set(), set())
    native = rejected = 0
    chords = signed_lag_inventory(H,p)
    for k, first in chords.items():
        assert k != 0 and k % p == 0
        for (X1,Y1,beta),(X2,Y2,s) in product(first,chords.get(-k,())):
            X = X1 + X2
            Y0 = Y1 + Y2
            if len(set(X+Y0)) != 8:
                continue
            assert (sum(x**3 for x in X1)-sum(y**3 for y in Y1)) == k
            assert (sum(x**3 for x in X2)-sum(y**3 for y in Y2)) == -k
            native += 1
            if min(beta % p,s % p,(beta-s) % p,(beta+s) % p) == 0:
                rejected += 1
                continue
            c = beta+s
            n_good = 0
            for flip1,flip2 in product((False,True),repeat=2):
                Y = (Y1[::-1] if flip1 else Y1) + (Y2[::-1] if flip2 else Y2)
                if good(X,Y,c,p):
                    key = (c,X,Y)
                    assert key not in ledgers[0]
                    ledgers[0].add(key)
                    n_good += 1
            if n_good:
                key = (c,X,Y0)
                assert key not in ledgers[1]
                ledgers[1].add(key)
    partial = []
    for ii, ledger in enumerate(ledgers):
        laws = defaultdict(Counter)
        beta_modes = defaultdict(set)
        actual = defaultdict(list)
        digest = sha256()
        for c,X,Y in sorted(ledger):
            assert (c, swap(X), swap(Y)) in ledger
            assert (X,Y)!=(swap(X),swap(Y))
            B = sum(x**3 for x in X[:2])
            assert (c-2*B) % p
            v = chars[(c-2*B) % p]
            assert chars[(2*B-c) % p] == (v+3)%6
            laws[c][v] += 1
            beta_modes[c].add(chars[B%p]%3)
            actual[c].append((X,Y))
            digest.update(f"{c}:{X}:{Y};".encode())
        assert laws
        for c, v in laws.items():
            assert [v[i] for i in range(3)] == [v[i+3] for i in range(3)]
        mono_even = [c for c,v in laws.items() if len({i%3 for i in v}) == 1]
        mono_beta = [c for c,v in beta_modes.items() if len(v)==1]
        assert mono_even and mono_beta
        ex = min(mono_even)
        partial.append((len(ledger),len(laws),len(mono_even),len(mono_beta)))
        print(f"H={H} p={p} variant={ii} records={len(ledger)} concrete_levels={len(laws)} "
              f"mono_even_levels={len(mono_even)} mono_beta_levels={len(mono_beta)} "
              f"proper_native={native} unit_rejection={rejected} sha256={digest.hexdigest()}")
        print(f"  true full-bin centered even obstruction c={ex} log-count={dict(sorted(laws[ex].items()))}"
              f" first-real-edge={actual[ex][0]}")
    assert partial[0][0] >= partial[1][0]


for H,p in [(23,103), (30,127), (36,151), (38,163)]:
    run(H,p)
print("PASS both complete original per-(c,p) ledgers: exact odd exponent symmetry, actual even obstruction")
