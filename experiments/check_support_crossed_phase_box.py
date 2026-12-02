#!/usr/bin/env python3
"""Exact finite stress test for the crossed two-coordinate dictionary."""
from collections import Counter
from itertools import product

cases = 0
singular_cases = 0
largest = 0
largest_reverse = 0
for p, (a, b, c) in product((5, 7, 11, 13, 19), ((1, 0, 0), (1, 0, 1), (1, 2, 3), (2, 4, 2))):
    def Q(x, y):
        return (a * (x*x + x*y + y*y) + b*(x+y) + c) % p
    def score(x, y):
        return (x-y) * Q(x, y) % p
    for x, y in product(range(p), repeat=2):
        if not (score(x, y) and Q(x, x)):
            continue
        j, q0 = (x-y) % p, Q(x, y)
        inv_j, inv_q0 = pow(j, -1, p), pow(q0, -1, p)
        # Derivatives of lambda wrt u,v vanish at a unique centre.
        scale = q0 * inv_j % p
        uc = (scale - b * pow(3, -1, p)) * pow(a, -1, p) % p
        vc = (-scale - b * pow(3, -1, p)) * pow(a, -1, p) % p
        lam = lambda u, v: (Q(u, v) * inv_q0 - (u-v) * inv_j) % p
        exceptional = lam(uc, vc)
        rows = Counter()
        rev = Counter()
        for u, v in product(range(p), repeat=2):
            den = score(u, x)
            if not den:
                continue
            mu = ((u-x) * Q(v, y) - (v-y) * Q(u, x))*pow(den, -1, p) % p
            l = lam(u, v)
            rows[l, mu] += 1
            if score(u, v):
                rl = (q0*pow(Q(u,v),-1,p) - j*pow((u-v)%p,-1,p))%p
                rev[rl,mu] += 1
            cases += 1
            singular_cases += l == exceptional
        assert max(rows.values(), default=0) <= 6
        assert max(rev.values(), default=0) <= 9
        largest_reverse = max(largest_reverse,max(rev.values(),default=0))
        largest = max(largest, max(rows.values(), default=0))

# One genuine, disjoint two-axis atom. Keeping the original four pads,
# native t attaches 107; the switched difference independently attaches 167.
a,b,c,d = (1,37),(5,21),(34,45),(7,22)
p,q = 107,167
s = lambda X: X[0]**3 - X[1]**3
t, u = s(a)-s(b), s(a)-s(c)
assert t == s(c)-s(d) == -41516 and u == s(b)-s(d)
assert t % p == u % q == 0 and u % p and t % q
assert all(len({v**3 % ell for C in (a,b,c,d) for v in C}) == 8 for ell in (p,q))

print(f"PASS: {cases} tested pairs, {singular_cases} singular-fibre points; max forward fibre {largest}, max original reverse fibre {largest_reverse}")
