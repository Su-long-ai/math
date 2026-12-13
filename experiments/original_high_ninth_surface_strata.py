"""Exact finite calibrations for the signed ninth transfer; not an asymptotic proof."""
from collections import Counter
from itertools import product, combinations, combinations_with_replacement


def classes():
    levels = ((3, 1), (3, 2), (3, 3), (3, 4), (6, 1), (6, 2), (9, 1), (9, 2))
    counts = Counter()
    for stock in combinations_with_replacement(levels, 4):
        movable = [d*b//3 for d, b in stock]
        for D in range(max(movable), 10):
            v = tuple(sorted(D-a for a in movable))
            if sum(v) > D or not any(d == 9 for d, b in stock):
                continue
            n = stock.count((9, 2))
            counts[D, n] += 1
            assert 3 <= D <= 8
            if D == 5:
                assert v == (1, 1, 1, 2) and stock.count((9, 1)) == 1
            if D == 6:
                assert 1 <= n <= 4
                if n == 1:
                    assert v == (0, 2, 2, 2)
                if n == 2:
                    assert v[2:] in ((2, 2), (2, 3), (2, 4), (3, 3))
            if D == 7:
                assert n in (3, 4)
            if D == 8:
                assert n == 4 and v == (2, 2, 2, 2)
    assert {n for D, n in counts if D == 6} == {1, 2, 3, 4}
    print("Class footprints:", dict(sorted(counts.items())))


def rank(rows, p):
    pivots = {}
    for row in rows:
        v = [x % p for x in row]
        for i in range(len(v)):
            if v[i] == 0:
                continue
            if i not in pivots:
                z = pow(v[i], -1, p)
                pivots[i] = [(x*z) % p for x in v]
                break
            v = [(x-v[i]*y) % p for x, y in zip(v, pivots[i])]
    return len(pivots)


def grids():
    # Quartic roots in a finite field, omitting full three-root score fibres,
    # exactly the property needed from no rational finite branch.
    seen, bad8 = 0, 0
    for p in (11, 13, 17, 19, 31):
        for k in range(1, p):
            def g(x):
                return (x**3+k*x) % p
            pairs = [(a,b) for a,b in combinations(range(p),2) if g(a) == g(b)]
            for (a,b),(c,d) in combinations(pairs,2):
                if g(a) == g(c):
                    continue
                A = (a,b,c,d)
                B = A
                H = (g(a)+g(c)) % p
                good = [(x,y) for x in A for y in B if (g(x)+g(y)-H) % p]
                assert len(good) == 8
                assert rank([(1,x,y,x*x,x*y,y*y) for x,y in good],p) == 6
                # Cubic interpolation on those eight cells alone would fail.
                assert rank([(1,x,y,x*x,x*y,y*y,x**3,x*x*y,x*y*y,y**3)
                             for x,y in good],p) < 10
                bad8 += 1
                C = tuple(sorted(set(B) | set(sorted(set(range(p))-set(B))[:2])))
                for H in (0, g(a)+g(c), g(b)+g(d)+1):
                    good = [(x,y) for x in A for y in C if (g(x)+g(y)-H) % p]
                    assert rank([(1,x,y,x*x,x*y,y*y) for x,y in good],p) == 6
                    seen += 1
    assert bad8 > 50 and seen == 3*bad8
    print("Branch grids: two-block", bad8, "mixed", seen)


def fermat():
    visited, tested = 0, 0
    for p in (7, 13, 19, 31, 37, 43, 61):
        omega = next(x for x in range(2,p) if x**3 % p == 1)
        roots = [x for x in range(p) if (x**3+1) % p == 0]
        assert len(roots) == 3
        # A nonzero q(1,r)^2=r^2 does not arise from a rank-one
        # binary quadratic in these characteristics.
        for u,v,w in product(range(p),repeat=3):
            if not all(((u+v*r+w*r*r)**2-r*r) % p == 0 for r in roots):
                continue
            assert (v*v-4*u*w) % p != 0
            tested += 1
        for x,z in product(range(p), repeat=2):
            if (x**3+z**3+1) % p or not z:
                continue
            def readings(X,Z,W):
                q = X*X*pow(Z*W,-1,p) % p
                r = X*(Z**3-W**3)*pow(Z*Z*W*W,-1,p) % p
                assert (r*r-q*(q**3-4)) % p == 0
                return q,r
            assert readings(x,z,1) == readings(x,omega*z,omega**2)
            visited += 1
    assert visited and tested == 8*7
    print("Fermat quotient points", visited, "sign ranks", tested)


def actual(A, signs, k):
    score = lambda x: x**3+k*x
    data = Counter()
    by = [Counter() for _ in range(4)]
    W = 0
    signed = [tuple(s*x for x in A) for s in signs]
    for word in product(*signed):
        H = sum(map(score,word))
        data[H] += 1
        for i, x in enumerate(word):
            by[i][H, x] += 1
    T = sum(v*v for v in data.values())
    assert all(sum(data[H]*v for (H, x),v in c.items()) == T for c in by)
    for word in product(*signed):
        if len(set(map(abs,word))) < 4:
            continue
        H = sum(map(score,word))
        for i,j in combinations(range(4),2):
            z,w = (x for a,x in enumerate(word) if a not in (i,j))
            C = H-score(word[i])-score(word[j])
            assert C == (z+w)*(z*z-z*w+w*w+k) != 0
        W += data[H]
    print("Signed ledger", signs, len(A), k, "T", T, "proper weight", W)
    return T


if __name__ == "__main__":
    classes()
    grids()
    fermat()
    A = tuple(range(1,15))
    T = actual(A,(1,1,1,1),0)
    assert T == 1000514 and T >= len(A)**5
    assert actual(A,(1,-1,1,-1),0) == T
    assert actual([14*x for x in A],(1,1,-1,1),0) == T
    actual(tuple(range(4,14)),(1,-1,1,1),-7)
    print("PASS exact class, grid, Fermat and signed true-word calibrations")
