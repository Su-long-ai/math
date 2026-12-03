#!/usr/bin/env python3
"""Finite regression for C06 rainbow equal-voltage Jacobi-aligned theta."""

def legendre(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p - 1) // 2, p) == 1 else -1

def inv(a, p):
    a %= p
    assert a
    return pow(a, p - 2, p)

def jacobi_R(d, p):
    return ((2*d + 1) * inv(d * (d + 1), p)) % p

def build(p, H):
    bad = {0, p-1, ((p-1) * inv(2,p)) % p}
    S = [d for d in range(p) if d not in bad and legendre(jacobi_R(d,p), p) == 1]
    SS = set(S)

    cand = []
    for a in S:
        for b in S:
            c = (H-a-b) % p
            if c not in SS:
                continue
            ds = (a,b,c)
            if len(set(ds)) < 3:
                continue
            s1 = a % p
            s2 = (a+b) % p
            if s1 in (0,H) or s2 in (0,H) or s1 == s2:
                continue
            cand.append(ds)

    used_d = set()
    used_potential = set()
    arms = []
    for ds in cand:
        partial = (ds[0] % p, (ds[0]+ds[1]) % p)
        if any(d in used_d for d in ds):
            continue
        if any(x in used_potential for x in partial):
            continue
        arms.append(ds)
        used_d.update(ds)
        used_potential.update(partial)

    for ds in arms:
        assert sum(ds) % p == H
        assert all(legendre(jacobi_R(d,p),p) == 1 for d in ds)
    assert len(used_d) == 3*len(arms)
    assert len(used_potential) == 2*len(arms)
    assert not ({0,H} & used_potential)

    return len(S), len(cand), len(arms)

checks = {
    101: (50, 1130, 13),
    139: (68, 2112, 18),
    211: (104, 5232, 32),
}
for p, want in checks.items():
    got = build(p, 17)
    print({"p":p, "phase_plus_set":got[0], "clean_sum_H_tuples":got[1], "rainbow_arms":got[2]})
    assert got == want, (p,got,want)

print("PASS c06 rainbow equal-voltage Jacobi-aligned theta")
