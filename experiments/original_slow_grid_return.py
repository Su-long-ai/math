"""Slow-grid relative returns: exact finite controls, not asymptotic tests."""

from collections import Counter
from fractions import Fraction
from itertools import product


def quantitative_chord_start_controls():
    """Finite readback controls for §80; not a test of asymptotic constants."""
    from fractions import Fraction

    controls = 0
    for roots in ((-7, -3, 1, 4, 9), (3, 6, 8, 11, 18, 25), (0, 2, 4, 6, 8)):
        def f(x):
            return 3*x**3-5*x*x+7*x+18

        n = len(roots)
        atoms = tuple((x, f(x)) for x in roots)
        folds = [Counter({(0, 0): 1})]
        for j in range(1, 17):
            result = Counter()
            for (u, v), freq in folds[-1].items():
                for x, y in atoms:
                    result[u+x, v+y] += freq
            assert sum(result.values()) == n**j
            folds.append(result)

        probabilities = [
            Fraction(sum(c*c for c in ftab.values()), n**(2*j))
            for j, ftab in enumerate(folds)
        ]
        for j in range(1, 16):
            assert probabilities[j+1] <= probabilities[j]
            assert probabilities[j]**2 <= probabilities[j-1]*probabilities[j+1]
            if 2*j <= 16:
                mass = Fraction(max(folds[2*j].values()), n**(2*j))
                assert mass <= probabilities[j]
            controls += 1
        for u in range(1, 5):
            # Additive energy of the *weighted* 2u positive-fold law.
            lhs = Fraction(sum(c*c for c in folds[4*u].values()), n**(8*u))
            rho = lhs / probabilities[u]
            assert 0 < rho <= 1
            assert lhs == probabilities[4*u]
            raw = Counter()
            for (x, _), count in folds[4*u].items():
                raw[x] += count
            assert sum(c*c for c in raw.values()) >= sum(c*c for c in folds[4*u].values())
            controls += 1

        G = {(x-y, f(x)-f(y)) for x,y in product(roots, repeat=2) if x>y}
        G2 = {(h+k, v+w) for (h,v),(k,w) in product(G, repeat=2)}
        Z4 = {v-w for (h,v),(k,w) in product(G2, repeat=2) if h==k}
        G3 = {(h+k, v+w) for (h,v),(k,w) in product(G2, G)}
        G3mG2 = {(h-k, v-w) for (h,v),(k,w) in product(G3, G2)}
        E5 = {(h-k, v-w) for (h,v),(k,w) in product(folds[5], repeat=2)}
        assert G3mG2 <= E5
        distinct_h = {h for h,_ in G}
        assert len(G3mG2) >= len(distinct_h)*len(Z4)
        controls += 2

        # At γ=b/4 and α=a/4 the Gaussian-integer arithmetic is exact:
        # Cauchy on *actual raw fold rows*, not the projected support
        # after discarding the vertical or the weights.
        unit = ((1,0), (0,1), (-1,0), (0,-1))
        for j, b in product((2,3), range(4)):
            rows = {}
            for word in product(range(n), repeat=j):
                h = sum(atoms[i][0] for i in word)
                v = sum(atoms[i][1] for i in word)
                r, s = unit[(b*v+sum(word)) % 4]
                ar, ai = rows.get(h,(0,0))
                rows[h] = ar+r, ai+s
            joint_energy = sum(r*r+s*s for r,s in rows.values())
            for a in range(4):
                zr, zi = 0,0
                for h,(r,s) in rows.items():
                    yr, yi = unit[a*h % 4]
                    zr += r*yr-s*yi
                    zi += r*yi+s*yr
                assert zr*zr+zi*zi <= len(rows)*joint_energy
                controls += 1

    # Check the manipulation of the abstract recurrence using exact
    # rationals; these are illustrative scale values, not fitted constants.
    for U in (32,128,512):
        E = U**4
        L = U*E
        C = 5
        theta = Fraction(C,C+1)
        d = Fraction(3*L)
        J = 0
        while theta**J*L > E:
            step = (C*E+C*d)/(C+1)
            assert step == theta*d + theta*E
            d = step
            J += 1
        assert d <= (3+C)*E
        controls += 1
    print(f"quantitative joint start: {controls} exact moment, support, and Cauchy checks")


def mixed_grid():
    checks = 0
    for X in ((0, 1, 5, 9, 13, 17), (-8, -5, -3, -1, 0, 4)):
        n = len(X)
        for q in (3, 7, 10):
            # Two independent integer bins for real rotations.
            rotations = ((5, 17, 9), (7, 11, 13))
            def R(x):
                return (x, x*x % q) + tuple(D*(u*x*x % v)//v for u,v,D in rotations)
            def f(x):
                return 5*x**3+3*x*x-4*x+2

            def label(w):
                r = tuple(map(sum, zip(*(R(x) for x in w)))) if w else (0,0,0,0)
                return r, sum(x*x for x in w), sum(f(x) for x in w)

            tuples = [list(product(X, repeat=i)) for i in range(4)]
            words = [[label(w) for w in z] for z in tuples]
            by_row = {}
            for r, y, z in words[-1]:
                by_row.setdefault(r,set()).add(y)
            for ys in by_row.values():
                for y1,y2 in product(ys,repeat=2):
                    dy=y1-y2
                    assert dy%q == 0
                    for u,v,D in rotations:
                        r=(u*dy)%v
                        assert min(r,v-r)*D <= 3*v
                    checks += 1

            # Mod-five doubling of the digit slabs is unnecessary in this
            # finite check. Test the recentered lifts and exact vertical.
            for x,y in product(X,repeat=2):
                d=x*x-y*y
                ri=tuple(a-b for a,b in zip(R(x),R(y)))
                assert (d-ri[1])%q==0
                for j,(u,v,D) in enumerate(rotations):
                    dz=(u*x*x)//v-(u*y*y)//v
                    assert abs(D*u*d-v*D*dz-v*ri[2+j])<v
                    possible={rr for rr in range(-D,D+1) for z in range(-2,3)
                              if abs(D*z+rr)<=1}
                    assert len(possible)<=9
                checks+=1

            for mode in range(3):
                def image(r):
                    if not mode:
                        return r
                    if mode==1:
                        return (r[0], r[1]%q)
                    return ((r[0]+3*r[2]+4*r[3])%13,)
                reduced = [[(image(r),t) for r,y,t in z] for z in words]
                full=Counter(reduced[3])
                projected=Counter(r for r,t in reduced[3])
                af=sum(a*a for a in full.values())
                bp=sum(a*a for a in projected.values())
                for D in (1,3,11):
                    all_labels=[[(r,t%D) for r,t in zz] for zz in reduced]
                    counts=[Counter(zz) for zz in all_labels]
                    probs=[Fraction(sum(v*v for v in a.values()),n**(2*i))
                           for i,a in enumerate(counts)]
                    assert probs[3]*D*n**6>=bp
                    assert probs[1]**3<=probs[3]
                    for i in (1,2):
                        assert probs[i]**2<=probs[i-1]*probs[i+1]
                    shifts=Counter()
                    repeats=Counter()
                    for j,(r,t) in enumerate(reduced[3]):
                        for l,(s,u) in enumerate(reduced[3]):
                            if r!=s or (t-u)%D!=0:
                                continue
                            shifts[t-u]+=1
                            w=tuples[3][j]+tuples[3][l]
                            for a,b in product(range(6),repeat=2):
                                if a<b and w[a]==w[b]:
                                    repeats[a,b]+=1
                    assert shifts[0]==af==max(shifts.values())
                    assert Fraction(sum(shifts.values()),n**6)==probs[3]
                    assert Fraction(max(repeats.values()),n**6)<=probs[1]/n
                    for W in (0,8,37,500):
                        close=sum(v for h,v in shifts.items() if abs(h)<=W)
                        assert Fraction(close,sum(shifts.values())) <= (D+2*W)*Fraction(af,bp)
                        checks += 1
    print("mixed grids, true row atoms and repeats:",checks)


def critical_control():
    n=9
    X=tuple(n*i for i in range(1,n+1))
    z=Counter(sum(x**3 for x in w) for w in product(X,repeat=4))
    T8=sum(a*a for a in z.values())
    assert 4*T8>=n**5 and {x*x%(n*n) for x in X}=={0}
    print("PASS fifth scale",n,T8)


if __name__=="__main__":
    quantitative_chord_start_controls()
    mixed_grid()
    critical_control()
