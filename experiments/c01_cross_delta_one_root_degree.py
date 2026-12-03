#!/usr/bin/env python3
"""Finite-field regression for the C01 cross-delta one-root aggregate-degree theorem."""

from collections import defaultdict

PRIMES = [59, 71, 83, 107]
KAPPA = 1

def run(p):
    P = lambda x: (x**3 + KAPPA*x) % p
    T = lambda a,b: (P(a)+P(b)) % p
    Phi = lambda a,b: (3*(a*a+b*b)) % p

    # Clean P-injective root core: one representative from every P-value.
    reps = {}
    for x in range(p):
        reps.setdefault(P(x), x)
    A = list(reps.values())

    rows = defaultdict(list)
    for x in A:
        for y in A:
            if x != y:
                rows[(P(x)-P(y)) % p].append((x,y))

    inp = None
    for g, chords in rows.items():
        for i,(x,y) in enumerate(chords):
            for xp,yp in chords[i+1:]:
                if len({x,y,xp,yp}) == 4:
                    inp = (g,x,y,xp,yp)
                    break
            if inp:
                break
        if inp:
            break
    assert inp is not None

    g,x,y,xp,yp = inp
    C = T(x,yp)
    assert C == T(y,xp)
    K = Phi(x,yp)*Phi(y,xp) % p
    assert K != 0

    pair_cell = [
        (a,b) for a in A for b in A
        if a != b and T(a,b) == C
    ]

    role_counts = [defaultdict(int) for _ in range(4)]
    total = 0

    # Deliberately enumerate the larger algebraic superset:
    # no output-row h, delta, or Mellin scaling is fixed.
    for up,v in pair_cell:
        phiu = Phi(up,v)
        for vp,u in pair_cell:
            if len({u,v,up,vp}) < 4:
                continue
            if phiu * Phi(vp,u) % p != K:
                continue
            e = (u,v,up,vp)
            total += 1
            for role,z in enumerate(e):
                role_counts[role][z] += 1

    maxima = [max(d.values(), default=0) for d in role_counts]
    assert max(maxima) <= 6, (p, maxima)

    return len(A), inp, C, K, len(pair_cell), total, maxima

for p in PRIMES:
    result = run(p)
    print("p=", p, "A,input,C,K,pair_cell,total,max_roles=", result)

print("cross_delta_one_root_fibre_le_6=PASS")
