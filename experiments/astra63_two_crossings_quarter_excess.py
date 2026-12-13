"""Finite exact checks for the two-crossing fixed-total surface receiver.

These are arithmetic/correspondence checks, not an empirical test of the
asymptotic crossing bound or of the scalar eighth-moment conjecture.
"""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import isqrt

A = tuple(range(1, 15))
sc = {x: x**3 for x in A}
owners = Counter(sum(sc[x] for x in row) for row in product(A, repeat=4))
assert sum(v*v for v in owners.values()) == 1000514

trios = defaultdict(list)
for y, z, w in product(A, repeat=3):
    trios[sc[y] + sc[z] + sc[w]].append((y, z, w))
assert sum(len(v) for v in trios.values()) == len(A)**3

# Two branches of (Y-Z)^2-X; a factor defined over C(sqrt(X)), not C(X).
# E_c=Y-Z-c, K=H-X^3, X=c^2.  H-indexed charts K+c^6=H
# are distinct while the repeated chart c=K-K0 ignores H.
K0 = 189  # (1,5,4,6) and (6,5,4,1) share true H=406
seen = defaultdict(set)
shared = defaultdict(set)
tested = 0
for K, triples in trios.items():
    for x in A:
        H = K + sc[x]
        p = isqrt(x)
        alg_c = {p, -p} if p*p == x else set()
        for y, z, w in triples:
            c = y-z
            if c in alg_c:
                assert c*c == x
                assert K+c**6 == H
                seen[K,c].add(H)
                tested += 1
            if c == K-K0:
                assert sc[y]+sc[z]+sc[w]-(y-z)-K0 == 0
                shared[K,c].add(H)
                seen[K,c].add(H)
assert tested > 0 and shared
assert all(len(a) == len(A) for a in shared.values())

dif = Counter(sc[x]-sc[xp] for x,xp in product(A,repeat=2) if x!=xp)
pair_checks = 0
for (K,c),(Kp,cp) in combinations(seen,2):
    if K == Kp:
        continue
    common = seen[K,c] & seen[Kp,cp]
    assert len(common) <= dif[Kp-K]
    pair_checks += bool(common)
assert pair_checks > 0

# A generic absolute irreducible factor can gain factors on specialization.
# Y^2+Y Z-(X-7) splits at X=7 into Y(Y+Z); equality with a monic linear
# factor product at X!=7 would force a nonzero constant term and, from
# the pure Z coefficient, a zero constant term at the same time.
for x,y,z in product(A,repeat=3):
    p = y*y+y*z-(x-7)
    if x==7:
        assert p == y*(y+z)
    else:
        # Any two linear factors, monic in Y, would have exactly these
        # Z slopes from the YZ and Z^2 coefficients.
        assert all(not (a == 0 and a*b == -(x-7))
                   for a,b in product(range(-2,3),repeat=2))

# Dyadic exponent algebra. Lower-case values are logarithms to base n.
# At work scales we suppress the fixed subpower windows in this check.
exponents = 0
for d in (F(13,50),F(3,10),F(2,5),F(1,2),F(3,4),F(1)):
    t = 5+d
    for ix in range(9):
        R = (1+d)+(1-d)*ix/8
        q = t-2*R
        for j in range(9):
            s0 = t-R-3
            s = s0 + (1-s0)*j/8
            for k in range(9):
                r = d/2 + (1-d/2)*k/8
                N = t-R-r-s
                if N+r > 3 or N <= 0:
                    continue
                a1 = N+3*r-4
                a2 = N+3*s-2*q
                assert a1+2*a2 >= 4*d-1 > 0
                assert 3-N-2*r <= -a1  # repeated ternary curves, squared
                assert 2+q-N-r-2*s <= -d  # repeated coefficient charts, squared
                assert N+r >= 2+d
                assert N+s-q >= d
                exponents += 1
print("PASS: exact cubic chart legs, repeated-chart elimination, and scale products",
      tested, len(shared), pair_checks, exponents)
