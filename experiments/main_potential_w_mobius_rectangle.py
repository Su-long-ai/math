#!/usr/bin/env python3
"""
Finite-field regression for the Möbius reparameterization of multiplicative
W-rectangles.

For potential points P_j=(A_j,B_j), W_jk=-(A_k-A_j)(B_k-B_j).
Fix s,s',r.  The relation
  W_sr W_s'r' = W_s'r W_sr'
is equivalent (off zero denominators) to r' lying on the unique Möbius
transform f with
  f(A_s)=B_s', f(A_s')=B_s, f(A_r)=B_r.
"""

import random

P = 1009

def inv(x):
    return pow(x % P, -1, P)

def W(Ps, Pr):
    a,b=Ps; x,y=Pr
    return (-(x-a)*(y-b)) % P

def mobius_value(Ps, Ps2, Pr, z):
    a,b=Ps
    c,d=Ps2
    x,y=Pr
    # k = ((x-c)/(x-a))*((y-d)/(y-b))
    k = (x-c)*inv(x-a) % P
    k = k*(y-d)*inv(y-b) % P
    if z == c:
        return b
    R = k*(z-a)*inv(z-c) % P
    if R == 1:
        return None  # point at infinity
    return (d-R*b)*inv(1-R) % P

rng=random.Random(20261204)
checked=0
for _ in range(20000):
    vals=rng.sample(range(1,P), 8)
    As,Bs,As2,Bs2,Ar,Br,Ar2,Br2=vals
    # enforce all denominators in the chosen affine chart nonzero
    if Ar in (As,As2) or Br in (Bs,Bs2):
        continue
    lhs=W((As,Bs),(Ar,Br))*W((As2,Bs2),(Ar2,Br2)) % P
    rhs=W((As2,Bs2),(Ar,Br))*W((As,Bs),(Ar2,Br2)) % P
    fv=mobius_value((As,Bs),(As2,Bs2),(Ar,Br),Ar2)
    relation=(lhs==rhs)
    incidence=(fv is not None and fv==Br2)
    assert relation==incidence
    # The three defining correspondences.
    assert mobius_value((As,Bs),(As2,Bs2),(Ar,Br),As)==Bs2
    assert mobius_value((As,Bs),(As2,Bs2),(Ar,Br),As2)==Bs
    assert mobius_value((As,Bs),(As2,Bs2),(Ar,Br),Ar)==Br
    checked+=1

print("PASS:",checked,"Möbius / W-rectangle equivalences")
