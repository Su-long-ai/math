# General private necklaces: direct fixed-word closed-chain Schur contraction

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED a direct chain-level (M^{o(1)}n^{-1}) operator bound on every fixed true cubic increment word by sandwiching the root-scale all-(delta) physical Schur operator between the subpower prefix-incidence maps. This is the trace/chain formulation requested by main P0-C.

This note upgrades
`support-general-private-necklace-fixed-word-copy-load.md`.

Main's current P0-C offers two equivalent exits:

1. prove the physical-state-to-prefix copy map is contractive up to subpower;
2. avoid distinguished-edge copying by a direct closed-chain trace/Schatten
   contraction.

The fixed-word private-necklace geometry gives both.

## 1. Chain and physical Hilbert spaces

Fix one true cubic increment word
[
mathbf D=(D_0,ldots,D_{m-1}),
qquad m=2ell=O(1).
]

Let
[
mathscr C_{mathbf D}
]
be the complete retained family of physical endpoint-private closed chains
with this word, including all actual integer roots, both translated rosters,
full-support holes, original exact scalar provenance and all deterministic
role masks.

Let
[
mathcal H_{m ch}
=
ell^2(mathscr C_{mathbf D})
otimesmathcal H_{m aux}
	ag{1}
]
be the chain Hilbert space.  The auxiliary factor may contain the
nondistinguished B09 phases, graph-gap/carry Fourier coordinates and all
other physical decorations which main already places as diagonal
unitaries/projections.

For each physical position (j), let
[
E_j
]
be the corresponding physical Gram-state space.  It may be taken as the
actual chord state or the actual local four-root transition state used by the
full-frequency Gram.

The physical Hilbert space is
[
mathcal H_j
=
igoplus_{ein E_j}mathcal H_{j,e}.
	ag{2}
]

The true atom weight remains
[
oxed{
omega_e=rac1{n^2N_{g(e)}}.
}
	ag{3}
]

No chain incidence coefficient contains a reciprocal row weight.

## 2. Position incidence maps

Define
[
J_j:mathcal H_jlongrightarrowmathcal H_{m ch}
	ag{4}
]
by copying one physical state into all retained chains in which it occurs at
position (j), with the deterministic physical masks as coefficient
contractions.

The fixed-word copy theorem proves
[
oxed{
|J_j|le M^{o(1)}
}
	ag{5}
]
uniformly in (j).

More explicitly,
[
sup_{ein E_j}
sum_{substack{mathcal Cinmathscr C_{mathbf D}\
e_j(mathcal C)=e}}
|a_{e,mathcal C}|^2
le M^{o(1)}.
	ag{6}
]

The same bound holds if (E_j) uses one chord rather than a transition:
one exact chord fixes the common initial score translation, after which all
witness rows and both shore-secant rosters have only subpower physical lifts.

## 3. Physical all-delta blocks

On the same bank-first globally root-injective carrier, main proves that the
full-frequency all-(delta) physical relation gives an operator
[
K_{ij}:mathcal H_jlongrightarrowmathcal H_i
	ag{7}
]
with
[
oxed{
|K_{ij}|ll_P n^{-1}.
}
	ag{8}
]

The theorem is operator-valued: each related physical pair may carry an
arbitrary Hilbert contraction.

Therefore every literal one-character B09 factor, every opposite physical
transition, graph-gap/carry phase and every deterministic private-necklace
mask may remain inside (K_{ij}) or the auxiliary Hilbert coordinate
without changing (8).

## 4. One chain-to-chain block

The induced chain-level block between positions (j) and (i) is
[
oxed{
mathcal K_{ij}^{m ch}
=
J_i,K_{ij},J_j^*.
}
	ag{9}
]

Its norm satisfies
[
egin{aligned}
|mathcal K_{ij}^{m ch}|
&le
|J_i|,|K_{ij}|,|J_j|\
&le
M^{o(1)}n^{-1}.
end{aligned}
]

Hence
[
oxed{
|mathcal K_{ij}^{m ch}|
le M^{o(1)}n^{-1}.
}
	ag{10}
]

The original row weights occur exactly once, inside (K_{ij}) through
(sqrt{omega_eomega_{e'}}).  They are not duplicated by (J_i,J_j).

## 5. Finite sum over all physical positions

A bounded closed word has only
[
m=O_ell(1)
]
physical positions.

Let the full centered closed-chain contraction be any finite sum
[
mathcal K_{mathbf D}^{m ch}
=
sum_{i,j}
U_i,
J_iK_{ij}J_j^*
,V_j,
	ag{11}
]
where
[
|U_i|,|V_j|le1
]
are the allowed B09/graph-gap/carry/selector Hilbert contractions.

Then by (10),
[
oxed{
|mathcal K_{mathbf D}^{m ch}|
le
M^{o(1)}n^{-1}.
}
	ag{12}
]

The fixed number (m^2) is absorbed in the constant.

Thus the entire physical word may be contracted without selecting one
distinguished target-dependent cycle and without forming any power-large
prefix copy.

## 6. Alternating one-chain holonomy may be inserted directly

For the closed parallel ladder, main now has
[
mathcal H_{m alt}(mathcal C,mathcal C')
=
mathfrak h(mathcal C)mathfrak h(mathcal C').
]

For one character (chi), multiplication by
[
chi(mathfrak h(mathcal C))
]
is a unitary on (mathcal H_{m ch}).

Hence the centered/nonprincipal character block
[
M_{chi},
mathcal K_{mathbf D}^{m ch},
M_{chi'}
]
has exactly the same norm (12).

Likewise the trivial character block has the same physical
(n^{-1}) contraction.  One does not need to infer a signed lower from
principal-pair sparsity.

## 7. Final scalar quadratic form

For any physical chain coefficient vector
[
F_{mathbf D}inmathcal H_{m ch},
]
the centered closed-word scalar contribution satisfies
[
oxed{
left|
leftlangle
F_{mathbf D},
mathcal K_{mathbf D}^{m ch}
F_{mathbf D}
ightangle
ight|
le
M^{o(1)}n^{-1}
|F_{mathbf D}|_2^2.
}
	ag{13}
]

This is the final scalar normalization: there is no unrecorded inverse
frequency factor after (13), because all Fourier variables live in the
unitary/contraction auxiliary axes before the physical Schur block is
applied.

The reciprocal row factors are already part of
[
|F_{mathbf D}|_2^2
]
through the original physical atom weights (3).

## 8. Relation to the weighted physical-cycle source

The existing weighted extraction theorem gives, on one exact level,
[
sum_{mathcal C}
prod_{einmathcal C}rac1{N_{g(e)}}
ge
M^{-o(1)}
left(rac{A_t}{n}ight)^m.
	ag{14}
]

Restricting to a fixed cubic increment word only partitions this genuine
physical source; no row weight is changed.

Whenever a fixed-power excess is localized to one word, the associated
chain vector may therefore be inserted into (13) with the same native
reciprocal-row measure.

No additional graph-density denominator or row-count replacement appears
between (14) and (13).

## 9. Exact P0-C conclusion on a fixed word

Main's current handoff identifies the closed-word copy/trace map as the only
remaining non-isometric step in P0-C.

Equations (12)--(13) prove the direct trace alternative on every fixed true
cubic increment word.

Therefore
[
oxed{
	ext{P0-C is target-safe on every fixed private-necklace cubic word}
}
	ag{15}
]
up to (M^{o(1)}).

This is stronger than merely proving a generic principal-graph codegree:
it controls the full centered literal one-character contribution, including
the modular rank-one principal escape, without classifying that escape.

The cyclic-integrability inverse remains mathematically valid and may still
be useful for a purely positive classification, but it is no longer needed
to repair the signed closed-word normalization on the fixed-word branch.

## 10. What remains for the original user target

The standalone positive inequality
[
mathcal I_ell(U)
ll
M^{o(1)}n^3(U/n)^{2ell-2}
]
has not been proved for every unrestricted induced code family.

What has been proved is a type-correct replacement on the actual
excess-carrying bank-first long branch:

- low fixed-word support is paid positively by B21 and its lower/middle-dyad
  analogues;
- high fixed-word support has the full (n^{-1}) centered closed-chain
  contraction (13);
- all real roots, translated rosters, holes and original reciprocal-row
  weights remain present.

Thus the general-necklace route no longer has an unresolved **signed
one-power normalization** after a cubic word is fixed.

A remaining global proof must only justify the already-standard
fixed-power localization/direct-sum step across cubic words, or else pursue
the stronger standalone positive code bound for independent interest.
