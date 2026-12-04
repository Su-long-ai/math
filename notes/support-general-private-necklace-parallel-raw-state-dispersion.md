# General private necklaces: parallel common-level bundles are pointwise raw-state dispersed

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED exact fixed-position dispersion for the parallel-chain carrier. No nonprincipal lower is claimed.

The main-integrator parallel-chain bridge produces
(K^2-O(KnM^{o(1)})) good ordered pairs of endpoint-private witness chains
when a fixed cubic increment word has (K) exact full-label words.

Every good pair gives a common exact nonzero level
[
Delta=d'_0-d_0
]
and, at each bundle position (j), one four-root record with complete raw
state
[
Omega_j
=
Xi'_j-Xi_j
=
(Delta J_j,Delta Q_j,Delta).
]

The point of this note is that one fixed (Omega_j) cannot carry many of
the good pairs.  The standard four-root divisor identity makes the map from a
good chain pair to its raw state at any one fixed position
(M^{o(1)})-to-one.

Thus the positive (K^2) pair mass is **forced to disperse across
(K^{2-o(1)}) exact raw states at every bundle position**.  This rules out a
naive fixed-mode pigeonhole as the next signed step.

## 1. Four roots at one bundle position are genuinely distinct

Fix one good ordered pair of canonical parallel chains
[
mathcal C,mathcal C'.
]
At position (j), write their witness chords as
[
(u_j,v_j),qquad (u'_j,v'_j).
]

Each chain is endpoint-private, and the two chains were selected to be
root-disjoint.  Hence
[
u_j,v_j,u'_j,v'_j
]
are four pairwise distinct actual integer roots.

The common level is
[
Delta
=
P(u'_j)-P(v'_j)-P(u_j)+P(v_j)
=
d'_j-d_j
=
d'_0-d_0

e0.
	ag{1}
]

## 2. Fixed complete raw state has only subpower many physical lifts

Fix one exact triple
[
Omega=(H,Q,Delta),
qquad Delta
e0.
	ag{2}
]

A physical realization is an ordered four-root tuple
[
(u,v,u',v')
]
satisfying
[
(u'-v')-(u-v)=H,
	ag{3}
]
[
(u'^2-v'^2)-(u^2-v^2)=Q,
	ag{4}
]
[
P(u')-P(v')-P(u)+P(v)=Delta.
	ag{5}
]

After the fixed integral depression of (P), equations (3)--(5) also fix
the corresponding pure cubic subtotal (C).

For four distinct roots the exact identity gives
[
H^4+3Q^2-4HC
=
12(u'-u)(u'-v)(v'-u)(v'-v)

e0
	ag{6}
]
up to the harmless fixed sign/order convention.

The nonzero integer on the left has polynomial height.  Its four nonzero
cross factors therefore have only (M^{o(1)}) divisor patterns.  They
determine the four roots up to common translation.  If (H
e0), the
quadratic subtotal fixes that translation; if (H=0), then (Q
e0) on
the all-distinct nontrivial branch and the cubic subtotal fixes it.

Consequently
[
oxed{
#{(u,v,u',v')in A^4:
Omega(u,v;u',v')=Omega, 	ext{four roots distinct}}
ll M^{o(1)}.
}
	ag{7}
]

This is the same characteristic-zero full-moment fibre mechanism used in the
single-transition word, now applied to the **between-chain** record.

## 3. Raw-state support of good chain pairs

Let
[
mathcal P
]
be the good ordered chain pairs from the parallel-chain theorem.  Thus
[
|mathcal P|
ge
K^2-O_m(KnM^{o(1)}).
	ag{8}
]

For a fixed bundle position (j), map
[
Phi_j:mathcal P	omathbf Z^3,qquad
(mathcal C,mathcal C')mapstoOmega_j.
	ag{9}
]

If (Phi_j) takes one prescribed value (Omega), the two witness chords
at position (j) are one of only (M^{o(1)}) physical four-root
realizations by (7).

Because one canonical chain was selected per full-label word, a fixed pair of
physical chords at position (j) belongs to only (M^{o(1)}) selected chain
pairs: fixing each chord fixes its cubic score and hence the initial score of
its chain, and a fixed initial score supports only (M^{o(1)}) selected
chains for the fixed cubic increment word.

Therefore
[
oxed{
max_{Omega}
|Phi_j^{-1}(Omega)|
le M^{o(1)}.
}
	ag{10}
]

Combining (8)--(10),
[
oxed{
|Phi_j(mathcal P)|
ge
M^{-o(1)}
left(K^2-O_m(KnM^{o(1)})ight).
}
	ag{11}
]

In particular, if
[
Kge n^{1+eta},
]
then for every fixed bundle position
[
oxed{
|Phi_j(mathcal P)|
ge K^{2-o(1)}.
}
	ag{12}
]

## 4. Fixed exact level version

For one nonzero exact level (Delta), let
[
mathcal P_Delta
=
{(mathcal C,mathcal C')inmathcal P:
d'_0-d_0=Delta}.
]

Then the same proof, now with the cubic coordinate already fixed, gives
[
oxed{
#{(Delta J,Delta Q):
(Delta J,Delta Q,Delta)
	ext{ occurs at position }j}
ge
M^{-o(1)}|mathcal P_Delta|.
}
	ag{13}
]

Thus even within one common exact level the pair population cannot hide in a
short list of exact lower raw moments.

## 5. Consequence for the signed successor

The original common-frequency receiver gives strong upper bounds on a
**prescribed** relative raw/frequency label.  Equation (12) shows that the
parallel positive carrier does not automatically create such concentration:
its one-position raw states are almost maximally dispersed.

Therefore the following shortcut is invalid:

[
K^2	ext{ positive parallel pairs}
Longrightarrow
	ext{one exact raw state with polynomial mass}.
]

The next signed theorem must instead use the **joint multi-position
distribution**
[
(Omega_0,Omega_1,Omega_2,Omega_3)
]
and its exact increments
[
Omega_{j+1}-Omega_j=L'_j-L_j,
]
or combine this dispersion with the inherited high-(R) clique and holes.

This is consistent with the existing factor-(n) effective-rank obstruction:
one-position coherence is not supplied for free.
