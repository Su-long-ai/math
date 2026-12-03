#!/usr/bin/env python3
"""Finite-field regression for C04 checkpoint 68.

Fixture:
    P=X^3+X, p=47
    source q=(0,1,3,14)
    target alternate plane D=16

Checks that one fixed native product has a root-scale menu of literal
graph-voltage values after basic clean deletions.
"""

from collections import defaultdict

p = 47
kappa = 1
P = lambda x: (x**3 + kappa*x) % p
inv = lambda x: pow(x % p, p-2, p)

x, y, z, w0 = 0, 1, 3, 14
g = (P(x)-P(y)) % p
C = (P(x)+P(w0)) % p
assert g == 45 and C == 32
assert (P(z)-P(w0)) % p == g
assert (P(y)+P(z)) % p == C

Aq = 3*(x*x+w0*w0) % p
Bq = 3*(y*y+z*z) % p

D = 16
pairs = [(a,d) for a in range(p) for d in range(p)
         if (P(a)+P(d)) % p == D]

def W(x1,y1,a,v):
    j = (x1-y1) % p
    q = (a-v) % p
    den = (j-q) % p
    if den == 0:
        return None
    G = (P(x1)-P(y1)) % p
    H = (P(a)-P(v)) % p
    return ((a-x1)*(G-H)*inv(den)) % p

bucket = defaultdict(list)

for a,d0 in pairs:
    da = (3*(a*a+d0*d0)-Aq) % p
    if da == 0:
        continue

    for b,c in pairs:
        db = (3*(b*b+c*c)-Bq) % p
        if db == 0:
            continue

        # full source-target endpoint privacy
        if len({a,b,c,d0,x,y,z,w0}) < 8:
            continue

        # nonzero target original row
        h = (P(a)-P(b)) % p
        if h == 0:
            continue

        W1 = W(x,y,a,b)
        W2 = W(z,w0,c,d0)
        if W1 is None or W2 is None:
            continue

        native = da*db % p
        Hgr = (W1-W2) % p
        bucket[native].append(Hgr)

Hs = bucket[9]
assert len(Hs) == 62
assert len(set(Hs)) == 39
assert max(Hs.count(h) for h in set(Hs)) == 4

print("PASS: fixed w=9 has 62 records and 39 graph-voltage values")
