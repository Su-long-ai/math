#!/usr/bin/env python3
"""Regression for independent gluing of generic first-prime rows."""


def invariants(B):
    x, y, z, w = B
    h = x-y-z+w
    q = x*x-y*y-z*z+w*w
    t = x**3-y**3-z**3+w**3
    R = (x-y)*(x-z)*(w-y)*(w-z)
    d1, d2 = x-y, z-w
    s1, s2 = x+y, z+w
    v1, v2 = x*x-y*y, z*z-w*w
    Delta = d1*v2-d2*v1
    return h, q, t, R, Delta, s1-s2


def audit_mark(p, B):
    x, y, z, w = B
    h, q, t, R, Delta, ds = invariants(B)

    residues = [a % p for a in B]
    assert len(set(residues)) == 4
    cubes = [pow(a % p, 3, p) for a in B]
    assert len(set(cubes)) == 4

    r1 = (x**3-y**3) % p
    r2 = (z**3-w**3) % p
    assert r1 == r2 == 1
    assert t % p == 0

    assert h % p
    assert q % p
    assert R % p
    assert Delta % p

    mu = (ds * pow(h, -1, p)) % p
    assert (1+3*mu*mu) % p
    return h % p, q % p, R % p, Delta % p, mu


templates = {
    101: (1, 101, 82, 2),
    107: (1, 107, 90, 2),
    113: (1, 113, 72, 2),
}

assert audit_mark(101, templates[101]) == (22, 48, 32, 75, 10)
assert audit_mark(107, templates[107]) == (20, 37, 42, 90, 65)
assert audit_mark(113, templates[113]) == (44, 19, 109, 25, 42)

translations = {
    101: 1_000_000*101,
    107: 2_000_000*107,
    113: 3_000_000*113,
}

rows = {}
for p, B in templates.items():
    c = translations[p]
    C = tuple(a+c for a in B)
    rows[p] = C

    # Local mark is exactly preserved.
    assert audit_mark(p, C) == audit_mark(p, B)

    h, q, t, R, Delta, ds = invariants(B)
    hc, qc, tc, Rc, Deltac, dsc = invariants(C)
    assert hc == h
    assert qc == q + 2*c*h
    assert tc == t + 3*c*q + 3*c*c*h
    assert Rc == R
    assert Deltac == Delta
    assert dsc == ds

all_roots = [x for B in rows.values() for x in B]
assert len(all_roots) == len(set(all_roots))
assert min(all_roots) > 0

qs = [invariants(B)[1] for B in rows.values()]
ts = [invariants(B)[2] for B in rows.values()]
assert len(qs) == len(set(qs))
assert len(ts) == len(set(ts))

print("PASS: three generic first-prime rows glued independently")
for p, B in rows.items():
    print(p, B, invariants(B)[:5])
