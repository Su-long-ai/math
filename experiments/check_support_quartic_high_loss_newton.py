from fractions import Fraction
from itertools import product


def minimized(monomials, slope):
    m = min(a+slope*b for a,b in monomials)
    return {(a,b) for a,b in monomials if a+slope*b==m}


def main():
    stages = [
      ((1,2), Fraction(1,2), [(0,4),(1,2),(1,3),(2,1),(2,2),(3,0),(3,1),(4,0)]),
      ((2,1), Fraction(2,3), [(0,4),(1,3),(2,1),(2,2),(3,0),(3,1),(4,0)]),
      ((3,0), Fraction(3,4), [(0,4),(1,3),(2,2),(3,0),(3,1),(4,0)]),
    ]
    for key,slope,support in stages:
        assert minimized(support,slope)=={(0,4),key}
    # One actual noncoordinate linear vanishing on the two triads is proportional
    # to the chosen axis: in plane Xi=0 use affine X_l=1 and slot pairs (0,z),(z,0).
    p=13
    roots = [a for a in range(p) if pow(a,3,p)==p-1]
    assert len(roots)==3
    tests = 0
    for a,b,c in product(range(p),repeat=3):
        if all((b*r+c)%p==0 and (a*r+c)%p==0 for r in roots):
            assert not (a or b or c)
        tests += 1
    print(f'PASS: 3 exact Newton polygons, {tests} literal two-triad plane tests')


if __name__ == '__main__':
    main()
