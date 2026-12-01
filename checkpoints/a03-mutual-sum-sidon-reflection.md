# A03 checkpoint 28 — mutual swapped-sum Sidon, with one bounded pure-cube exception

## CLAIM

PROVED.

For the normalized derivative-potential row curves D_G, a
positive-dimensional intersection

[
D_G = c-D_H
]

is possible only when

[
kappa=0,qquad c=0,qquad H^2=-G^2.
]

The reflection center is forced by degree-five terms to be
((-2kappa/3,-2kappa/3)); after centering, comparison of the row-dependent
term forces (H^2=-G^2), and the constant term then forces (kappa=0).

Therefore, away from this relation, every prescribed swapped potential sum

[
z(e)+operatorname{swap}(z(e'))=c
]

has at most 576 actual row-pair lifts.

The pure-cubic exceptional row graph has degree at most two, since each G
has at most two H with H^2=-G^2.  It can be paid by diagonal row energies.

Hence, after removing a bounded partner relation,

[
sum_{r,s}|L_G(r,s)|^2|L_H(s,r)|^2
ll p^2N_GN_H.
]

## IMPACT

Main already gives mutual-Sidon control for row DIFFERENCES.  A03 now has
the analogous theorem for the SWAPPED SUM geometry appearing in the
row-factorized tensor.

This rules out a genuine full-curve version of checkpoint 27's
anti-diagonal translation coherence.  Any remaining coherence must be
created by sparse physical subsets of geometrically distinct rows.

## FILES

- notes/a03-mutual-sum-sidon-reflection.md
- experiments/a03_mutual_sum_sidon_reflection.py

## NEXT

Test whether sparse subsets of DISTINCT genuine row curves can still
saturate the normalized swapped-tensor Gram at the quarter-power row scale.
If yes, record the actual cubic obstruction. If no, convert the two-sided
Sidon package into the missing family large sieve.
