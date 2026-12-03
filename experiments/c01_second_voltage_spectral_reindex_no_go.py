#!/usr/bin/env python3
"""Exact finite-field regression for the m=5 spectral-reindex no-go."""

p = 47
kappa = 1

def inv(a):
    return pow(a % p, -1, p)

def P(x):
    return (x**3 + kappa*x) % p

def Q(a,b):
    return (a*a + a*b + b*b + kappa) % p

def labels(source,target):
    x,y = source
    z,w = target
    j = (x-y) % p
    q = (z-w) % p
    Gs = (P(x)-P(y)) % p
    Gt = (P(z)-P(w)) % p
    t = (Gs-Gt) % p

    zeta = t*q*inv(j-q) % p

    lam = (Q(z,w)*inv(Q(x,y)) - q*inv(j)) % p

    mu_num = ((z-x)*Q(w,y) - (w-y)*Q(z,x)) % p
    mu_den = ((z-x)*Q(z,x)) % p
    mu = mu_num*inv(mu_den) % p
    nu = lam*inv(mu) % p

    E2 = j*q*((x+y-z-w) % p)*pow((j-q) % p, -3, p) % p

    return {
        "j":j,"q":q,"Gs":Gs,"Gt":Gt,"t":t,
        "lambda":lam,"mu":mu,"nu":nu,
        "zeta":zeta,"E2":E2,
    }

source = (0,1)
d_plus = (2,13)
d_minus = (34,45)

L1 = labels(source,d_plus)
L2 = labels(source,d_minus)

assert L1["t"] == L2["t"] == 36
assert L1["q"] == L2["q"] == 36
assert L1["zeta"] == L2["zeta"] == 45
assert L1["lambda"] == L2["lambda"] == 42
assert L1["mu"] == L2["mu"] == 12
assert L1["nu"] == L2["nu"] == 27
assert L1["E2"] == 46
assert L2["E2"] == 28
assert L1["E2"] != L2["E2"]

roots = [0,1,2,13,34,45]
scores = [P(r) for r in roots]
assert len(set(roots)) == 6
assert len(set(scores)) == 6

assert len(set(source + d_plus)) == 4
assert len(set(source + d_minus)) == 4

print("PASS: fixed source,t,zeta,nu does not determine the second B04 voltage")
