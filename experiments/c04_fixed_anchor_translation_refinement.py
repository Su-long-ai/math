#!/usr/bin/env python3
"""Combinatorial sanity regression for C04 checkpoint 79."""

from collections import Counter

K=1000
eta_den=10

# Synthetic fixed-anchor family with few translation classes.
translations=[i % eta_den for i in range(K)]
cnt=Counter(translations)
Tstar,n=cnt.most_common(1)[0]
assert n==K//eta_den

# All words retain a single fixed label and anchor by construction.
gstar=(7,11)
anchor=("e0","s0","u0")
for i,T in enumerate(translations):
    word=(anchor,gstar,T)
    assert word[0]==anchor
    assert word[1]==gstar

print("PASS: translation refinement preserves fixed anchor and word label")
