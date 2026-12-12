"""Exact finite checks; neither an asymptotic argument nor a supply theorem."""
from collections import Counter, defaultdict
from itertools import product
from math import sin, pi, prod
from fractions import Fraction as Q


def det(a):
    a = [list(map(Q, row)) for row in a]
    n = len(a)
    d = Q(1)
    for i in range(n):
        j = next((j for j in range(i, n) if a[j][i]), None)
        if j is None:
            return 0
        if i != j:
            a[i], a[j] = a[j], a[i]
            d = -d
        pivot = a[i][i]
        d *= pivot
        for j in range(i + 1, n):
            t = a[j][i] / pivot
            for k in range(i, n):
                a[j][k] -= t*a[i][k]
    assert d.denominator == 1
    return d.numerator


def row_minors():
    ys = [x**3+2*x for x in range(1, 14)]
    v = [x-ys[0] for x in ys[1:]]
    mods = [(5, 25), (7, 21), (11, 5), (13, 169)]
    rows = [v]
    for p, a in mods:
        q = p**3
        r = [(a*x+q//2) % q - q//2 for x in v]
        assert all((u-a*x) % q == 0 for u, x in zip(r, v))
        rows.append(r)
    from itertools import combinations
    nonzero = 0
    for cols in combinations(range(len(v)), len(rows)):
        d = det([[row[i] for i in cols] for row in rows])
        assert d % prod(p**3 for p, _ in mods) == 0
        nonzero += (d != 0)
    assert nonzero > 0
    print("row minors full product, including nonunits:", nonzero)


def owner_checks(scores, p):
    n = len(scores)
    pairs = Counter(a+b for a,b in product(scores, repeat=2))
    diffs = Counter(a-b for a,b in product(scores, repeat=2))
    r3 = Counter(sum(t) for t in product(scores, repeat=3))
    groups = defaultdict(list)
    for t in product(scores, repeat=4):
        groups[sum(t)].append(t)
    r4 = {z:len(g) for z,g in groups.items()}
    T = sum(r*r for r in r4.values())
    T4 = sum(t*t for t in pairs.values())
    E = max(Counter(s%p for s in scores).values())
    residue_pairs = sum(t*t for t in Counter(s%p for s in scores).values())
    assert residue_pairs <= n*E
    # Check the single-direction Fourier energy bound (6) by orthogonality.
    R = {}
    for a in range(2,p):
        triples = Counter((u+v+w, (v+a*w)%p)
                          for u,v,w in product(scores,repeat=3))
        assert sum(t*t for t in triples.values()) <= n*E*T4
        R[a] = Counter()
        for (z, _), t in triples.items():
            R[a][z] = max(R[a][z], t)
    winners = {}
    shifts = Counter()
    tc = Counter()
    repeated = 0
    maxpair = max(pairs.values())
    for z, entries in groups.items():
        best = None
        # Force the direction itself to move; maximizing over all rows can
        # tie at a single direction (notably for cubes mod 7).
        chosen = 2 + z % (p-2)
        for a,b in product(range(p), repeat=2):
            c = Counter((v+a*w+b*s)%p for u,v,w,s in entries)
            count, t = max((count,t) for t,count in c.items())
            if len({0,1,a,b}) < 4:
                assert count <= n*E*maxpair
                repeated += 1
                continue
            assert count <= sum(R[a][z-s] for s in scores)
            if a != chosen:
                continue
            candidate = count,a,b,t
            best = max(best, candidate) if best else candidate
        count,a,b,t = best
        winners[z] = (a,b,t)
        shifts[a] += r4[z]*count
        tc[a] += r4[z]**2
    for a in shifts:
        assert shifts[a]**2 <= tc[a]*n**3*E*T4
    assert len(shifts) >= 2
    # Expand the actual three-root common-neighbour paths of (5).
    P = [0,0,0]
    for u,v,w in product(scores,repeat=3):
        good = []
        for s in scores:
            z = u+v+w+s
            a,b,t = winners[z]
            if (v+a*w+b*s-t)%p == 0:
                good.append((z,a))
        for (z,a),(zz,aa) in product(good,repeat=2):
            k = 0 if z==zz else (1 if a==aa else 2)
            P[k] += r4[z]*r4[zz]
    Ldiff = max(t for d,t in diffs.items() if d)
    assert sum(P)*n**3 >= sum(shifts.values())**2
    assert P[0] <= 3*sum(t**3 for t in r4.values())
    assert P[1] <= Ldiff*max(r3.values())*sum(
        sum(r4[z] for z in r4 if winners[z][0]==a)**2 for a in shifts)
    assert P[2] <= Ldiff*E*maxpair*n**8
    # The original weighted difference autocorrelation and direct arc transfer.
    C = Counter()
    for u,tu in pairs.items():
        for v,tv in pairs.items():
            C[u-v] += tu*tv
    assert sum(t*t for t in C.values()) == T
    q = p**3
    J = 9
    def K(j):
        j %= q
        return 1.0 if not j else (sin(pi*J*j/q)/(J*sin(pi*j/q)))**2
    for slope in (p*p, p, 1):
        # On each full tuple use the same four-slot row on the two shores,
        # with an arbitrary offset; absolute moments for this test are exact.
        joint = Counter((z,(slope*(v+2*w+3*s))%q)
                        for z,ts in groups.items() for u,v,w,s in ts)
        fibers = defaultdict(list)
        for (z,t),num in joint.items():
            fibers[z].append((t,num))
        lhs = sum(K(t-tt-2)*num*num2 for points in fibers.values()
                  for (t,num),(tt,num2) in product(points,repeat=2))/T
        rhs = sum(K(slope*d)*val*val for d,val in C.items())/T
        assert lhs**4 <= rhs+1e-10
    # Translating by a constant coefficient times z, then dividing by p^2.
    for z,ts in groups.items():
        a,b,t = winners[z]
        for inp in ts:
            r = sum(ci*si for ci,si in zip((7,7+p*p,7+a*p*p,7+b*p*p), inp))
            assert ((r-(7*z+p*p*t))%q == 0) == (
                (inp[1]+a*inp[2]+b*inp[3]-t)%p == 0)
    print("owner check n,p,T8,prescribed-direction total,directions,repeated,both path types:",
          n,p,T,sum(shifts.values()),len(shifts),repeated,P)
    assert min(P)>0


row_minors()
owner_checks([x**3 for x in range(1,13)], 7)
owner_checks([x**3+2*x for x in range(1,13)], 7)
owner_checks([x**3-5*x*x+3*x+1 for x in range(1,11)], 5)
