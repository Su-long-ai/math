"""Physical phase metric and a nonproper-to-proper quotient regression."""
import cmath
from itertools import product
from math import sqrt, pi

roots = (1, 3, 5, 6, 11, 18, 25)
scores = [x**3-7*x for x in roots]
n = len(scores)
N = 1009
def d(t):
    z = sum(cmath.exp(2j*pi*((t*k) % N)/N) for k in scores)/n
    physical = sum(
        abs(cmath.exp(2j*pi*((t*(k-h)) % N)/N)-1)**2
        for k in scores for h in scores
    )/(2*n*n)
    assert abs(physical - (1-abs(z)**2)) < 1e-12
    return sqrt(physical)

vals = [d(t) for t in range(N)]
for a in range(N):
    for b in range(0, N, 7):
        assert vals[(a+b) % N] <= vals[a]+vals[b]+1e-12

# K=[-2,2]^3, genuinely non-injective phi, short kernel quotient.
p, gamma, r = 1_000_003, 1111, 3
def box(bound):
    return product(range(-bound,bound+1), repeat=r)
def phi(v):
    return (v[0]+v[1]+gamma*v[2]) % p
def proj(v):
    return (v[0]+v[1],v[2])
assert len(set(map(phi,box(2)))) < len(list(box(2)))
for a in (2,2*10*r):
    zeros = [v for v in box(a) if phi(v)==0]
    assert len(zeros) == 2*a+1
    assert all(proj(v) == (0,0) for v in zeros)
C2 = set(map(proj,box(4)))
assert len({(s+gamma*w)%p for s,w in C2}) == len(C2)
print("PASS: 1009 phase-metric rows; genuine nonproper image, exact stable kernel and injective quotient")
