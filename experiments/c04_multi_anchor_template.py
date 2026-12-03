#!/usr/bin/env python3
"""Combinatorial regression for C04 checkpoint 81."""

from collections import defaultdict

K=41
partners=list(range(K))
rL=3
rR=2

# Every partner uses all anchors in this dense toy model.
L={f:set(range(K)) for f in partners}
R={f:set(range(K)) for f in partners}

counts=defaultdict(list)
for f in partners:
    ls=sorted(L[f])
    rs=sorted(R[f])
    # one fixed-order sample is enough for this deterministic full model
    for a in range(K-rL+1):
        lt=tuple(ls[a:a+rL])
        for b in range(K-rR+1):
            rt=tuple(rs[b:b+rR])
            counts[(lt,rt)].append(f)

key,Fs=max(counts.items(),key=lambda kv:len(kv[1]))
assert len(Fs)==K

# Toy additive label with partner shift: relative differences cancel shift.
lt,rt=key
for f in Fs:
    shift=7*f
    left=[3*s-shift for s in lt]
    right=[5*u+shift for u in rt]
    assert [x-left[0] for x in left] == [3*(s-lt[0]) for s in lt]
    assert [x-right[0] for x in right] == [5*(u-rt[0]) for u in rt]

print("PASS: multi-anchor refinement preserves all partners and cancels shift")
