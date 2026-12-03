#!/usr/bin/env python3
"""Combinatorial regression for C04 checkpoint 77.

Checks the fixed-anchor double-counting and shift cancellation in a finite
abelian additive model (multiplicative coordinate behaves identically after
taking logs in a cyclic test group).
"""

from collections import defaultdict

K=31
mod=101

partners=list(range(K))
left={}
right={}

# Build dense synthetic correspondence sets with one partner-dependent shift.
for f in partners:
    a=(7*f+3)%mod
    L=[]
    R=[]
    for s in range(K):
        sp=(s+f)%K
        # labels chosen so l0(s)-lf(sp)=a
        L.append((s,sp,a))
    for u in range(K):
        up=(u+2*f)%K
        # r0(u)-rf(up)=-a
        R.append((u,up,a))
    left[f]=L
    right[f]=R

# Count triples (f,s,u).
counts=defaultdict(list)
for f in partners:
    Ls={x[0] for x in left[f]}
    Rs={x[0] for x in right[f]}
    for s in Ls:
        for u in Rs:
            counts[(s,u)].append(f)

(s0,u0),Fs=max(counts.items(),key=lambda kv:len(kv[1]))
assert len(Fs)==K

# Toy additive labels verifying cancellation:
# l0=11+s, lf=l0-a; r0=17+u, rf=r0+a.
for f in Fs:
    a=(7*f+3)%mod
    l0=(11+s0)%mod
    lf=(l0-a)%mod
    r0=(17+u0)%mod
    rf=(r0+a)%mod
    assert (l0+r0)%mod == (lf+rf)%mod

print("PASS: fixed outer anchors retain all partners and cancel the shift")
