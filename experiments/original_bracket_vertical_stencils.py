"""True finite checks for bracket stencils, tilted lists and row collisions."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from math import comb, prod


def diff(P):
    return [b-a for a, b in zip(P, P[1:])]


def order(P, k):
    for _ in range(k):
        P = diff(P)
    return P


def chart(u, v):
    # Negative fractions, two nested floors and a genuine degree-four tail.
    p = ((2*u-v)**2+5*u-11*v-23)//3
    r = (5*p*p+u*p-v-50003)//2
    return u+128*v+128**2*r


def grid():
    U0, V0, L, period = 128, 89, 96, 6
    points = set(product(range(U0), range(V0)))
    assert len({chart(*a) for a in points}) == len(points)
    U = {(u, v) for u, v in points if (u*u+2*v) % 5 in (0, 1, 3)}
    total = losses = large_q = probes = 0
    targets = defaultdict(set)
    # Deliberately include nonprimitive directions, an axis, and padded tails.
    for h in ((0, 1), (1, 0), (1, 1), (2, 0), (1, 2), (2, 2)):
        def move(a, t):
            return a[0]+t*h[0], a[1]+t*h[1]
        covered, marked = set(), 0
        chains = [a for a in points if move(a, -1) not in points]
        assert len(chains) <= h[0]*V0+h[1]*U0
        for a in chains:
            r = 0
            while move(a, r) in points:
                for rem in range(period):
                    W = [move(a, r+z) for z in range(rem, L, period)]
                    assert not covered.intersection(W)
                    covered.update(W)
                    X = [chart(*v) for v in W]
                    assert not any(order(X, 5))
                    assert not any(order([x**3 for x in X], 13))
                    E = [i for i, v in enumerate(W) if v in U]
                    total += len(E)
                    losses += 1 if E else 0
                    marked += len(W)
                    for i, j in zip(E, E[1:]):
                        q = j-i
                        if q == 1:
                            continue
                        large_q += 1
                        assert move(W[i], period*q) == W[j]
                        assert all((y-x) % (period*q) == 0 for x, y in zip(W[i], W[j]))
                        targets[W[i]].add(W[j])
                        # Exact multinomial interpolation, no numeric rounding.
                        if probes < 100:
                            for k in (1, 2, 3):
                                R = [x**k for x in X]
                                assert sum(comb(j, d)*order(R, d)[0]
                                           for d in range(4*k+1)) == R[j]
                            probes += 1
                r += L
        assert points <= covered and len(covered) == marked
        assert marked <= len(points)+L*len(chains)
    assert total == len(U)*6 and 0 < losses < total
    assert large_q > 200 and probes == 100 and max(map(len, targets.values())) > 1
    print('PASS nested true APs, occupied, long-gap examples, common source targets',
          total, large_q, max(map(len, targets.values())))


def centered(P, K):
    # Rebase the actual floor at each subprogression. This control includes
    # a nonzero residual at each leading step, not just exact congruences.
    return [sum(a*comb(k, j)*P**(k-j)*K**j for k, a in enumerate(POLY) if k >= j)
            for j in range(len(POLY))]


POLY = [F(-5, 3), F(10**19+99, 101), F(10**13, 31)+F(1, 10**11)]


def rebase_and_cross():
    step, S, hits, errors = 31, 400, 0, 0
    for start in (0, 1, 20, 1357, 3254892139):
        a, b, c = centered(start, step)
        C = round(c)
        assert 0 < abs(c-C)*S*S <= 1
        # The linear term includes the recentered quadratic cross term.
        if start:
            assert b != POLY[1]*step
        for start2 in (0, 4, 11):
            t = min(range(1, 21), key=lambda v: abs(v*b-round(v*b)))
            B = round(b*t)
            D = (a+b*start2).__floor__()
            blocks = []
            for z in range(0, min(12, (S-start2)//t)):
                w = start2+t*z
                u = start+step*w
                actual = sum(x*u**k for k, x in enumerate(POLY))
                assert actual == a+b*w+c*w*w
                J = C*w*w+B*z+D
                R = (c-C)*w*w+(b*t-B)*z+(a+b*start2-D)
                assert abs(R) <= 4
                assert actual.__floor__() == J+R.__floor__()
                blocks.append(R.__floor__())
                hits += 1
                errors += R.__floor__() != 0
            assert sum(x != y for x, y in zip(blocks, blocks[1:])) <= 18
    assert errors > 0
    print('PASS nonzero top errors and exact rebase/crossings', hits, errors)


def shifted_q():
    # Genuine cubic lists generated using face differences in an interval.
    # j-th differences of z^j have label j!*product h_i.
    A = {}
    for j in (1, 2, 3):
        values = set()
        for hs in product(range(1, 13), repeat=j):
            e = sum((-1)**(j-sum(mask))*sum(a*b for a, b in zip(hs, mask))**j
                    for mask in product((0, 1), repeat=j))
            assert e == prod(range(1, j+1))*prod(hs)
            values.add(e)
        A[j] = values
    coeff = (0, 3*91**2*7, 3*91*7**2, 7**3)
    for q in (2, 3, 5):
        positions = set(range(1, 25))
        shifts = {}
        for j in (1, 2, 3):
            shifts[j] = Counter(a-t*q**j for a in A[j] for t in positions).most_common(1)[0][0]
            positions = {t for t in positions if t*q**j+shifts[j] in A[j]}
        assert positions
        for t in positions:
            assert sum(coeff[j]*(q**j*t+shifts[j]) for j in (1, 2, 3)) == (
                t*((91+7*q)**3-91**3)+sum(coeff[j]*shifts[j] for j in (1, 2, 3)))
        print('PASS true short secant coefficient shifts', q, len(positions))


def tame_example():
    # Exact, nonpolynomial floor arising from a reciprocal.
    T, L = 7000000, 104
    runs = []
    for u in range(0, L+1):
        poly = T**3-T*T*u+T*u**2-u**3
        target = T**4//(T+u)
        assert target == poly+u**4//(T+u)
        runs.append(target-poly)
    assert runs == sorted(runs) and len(set(runs)) > 2
    print('PASS true rational-curve remainder levels', len(set(runs)))


def rows():
    # Compare positive lower rows and the zero-lower signed set on true tuples.
    X = tuple(range(1, 15))
    R = Counter((sum(xs), sum(x*x for x in xs), sum(x**3 for x in xs))
                for xs in product(X, repeat=4))
    B = defaultdict(dict)
    S = Counter()
    for (s, t, v), k in R.items():
        B[s, t][v] = k
        S[v] += k
    vertical = {v-w for row in B.values() for v in row for w in row}
    c_full = sum(x*x for x in R.values())
    c_lower = sum(sum(row.values())**2 for row in B.values())
    d = max(map(len, B.values()))
    assert c_lower <= d*c_full <= len(vertical)*c_full
    assert 1 < d < len(vertical)
    t8 = sum(x*x for x in S.values())
    assert t8 == 1000514 and t8*4 >= len(X)**5
    print('PASS true rows full/low, largest positive, signed union, fifth T8',
          c_full, c_lower, d, len(vertical), t8)


if __name__ == '__main__':
    grid()
    rebase_and_cross()
    shifted_q()
    tame_example()
    rows()
