# General private necklaces: the long branch reduces to one n-power startup-prefix gap

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED reduction and normalization-sharp graph no-go. The unrestricted code budget remains OPEN.

The two-mark/local-label propagation theorem removes every later free root from
a private long necklace.  On an almost-regular physical carrier, the entire
remaining exponent loss is already present in the first four graph edges.

This note isolates that startup object exactly.  It also shows that ordinary
almost-regular graph counting misses the required estimate by exactly one
factor (n).  Therefore the next theorem must be genuinely cubic/multi-center;
another degree or path-count estimate cannot close the branch.

## 1. Canonical startup prefix

Use the same orientation as in
`support-general-private-necklace-two-mark-label-propagation.md`.

A startup consists of

[
(a_0,a_1,a_2; b_0,b_1; m_0,m_1)
	ag{1}
]

with

[
m_0inmathcal B(a_1,a_0),qquad
m_1inmathcal B(a_2,a_1),
	ag{2}
]

and

[
P(b_1)-P(b_0)
=
(m_1-m_0)+P(a_1)-P(a_0).
	ag{3}
]

The scalar determined by the prefix is

[
oxed{
t=m_0+P(a_0)-P(b_0).
}
	ag{4}
]

Require

[
R_tasymp U,
	ag{5}
]

all nonzero/role restrictions from the original extraction, and the genuine
endpoint-private witness lifts of the four represented cycle marks

[
m_0,quad m_0-H_0,quad m_1,quad m_1-H_1,
	ag{6}
]

where

[
H_0=P(a_1)-P(a_0),qquad
H_1=P(a_2)-P(a_1).
]

For counting, choose the canonical admissible lifts.  Every fixed numerical
startup (1) has only (M^{o(1)}) witness ambiguity because all four scores in
(6) are nonzero original cubic differences.

Let

[
mathfrak S_U
	ag{7}
]

denote the number of these canonical true startups on the retained hard
(U)-dyad/carrier.

Equivalently, (mathfrak S_U) counts the genuine four-edge physical prefixes

[
X_0-Y_0-X_1-Y_1-X_2
	ag{8}
]

with the original complementary witnesses retained.  On the induced long
branch, the two nonconsecutive cross cells are still required to be genuine
full-support holes; keeping those holes only decreases (mathfrak S_U).

## 2. Once a startup is fixed, the continuation costs only physical label menus

The propagation theorem shows that after (1) is fixed the remaining free
labels are

[
lambda_3,lambda_4,ldots,lambda_{2ell-3},
	ag{9}
]

exactly (2ell-5) labels.

If the corresponding prefix-measurable menu sizes are (K_j), then

[
oxed{
mathcal I_{ell,mathrm{carrier}}^{m priv}(U)
ll
M^{o(1)}
mathfrak S_U
prod_{j=3}^{2ell-3}K_j .
}
	ag{10}
]

This estimate counts only genuine original-root necklaces.  All remaining
holes, opposite-shore book conditions and final cyclic closure are filters.

## 3. Almost-regular consequence

Suppose the retained physical carrier has the true relevant row/column degree
bounds

[
Delta_jle M^{o(1)}d,qquad d:=U/n.
	ag{11}
]

After startup, (t) and the current graph anchor are known.  Choosing the
next physical cycle edge has at most (Delta_j) possibilities; every
nonzero edge score has only (M^{o(1)}) witness lifts; and the exact local
label is then determined.  Hence

[
K_jle M^{o(1)}d.
	ag{12}
]

Substitution in (10) gives

[
oxed{
mathcal I_{ell,mathrm{carrier}}^{m priv}(U)
ll
M^{o(1)}
mathfrak S_U d^{2ell-5}.
}
	ag{13}
]

Therefore the full requested long-necklace scale

[
M^{o(1)}n^3d^{2ell-2}
	ag{14}
]

follows from the single length-independent startup theorem

[
oxed{
mathfrak S_U
ll
M^{o(1)}n^3d^3.
}
	ag{15}
]

No further (ell)-dependent arithmetic estimate would be needed.

## 4. Pure graph counting misses (15) by exactly n

At fixed (t), forget the cubic labels, endpoint-private witnesses and holes
and retain only a bipartite almost-regular carrier with

[
m_tll M^{o(1)}nd
	ag{16}
]

edges and maximum degree

[
Deltall M^{o(1)}d.
	ag{17}
]

The number of oriented four-edge paths is at most

[
m_tDelta^3
ll
M^{o(1)}n d^4.
	ag{18}
]

The hard dyad contains at most

[
|mathcal T_U|
le
rac{sum_tR_t}{U}
ll
M^{o(1)}rac{n^4}{nd}
=
M^{o(1)}rac{n^3}{d}
	ag{19}
]

scalar values, using the original positive mass ledger
(sum_tR_tll n^4).

Thus the completely graph-theoretic startup estimate is only

[
oxed{
mathfrak S_U
ll
M^{o(1)}n^4d^3,
}
	ag{20}
]

exactly one factor (n) above (15).

This loss is not caused by later necklace length, local-label multiplicity,
the translated-roster base, or witness lifting.  All of those have already
been paid before (20).

## 5. The graph bound is normalization-sharp

A regular bipartite model with (n) vertices per shore, degree (d), and a
large family of scalar layers has

[
asymp n d^4
]

oriented four-edge paths per layer.  Induced-path / low-(C_4) models at
the appropriate sparse degree can keep the same path exponent.

Therefore one cannot replace the right side of (18) by (d^4), or obtain
the missing (n^{-1}), from almost-regularity, inducedness, or a generic
(C_4)-sparsity hypothesis alone.

This agrees with the positive-integer Sidon obstruction already in the
repository: support-level incidence geometry can retain the translated
rosters and holes while missing the cubic target by one power.

## 6. Exact arithmetic target

The long private branch is now reduced to the following statement.

> **Two-center cubic startup theorem.**  
> On the original hard (R_tasymp U) dyad, count the true endpoint-private
> induced prefixes (8), retaining the two rooted (X)-books, the true
> opposite secant (3), and the two full-support missing cross cells.  Prove
> [
> mathfrak S_Ull M^{o(1)}n^3(U/n)^3,
> ]
> or route every failure to a paid private (C_4), switched-scalar family,
> or bounded-degree characteristic-zero carrier.

This theorem is exactly one power stronger than the abstract graph ledger and
is sufficient for **every fixed long length simultaneously** through (13).

## 7. Equivalent label-resolved form

The startup path (8) consists of three consecutive true local six-root
transitions

[
(e_0,e_1,g_0),qquad
(e_1,e_2,g_1),qquad
(e_2,e_3,g_2),
	ag{21}
]

where the first and third physical shore chords share the genuine middle
root (a_1).

Thus (15) may equivalently be attacked as a three-transition
label-resolved estimate retaining the prescribed root sharing

[
g_0=(a_1,a_0),qquad
g_2=(a_2,a_1).
	ag{22}
]

A fixed local label is divisor-thin after its source witness is known, but
summing the broad labels separately loses the same factor (n).  The missing
gain must therefore use the coupling of at least the two physical centers in
(21)--(22), not another one-transition fibre theorem.

This is the precise place to try a two-center (TT^*), a genuine
characteristic-zero elimination, or a switched-level payment.
