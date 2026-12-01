#!/usr/bin/env python3
"""Symbolic/algebraic checks for A03 affine tracking rigidity."""

from fractions import Fraction


def inv1(a,b):
    return a**3-b**3


def inv2(a,b):
    return a*b*(b-a)


def classify(a,b,c,d):
    assert a*b*(a-b)*c*d*(c-d) != 0
    assert inv1(a,b) == inv1(c,d)
    assert inv2(a,b) == inv2(c,d)
    return (c,d) == (a,b) or (c,d) == (-b,-a)


# Exhaustive small integer audit.
vals=range(-8,9)
pairs=[(a,b) for a in vals for b in vals if a*b*(a-b)!=0]
table={}
for a,b in pairs:
    table.setdefault((inv1(a,b),inv2(a,b)),[]).append((a,b))

for key, ps in table.items():
    for a,b in ps:
        allowed={(a,b),(-b,-a)}
        assert set(ps).issubset(allowed), (key,ps)

# Rational identity behind the proof.
for a,b in pairs:
    lhs=Fraction(-inv1(a,b),inv2(a,b))
    rhs=Fraction(a,b)+1+Fraction(b,a)
    assert lhs==rhs

print({
    "nondegenerate_pairs_checked":len(pairs),
    "invariant_fibres":len(table),
    "only_same_or_swap_reversal":True,
})
print("A03 affine pinned tracking rigidity: PASS")
