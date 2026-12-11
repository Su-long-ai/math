"""Exact tests for the ternary bound and the Boolean/Sidon-like barrier.

Only small ledgers are enumerated. The asymptotic entropy argument is proved
in the note; the logarithmic margin of that proof is certified by fractions.
"""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement, product
from math import comb
from random import Random


def ln_interval(x):
    x = F(x)
    u = (x-1)/(x+1)
    n = 12
    s = sum((2*u**(2*j+1)/(2*j+1) for j in range(n)), F(0))
    err = 2*abs(u)**(2*n+1)/((2*n+1)*(1-u*u))
    return s-err, s+err


def linear_bounds(terms):
    lo, hi = F(0), F(0)
    for a, v in terms:
        l, h = ln_interval(v)
        if a < 0:
            l, h = h, l
        lo += a*l
        hi += a*h
    return lo, hi


def certify_constants():
    assert 4757**4 > 2**9*1000**4
    assert 2802**16 > 3**15*1000**16
    assert 16-F(4757,1000) > 4*F(2802,1000)
    patterns = [v for v in product((0,1), repeat=8) if sum(v[:4]) == sum(v[4:])]
    assert len(patterns) == 70
    assert Counter(sum(v[:4]) for v in patterns) == {k:comb(4,k)**2 for k in range(5)}
    N = sum(10**(4-sum(v[:4])) for v in patterns)
    assert N == 29761
    lam = F(5921,N)
    for slot in range(8):
        assert F(sum(v[slot]*10**(4-sum(v[:4])) for v in patterns),N) == lam
    for a,b in combinations(range(8),2):
        assert any(v[a] != v[b] for v in patterns)

    norm_entropy = [(1-lam, 2), (1, F(29761,20000)), (4*lam,F(5,4)),
                    (5*lam,4*lam), (5*(1-lam),1-lam)]
    l,u = linear_bounds(norm_entropy)
    assert l > F(1,100)
    rate = [(lam,2),(-lam,4*lam),(-(1-lam),1-lam)]
    rate_l,rate_u = linear_bounds(rate+[(F(-13,25),2)])
    assert rate_l > 0 and 5**50 < 2**117
    excess_l,excess_u = linear_bounds(norm_entropy+[(-a/25,x) for a,x in rate])
    assert excess_l > 0
    return dict(templates=len(patterns), lam=str(lam), entropyMargin=(float(l),float(u)),
                sliceRateMargin=(float(rate_l),float(rate_u)),
                exponentAboveFiveAndOneTwentyFifth=(float(excess_l),float(excess_u)))


def vector_sum(words):
    return tuple(map(sum,zip(*words)))


def l2(counter):
    return sum(x*x for x in counter.values())


def cubic_fixture():
    base = 17
    js = tuple(range(12,18))
    X = [1+base**j for j in js]
    pitches = [x**3-1 for x in X]
    offset = -1-sum(pitches)
    generators = [2+sum(pitches)]+pitches
    codes = {}
    for i,x in enumerate(X):
        v = (1,)+tuple(int(j==i) for j in range(len(X)))
        codes[x] = v
        codes[-x] = tuple(1-bit for bit in v)
    for x,v in codes.items():
        assert x**3 == offset+sum(s*a for s,a in zip(generators,v))
    r2 = Counter(a**3+b**3 for a,b in product(codes,repeat=2))
    r2c = Counter(vector_sum((codes[a],codes[b])) for a,b in product(codes,repeat=2))
    assert r2[0] == len(codes) and max(r2[s] for s in r2 if s) == 2
    assert r2c[tuple([1]*len(generators))] == len(codes)

    # Independently ledger actual 4-fold score and vector sums, including
    # both directions of the no-carry/affine hypothesis.
    phys = Counter()
    vec = Counter()
    score_to_vector = {}
    vector_to_score = {}
    for w in product(codes,repeat=4):
        s = sum(x**3 for x in w)
        v = vector_sum(tuple(codes[x] for x in w))
        assert score_to_vector.setdefault(s,v) == v
        assert vector_to_score.setdefault(v,s) == s
        phys[s] += 1
        vec[v] += 1
    assert l2(phys) == l2(vec)
    def get_binary_energy(pair):
        m = Counter()
        for (a,k),(b,l) in product(pair.items(),repeat=2):
            m[a+b] += k*l
        return l2(m)
    assert get_binary_energy(r2) == l2(phys)
    noncentral = {s:w for s,w in r2.items() if s}
    raw_e2 = get_binary_energy(dict.fromkeys(noncentral,1))
    assert raw_e2**4 <= len(noncentral)**11
    assert get_binary_energy(noncentral) <= 2**4*raw_e2
    return dict(trueCubicRoots=len(codes), integerQuartets=len(codes)**4,
                actualE8=l2(phys), binaryCenter=r2[0], maxOtherPair=max(noncentral.values()),
                ordinaryTernaryEnergy=raw_e2)


def slice_fixture():
    d,k = 11,2
    U = [tuple(int(i in j) for i in range(d)) for j in combinations(range(d),k)]
    buckets = defaultdict(list)
    for a,b in combinations(U,2):
        buckets[vector_sum((a,b))].append((a,b))
    largest = 0
    for s,stock in buckets.items():
        assert sum(bit==1 for bit in s) <= 2*k
        assert 2*len(stock) == len({v for p in stock for v in p})
        largest = max(largest,len(stock))
        assert len(stock) <= 2**(2*k)
    rnd = Random(271828)
    kept = [v for v in U if rnd.randrange(2**k) == 0]
    assert 5 < len(kept) < len(U)
    v2 = Counter(vector_sum((a,b)) for a,b in product(kept,repeat=2))
    def code(v):
        return sum(x*5**i for i,x in enumerate(v))
    i2 = Counter(code(a)+code(b) for a,b in product(kept,repeat=2))
    assert Counter({code(v):w for v,w in v2.items()}) == i2
    q1, q2 = Counter(), Counter()
    for (a,x),(b,y) in product(v2.items(),repeat=2):
        v = vector_sum((a,b))
        q1[v] += x*y
    for (a,x),(b,y) in product(i2.items(),repeat=2):
        q2[a+b] += x*y
    assert Counter({code(v):w for v,w in q1.items()}) == q2
    assert l2(q1) == l2(q2)
    return dict(sliceWords=len(U), offDiagonalBinaryMatchings=len(buckets),
                maxMatching=largest, selectedGenuineIntegerWords=len(kept), exactE8=l2(q2))


if __name__ == "__main__":
    print("certified", certify_constants())
    print("cubic", cubic_fixture())
    print("Boolean slice", slice_fixture())
