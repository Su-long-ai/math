"""Exact finite controls. No numerical extrapolation of the entropy lemma."""
from collections import Counter
from fractions import Fraction
from itertools import product
from math import factorial, prod


def grid():
    # Four base-4 digits: three blocks with four (two + and two -)
    # choices in each, and a common filler. Include true repeated *raw*
    # values and nonconstant rounding errors outside the selected slice.
    tab = ((0, 1, 3, 2), (0, 8, 4, 12), (0, 48, 16, 32), (0, 17, 64, 128))
    def raw(z):
        return sum(a[i] for a, i in zip(tab, z))
    def x(z):
        y = raw(z) + Fraction(sum(z), 20)
        return y.__floor__() + int((sum(z)+z[0]*z[2]) % 5 == 0)

    words = list(product(range(4), repeat=4))
    assert len({raw(z) for z in words}) < len(words)
    assert {x(z)-raw(z) for z in words} == {0, 1}
    # Choose true representatives first, then condition on the carry.
    reps = {}
    for z in words:
        reps.setdefault(x(z), z)
    U = {z for z in reps.values() if x(z) == raw(z)}
    assert len(U) == len({x(z) for z in U}) and len(U) > 100
    options = list(product(range(4), repeat=2))
    # Select a collection of actual t=2 grids. Four choices may repeat;
    # the total steps must not vanish for the tested product fibres.
    corners = Counter()
    steps = set()
    grids = 0
    for filler in range(4):
        for a, b, c in product(options, repeat=3):
            # Each block has two plus and two minus rows.
            Z = [(i, j, j, j) if (i+j) % 2 else (i, i, i, j)
                 for i, j in (a, b, c)]
            if not all(z+(filler,) in U for z in product(*Z)):
                continue
            h = tuple(T[p]+T[q]-T[r]-T[s]
                      for T, (p, q, r, s) in zip(tab, Z))
            if 0 in h:
                continue
            moments = [0]*4
            # Literal alternating sums for all 2^3 index choices.
            for signs in product((0, 1), repeat=3):
                sg = (-1)**sum(signs)
                for rows in product((0, 1), repeat=3):
                    z = tuple(block[row+2*neg] for block, row, neg
                              in zip(Z, rows, signs)) + (filler,)
                    assert z in U
                    for k in range(4):
                        moments[k] += sg*x(z)**k
            assert moments == [0, 0, 0, factorial(3)*prod(h)]
            if h not in steps:
                corners[moments[-1]] += 1
                steps.add(h)
            grids += 1
    assert grids >= len(steps) > len(corners) > 1
    print('PASS genuine 3-colour signed grids; true words, grids, tuples, products:',
          len(U), grids, len(steps), len(corners))


def shannon_controls():
    # Exact overlap, mixture extraction and contraction, not a float entropy check.
    def dist(W):
        C = Counter(W)
        return {i: Fraction(c, len(W)) for i, c in C.items()}
    def tv(P, s):
        return 1-sum(min(v, P.get(i+s, 0)) for i, v in P.items())
    def add(P, Q):
        R = Counter()
        for i, a in P.items():
            for j, b in Q.items():
                R[i+j] += a*b
        return R
    mu = dist([0, 0, 2, 4, 4, 7, 7, 9])
    v = 2
    tau = {i: min(w, mu.get(i+v, 0)) for i, w in mu.items()}
    assert 0 < sum(tau.values()) == 1-tv(mu, v) < 1
    assert all((tau.get(i-v, 0)+tau.get(i, 0))/2 <= mu.get(i, 0)
               for i in range(-3, 13))
    V = mu
    for _ in range(23):
        W = add(V, mu)
        assert tv(W, 3*v) <= tv(V, 3*v)
        V = W
    assert tv(V, 3*v) < tv(mu, 3*v)
    # Arbitrary-radix padding is a mere extension of the alphabet, not of U.
    for T in (3, 5, 11, 67, 233):
        k = (T-1).bit_length()
        zz = [sum((1 << i)*b for i, b in enumerate(u))
              for u in product((0, 1), repeat=k)]
        assert T <= len(zz) < 2*T and sorted(z for z in zz if z<T) == list(range(T))
    print('PASS overlap and smoothing, radix padding')


def endpoint():
    for N in (8, 16, 32):
        X = [1+sum(b << i for i, b in enumerate(z))
             for z in product((0, 1), repeat=N.bit_length()-1)]
        assert sorted(X) == list(range(1, N+1))
        C = Counter({0: 1})
        for _ in range(4):
            W = Counter()
            for s, v in C.items():
                for x in X:
                    W[s+x**3] += v
            C = W
        T = sum(v*v for v in C.values())
        assert T*len(C) >= N**8 and len(C) <= 4*N**3
        print('PASS true interval', N, 'T8', T, 'support', len(C))


if __name__ == "__main__":
    grid()
    shannon_controls()
    endpoint()
