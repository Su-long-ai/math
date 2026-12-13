#!/usr/bin/env python3
"""Finite checks for true direction-separated cubic and mixed-pair pencils."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product


def g(u, k=-5):
    return u**3 + k*u


def binary_read(y, z):
    return y*z + 2*y*y - 3*z


def joint_energy_check():
    a = (7, 9, 11, 12, 15, 17, 21, 24, 25, 29, 31, 32)  # (7,-32,9) and (9,-32,7) give a nonzero gap
    lanes = (a, tuple(-x for x in a), a)
    table = Counter(
        (g(y)+g(z)+g(w), binary_read(y, z))
        for y, z, w in product(*lanes)
    )
    direct = sum(c*c for c in table.values())
    by_read = defaultdict(list)
    for y, z in product(*lanes[:2]):
        by_read[binary_read(y, z)].append(g(y)+g(z))
    gap = Counter(g(wp)-g(w) for w, wp in product(*lanes[2:]*2))
    zero = nonzero = 0
    for scores in by_read.values():
        for a1, a2 in product(scores, repeat=2):
            if a1 == a2:
                zero += gap[0]
            else:
                nonzero += gap[a1-a2]
    assert direct == zero+nonzero
    assert zero > 0 and nonzero > 0
    assert sum(map(len, by_read.values())) == len(a)**2
    assert sum(len(xs)**2 for xs in by_read.values()) <= 2*len(a)**3
    return direct, zero, nonzero


def curvature_check():
    checked = 0
    for a, b, k, x in product((-5, 0, 3), (-7, 0, 11), (-5, 0, 13), range(6, 31)):
        if (a,b)==(0,0):
            continue
        gp, gpp = 3*x*x+k, 6*x
        hp = 2*a*x+b
        W = gp*2*a-gpp*hp
        assert W == -6*a*x*x-6*b*x+2*a*k
        wp = -12*a*x-6*b
        eps = Fraction(1,100)
        wr = lambda t: -6*a*t*t-6*b*t+2*a*k
        assert (wr(x+eps)-wr(x-eps))/(2*eps) == wp
        # Chain rule used for the curvature of h as a function of g.
        assert Fraction(2*a, gp*gp)-Fraction(gpp*hp,gp**3) == Fraction(W,gp**3)
        checked += 1
    return checked


def normalize(coeffs, k=-5):
    """Coefficients are in (linear, quadratic, cubic) order."""
    lam=coeffs[0][2]
    shared=(k,0,1)
    data=tuple(tuple(Fraction(a-lam*b) for a,b in zip(row,shared)) for row in coeffs)
    pivot=next(a for row in data for a in row if a)
    return tuple(tuple(a/pivot for a in row) for row in data), lam, pivot


def normalization_check():
    coeffs=((3,7,4), (1,-3,-2), (5,7,0))
    common=(-5,0,1)
    n1, l1, p1=normalize(coeffs)
    n2, l2, p2=normalize(
        tuple(tuple(-5*a+19*b for a,b in zip(row,common)) for row in coeffs)
    )
    assert n1==n2
    n=0
    for x in product((-14,7,19),repeat=3):
        def read(c):
            return sum(sum(a*u**j for j,a in enumerate(row,1)) for row,u in zip(c,x))
        K=sum(map(g,x))
        assert read(coeffs) == (read(n1)*p1+l1*K)
        assert (-5*read(coeffs)+19*K-l2*K)/p2 == read(n2)
        n+=1
    return n


def marks_check():
    a=(6,7,8,10,11,14,17,19,20,23,24)
    lanes=(a,a,tuple(-x for x in a),a)
    tallies=defaultdict(Counter)
    all_words=defaultdict(list)
    for x,y,z,w in product(*lanes):
        if len(set(map(abs,(x,y,z,w))))!=4:
            continue
        K=g(y)+g(z)+g(w)
        H=K+g(x)
        t=binary_read(y,z)
        target=t*t + (0 if H==972 else (H % 3 +1)*x*x-2*x)
        tallies[H][target]+=1
        all_words[H].append((K,t,x,target))
    vertices=defaultdict(set)
    anchors={}
    # A selected factor/type may use only one t at each true K.
    t0={}
    for H in sorted(tallies, key=lambda H: (H != 972, H)):
        c,_=tallies[H].most_common(1)[0]
        for K,t,x,v in all_words[H]:
            if c!=v or t!=t0.setdefault(K,t):
                continue
            vertices[H].add((K,t))
            anchors[H,K,t]=x
    pair_labels=defaultdict(set)
    for H,lst in vertices.items():
        for v1,v2 in combinations(sorted(lst),2):
            assert v1[0]!=v2[0]
            x1,x2=anchors[(H,*v1)],anchors[(H,*v2)]
            assert g(x1)-g(x2)==v2[0]-v1[0] and x1!=x2
            pair_labels[v1,v2].add((x1,x2))
    budgets=Counter(g(x)-g(y) for x,y in product(a,repeat=2) if x!=y)
    for (v1,v2),lst in pair_labels.items():
        assert len(lst)<=budgets[v2[0]-v1[0]]
    assert sum(map(len,vertices.values()))>10 and pair_labels
    return sum(map(len,vertices.values())),len(pair_labels)


def quartic_plane_comparison_check():
    # The mixed-derivative elimination for P4=(r*y+s*z)*S3.
    # Choose exact nonzero rational slopes; the necessary mixed coefficient
    # equations solve to r*(alpha**3+beta**3-1)=0.
    tested=0
    for al, be, r in product((Fraction(-4,3),Fraction(2,3),Fraction(4,3)),
                              (Fraction(-3,5),Fraction(1,5),Fraction(7,5)),
                              (Fraction(-7,11),Fraction(0),Fraction(6,11))):
        ss=-r*al**2/be**2
        D_from_y=2*be*r-r/be**2
        D_from_z=2*al*ss+r/be**2
        assert (D_from_y-D_from_z)*be**2 == 2*r*(be**3+al**3-1)
        tested+=1
    # At [1:-1:0] and opposite nonzero coefficients, the cubic jet
    # from z^3=-1-w^3 gives coefficient -4*a/3 in the diagonal quartic.
    for a in (-7,-1,1,13):
        z_coefficients={0:Fraction(-1),3:Fraction(-1,3)}
        z4_cubic_jet=sum(
            v[0][1]*v[1][1]*v[2][1]*v[3][1]
            for v in product(z_coefficients.items(),repeat=4)
            if sum(k for k,_ in v)==3
        )
        assert -a*z4_cubic_jet == Fraction(-4*a,3)
        tested+=1
    return tested


if __name__ == "__main__":
    print("true joint mixed energy (total/zero/nonzero gap):",joint_energy_check())
    print("uniform curvature identities:",curvature_check())
    print("true common-score quotient normalization:",normalization_check())
    print("physical marked inventory / pairs:",marks_check())
    print("quartic plane and infinity root jets:",quartic_plane_comparison_check())
