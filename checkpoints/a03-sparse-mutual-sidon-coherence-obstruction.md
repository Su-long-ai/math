# A03 checkpoint 27 — sparse rows plus mutual-Sidon still allow rank-one row coherence

## CLAIM

PROVED no-go.

There is an explicit finite-field family of row point sets with arbitrary
small common size H for which

[
E(S_u,S_v)<2H^2
]

for every pair of rows, yet the swapped Fourier tensors satisfy

[
rac{L_u(r,s)L_u(s,r)}{H}
=
rac{L_v(r,s)L_v(s,r)}{H}
]

for every u,v,r,s.

Take

[
S={(x,x^2):xin X},
qquad
S_u=S+(u,-u).
]

The parabola is Sidon in differences.  But

[
L_u(r,s)=e_p((r-s)u)L_0(r,s),
]

so the phase cancels after swapping r,s.

Thus even after checkpoint 26 forces

[
N_gle p^{1/4-delta/8+o(1)},
]

main's pairwise mutual-Sidon theorem ALONE cannot imply the missing
row-family large sieve.  The normalized row Gram may still be rank one.

## IMPACT

Do not try to close A03 using only:

- the new quarter-power row cap; and
- pairwise potential difference energy.

The next theorem must use an actually row-dependent cubic input:
moving branch divisors / induced sheet structure, or A01's row-distinct
cycle geometry.

## FILES

- notes/a03-sparse-mutual-sidon-coherence-obstruction.md
- experiments/a03_sparse_mutual_sidon_obstruction.py

## NEXT

Attack the anti-diagonal-translate coherence mechanism using the true row
equation P(x)-P(y)=g.

First target: prove that if two genuine score rows have swapped Fourier
tensors proportional on a positive-dimensional set of dual frequencies,
then their covers are geometrically isomorphic or related by an explicit
finite symmetry.  Checkpoint 24's branch-divisor separation would then rule
this out for g!=h, converting geometric distinctness into the exact
row-dependent input that the abstract model lacks.
