#!/usr/bin/env python3
"""Exact star arithmetic with actual old anti-lags and private determinants."""
from fractions import Fraction
from itertools import combinations
from math import gcd, prod
from pathlib import Path
import runpy

data=runpy.run_path(str(Path(__file__).with_name(
    "check_regular_macro_native_prime_and_antilag_menu.py")))
arms=data["best"][:6]
assert len(arms)==6
D=[a[5] for a in arms]
P=[a[0] for a in arms]
q0=data["q0"]
F0=data["fs"]
q=data["q"]
source=F0[:4]
h=F0[4]
physical=[]
for p,u,_,C,old,d,_ in arms:
    moving=(6*u**3-q**6,6*q*q*u*u,6*u**3+q**6)
    a=h**3-moving[0]**3-moving[1]**3+moving[2]**3
    t=source[0]**3-source[1]**3-h**3+moving[0]**3
    assert a==C and t==p*d
    physical.extend(moving)
assert len(set(source+(h,)+tuple(physical)))==23
assert all((pj*dj)%pi for i,pi in enumerate(P) for j,(pj,dj) in enumerate(zip(P,D)) if i!=j)
known=q0*abs(h**3-source[0]**3+source[1]**3)
packets=[]
for i,di in enumerate(D):
    forb=known*prod(p*d for j,(p,d) in enumerate(zip(P,D)) if i!=j)
    packet=di//gcd(di,pow(forb,di.bit_length(),di))
    assert packet>max(physical) and gcd(packet,forb)==1
    packets.append(packet)
assert all(gcd(a,b)==1 for a,b in combinations(packets,2))
recsum=sum((Fraction((-1)**i,d) for i,d in enumerate(D)),Fraction(0))
assert recsum.denominator%prod(packets)==0
print("real_same_prefix_arms",len(arms),"actual_primes",P,
      "old_sameQ",q0,"private_packet_digits",min(len(str(x)) for x in packets),
      "forced_denominator_digits",len(str(prod(packets))))
