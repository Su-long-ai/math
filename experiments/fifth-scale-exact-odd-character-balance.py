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
    common_table = None
    for ii, ledger in enumerate(ledgers):
        laws = defaultdict(Counter)
        beta_modes = defaultdict(set)
        actual = defaultdict(list)
        atoms = defaultdict(Counter)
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
            atoms[c][B%p] += 1
            digest.update(f"{c}:{X}:{Y};".encode())
        assert laws
        for c, v in laws.items():
            assert [v[i] for i in range(3)] == [v[i+3] for i in range(3)]
        mono_even = [c for c,v in laws.items() if len({i%3 for i in v}) == 1]
        mono_beta = [c for c,v in beta_modes.items() if len(v)==1]
        assert mono_even and mono_beta
        if ii == 1:
            common_table = affine_audit(p, chars, atoms)
        ex = min(mono_even)
        partial.append((len(ledger),len(laws),len(mono_even),len(mono_beta)))
        print(f"H={H} p={p} variant={ii} records={len(ledger)} concrete_levels={len(laws)} "
              f"mono_even_levels={len(mono_even)} mono_beta_levels={len(mono_beta)} "
              f"proper_native={native} unit_rejection={rejected} sha256={digest.hexdigest()}")
        print(f"  true full-bin centered even obstruction c={ex} log-count={dict(sorted(laws[ex].items()))}"
              f" first-real-edge={actual[ex][0]}")
    assert partial[0][0] >= partial[1][0]
    assert common_table is not None
    return common_table


def affine_audit(p, chars, atoms):
    weighted_conflict = [0]*p
    good_bin_weight = [0]*p
    total = sum(sum(C.values()) for C in atoms.values())
    tested = {}
    for c,C in atoms.items():
        W = sum(C.values())
        for t,w in C.items():
            s = (c-t)%p
            assert C[s] == w and t != s and min(c%p,t,s)
            key = (c%p,t)
            if key in tested:
                continue
            good = tuple(
                ((c+h*t)%p in chars and (c+h*s)%p in chars
                 and chars[(c+h*t)%p]%3 != chars[(c+h*s)%p]%3)
                for h in range(p)
            )
            inv = t*pow(s,-1,p)%p
            assert sum(good) == 2*(p-1)//3 - int(chars[inv]%3 != 0)
            tested[key] = good
        for h in range(p):
            freq = [0,0,0]
            delta = 0
            for t,w in C.items():
                J = (c+h*t)%p
                if J in chars:
                    freq[chars[J]%3] += w
                if tested[(c%p,t)][h]:
                    delta += w
            weighted_conflict[h] += delta
            U = sum(freq)
            m0,m1,m2 = freq
            normsq = m0*m0+m1*m1+m2*m2-m0*m1-m1*m2-m0*m2
            assert 2*U-delta >= 0
            assert 4*normsq <= (2*U-delta)**2
            if 3*delta >= W:
                assert U > 0 and 36*normsq <= 25*U*U
                good_bin_weight[h] += W
    best = max(range(p),key=lambda h: weighted_conflict[h])
    print(f"p={p} common-affine actual residue tests={len(tested)} total={total} "
          f"best_h={best} conflicts={weighted_conflict[best]} "
          f"good_full_bin_weight={good_bin_weight[best]}")
    return p, total, weighted_conflict, good_bin_weight


bank = [run(H,p) for H,p in [(23,103),(30,127),(36,151),(38,163)]]
# The same integer, no per-prime or per-level slope. These finite fixtures
# have different H to exercise distinct whole root stocks; the theorem's
# common-bank asymptotics instead use one and the same H for every p.
W = sum(total for _,total,_,_ in bank)
K = 163**2
def d(h):
    return sum(conflict[h%p] for p,_,conflict,_ in bank)
h = max(range(1,K+1),key=d)
good = sum(full_good[h%p] for p,_,_,full_good in bank)
assert d(h)*2 > W and good*4 > W
print(f"one common finite-bank h={h} weighted_conflicts={d(h)}/{W}, full good bins={good}/{W}")
print("PASS odd and common-affine cubic balance on complete original ledgers")
