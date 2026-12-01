# A04 checkpoint: four-cycle moment labels are generically full-dimensional

**PROVED.**

On the repository's genuine twelve-root rainbow four-cycle at (t=442),
consider the map from its 12 root variables to the four edge triples
[
(T_i,H_i,Q_i),qquad 1le ile4.
]
Its exact (12	imes12) Jacobian determinant at the witness is
[
-22516185600
e0.
]

Therefore the map is locally invertible.  Restricting the output to the
diagonal (T_1=T_2=T_3=T_4=t) shows that genuine equal-level four-cycles
fill a real-open set in
[
(t,H_1,ldots,H_4,Q_1,ldots,Q_4).
]

After substituting the four per-edge quartic resultant identities, there is
therefore **no additional universal polynomial relation** among the cycle's
((h,q,R)) labels caused solely by the common-level four-cycle incidence.

**Impact.**  The "mixed ((h,q,R)) cycle identity" route cannot close the
basic cycle by universal elimination.  A04 must attack the integer
full-propagation count (Z_k) from the existing disjoint-cycle transfer,
using genuinely arithmetic restrictions rather than a formal cycle
identity.

Proof: [note](../notes/a04-four-cycle-label-jacobian-obstruction.md).
Exact certificate:
[experiment](../experiments/a04_four_cycle_label_jacobian.py).
