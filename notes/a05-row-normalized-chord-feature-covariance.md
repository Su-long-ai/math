# A05 — row normalization pays chord-feature collisions

**Status: PROVED target-scale covariance cleanup. The scalar eighth remains OPEN.**

The endpoint-feature argument has a chord-level analogue. For any feature attached to one physical chord, the reciprocal row normalization converts cross-transition feature collisions into the ordinary second moment of that feature on the chord set.

For the ordinary physical gap this second moment is at most (n^3), so every same-gap cross-record covariance pair is already target-scale after the outer (n^{-4}).

## 1. General chord-feature lemma

Fix one good first prime (p). Let
[
mathcal C_p=igsqcup_gmathcal R_g
]
be the physical oriented chord family, partitioned by score residue row (g), with
[
N_g=|mathcal R_g|.
]

Let
[
psi:mathcal C_p	omathcal S
]
be any feature of a single chord. Put
[
m_s=#{cinmathcal C_p:psi(c)=s},
qquad
d_g(s)=#{cinmathcal R_g:psi(c)=s}.
	ag{1}
]
Then
[
sum_gd_g(s)=m_s.
	ag{2}
]

For exact nonzero (t), let (D_{g,t}(s)) be the number of ordered retained same-row transitions
[
(c,c')inmathcal R_g^2,qquad omega(c)-omega(c')=t,
]
for which at least one of (c,c') has feature (s).

Since every ordered pair in row (g) has exactly one exact difference,
[
sum_tD_{g,t}(s)
le 2d_g(s)N_g.
	ag{3}
]
Therefore
[
sum_trac{D_{g,t}(s)}{N_g}
le2d_g(s).
	ag{4}
]

Consider two same-(t) transitions, possibly from different rows, which share a chord-feature value (s). Their total row-normalized covariance is overcounted by
[
egin{aligned}
S_psi
&le
sum_ssum_t
left(sum_grac{D_{g,t}(s)}{N_g}ight)^2\
&le
sum_s
left(sum_{g,t}rac{D_{g,t}(s)}{N_g}ight)^2\
&le
oxed{4sum_s m_s^2}.
end{aligned}
	ag{5}
]

Thus after A01's outer (n^{-4}),
[
oxed{
	ext{feature-collision covariance}
ll
n^{-4}sum_s m_s^2.
}
	ag{6}
]

This uses only that one physical chord belongs to one residue row for the fixed prime. It does not require a lower bound on (N_g).

## 2. Ordinary gap is automatically target-scale

Take the oriented ordinary gap
[
psi_{m gap}(x,y)=x-y.
]
Write
[
m_h=#{(x,y)in A^2:x-y=h}.
]
Then
[
sum_hm_h=n^2,
qquad
m_hle n,
]
hence
[
sum_hm_h^2
=E_+(A)
le n^3.
	ag{7}
]
Therefore
[
oxed{
	ext{same ordinary-gap cross-transition covariance}
ll n^{-1}.
}
	ag{8}
]

The same conclusion holds for the unoriented gap (|x-y|), changing only a constant.

So the endpoint-disjoint residual may additionally be assumed to have **no ordinary chord gap repeated across the two covariance transitions**, after paying only the target scale.

## 3. Exact chord score is even cheaper

Take
[
psi_{m score}(x,y)=P(x)-P(y).
]
For every nonzero exact score (v), the binary cubic-difference divisor bound gives
[
m_vle M^{o(1)}.
]
The zero score is absent on the cleaned injective positive tail. Hence
[
sum_vm_v^2
le M^{o(1)}sum_vm_v
le M^{o(1)}n^2.
	ag{9}
]
Thus exact chord-score reuse across two covariance transitions costs
[
oxed{n^{-2+o(1)}}.
	ag{10}
]

This is stronger than the needed target scale.

## 4. General corollary

For any fixed finite menu of chord features (psi_j),
[
	ext{union collision cost}
ll
n^{-4}sum_jsum_s m_{j,s}^2.
	ag{11}
]
Therefore every feature whose chord second moment is (O(n^{3+o(1)})) can be made cross-record rainbow at target cost.

This is the chord analogue of the endpoint-feature cleanup in
`notes/a05-row-normalized-endpoint-feature-covariance.md`.

## 5. Interface with projected scalar fibers

A09 checkpoint 33 reduces projected-fiber common-neighbor multiplicity, at a fixed horizontal gap (h), to (M^{o(1)}) except for two explicit split-resonant gap values.

Equation (8) does **not** by itself bound the number of distinct gaps
[
|mathcal H(P_0,P_1)|.
]
What it does remove is coherent reuse of the *same* physical ordinary gap across two row-normalized covariance transitions.

Thus any surviving projected-fiber excess must either:
- spread over many distinct horizontal gaps, or
- arise from the explicit split-resonant gap values.

The latter are already only a constant-size menu for each projected vertex pair. The former is now the genuine many-gap support problem.

## 6. Scope

This lemma does not pay:
- equality of a two-chord feature depending jointly on both chords;
- the exact lift (k(c)-k(c'));
- the number of different gap values used by one projected-fiber pair.

It only removes repeated one-chord features across the two covariance records.

**Next:** combine this cross-record gap-rainbow cleanup with A09's fixed-gap divisor-thin projected-fiber codegree. The remaining weighted incidence must use many distinct gaps; attack that gap-support average with B01's direction/lift split or a translation-incidence theorem.
