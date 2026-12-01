# A05 — shared-endpoint record pairs are already at the scalar target

**Status.** This is a rigorous reduction for the main scalar energy and a clarification of the deterministic-core obstruction.  It does not prove a near-linear hereditary weighted core.

Let (Pinmathbb Z[X]) be a fixed cubic.  After deleting (O_P(1)) initial roots, work on a tail where the binary same-sign score equation
[
 P(u)+P(v)=c
]
has (O_{P,eta}(M^eta)) ordered lifts uniformly in (c); this is the divisor factorization already used in
`physical-random-selector-lambda-eight.md`.

For a four-distinct ordered record
[
 r=(x_1,x_2,x_3,x_4),qquad
 t(r)=P(x_1)-P(x_2)-P(x_3)+P(x_4),
]
let (mathcal R_t) be any subfamily of such records at exact level (t).

## Theorem — all shared-endpoint pairs cost only (M^eta n^5)

Let (Asubset[1,M]), (|A|=n).  The number of ordered pairs
[
 (r,r')inigcup_t mathcal R_t^2
]
with (r,r') at the same scalar level and sharing at least one physical root is
[
 oxed{O_{P,eta}(M^eta n^5).} 	ag{1}
]
The result remains true for any marked subfamilies, since they are pointwise dominated by the full count.

### Proof

Use a union bound over the (4	imes4=16) choices of a slot of (r) and a slot of (r') that carry the same physical root.

After identifying that pair of slots, equality (t(r)=t(r')) becomes one cubic equation in seven physical variables.  The identified root has coefficient (0) when the two original slot signs agree and coefficient (pm2) when they disagree.  The other six variables all have unit coefficients (pm1).

Among those six unit-coefficient slots, at least three have the same sign.  Choose two of them.  Fix the other five physical variables arbitrarily in (A).  The last two variables satisfy an equation
[
 P(u)+P(v)=c
]
up to an overall sign, with (c) now prescribed.  The uniform binary same-sign divisor bound gives (O_{P,eta}(M^eta)) ordered possibilities for ((u,v)), including the exceptional value of (c) covered by the tail factorization.

Hence one specified shared-slot pattern contributes
[
 O_{P,eta}(M^eta n^5),
]
and the constant union over 16 patterns proves (1).  Additional endpoint coincidences are simply overcounted, which is harmless.

The deleted (O_P(1)) initial roots are restored by fixing one such root first; the remaining count has one fewer free root and is absorbed into the same bound.

## Consequence for a fixed-power scalar excess

Suppose an eighth-energy branch contributes
[
 gg n^{5+delta}
]
for a fixed (delta>0), with the usual (M^eta=n^{o(1)}) losses.  By (1), after deleting every collision pair whose two four-root records share a physical endpoint, a
[
 n^{5+delta-o(1)}
]
subfamily remains in which the two records are endpoint-disjoint.

Thus, at the main residual scale, **large rooted stars are harmless**: pairs of edges inside one star share its center and belong to the target-sized term (1).

This resolves the apparent tension with
`a05-rooted-star-broad-label-obstruction.md`.  That note is still a genuine obstruction to the *strong hereditary weighted selector criterion* based on uniform fixed-level record multiplicity.  It is not an obstruction to the scalar (n^5) target itself.

## Matching interpretation

At one level (t), any collection of pairwise endpoint-disjoint records is a matching in the four-uniform record hypergraph.  The theorem says that a fixed-power global scalar excess cannot be explained by overlap pairs; it must create many cross-record comparisons between disjoint physical four-tuples.

The existing fixed-resultant theorem then applies without any repeated-root ambiguity:
[
 m(t,R)ll M^eta.
]
Hence any large endpoint-disjoint same-level family also realizes nearly as many distinct nonzero resultants as records, unless it lies in the already-paid (R=0) sector.

The next A05 interface should therefore distinguish two goals:

1. **main scalar proof:** work directly with endpoint-disjoint record pairs, where stars have already disappeared at (n^5);
2. **hereditary good-core extraction:** if one insists on a weighted-(Lambda(8)) core, use a criterion weaker than uniform (m_t=O(1)), because that criterion unnecessarily treats a large harmless star as bad.

This points toward a block/operator or collision-graph sparsification criterion rather than further pointwise fixed-level pruning.
