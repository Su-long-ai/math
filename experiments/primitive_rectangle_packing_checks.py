"""Finite checks for the packed family and the nonplanar witness, not a proof."""

from itertools import combinations, permutations, product
from math import gcd


def value(pair):
    a, b = pair
    return a**3-b**3


def family(x, y):
    return [(x-8*y,6*x+7*y),(4*x-5*y,4*x+9*y),(x,6*x+y),
            (2*x-7*y,5*x+8*y),(3*x+2*y,5*x+2*y),(5*x,2*x-y)]


def check_packing(J):
    rectangles, roots, primitive_count = set(), set(), 0
    for i,j in product(range(1,J+1),repeat=2):
        y = J*J+i
        x = 10*y+j
        chord = family(x,y)
        assert len({v for pair in chord for v in pair}) == 12
        assert all(0<a<=100*J*J for pair in chord for a in pair)
        assert min(abs(a-b) for a,b in chord) >= 13*J*J
        roots.update(a for pair in chord for a in pair)
        if gcd(j,y)!=1:
            continue
        primitive_count += 1
        e1,e2,e3,e4,e5,e6 = map(value,chord)
        assert (e1-e2,e1-e4,e2-e4)==(e3,e5,e6)
        rectangles.add((e1,e2,-e5))
    assert len(roots)<=1000*J
    assert len(rectangles)==primitive_count
    assert primitive_count >= J*J//3
    print(f"J={J}: {primitive_count} distinct primitive-parameter rectangles, {len(roots)} roots")


def check_nonplanar():
    chord = [(1,28),(7,36),(89,120),(29,3),(63,109),(11,100)]
    z,h,k,a,b,c = map(value,chord)
    assert (a,b,c)==(z-h,z+k,z-h+k)
    assert len({a for p in chord for a in p})==12
    assert all(gcd(a,b)==1 for a,b in chord)
    assert {gcd(a,b) for a,b in combinations((z,h,k,a,b,c),2)}=={1,2}
    assert min(abs(a-b) for a,b in chord)==26
    triangles = [((0,1),(1,-1),(3,-1)),((0,1),(2,1),(4,-1)),
                 ((3,1),(2,1),(5,-1)),((4,1),(1,-1),(5,-1))]
    found=[]
    for triangle in triangles:
        left=[chord[i][s<0] for i,s in triangle]
        right=[chord[i][s>0] for i,s in triangle]
        ordinary=sum(left)-sum(right)
        length=min(max(abs(a-b) for a,b in zip(left,p)) for p in permutations(right))
        found.append((ordinary,length))
    assert found==[(-24,25),(-12,27),(84,78),(72,52)]
    print("M=120 nonplanar witness: four defect/matching values and primitive gcds PASS")


if __name__ == "__main__":
    for J in (8,20,100):
        check_packing(J)
    check_nonplanar()
