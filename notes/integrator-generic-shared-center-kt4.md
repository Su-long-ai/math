# Integrator checkpoint — generic shared-center two-port S4 is already at K_t^4

**Status: PROVED weighted normalization on the generic shared-center sector. Scalar eighth remains OPEN on the Jacobian critical locus and all-distinct-center rectangles.**

This specializes `notes/integrator-weighted-center-codegree-s4.md` to the actual two-port walk weights.

## 1. Physical walk weight and edge energy

At one exact hard level (t), write
[
m_q=rac1{N_{g(q)}},
qquad
w_{rs}=m_rm_s
]
for a retained covariance edge.

The exact edge-(L^2) statistic is
[
oxed{
K_t=sum_{(r,s)in E_t}w_{rs}^2
=
sum_r m_r^2j_r,
}
	ag{1}
]
where
[
j_r=sum_{s:(r,s)in E_t}m_s^2.
	ag{2}
]

A retained two-port walk
[
W=(s-r-u)
]
has true weight
[
oxed{
omega(W)=w_{rs}w_{ru}
=m_r^2m_sm_u.
}
	ag{3}
]

## 2. Full decorated state cells

Let (a) denote a **fully decorated physical two-port state**, including enough deterministic data that:
- its ordered outer records / target chords are fixed;
- its physical ordered boundary/role data are fixed;
- its genuine walk label ((Z,Q)) is fixed;
- exact C02/B03 code, level, lift and orientation decorations are retained.

For one center (r), let
[
mathcal W_r(a)
]
be the physical walks through (r) in state (a), and define
[
x_{r,a}
=
sum_{Winmathcal W_r(a)}
omega(W).
	ag{4}
]

All finite/subpower deterministic refinements may be inserted into (a).

On the live generic carrier, the fixed-center two-port theorem gives
[
|mathcal W_r(a)|le M^{o(1)}.
	ag{5}
]

Therefore Cauchy inside one state cell gives
[
|x_{r,a}|^2
le
M^{o(1)}
sum_{Winmathcal W_r(a)}omega(W)^2.
	ag{6}
]

The state cells partition the retained walk family, so
[
egin{aligned}
d_r
:=
sum_a|x_{r,a}|^2
&le
M^{o(1)}
sum_{s,u}
m_r^4m_s^2m_u^2\
&le
oxed{
M^{o(1)}m_r^4j_r^2.
}
end{aligned}
	ag{7}
]

Any cross-code exclusion (sigma
e	au), endpoint deletion, or port restriction only decreases the right side.

## 3. Global center-load budget

Put
[
a_r=m_r^2j_rge0.
]
Then (1) says
[
sum_ra_r=K_t.
	ag{8}
]

Equation (7) becomes
[
d_rle M^{o(1)}a_r^2.
	ag{9}
]

Hence
[
sum_rd_r
le
M^{o(1)}sum_ra_r^2
le
M^{o(1)}K_t^2.
	ag{10}
]

More importantly,
[
sum_rd_r^2
le
left(sum_rd_right)^2
le
oxed{
M^{o(1)}K_t^4.
}
	ag{11}
]

No row regularity or ambient (B_t,J_t) statistic is used.

## 4. Insert the aggregate-center codegree

C01 proves that for two independent full physical outer/walk states
[
a
e b,
]
away from the explicit bounded-degree Jacobian critical locus
[
Xi_kappa^{(2)}=0,
]
the number of compatible centers is
[
oxed{
#{r:x_{r,a}x_{r,b}
e0}le M^{o(1)}.
}
	ag{12}
]

Apply the weighted off-diagonal S4 lemma:
[
sum_{a
e b}
left|
sum_roverline{x_{r,a}}x_{r,b}
ight|^2
le
M^{o(1)}
sum_rd_r^2.
]
Using (11),
[
oxed{
sum_{a
e b}
left|
sum_roverline{x_{r,a}}x_{r,b}
ight|^2
le
M^{o(1)}K_t^4.
}
	ag{13}
]

This is exactly the edge-uniform target scale identified in the C02/C07 ledger.

## 5. Diagonal states are target-safe

The column diagonal is
[
sum_a
left(
sum_r|x_{r,a}|^2
ight)^2.
	ag{14}
]

It is one of the trivial-pairing sectors in the finite-group fourth-moment decomposition. It may also be bounded crudely by
[
left(sum_{r,a}|x_{r,a}|^2ight)^2
=
left(sum_rd_right)^2
le
M^{o(1)}K_t^4.
	ag{15}
]

Therefore the full generic state-incidence fourth trace satisfies
[
oxed{
|X|_{S_4}^4
le
M^{o(1)}K_t^4.
}
	ag{16}
]

## 6. What this pays in the cross-boundary problem

Equation (16) pays every physical fourth-trace / group-parallelogram sector that can be represented with **two distinct decorated outer states incident to a common center** on the generic Jacobian locus.

This is the precise shared-center part of the boundary-coherent residual. It uses:
- the original reciprocal-row weights;
- no extra projector;
- no code direct sum;
- no count of boundary buckets;
- no triangle inequality over labels.

Thus the former (n^2) loss cannot come from generic shared-center synchronization.

## 7. Exact remaining sectors

Two sectors remain.

### A. Jacobian critical locus
[
oxed{
Xi_kappa^{(2)}=0.
}
]
This is the only place where two independent states may share polynomially many centers. Its weighted fixed-(t) mass must be classified/paid.

### B. All-distinct-center label rectangles
A nontrivial additive--multiplicative label parallelogram may lift to four physical states whose centers are all unrelated. Then there is no common center incidence to which (12) applies.

This sector should be routed to:
- C04 genuine refined (C_4) / rectangle extraction;
- C08 root-private theta or dense supergraph compression;
- exact B04/B09 return/holonomy invariants.

Another center-fibre theorem cannot help this sector.

## 8. Updated edge-uniform frontier

The edge-uniform branch is now reduced to
[
oxed{
	ext{critical-locus mass}
+
	ext{all-distinct-center physical rectangle mass}.
}
]

The generic shared-center fourth trace is already
[
M^{o(1)}K_t^4.
]

This is a strict reduction of the cross-boundary coherence problem.
