"""Finite residue, band and K4-lattice checks. No asymptotic claim is tested."""

from itertools import combinations, product
from math import gcd, prod


def residue_cover(a, d):
    """Return common modulus and residue classes described in the AP proof."""
    remaining, prime, classes = d, 2, [(0, 1)]
    while prime * prime <= remaining or remaining > 1:
        if prime * prime > remaining:
            prime = remaining
        if remaining % prime:
            prime += 1
            continue
        e = 0
        while remaining % prime == 0:
            remaining //= prime
            e += 1
        pe = prime**e
        b = a % pe
        if not b:
            stride, local = prime**((e+2)//3), (0,)
        else:
            k, quotient = 0, b
            while quotient % prime == 0:
                quotient //= prime
                k += 1
            if k % 3:
                return d, ()
            stride = prime**(e-2*(k//3))
            local = tuple(r for r in range(stride) if (r**3 - b) % pe == 0)
        classes = [((x + m*t) % (m*stride), m*stride)
                   for x, m in classes for t in range(stride)
                   if (x + m*t) % stride in local]
    return classes[0][1] if classes else d, tuple(x for x, _ in classes)


def check_residues():
    for d in range(1, 110):
        for a in range(d):
            D, classes = residue_cover(a, d)
            assert D**3 >= d
            assert len(classes) <= 3**len(prime_support(d))
            assert all(((x**3-a) % d == 0) == (x % D in classes) for x in range(d))


def prime_support(x):
    return [p for p in range(2, x+1) if x % p == 0
            and all(p % i for i in range(2, int(p**0.5)+1))]


def check_bands():
    for H in range(1, 11):
        for u in range(-30, 31):
            A = (1, 2, 7, 8, 9, 18, 19, 23, 43, 60, 100)
            edges = {(a//H, b//H) for a, b in product(A, repeat=2)
                     if u <= a-b < u+H}
            bins = {a//H for a in A}
            assert all(sum(i == q for i, _ in edges) <= 3 for q in bins)
            assert all(sum(j == q for _, j in edges) <= 3 for q in bins)


def check_witness():
    pairs = [(84,32), (91,18), (36,76), (26,59), (56,20), (53,90)]
    assert len({r for pair in pairs for r in pair}) == 12
    z, h, k, a, b, c = (x**3-y**3 for x,y in pairs)
    assert (a,b,c) == (z-h, z+k, z-h+k)
    assert {gcd(x,y) for x,y in combinations((z,h,k,a,b,c),2)} == {1,9,64}


def check_crt():
    # Count one entire base rectangle reservoir for tiny coprime edge moduli.
    edges = [(0,1), (0,2), (0,3), (1,2), (1,3), (2,3)]
    moduli = [2,3,1,5,1,1]
    modulus = prod(moduli)
    get = lambda x: [x[j]-x[i] for i,j in edges]
    lies = lambda x: all(v % m == 0 for v,m in zip(get(x),moduli))
    points = [(0,*coords) for coords in product(range(modulus),repeat=3) if lies((0,*coords))]
    assert len(points) == modulus**2
    for x,y in zip(points, reversed(points)):
        for i,j in ((1,2),(1,3),(2,3)):
            m = lambda a,b: moduli[edges.index((a,b))]
            assert (x[i]*y[j]-x[j]*y[i]) % (m(0,i)*m(0,j)*m(i,j)) == 0


if __name__ == "__main__":
    check_residues()
    check_bands()
    check_witness()
    check_crt()
    print("root progression classes, band degrees, actual cube witness, and tiny CRT lattice: PASS")
