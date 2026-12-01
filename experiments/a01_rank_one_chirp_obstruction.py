"""Finite witnesses for the A01 rank-one chirp obstruction."""
from collections import Counter
from math import isqrt

def qr_set(p):
    return {x*x % p for x in range(1,p)}

def cyclic_interval(t,L,p):
    return {(t+i)%p for i in range(L)}

def additive_energy(B,p):
    r=Counter((x+y)%p for x in B for y in B)
    return sum(v*v for v in r.values())

for p in (101,211,401,809):
    L=2*isqrt(p)
    qr=qr_set(p)
    best=set()
    for t in range(p):
        B=qr & cyclic_interval(t,L,p)
        if len(B)>len(best):
            best=B
    # Averaging guarantees roughly L/2 residues in some cyclic interval.
    assert len(best) >= L*(p-1)//(2*p)
    E=additive_energy(best,p)
    # Cauchy lower bound using |B+B| <= 2L-1.
    assert E*(2*L-1) >= len(best)**4
    print(p, len(best), E, E/(len(best)**3))

print("PASS: critical-height quadratic-potential high-energy witnesses")
