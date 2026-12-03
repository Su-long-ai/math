#!/usr/bin/env python3
"""Symbolic and finite-field checks for C04 checkpoint 52.

This is a regression, not the proof:
1. verifies the simultaneous-infinity leading forms;
2. verifies the actual-gauge Jacobian numerator has nonzero constant term;
3. samples small primes for fixed source + fixed target plane fibres.
"""

from collections import defaultdict
import random
import sympy as sp


# ---------- symbolic leading-form audit ----------
t, lam, rho = sp.symbols("t lam rho")
G = sp.groebner(
    [lam**3 - 1, rho**3 + 1],
    lam, rho,
    order="lex",
    domain=sp.QQ.frac_field(t),
)


def reduce_lr(expr):
    num, den = sp.together(expr).as_numer_denom()
    n = G.reduce(sp.expand(num))[1]
    d = G.reduce(sp.expand(den))[1]
    return sp.factor(n / d)


sigma = lam * rho

# W leading coefficient for target chord (a,b):
# a(a^2+ab+b^2).
W1 = 1 + t + t**2
W2 = reduce_lr((sigma*t) * ((sigma*t)**2 + sigma*t*rho + rho**2))
Hlead = reduce_lr(W1 - W2)
Hexpected = 1 + (1 + lam)*t + (1 + lam**2)*t**2 + t**3
assert reduce_lr(Hlead - Hexpected) == 0

# theta leading coefficient:
# a^2(a^2+ab+b^2)/(b(b-a)).
def theta_lead(a, b):
    return a**2 * (a*a + a*b + b*b) / (b*(b-a))

T1 = sp.factor(theta_lead(1, t))
T2 = reduce_lr(theta_lead(sigma*t, rho))
Qprod = reduce_lr(T1*T2)
Qexpected = -lam**2*rho**2 * t*(1+t+t**2)**2/(1-lam*t)**2
assert reduce_lr(Qprod - Qexpected) == 0

h = Hexpected
r = (1-t**3) * t*(1+t+t**2)**2/(1-lam*t)**2
J = sp.factor(3*h*sp.diff(r, t) - 7*r*sp.diff(h, t))
num, den = sp.together(J).as_numer_denom()
num_red = sp.rem(sp.Poly(sp.expand(num), lam), sp.Poly(lam**3-1, lam)).as_expr()
num_red = sp.factor(num_red)
expected_factor = (1+t+t**2)**3
assert sp.rem(
    sp.Poly(sp.expand(num_red / expected_factor), lam),
    sp.Poly(lam**3-1, lam),
).as_expr().subs(t, 0) == -3


# ---------- finite-field pressure test ----------
def inv(a, p):
    return pow(a % p, p - 2, p)


def P(x, p, k=1):
    return (x**3 + k*x) % p


def R(x, y, p, k=1):
    return (x*x + x*y + y*y + k) % p


def score(ch, p, k=1):
    x, y = ch
    return (P(x, p, k) - P(y, p, k)) % p


def Wgr(src, tar, p, k=1):
    x, y = src
    a, b = tar
    j = (x-y) % p
    q = (a-b) % p
    den = (j-q) % p
    if den == 0:
        return None
    return ((a-x) * (score(src,p,k)-score(tar,p,k)) * inv(den,p)) % p


def theta(src, tar, p, k=1):
    x, y = src
    a, b = tar
    j = (x-y) % p
    q = (a-b) % p
    g = score(src,p,k)
    if j == 0 or g == 0:
        return None
    num = (P(a,p,k)-P(x,p,k)) * (j*j*R(a,b,p,k)-g*q)
    denbr = (a-x)*R(b,y,p,k) - (b-y)*R(a,x,p,k)
    den = j*g*denbr
    num %= p
    den %= p
    if num == 0 or den == 0:
        return None
    return num*inv(den,p) % p


def plane_records(p, D, k=1):
    vals = [P(x,p,k) for x in range(p)]
    roots = defaultdict(list)
    for x, v in enumerate(vals):
        roots[v].append(x)

    out = []
    # target record (a,b,c,d), with P(a)+P(d)=D and P(b)+P(c)=D.
    for a in range(p):
        for d in roots[(D-vals[a]) % p]:
            for b in range(p):
                for c in roots[(D-vals[b]) % p]:
                    r = ((a,b),(c,d))
                    flat = (a,b,c,d)
                    if len(set(flat)) < 4:
                        continue
                    if score(r[0],p,k) == 0:
                        continue
                    if score(r[0],p,k) != score(r[1],p,k):
                        raise AssertionError("plane identity failed")
                    if (a-b) % p == 0 or (c-d) % p == 0:
                        continue
                    out.append(r)
    return out


def max_fibre(p, src, records, k=1):
    c1, c2 = src
    g = score(c1,p,k)
    counts = defaultdict(int)
    source_roots = set(c1+c2)
    for d1, d2 in records:
        if source_roots & set(d1+d2):
            continue
        h = score(d1,p,k)
        if h == 0:
            continue
        vals = (Wgr(c1,d1,p,k), Wgr(c2,d2,p,k),
                theta(c1,d1,p,k), theta(c2,d2,p,k))
        if any(v is None for v in vals):
            continue
        w1,w2,t1,t2 = vals
        H = (w1-w2) % p
        Qact = (-h * inv(g,p) * t1 * t2) % p
        counts[(H,Qact)] += 1
    return max(counts.values(), default=0)


random.seed(20261203)
for p, cap in [(11, 4), (13, 5), (17, 6), (23, 8)]:
    planes = {D: plane_records(p,D) for D in range(p)}
    sources = [
        (C,r)
        for C,recs in planes.items()
        for r in recs
        if score(r[0],p) != 0
    ]
    sample = sources if p <= 13 else random.sample(sources, min(30, len(sources)))
    observed = 0
    for C, src in sample:
        Ds = [D for D in range(p) if D != C]
        if p > 13:
            Ds = random.sample(Ds, min(8, len(Ds)))
        for D in Ds:
            observed = max(observed, max_fibre(p, src, planes[D]))
    assert observed <= cap, (p, observed, cap)

print("PASS: fixed-plane leading Jacobian and small-prime fibre audit")
