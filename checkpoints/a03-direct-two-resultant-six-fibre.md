# A03 checkpoint 15 — direct two-resultant-difference fibre <= 6 on generic rich triple fans

## CLAIM

PROVED.

For three outer pair vertices U_0,U_1,U_2, write

s_i=x_i+w_i,
p_i=x_i w_i.

For an inner pair V with r=y+z, v=yz, each difference

D_0i=R(U_0,V)-R(U_i,V)

has the form

D_i=Q_i(r)+v L_i(r),

with Q_i quadratic and L_i linear.

Fixing (D_01,D_02) and eliminating v gives a cubic F(r). Its leading
coefficient is

Delta_012
=
det[[1,s_0,p_0],[1,s_1,p_1],[1,s_2,p_2]].

If Delta_012 !=0 and L_1,L_2 have no common root, then every fixed exact
(D_01,D_02) has at most

3 possible r * 1 v * 2 ordered (y,z) = 6

inner-pair lifts.

The bad outer triples are negligible:

- Delta_012=0 means the three (s,p) pair-coordinate points are collinear.
  Any line contains O(n) physical pair points, so there are O(n^5) such
  triples.
- L_1,L_2 sharing a root leaves U_2 on one fixed quadratic relation; for
  fixed U_0,U_1 there are O(n) choices, hence O(n^5) triples.

A04 has n^(6-o(1)) rich outer triples, so n^(6-o(1)) generic rich triples
remain. Every one has n^(2-o(1)) common neighbors and therefore realizes

n^(2-o(1))

distinct exact achieved resultant-difference pairs.

## IMPACT

The maximal two-dimensional achieved-resultant support on rich triple fans
does not need any first-prime eliminant. The pointwise physical fibre is
absolute 6, stronger than the recent prime/eliminant M^o(1) fibre.

The first-prime triple is still useful as a color, but no further uncolored
resultant-difference energy theorem is needed here.

## FILES

- notes/a03-direct-two-resultant-six-fibre.md
- experiments/a03_direct_two_resultant_six_fibre.py
- this checkpoint

## NEXT

Use the constant-fibre (D_01,D_02) image as the base coordinate for the
cross-prime signed problem. Any remaining loss is genuinely color/weight
coupling, not achieved-resultant multiplicity.
