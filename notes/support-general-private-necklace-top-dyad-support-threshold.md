# General private necklaces: at the top dyad, low three-transition support is already target-scale

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED support-threshold reduction. At (Uasymp n^2), every unclosed startup automatically lies in the parallel common-level carrier regime.

Combine the two-center startup reduction, the rainbow true-edge-score
refinement, and the main-integrator full-label bridges.

For a true four-edge startup, keep the three cubic increments

[
mathbf D=(D_0,D_1,D_2)
=
(-H_0,G_1,-H_1).
]

Let (K_U(mathbf D)) be the number of exact three-transition full-label
words with cubic coordinates (mathbf D) which occur on at least one
canonical true startup in the original hard (R_tasymp U) dyad.

The number of physically realizable cubic increment words is at most (n^5).
Consequently, a uniform support cap (K_0) costs at most
(M^{o(1)}n^5K_0) startups.

Writing (d=U/n), the target startup budget is (n^3d^3).  Hence the whole
sector

[
K_U(mathbf D)le
K_*(d):=rac{d^3}{n^2}
]

is already target-scale.  At the top dyad (dasymp n), this threshold is
exactly (K_*asymp n).  Therefore every surviving top-dyad word has
(Kgg nM^{-o(1)}), precisely the threshold at which almost all parallel
chain pairs are root-disjoint and generate common exact-level four-record
bundles.

## 1. Number of cubic increment words

A physical startup has actual shore roots

[
a_0,a_1,a_2,qquad b_0,b_1,
]

with

[
D_0=P(a_0)-P(a_1),
]
[
D_1=P(b_1)-P(b_0),
]
[
D_2=P(a_1)-P(a_2).
]

Thus the map

[
(a_0,a_1,a_2,b_0,b_1)mapsto(D_0,D_1,D_2)
]

shows immediately that the number of realizable ordered increment words is
at most

[
oxed{n^5.}
	ag{1}
]

Root distinctness and all private masks only decrease this number.

The nonzero cubic difference divisor theorem also says that one numerical
word has only (M^{o(1)}) physical shore-root lifts, but (1) is enough for
the present ledger.

## 2. Fixed word support counts startups up to subpower multiplicity

Fix (mathbf D).  A three-transition full-label word

[
(L_0,L_1,L_2)
]

with cubic coordinates (mathbf D) has only (M^{o(1)}) physical
witness-chain lifts by the full transition-word fibre theorem.

Conversely, the canonical startup choice assigns one such exact label word to
every true startup.  The physical shore-root lift of (mathbf D), the
witness lifts and role choices all have only subpower multiplicity.

Therefore, if (mathfrak S_U(mathbf D)) denotes the startup count on this
word,

[
oxed{
mathfrak S_U(mathbf D)
le
M^{o(1)}K_U(mathbf D).
}
	ag{2}
]

Summing,
[
oxed{
mathfrak S_U
le
M^{o(1)}
sum_{mathbf D}K_U(mathbf D).
}
	ag{3}
]

## 3. Low-support sector

Let
[
d=U/n.
]

For any threshold (K_0), equations (1)--(3) give

[
sum_{mathbf D:K_U(mathbf D)le K_0}
mathfrak S_U(mathbf D)
le
M^{o(1)}n^5K_0.
	ag{4}
]

The required startup target is

[
M^{o(1)}n^3d^3.
	ag{5}
]

Thus choosing

[
oxed{
K_*(d)=d^3/n^2
}
	ag{6}
]

pays the entire low-support sector:

[
oxed{
K_U(mathbf D)le K_*(d)
quadLongrightarrowquad
	ext{total contribution }ll
M^{o(1)}n^3d^3.
}
	ag{7}
]

For (d<n^{2/3}), (K_*(d)<1) and this particular pruning is vacuous; the
lower/middle dyads still require the multi-turn arithmetic tools.

## 4. Exact top-dyad threshold

At

[
Uasymp n^2,qquad dasymp n,
]

equation (6) becomes

[
oxed{
K_*(d)asymp n.
}
	ag{8}
]

Therefore all three-transition words with

[
K_U(mathbf D)le M^{-o(1)}n
]

are already inside the desired startup budget.

Every genuinely unclosed top-dyad word can be assumed to satisfy

[
oxed{
K_U(mathbf D)gg nM^{o(1)}
}
	ag{9}
]

after harmless dyadic/subpower slack.

## 5. The high-support top sector enters both latest main bridges

For a word satisfying (9):

1. **rainbow high-(R) clique.**  
   The true-edge-score rainbow extraction makes all four cubic partial sums
   distinct.  The full-label block theorem therefore gives an original
   scalar (K_4) whose six pairwise differences obey
   [
   R_	auge M^{-o(1)}K_U(mathbf D).
   ]

2. **parallel common-level bundles.**  
   Since (Kgg nM^{o(1)}), all but
   (O(KnM^{o(1)})) of the (K^2) canonical chain pairs are root-disjoint
   and have distinct initial scores.  Hence
   [
   K^{2-o(1)}
   ]
   pairs yield four endpoint-disjoint records on one common exact nonzero
   level.

3. **inherited holes.**  
   Each constituent startup retains
   [
   d_0+D_1
otin V,qquad
   d_0+D_0+D_2
otin V.
   ]
   Thus neither bridge has forgotten the two full-support cross holes.

So the top-dyad long branch has the exact dichotomy

[
oxed{
	ext{target-paid low support}
quad	ext{or}quad
left(
	ext{high-}R K_4
+
	ext{two holes}
+
	ext{common-level four-record carrier}
ight).
}
	ag{10}
]

No intermediate support range remains at (Uasymp n^2).

## 6. Scope

Equation (10) is a replacement reduction, not a proof of the top-dyad
carrier itself.  The remaining high-support sector still needs the missing
one-power multi-center/signed estimate.

For lower (d), the support threshold (d^3/n^2) lies below (n), so
there is an intermediate range which does not yet produce almost-all
root-disjoint parallel pairs.  That range remains part of the lower/middle
private-wheel problem.
