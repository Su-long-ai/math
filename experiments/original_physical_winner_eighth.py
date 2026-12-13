"""Exact arithmetic checks for the original four-slot displacement eighth norm.

No empirical constant is used to certify an asymptotic inequality.  The
dyadic proof gives an explicit elementary constant at p=5; the tests check
the sharper representation identities and both exact weak/strong budgets.
"""
from collections import Counter
from itertools import combinations
from math import isqrt


def conv(r, s):
    out = Counter()
    for i, x in r.items():
        for j, y in s.items():
            out[i + j] += x * y
    return +out


def moments(X):
    r = Counter(X)
    rm = Counter(-x for x in X)
    c2 = conv(r, rm)
    c3 = conv(c2, rm)
    c4 = conv(c3, r)
    norm = lambda a: sum(v * v for v in a.values())
    return c3, c4, norm(c2), norm(c3), norm(c4)


def strong(labels):
    # Every signed coefficient is real here. No positivity clipping.
    def square(d):
        out = Counter()
        for i, x in d.items():
            for j, y in d.items():
                out[i + j] += x * y
        return {i: x for i, x in out.items() if x}
    return sum(x * x for x in square(square(labels)).values())


def check(A, f, exhaustive=False):
    X = tuple(map(f, A))
    n = len(X)
    c3, c4, t4, t6, t = moments(X)
    assert t6**2 <= t4 * t and t <= n**4 * t4
    comb = Counter()
    signed = Counter()
    supp = 0
    exact = 0
    row_sq = 0
    for s, count in c3.items():
        coeffs = [c4[s+y] for y in X]
        exact += count * sum(coeffs)
        row_sq += sum(v * v for v in coeffs)
        for j, v in enumerate(coeffs):
            d = s + X[j]
            comb[d] += count * v
            signed[d] += ((3 * s + j + 1) % 3 - 1) * count * v
        supp += isqrt(count**2 * sum(v*v for v in coeffs))
    assert comb == Counter({d:v*v for d,v in c4.items()})
    # r vanishes outside c3. The identity over *all integers* s
    # includes a nonnegative tail of V_s^2 from those zero-weight s.
    tail = sum(v*v for d, v in c4.items() for y in X if d-y not in c3)
    assert exact == t and row_sq + tail == n*t and supp**2 <= n*t6*t
    assert all(abs(v) <= comb[d] for d, v in signed.items())
    J = sum(v * v for v in comb.values())
    assert J <= t4**2 * t
    if not exhaustive:
        print("exact budgets n=%d T4=%d T6=%d T8=%d C4-4=%d" % (n,t4,t6,t,J))
        return
    p = 5
    # Rational K is ktop/kbot, computed on all subsets of ROOT INDICES.
    ktop, kbot = 1, 1
    for size in range(1,n+1):
        for sub in combinations(X,size):
            val = moments(sub)[-1]
            if val * kbot > ktop * size**p:
                ktop, kbot = val, size**p
    assert ktop * n**p >= kbot * t
    E = strong(comb)
    assert 0 <= strong(signed) <= E <= t**6 * J
    # At p=5 both geometric tails of the raw dyadic interpolation
    # are <= 2/(1-2^-1/4), so 32 suffices in the eighth root.
    assert E * kbot <= 32**8 * ktop * (n*t6)**3 * t**5
    # Here d is a genuine signed four-slot reading. A deep D-grid
    # counts exactly. D=1 intentionally folds the entire ledger.
    diam = max(X)-min(X)
    D = 16*diam + 1
    r4w = conv(conv(comb,comb),conv(comb,comb))
    assert max(r4w)-min(r4w) == 16*diam < D
    assert sum(v*v for v in r4w.values()) == E
    assert sum(r4w.values())**2 == t**8
    print("true H^8 n=%d T=%d eighth=%d K=%d/%d" % (n,t,E,ktop,kbot))


if __name__ == "__main__":
    for A,f in (
        (range(1,7),lambda x:x**3),
        (range(-3,4),lambda x:x**3-x),
        ((1,2,4,7,8),lambda x:2*x**3-5*x*x-4*x+11),
        ((-6,-4,-1,2,4,7),lambda x:x**3+3*x),
    ):
        check(A,f,True)
    for n in (8,14,22,34):
        # Positive fifth-scale dilate: T8 unchanged by x -> nx.
        X = range(1,n+1)
        assert moments([x**3 for x in X])[2:] == moments([(n*x)**3 for x in X])[2:]
        check(X,lambda x:(n*x)**3)
    print("PASS physical eighth and true slot identities; no unrestricted estimate inferred")
