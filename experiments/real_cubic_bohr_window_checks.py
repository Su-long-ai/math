"""Finite arithmetic checks for the rational-window CRT profile, not a proof."""
from collections import defaultdict
from itertools import product
import random

rng = random.Random(632771)


def vp(n, p, e):
    if not n:
        return e
    w = 0
    while w < e and n % p == 0:
        n //= p
        w += 1
    return w


def cubic_profile(p, e, P, crit):
    q = p**e
    a, b, c, d = P
    F = lambda x: ((a*x+b)*x+c)*x+d
    prof = defaultdict(lambda: defaultdict(set))
    meta = {}
    for x in range(q):
        centers = [(xi, multiplicity) for xi, multiplicity in crit if (x-xi) % p == 0]
        if not centers:
            state, J, Q, center = ("regular",), 1, q, 0
        else:
            xi, k = centers[0]
            w = vp(x-xi, p, e)
            if k*w >= e:
                state, J, Q = (xi, k, "sat"), q, p**((e+k-1)//k)
            else:
                state, J, Q = (xi, k, w), p**(k*w), p**(e-(k-1)*w)
            center = F(xi)
        y = F(x) % q
        assert (y-center) % J == 0
        assert Q**3 >= q and J*Q >= q
        prof[state][y].add(x % Q)
        meta[state] = (J, Q)
    for state, mapping in prof.items():
        assert max(map(len, mapping.values())) <= 3, (p, e, P, state)
    return prof, meta


for p, size in ((2, 9), (3, 7), (5, 5), (7, 4), (11, 3), (13, 3)):
    for e in range(1, size+1):
        cubic_profile(p, e, (1, 0, 0, 0), ((0, 3),))

for p, size in ((5, 4), (7, 4), (11, 3), (13, 3), (17, 2)):
    for e in range(1, size+1):
        q = p**e
        for P in ((1, 0, -3, 1), (2, 5, 1, -7), (1, -6, 12, 5),
                  (4, -7, 3, 2), (1, 0, 1, 4)):
            a, b, c, d = P
            D = (2*b)**2 - 12*a*c
            if D and D % p == 0:
                continue
            if D:
                roots = [(x, 2) for x in range(q) if (3*a*x*x+2*b*x+c) % q == 0]
            else:
                roots = [((-b*pow(3*a, -1, q)) % q, 3)]
            cubic_profile(p, e, P, roots)

# A composite-window test including wrapping and nonunit outputs.
for _ in range(100):
    factors = [(2,rng.randrange(1,5)), (3,rng.randrange(1,4)), (5,rng.randrange(1,4))]
    q = 1
    for p,e in factors: q *= p**e
    M = rng.randrange(1, 4*q+1)
    H = rng.randrange(1, q)
    lo = rng.randrange(q)
    a = next(i for i in range(rng.randrange(1, q), 2*q) if __import__('math').gcd(i,q)==1)
    tab = [cubic_profile(p,e,(1,0,0,0),((0,3),)) for p,e in factors]
    cap = 0
    for states in product(*(list(pf) for pf,_ in tab)):
        J = Q = 1
        for t, ((p,e),(pf,meta)) in zip(states, zip(factors,tab)):
            local_J, local_Q = meta[t]
            J *= local_J; Q *= local_Q
        cap += (1+H//J) * (1+M//Q) * 27
    truth = sum((a*pow(x,3,q)-lo) % q < H for x in range(1,M+1))
    assert truth <= cap
print("PASS: prime-power cubic profiles, mixed outputs, and 100 composite windows")
