"""Actual same-native cofactor nonforcing, and exact owner-jet arithmetic."""
from collections import Counter
from fractions import Fraction
from itertools import combinations
from random import Random


def cubic(x):
    return x**3


def jet(x, u, a, b, r, k=0):
    return (b * (3*x*x+k) - a * (3*u*u+k)
            + 3*r*r * (b*b*x-a*a*u) + r**4 * (b**3-a**3))


def true_fixture():
    p, r, x, u = 5, 7, 72, 1887
    records = ((3894, 3847, 2934, 2542), (2081, 3308, 386, 2738))
    D = cubic(x)-cubic(u)
    assert D == -6718797855
    params = []
    for y, c, v, d in records:
        assert len({x,u,y,c,v,d}) == 6
        assert all(h % (r*r) == 0 and h % (r**3)
                   for h in (y-x, c-u, v-d))
        assert all(h % p == 0 and h % (p*p) for h in (x-u,y-v,c-d))
        ds = {3*z*z % r for z in (x,u,v)}
        assert len(ds) == 3 and 0 not in ds
        a,b,t = (c-u)//r**2, (y-x)//r**2, (v-d)//r**2
        V = cubic(v)-cubic(d)
        assert V == cubic(y)-cubic(c)-D != 0
        assert V//r**2 == jet(x,u,a,b,r)
        assert t-b+a  # remove zero ordinary defect, on both source halves
        S = v+d
        Xi = 4*V//(r*r*t)
        assert S % r and Xi == 3*S*S+r**4*t*t
        params.append((a,b,t,V,Xi))
    (a,b,t,V,Xi), (a1,b1,t1,V1,Xi1) = params
    assert (a*b1-a1*b) == -622 and (a*b1-a1*b) % r
    assert Xi % (r*r) == Xi1 % (r*r)
    assert Xi % (r**3) != Xi1 % (r**3)
    assert (V-V1) % (r**4)
    y,c,v,d = records[0]
    y1,c1,v1,d1 = records[1]
    left,right = (c,y1,v,d1), (c1,y,d,v1)
    assert len(set(left+right)) == 8
    assert sum(map(cubic,left)) == sum(map(cubic,right))
    assert sum(left) != sum(right)
    for k in (1,2):
        assert {s**k+t**k for s,t in combinations(left,2)}.isdisjoint(
            s**k+t**k for s,t in combinations(right,2))
    cubes = {z**3 for z in range(2*max(left+right))}
    assert all(sum(map(cubic,triple)) not in cubes
               for side in (left,right) for triple in combinations(side,3))
    return r, x, u, set(left+right+(x,u))


def val(z, r):
    assert z
    res = 0
    while z % r == 0:
        z //= r
        res += 1
    return res


def synthetic_jet_digits():
    rng = Random(7)
    for r in (5,7,11):
        for depth in (0,1):
            a,b,a1,b1 = 1,1,1,1+r**depth
            E = a*b1-a1*b
            for _ in range(400):
                x,u = rng.randint(1,1000), rng.randint(1,1000)
                if not (x*u) % r:
                    continue
                h,k = r*rng.randint(-80,80), r*rng.randint(-80,80)
                if h == k == 0:
                    continue
                xx,uu = x+h,u+k
                L = [
                    (3*B*(x+xx+r*r*B), -3*A*(u+uu+r*r*A))
                    for A,B in ((a,b),(a1,b1))
                ]
                det = L[0][0]*L[1][1]-L[0][1]*L[1][0]
                assert (det-9*(x+xx)*(u+uu)*E) % (r*r) == 0
                assert val(det,r) == depth
                D,D1 = [jet(xx,uu,A,B,r)-jet(x,u,A,B,r)
                        for A,B in ((a,b),(a1,b1))]
                assert (D,D1) == tuple(row[0]*h+row[1]*k for row in L)
                for e in range(2+depth,6):
                    if D % r**e == D1 % r**e == 0:
                        assert h % r**(e-depth) == k % r**(e-depth) == 0


def finite_modular_model(r,x,u,A):
    n = r**4
    g = r*r
    cx = Counter(((cubic(y)-cubic(x))//g)%n for y in A if y != x and (y-x)%g==0)
    cu = Counter(((cubic(c)-cubic(u))//g)%n for c in A if c != u and (c-u)%g==0)
    bank = Counter(((cubic(v)-cubic(d))//g)%n
                   for v in A for d in A if v != d and (v-d)%g==0)
    count = sum(i*j*bank[(a-b)%n] for (a,i) in cx.items() for (b,j) in cu.items())
    brute = sum((cubic(y)-cubic(x)-cubic(c)+cubic(u)-cubic(v)+cubic(d)) % r**6 == 0
                for y in A if y != x and (y-x)%g == 0
                for c in A if c != u and (c-u)%g == 0
                for v in A for d in A if v != d and (v-d)%g == 0)
    assert count == brute and count >= 2
    zero = Fraction(sum(cx.values())*sum(cu.values())*sum(bank.values()),n)
    assert zero < count  # the genuine anchors are not replaced by the zero mode


if __name__ == "__main__":
    data = true_fixture()
    synthetic_jet_digits()
    finite_modular_model(*data)
    print("Actual same-native off-cofactor fixture and owner-jet digit tests passed.")
