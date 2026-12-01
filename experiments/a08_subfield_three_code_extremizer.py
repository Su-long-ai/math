#!/usr/bin/env python3
"""Exact finite regression for the A08 subfield three-code extremizer.

All code coordinates lie in the subfield F_q of F_{q^2}, so the counting
can be performed using ordinary arithmetic modulo q.  The ambient field size
is Q=q^2; each code atom therefore has weight 1/Q=q^-2.
"""
from collections import Counter

def audit(q: int):
    U=set(range(q//2))
    V=set(range(q))-U
    points=[]
    for a in range(q):
        C=0 if a in U else 1
        for b in range(q):
            points.append((C,a,b))
    assert len(points)==q*q

    counts=Counter()
    for C0,a0,b0 in points:
        for C1,a1,b1 in points:
            tau=(C1-C0)%q
            da=(a1-a0)%q
            db=(b1-b0)%q
            c=(da*db)%q
            if tau==1 and c!=0:
                counts[c]+=1

    expected=q*len(U)*len(V)
    assert set(counts)==set(range(1,q))
    assert set(counts.values())=={expected}

    Q=q*q
    weighted_energy=sum(v*v for v in counts.values())/(Q**4)
    exact=(q-1)*(q*len(U)*len(V))**2/(q**8)
    assert abs(weighted_energy-exact)<1e-15
    return weighted_energy

for q in (5,7,11,13,17,19):
    E=audit(q)
    print(f"q={q}: E_tau=1={E:.12g}, q*E={q*E:.12g}")

print("PASS")
