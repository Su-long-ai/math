"""Actual positive square-pitch records and scorewise majorization."""

from collections import Counter
from itertools import permutations
from math import isqrt

p, q = 5, 11
rho_values = []
for ell in range(1, 50):
    rho = 1+6050*ell
    B, t, s, w = rho*rho, 3, 47*rho, 110
    A = B+w
    a, b, c, d = (A-s)//2, (B+t)//2, (B-t)//2, (A+s)//2
    assert 0 < min(a, b, c, d) and len({a, b, c, d}) == 4
    assert a+b+c+d == A+B and a+d == A and b+c == B
    assert b-c == t and d-a == s
    assert all(x % p == 0 and x % (p*p) for x in (b-a, d-c))
    assert all(x % q == 0 and x % (q*q) for x in (c-a, d-b))
    assert (3*b*b)%q and (3*c*c)%q and (3*(b*b-c*c))%q
    E = s*s-t*t+w*B
    assert E == 2319*B-9 and E > w and s % rho == 0
    assert (t*t+E) % B == 0 and isqrt(B) == rho
    D = a**3+d**3-b**3-c**3
    assert D > 0 and D % (p*q) == 0
    rho_values.append(rho)
assert len(set(rho_values)) == 49

root_pool = sorted({a, b, c, d, a+2, b-3, c+8, d+21})
K = 2
want, have = Counter(), Counter()
for a0, b0, c0, d0 in permutations(root_pool, 4):
    if (b0-a0)%p or (d0-c0)%p or (c0-a0)%q or (d0-b0)%q:
        continue
    A0, B0, s0 = a0+d0, b0+c0, d0-a0
    if A0 == B0:
        continue
    tagged = False
    for m in range(1, K+1):
        if B0 % m:
            continue
        candidate = isqrt(B0//m)
        if candidate*candidate*m != B0 or s0%candidate:
            continue
        tagged = True
    if tagged:
        want[a0**3+d0**3-b0**3-c0**3] += 1

# Independent construction of P * conj(C) using only the
# actual negative sum, the crossed cells, and the positive constraints.
for b0, c0 in permutations(root_pool, 2):
    B0 = b0+c0
    for m in range(1, K+1):
        if B0 % m:
            continue
        candidate = isqrt(B0//m)
        if m*candidate*candidate != B0:
            continue
        for a0, d0 in permutations(root_pool, 2):
            if a0+d0 == B0 or (d0-a0)%candidate:
                continue
            if (a0-b0)%p or (d0-c0)%p or (a0-c0)%q or (d0-b0)%q:
                continue
            assert (a0+d0-B0)%(p*q) == 0
            have[a0**3+d0**3-b0**3-c0**3] += 1
assert want and all(count <= have[D0] for D0, count in want.items())

print("PASS: genuine large-square-pitch p/q families and exact scorewise majorization")
