# General private necklaces: fixed cubic increment words have subpower closed-word copy load

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED the weighted prefix/copy-map bound required by the current main P0-C on every fixed true cubic increment word. This is a replacement terminal for the bank-first long branch; it does not assert the standalone unrestricted positive code inequality for arbitrary abstract code families.

The current main integrator has isolated one remaining non-isometry in the
centered literal-B09 closed-word proof:

[
J:
	ext{one physical Gram state}
longmapsto
	ext{all retained closed-word prefixes containing it}.
]

All later B09 characters, graph-gap phases, exact carries and deterministic
masks are Hilbert unitaries/projections, while the root-injective all-(delta)
physical relation already has weighted Schur norm (O(n^{-1})).

This note proves that on the actual private-necklace branch, **after fixing
the cubic increment word**, the map (J) has only subpower norm.

No canonical one-cycle-per-edge selection is used.  The complete physical
chain family is retained, so the attached-cycle Fourier-cancellation no-go
does not apply.

## 1. Fix one true cubic increment word

Fix the even private length
[
m=2ell
]
and an exact cubic increment word
[
mathbf D=(D_0,ldots,D_{m-1}),
qquad
D_j
e0,
qquad
sum_jD_j=0.
	ag{1}
]

Put
[
p_0=0,qquad
p_j=sum_{a<j}D_a.
	ag{2}
]

On the true-edge-score rainbow branch the proper partial sums are distinct.

A physical witness chain
[
mathcal C=(c_0,ldots,c_{m-1})
	ag{3}
]
realizing (mathbf D) has one exact initial witness score
[
s=d(c_0)
]
and therefore
[
oxed{
d(c_j)=s+p_j
}
	ag{4}
]
for every position.

Every score in (4) is a genuine nonzero cubic difference.

Let
[
L:=max_{v
e0}r(v)=M^{o(1)}
	ag{5}
]
be the usual exact binary cubic row bound.

## 2. One fixed physical witness chord fixes the common exact score translation

Fix a position (j) and one actual ordered witness chord
[
c_j=(u_j,v_j).
	ag{6}
]

Its exact integer score
[
d(c_j)=P(u_j)-P(v_j)
]
is known.  Equation (4) therefore fixes the initial score exactly:
[
oxed{
s=d(c_j)-p_j.
}
	ag{7}
]

Consequently every witness score at every other position is fixed.

Before imposing endpoint privacy or any necklace compatibility, the number of
possible ordered witness chords at position (i) is at most
[
r(s+p_i)le L.
	ag{8}
]

Hence the number of complete witness streams containing the prescribed
(c_j) is at most
[
oxed{
L^{m-1}=M^{o(1)}.
}
	ag{9}
]

All witness-disjointness and role restrictions only decrease this number.

## 3. The two true translated root rosters add only subpower multiplicity

The cubic coordinates (D_j) alternate between the genuine nonzero shore
secants, with the fixed orientation:
[
D_{2i}=-H_i,
qquad
D_{2i+1}=G_{i+1}.
	ag{10}
]

Thus the complete numerical secant streams on both translated rosters are
fixed by (mathbf D).

For one shore, choose the first ordered root pair representing its first
nonzero secant.  There are at most (L) choices.  Every subsequent required
secant row also has at most (L) ordered root-pair representations before
the shared-root stitching condition is imposed.

Therefore the number of possible actual (X)- and (Y)-root rosters is
bounded by
[
L^{O(m)}=M^{o(1)}.
	ag{11}
]

The stitching, simplicity, common-translate and full-support-hole conditions
only delete candidates.

Once the first witness score and one pair of shore bases are known, the
original scalar is fixed by
[
t=d_0+X_0-Y_0.
	ag{12}
]

Hence a fixed physical witness chord in a fixed position belongs to only
[
oxed{
M^{o(1)}
}
	ag{13}
]
complete true endpoint-private necklace lifts with the prescribed cubic
increment word.

This count retains the original integer roots and both translated rosters.

## 4. A fixed local transition or Gram state has the same bound

If the distinguished physical state is a local transition
[
T_j=(c_j,c_{j+1}),
	ag{14}
]
rather than one chord, it contains (c_j) and therefore inherits (13).

Likewise any main-C01/B09 physical Gram state which contains the actual
distinguished chord or distinguished four-root transition fixes at least one
exact chord score, and hence the same initial score (s).

Thus, after the fixed finite role/position conventions are included,
[
oxed{
sup_e
#Pi_{mathbf D}(e)
le
M^{o(1)},
}
	ag{15}
]
where (Pi_{mathbf D}(e)) is the family of retained physical
closed-word prefixes with cubic word (mathbf D) in which the physical
state (e) occurs in the distinguished role.

The factor from the (m=O_ell(1)) possible positions is absorbed in the
subpower notation.

## 5. The weighted copy load is also subpower

Use exactly the physical Hilbert factorization of
`integrator-hilbert-all-delta-b09-composition-gate.md`.

The true conditional-state atom keeps its original row normalization
[
omega_e=rac1{n^2N_{g(e)}}.
	ag{16}
]

This weight is **not** moved into the copy incidence.

After the physical atom is extracted, every prefix coefficient
[
a_{e,pi}
]
coming from deterministic chain retention, endpoint/hole masks, role
selectors and phase-free incidence satisfies
[
|a_{e,pi}|le1.
	ag{17}
]

Therefore (15) gives
[
oxed{
sup_e
sum_{piinPi_{mathbf D}(e)}
|a_{e,pi}|^2
le
M^{o(1)}.
}
	ag{18}
]

Equivalently,
[
oxed{
|J_{mathbf D}|
le
M^{o(1)}.
}
	ag{19}
]

No row population has been crossed, copied, or renormalized.

## 6. Why this is not the forbidden target-dependent attached-cycle selection

The bad construction in the attached-cycle no-go chooses a private cycle
**after seeing the distinguished target edge**, causing the complementary
Fourier phase to become a function of that target and cancel the intended
character.

Nothing of that kind occurs here.

The family
[
Pi_{mathbf D}
]
is the full physical family with one fixed cubic increment word.  It is
defined before

- choosing a distinguished B09 position;
- choosing a character;
- choosing a graph-gap frequency;
- choosing a Mellin/carry frequency.

Every physical chain remains a genuine common-boundary object shared by all
edge positions.

Changing the distinguished position merely reads another state from the same
already-retained chain.

Thus (19) is a true common-prefix incidence bound, not a target-specific
cycle attachment.

## 7. Composition with the root-scale all-delta Schur theorem

Main now proves, on the same bank-first globally root-injective carrier,
that the physical all-(delta) Gram operator has
[
oxed{
|mathbb K_{m all-delta}|
ll n^{-1}
}
	ag{20}
]
even with arbitrary contraction-valued Hilbert decorations.

All nondistinguished literal B09 phases, graph-gap phases, exact carry and
deterministic physical masks are such contractions/unitaries.

Combining (19) and (20),
[
oxed{
|mathbb K_{m all-delta}J_{mathbf D}|
le
M^{o(1)}n^{-1}.
}
	ag{21}
]

So the closed-word physical synthesis on one fixed cubic increment word
retains the full one-power Schur gain.

There is no remaining positive power from prefix replication.

## 8. The alternating one-chain B09 factorization is compatible

For a parallel pair of closed chains with this same word,
[
mathcal H_{m alt}(mathcal C,mathcal C')
=
mathfrak h(mathcal C)mathfrak h(mathcal C').
]

For fixed multiplicative character (chi),
[
chi(mathfrak h(mathcal C))
]
is a product of literal edge phases times a diagonal score gauge.

Hence it is one of the contraction/unitary decorations allowed in (20).

The exact principal/nonprincipal Fourier decomposition can therefore be
performed **after** the copy map (19) without losing the (n^{-1}) physical
Schur scale.

This is precisely the proof order demanded by P0-C.

## 9. Consequence for the current long-necklace frontier

The current main handoff states that P0-C has one remaining non-isometric
operation: the physical-state-to-prefix copy map.

Equation (19) proves the requested bound on every fixed true cubic increment
word.

Therefore:

[
oxed{
	ext{fixed cubic word}
+
	ext{bank-first root injectivity}
+
	ext{true private necklace}
Longrightarrow
	ext{P0-C copy gate paid up to }M^{o(1)}.
}
	ag{22}
]

This is a **replacement closure** for the signed centered route on the
fixed-word long branch.

It does not by itself prove the standalone positive combinatorial statement
[
mathcal I_ell(U)
ll
M^{o(1)}n^3(U/n)^{2ell-2}
]
for every unrestricted code family.

Instead, it shows that the actual excess-carrying bank-first long branch no
longer needs that positive code estimate at the final signed one-power gate:
the exact physical closed-word operator already has the required
(n^{-1}) contraction.

## 10. Top-dyad interface

At the top dyad, the earlier support decomposition proves:

- words with
  [
  K(mathbf D)lesssim n
  ]
  are already at the positive startup target;
- every unclosed word in a fixed-power excess has
  [
  K(mathbf D)ge n^{1+eta}
  ]
  after the usual excess localization.

The present theorem applies **word by word** to every such high-support
block.  No summation over all (n^5) words is inserted inside the copy
operator.

Thus the old high-support obstruction

[
	ext{broad full-label word}
longrightarrow
	ext{many copied closed prefixes}
]

is removed: within the word, one physical state has only subpower prefix
load.

Any surviving top-dyad obstruction must therefore occur outside the
P0-C copy mechanism itself—for example in the separate positive
superwide-(C_4) label problem or in a proof step not represented by the
current all-(delta) closed-word operator.

## 11. Guardrail

Do **not** multiply (21) by an additional local (1/p) B09 energy factor
and claim (n^{-2}).

The statement proved here is exactly what main requires to make the existing
one-power root-scale contraction legal.

The (n^{-1}) in (21) is the target-safe physical contraction; the
character projectors remain part of its Hilbert decoration/proof order.

## 12. Updated successor for the general-necklace project

For the bank-first excess-carrying long branch, the highest-value work is no
longer another local code-budget estimate or another B09 principal-component
classification.

The immediate tasks are:

1. integrate (19)--(22) into the main centered closed-word ledger and verify
   the final scalar normalization with the original (1/(N_gN_h)) weights;
2. separately continue the purely positive standalone
   (mathcal I_ell(U)) problem only if a combinatorial theorem independent
   of the signed replacement is still desired;
3. use the six-direction induced-domino carrier only for the remaining
   positive/superwide (C_4) interface, not to repair a copy loss which is
   now absent on fixed words.
