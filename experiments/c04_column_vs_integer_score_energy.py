#!/usr/bin/env python3
"""Exact combinatorial regression for C04 checkpoint 72.

Checks the decomposition
    E_Z(S) = sum_tau sum_T m[tau,T]^2
and
    E_Fq(J) = sum_tau m_tau^2
for synchronized lifted score sets.
"""

from collections import Counter
from random import Random

def energy_integer(vals):
    c=Counter()
    for x in vals:
        for y in vals:
            c[y-x]+=1
    return sum(v*v for v in c.values())

def energy_mod(vals,q):
    c=Counter()
    for x in vals:
        for y in vals:
            c[(y-x)%q]+=1
    return sum(v*v for v in c.values())

def check(p,q):
    rng=Random(p*q+17)
    pinv=pow(p,-1,q)
    b={j:p*((j*pinv)%q) for j in range(q)}

    J=sorted(rng.sample(range(q), max(3,q//2)))
    ell={j:rng.randint(-5,5) for j in J}

    S={j:b[j]+p*q*ell[j] for j in J}

    table=Counter()
    mtau=Counter()
    for j in J:
        for jp in J:
            tau=(jp-j)%q
            T=S[jp]-S[j]
            assert T%q==tau
            table[(tau,T)]+=1
            mtau[tau]+=1

    ez=sum(v*v for v in table.values())
    eq=sum(v*v for v in mtau.values())

    assert ez==energy_integer(list(S.values()))
    assert eq==energy_mod(J,q)
    assert ez<=eq

for p,q in [(5,7),(7,11),(11,13),(13,17)]:
    check(p,q)

print("PASS: modular energy splits exactly by integer lift differences")
