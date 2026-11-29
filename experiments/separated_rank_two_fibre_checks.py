"""Exact identities behind the rank-two digit-box fibre; small samples only."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import gcd

SIGNS = (1, 1, -1, -1)


def tensor(points):
    def total(fn):
        return sum(s * fn(x, y) for s, (x, y) in zip(SIGNS, points))
    return tuple(total(fn) for fn in (
        lambda x,y:x**3, lambda x,y:y*x*x, lambda x,y:y*y*x, lambda x,y:y**3))


def test_coefficients():
    all_examples = 0
    many_carries = 0
    for U,V,g,h in [(3,3,1,307),(5,2,193,2),(4,3,7,11),(4,4,5,7),(3,4,17,31)]:
        grid = list(product(range(1,U+1), range(1,V+1)))
        assert gcd(g,h) == 1 and len({g*x+h*y for x,y in grid}) == U*V
        scalar = defaultdict(set)
        fibre = Counter()
        for points in product(grid, repeat=4):
            L = tensor(points)
            C,B,A,E = L
            t = sum(s*(g*x+h*y)**3 for s,(x,y) in zip(SIGNS,points))
            assert t == g**3*C+3*g*g*h*B+3*g*h*h*A+h**3*E
            scalar[t].add(L)
            fibre[t] += 1
        assert sum(fibre.values()) == (U*V)**4
        for score, Ls in scalar.items():
            assert len({C % h for C,B,A,E in Ls}) == 1
            assert len({E % g for C,B,A,E in Ls}) == 1
            for C in {C for C,B,A,E in Ls}:
                for E in {E for _,B,A,E in Ls}:
                    middle = [(B,A) for c,B,A,e in Ls if C == c and E == e]
                    for (B,A),(B2,A2) in zip(middle,middle[1:]):
                        assert (B-B2) % h == 0 and (A-A2) % g == 0
                        assert g*(B-B2) == -h*(A-A2)
            all_examples += 1
            many_carries += len(Ls) > 1
        if max(g,h) > 8*max(U**3,V**3,U*U*V,U*V*V):
            assert all(len(labels) == 1 for labels in scalar.values())
    assert many_carries
    return all_examples,many_carries


def test_centering():
    tested = 0
    for P,Q,r,s in product(range(-4,5),range(-4,5),range(-2,3),range(-2,3)):
        E = P+Q
        if not E or r==s:
            continue
        mu = Fraction(P*r+Q*s,E)
        v = P*(r-mu)**2+Q*(s-mu)**2
        m = P*(r-mu)**3+Q*(s-mu)**3
        assert v == Fraction(P*Q,E)*(r-s)**2
        assert m == Fraction(P*Q*(Q-P),E*E)*(r-s)**3
        if v:
            assert E*m*m+4*v**3 and P*Q == E*E*v**3/(E*m*m+4*v**3)
        else:
            assert not m
        tested += 1
    return tested


def test_shift():
    for points in product(list(product(range(1,3),repeat=2)),repeat=4):
        C,B,A,E = tensor(points)
        r = Fraction(17,3)
        W = sum(s*y for s,(_,y) in zip(SIGNS,points))
        Y = sum(s*y*y for s,(_,y) in zip(SIGNS,points))
        L = sum(s*x for s,(x,_) in zip(SIGNS,points))
        X = sum(s*x*x for s,(x,_) in zip(SIGNS,points))
        Z = sum(s*x*y for s,(x,y) in zip(SIGNS,points))
        assert tensor([(r+x,y) for x,y in points]) == (
            C+3*r*X+3*r*r*L,B+2*r*Z+r*r*W,A+r*Y,E)


if __name__ == "__main__":
    test_shift()
    print("levels/carries, moments",test_coefficients(),test_centering())
