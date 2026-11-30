#!/usr/bin/env python3
"""Finite exact checks for the degree-three coarse root progression claim."""
from random import Random
from math import gcd


def check(a, b, c, p, e):
    modulus, pitch = p**e, p**((e+2)//3)
    groups = {}
    assert gcd(gcd(a,b),c) == 1 and a != 0
    for x in range(modulus):
        residue = ((a*x+b)*x+c)*x % modulus
        group = groups.setdefault(residue, set())
        group.add(x % pitch)
        assert len(group) <= 3
    return len(groups)


def main():
    rng = Random(5737)
    polynomials = [(1,0,0),(1,3,-1),(60,-9,2),(14,5,7),(1,0,12)]
    while len(polynomials) < 30:
        a,b,c = (rng.randrange(-50,51) for _ in range(3))
        if a and gcd(gcd(a,b),c)==1:
            polynomials.append((a,b,c))
    total_fibres, tests = 0, 0
    for a,b,c in polynomials:
        for p in (2,3,5,7,11):
            e = 1
            while p**e <= 4000:
                total_fibres += check(a,b,c,p,e)
                tests += 1
                e += 1
    print(f'{tests} primitive cubic prime-power tests; {total_fibres} exact nonempty residue fibres')


if __name__ == '__main__':
    main()
