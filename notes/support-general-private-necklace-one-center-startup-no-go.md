# General private necklaces: one translated center is normalization-sharp and cannot supply the missing (n^{-1})

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED no-go for every positive one-center / two-edge startup strategy. The unrestricted necklace budget remains OPEN.

The current long-necklace target is
[
mathcal I_ell(U)
ll
M^{o(1)}n^3d^{2ell-2},
qquad d:=U/n.
	ag{1}
]
A tempting route is to start from one genuine two-edge wedge at one physical
translated center, prove a sharp six-root or shared-center estimate there, and
then continue the remaining cycle at degree (d).

That strategy cannot close the positive code budget.  The obstruction is
already forced by Cauchy on the **original positive row loads** and is sharp
even when those loads are perfectly uniform.

No arithmetic relaxation is used in this note.

## 1. Original positive right-center loads

Work at one exact nonzero scalar (t) in the original hard dyad
[
R_tasymp U.
]
Use root-level notation so score multiplicities are automatically retained.
For an actual right anchor root (yin A), put
[
oxed{
A_t(y)
:=
sum_{substack{xin A\P(x)
e P(y)}}
r!left(t-P(x)+P(y)ight),
}
	ag{2}
]
with (r(0)=0).  Any of the current vertex colours, endpoint-disjoint masks,
or private working-edge cuts may be inserted; on the retained hard piece the
total mass remains a fixed/subpower fraction of (U).

Without such optional pruning,
[
oxed{
sum_{yin A}A_t(y)=R_t.
}
	ag{3}
]

Thus (A_t(y)) is exactly the positive load of genuine original edge records
through the physical right center (y).

## 2. Two-edge wedges have an unavoidable (U^2/n) floor

The positive number of ordered pairs of original edge records sharing the
same right anchor is
[
W_t^{(R)}
:=
sum_{yin A}A_t(y)^2.
	ag{4}
]
Cauchy gives
[
oxed{
W_t^{(R)}
ge
rac{R_t^2}{n}
asymp
rac{U^2}{n}
=
n d^2.
}
	ag{5}
]

Equality is attained at the normalization level when the hard mass is
perfectly uniform across the (n) available right anchors:
[
A_t(y)asymp U/n=d.
]
So (5) is not an artefact of concentration or a bad dyadic split.

The same statement holds on the left shore.

## 3. Signed-triple center form of the same obstruction

Define the genuine signed-triple representation function
[
T(C)
:=
#{(x,u,v)in A^3:
u
e v, 
P(x)+P(u)-P(v)=C},
	ag{6}
]
with whichever fixed role colours are currently retained.

For the unpruned root-level scalar,
[
A_t(y)=T(t+P(y))
	ag{7}
]
up to the harmless (P(x)=P(y)) exclusions already removed in the private
preparation.  Hence
[
R_t
=
sum_yT(t+P(y))
	ag{8}
]
and
[
oxed{
sum_yT(t+P(y))^2
ge
R_t^2/n.
}
	ag{9}
]

Thus replacing the two-edge wedge by a centered cubic-sixth-moment or
signed-triple-center formulation does **not** alter the normalization loss.

This is the same positive object in different coordinates.

## 4. Why one-center startup misses the necklace target by exactly (n)

Suppose a code is rooted at one genuine two-edge wedge and the remaining
(2ell-3) vertex choices are bounded by the true almost-regular hard degree
(Dasymp M^{o(1)}d).  This is the optimistic continuation count: the final
cycle-closing edge is only checked, not freely chosen.

The one-center positive ledger then has scale at least
[
rac{U^2}{n},d^{2ell-3}
=
n d^{2ell-1}
	ag{10}
]
per hard scalar before any genuinely multi-center constraint is used.

By contrast, after the usual global hard-level normalization the code-budget
shape requires the startup contribution to behave as though the two-edge
piece cost only
[
d^2=rac{U^2}{n^2}.
	ag{11}
]
Equations (5) and (11) differ by the exact factor
[
oxed{n.}
]

Therefore no positive theorem that only improves the arithmetic description
**inside one shared physical center** can supply the final (n^{-1}).
A sharper divisor theorem for one wedge, a bounded one-center fibre, or a
shared-center Schatten estimate may be useful for signed/off-diagonal sectors,
but it cannot by itself close the positive long-necklace census.

## 5. Relation to the centered sixth-moment wedge

If the right center is forgotten and one sums the actual six-root wedges by
their common signed-triple score, one encounters
[
sum_H r(H)R_H,
	ag{12}
]
equivalently the centered one-phase cubic sixth-moment correlation after
restoring the zero score.

Even a hypothetical optimal
[
sum_H r(H)R_Hll M^{o(1)}n^3
	ag{13}
]
does not remove the one-center normalization floor once the hard scalar
(t) and its translated anchor are restored: (9) forces the row-square
mass (R_t^2/n) at every hard (t).

Thus the generic shifted-sixth-moment barrier and the present positive
normalization obstruction are distinct.  Solving only (13) is not enough for
the necklace target.

## 6. Exact successor forced by the no-go

Any successful positive proof must use information involving at least two
different physical centers / turns before applying positivity.  Legal
possibilities include:

1. a two-center codegree or (TT^*) estimate that retains the two actual
   translated rosters;
2. a genuine multi-turn restricted convolution using the full transition
   labels from B12;
3. coupling one represented turn to an actual missing corner at another
   turn;
4. a switched-level / characteristic-zero carrier forced by several
   distinct centers.

The result rules out a whole class of false successors:

- another bounded fibre theorem for one rooted transition;
- another one-center curve theorem;
- a positive shared-center (S_4) estimate used as if it were an
  off-diagonal cancellation;
- a centered-sixth estimate with the translated center summed back
  independently.

**Next target:** construct a two-center state whose diagonal is already paid
and whose off-diagonal common-center codegree is subpower, or prove that the
remaining all-distinct-center sector forces a bounded-degree exact carrier.
