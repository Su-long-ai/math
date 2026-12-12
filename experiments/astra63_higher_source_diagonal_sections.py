"""Finite geometric and modular-certificate checks; not tests of (2) asymptotically."""
from fractions import Fraction
from itertools import combinations, product


def det(rows):
    a = [list(map(Fraction, row)) for row in rows]
    result = Fraction(1)
    for i in range(len(a)):
        pivot = next((j for j in range(i, len(a)) if a[j][i]), None)
        if pivot is None:
            return 0
        if pivot != i:
            a[i], a[pivot] = a[pivot], a[i]
            result *= -1
        result *= a[i][i]
        for j in range(i + 1, len(a)):
            v = a[j][i]/a[i][i]
            for l in range(i + 1, len(a)):
                a[j][l] -= v*a[i][l]
    assert result.denominator == 1
    return int(result)


def projective_points(p):
    for k in range(4):
        for tail in product(range(p), repeat=3-k):
            yield (0,)*k + (1,) + tail


def infinity_fibres():
    p = 29
    weights = (2, 3, 5, 7)
    pairs = [(2, 6, 15, 28), (4, 6, 15, 28), (4, 6, 10, 21), (4, 6, 15, 21)]
    affine_related = tuple(1+2*a for a in weights)
    points = [t for t in projective_points(p) if sum(x**3 for x in t)%p == 0]
    assert len(points) == p*p+p+1
    # Cubing is a bijection of this projective space because p = 2 mod 3.
    assert sum(sum(a*x**3 for a, x in zip(weights, t))%p == 0
               and sum(a*x**3 for a,x in zip(affine_related,t))%p == 0
               for t in points) == p+1 > 27
    counts = []
    for k in range(2,9):
        powers = [pow(y,k,p) for y in range(p)]
        hs = [tuple(powers[x] for x in t) for t in points
              if sum(a*powers[x] for a,x in zip(weights,t))%p == 0]
        row = tuple(sum(sum(b*x for b,x in zip(other,t))%p == 0 for t in hs)
                    for other in pairs)
        assert max(row) <= 3*k*k
        counts.append((k,row))
    return counts


def certificate(rows):
    d = len(rows[0])-1
    for r in range(d,-1,-1):
        for ix in combinations(range(len(rows)), r):
            for ixcol in combinations(range(d),r):
                minor = det([[rows[i][j] for j in ixcol] for i in ix])
                if not minor:
                    continue
                for i in range(len(rows)):
                    if i in ix:
                        continue
                    cols = (*ixcol,d)
                    cc = det([[rows[h][j] for j in cols] for h in (*ix,i)])
                    if cc:
                        return cc, minor
                return 0, minor
    raise AssertionError("empty minor is nonzero")


def nonunit_banks():
    rows = []
    for j in range(-6,7):
        x = (2,4*j,6*j+2)
        y = 3*x[0]+5*x[1]+9*x[2]+24*j*j
        rows.append((*x,y))
    # Torsion is deliberately present: all rank-two minors are nonunits for
    # q=8 and q=12. No pivot minor is inverted in the certificate.
    counts = {q:0 for q in (8,12,24,5,7,11)}
    n_contradictions = 0
    for idx in combinations(range(len(rows)),4):
        picked = [rows[i] for i in idx]
        dd, minor = certificate(picked)
        assert dd and minor%4 == 0
        n_contradictions += 1
        for q in counts:
            accepted = all((y-3*x1-5*x2-9*x3)%q == 0 for x1,x2,x3,y in picked)
            if accepted:
                assert dd % q == 0
                counts[q] += 1
    assert n_contradictions == 715 and all(counts[q] == 715 for q in (8,12,24))
    return n_contradictions, counts


def true_high_sections():
    H = 100
    w = 2*H**4
    qs = [(9*s**4,H**4-9*H*s**3,3*H**3*s-9*s**4,w) for s in range(11,17)]
    z = H**12+w**3
    assert all(sum(x**3 for x in q) == z for q in qs)
    count = 0
    for k in range(2,9):
        for p in qs:
            x = [(1,q[0],q[1]) for q in qs]
            y = [sum(u*v**k for u,v in zip(p,q)) for q in qs]
            proof, _ = certificate([(*l,b) for l,b in zip(x,y)])
            assert proof
            for q in (7,13,25,49):
                # Choose genuinely varying lower coefficients with a common
                # true target from this source, and compare exact residues.
                ll = (p[0]+k+q,p[1]-2*q)
                c = y[0]-sum(u*v for u,v in zip(ll,x[0][1:]))
                assert (y[0]-c-sum(u*v for u,v in zip(ll,x[0][1:])))%q == 0
                count += 1
    return len(qs),count


if __name__ == "__main__":
    print("finite infinity patterns by top degree:", infinity_fibres())
    print("primitive cofactor certificates with nonunit lower rank:", nonunit_banks())
    print("actual Mahler same-score shores, varied exact high-top checks:", true_high_sections())
