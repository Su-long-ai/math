# The synchronized two-port word is algebraically dominant at fixed exact scores

**Branch:** `research/incidence-closure-no-prime-menu`  
**Status:** proved characteristic-zero elimination no-go for the bare checkpoint-92 word identity. The unrestricted scalar eighth remains **OPEN**.

The doubly-nonexpanding branch has now been synchronized to one fixed center-pair (f), three fixed canonical lift translations
[
t,qquad d_L,qquad d_R,
]
and a near-linear family of physical base states (x) satisfying
[
ell_f(x+d_L)ho_f(x+t+d_R)
=
ell_f(x)ho_f(x+t).
	ag{1}
]
The four literal upper pair scores have the fixed pattern
[
S,qquad S+T_L,qquad S+T_0,qquad S+T_0+T_R.
	ag{2}
]

A natural proposed successor was to insert (2), eliminate the companion roots, and hope that (1) leaves a nonzero bounded-degree polynomial in the base score (S).

That cannot happen from the **exact-score equations and (1) alone**.

In fact, on the clean characteristic-zero chart, for every generic value of the four prescribed scores, the formal solution set of (1) has dimension six. The projection to (S) is dominant. Equivalently, the elimination ideal in the single base-score coordinate is zero.

Therefore any successful continuation must use arithmetic information that was discarded by replacing the canonical lift states ((ho,L)) with their combined exact scores (ho+pqL): the no-wrap lift graph, the common sparse physical root set, or an additional exact companion coordinate.

## 1. One score-fixed outer record is a surface

Work after depression
[
P(X)=X^3+kappa X.
]

For one physical role, write an outer record as
[
r=(a,a_2;v,v_2)
]
with fixed nonzero exact level
[
P(a)+P(a_2)-P(v)-P(v_2)=h.
	ag{3}
]

Fix also its literal upper pair score
[
P(a)+P(a_2)=S.
	ag{4}
]
Then automatically
[
P(v)+P(v_2)=S-h.
	ag{5}
]

Let
[
V_{h,S}
=
left{
(a,a_2,v,v_2):
P(a)+P(a_2)=S, 
P(v)+P(v_2)=S-h
ight}.
	ag{6}
]

Over characteristic zero, for generic (S),
[
oxed{dim V_{h,S}=2.}
	ag{7}
]

More strongly, projection to the selected crossed chord
[
pi:(a,a_2,v,v_2)longmapsto(a,v)
	ag{8}
]
is finite and dominant. Indeed, once (a,v) are fixed, the two unused companions satisfy the two monic cubic equations
[
P(a_2)=S-P(a),
qquad
P(v_2)=S-h-P(v),
	ag{9}
]
so there are at most (3^2=9) algebraic completions and there is a completion over the algebraic closure for every ((a,v)).

The physical integer root-set restriction is much thinner, but it is not part of the ambient characteristic-zero geometry.

## 2. A fixed-center one-port label is generically finite on this surface

Fix one center-pair (f) and one of its physical source chords (c).

The genuine one-port label of a selected target crossed chord (d=(a,v)) is
[
F_c(a,v)
=
(zeta_c(a,v),
u_c(a,v))
in
G:=mathbf G_a	imesmathbf G_m.
	ag{10}
]

The existing all-cross-row fibre theorem proves
[
oxed{
c, zeta, 
u 	ext{ fixed}
Longrightarrow
le32
	ext{ geometric target chords }(a,v)
}
	ag{11}
]
on the live chart.

Its proof is algebraic and works in characteristic zero: after midpoint-gap reduction the target ratio obeys a nonzero polynomial of degree at most sixteen, with leading coefficient (1024zeta^5).

Consequently
[
F_c:mathbf A^2_{a,v}dashrightarrow G
]
is generically finite. Since the source and target both have dimension two, it is dominant onto a Zariski-open subset of (G).

Composing with (8) gives
[
oxed{
mathcal L_{f,S}:V_{h,S}dashrightarrow G
}
	ag{12}
]
for the left port, and similarly
[
oxed{
mathcal R_{f,S}:V_{h,S}dashrightarrow G
}
	ag{13}
]
for the companion port.

Both maps are generically finite and dominant. A crude generic degree bound is (9cdot32); its exact value is irrelevant here.

Thus fixing the exact score does **not** make a one-port label a one-dimensional curve coordinate. It leaves a full two-dimensional dominant group-valued state.

## 3. The four-record score-translation family

Put
[
S_0=S,
quad
S_1=S+T_L,
quad
S_2=S+T_0,
quad
S_3=S+T_0+T_R.
	ag{14}
]

At one fixed generic (S), consider
[
mathcal V_S
=
V_{h,S_0}
	imes
V_{h,S_1}
	imes
V_{h,S_2}
	imes
V_{h,S_3}.
	ag{15}
]
By (7),
[
oxed{dimmathcal V_S=8.}
	ag{16}
]

Write the four records as
[
(r_0,r_1,r_2,r_3).
]

The checkpoint-92 complete-word identity is
[
oxed{
mathcal L_{f,S_1}(r_1)
mathcal R_{f,S_3}(r_3)
=
mathcal L_{f,S_0}(r_0)
mathcal R_{f,S_2}(r_2).
}
	ag{17}
]

Define the rational map
[
Psi_S:mathcal V_Sdashrightarrow G
]
by moving the right side to the left:
[
Psi_S(r_0,r_1,r_2,r_3)
=
mathcal L_{1}(r_1)
mathcal R_{3}(r_3)
mathcal R_{2}(r_2)^{-1}
mathcal L_{0}(r_0)^{-1}.
	ag{18}
]

Because each factor map in (12)--(13) is dominant onto (G), the product map (18) is dominant. For example, fix generic values of three factor labels; the fourth factor ranges over a Zariski-open subset of (G), so their product does also.

Hence the generic fibre of (Psi_S) has dimension
[
8-dim G
=
8-2
=
oxed{6}.
	ag{19}
]

In particular the identity fibre
[
Psi_S^{-1}(1_G)
	ag{20}
]
is nonempty and six-dimensional for generic choices after translating the open images if necessary; equivalently, the complete-word equation imposes only the expected two scalar conditions.

Root-distinctness, nonzero denominators and the usual clean charts are Zariski-open conditions. They do not alter this dimension conclusion on any component meeting the live open set.

## 4. The base score is not cut

Now allow (S) to vary.

The total exact-score translation family has dimension
[
1+8=9.
	ag{21}
]
The word identity cuts it generically to dimension
[
oxed{7}.
	ag{22}
]

More importantly, Section 3 applies for every (S) in a nonempty Zariski-open subset of the score line. Therefore the projection
[
{(S,r_0,r_1,r_2,r_3):Psi_S=1}
longrightarrow
mathbf A^1_S
	ag{23}
]
is dominant.

Consequently
[
oxed{
I_{m word}capmathbf Q[S]={0},
}
	ag{24}
]
where (I_{m word}) is the saturated characteristic-zero ideal generated by

- the eight pair-score equations in the four records;
- the two scalar coordinates of the group identity (17);
- the clean-chart denominator saturations.

Thus there is no nonzero bounded-degree polynomial in (S) obtainable by eliminating the physical roots from these equations alone.

This is stronger than a dimension warning: the proposed score-only resultant is identically zero on the generic formal family.

## 5. Why the physical theorem can still be true

The actual synchronized strip is not an arbitrary set of algebraic points on (15).

Each state is the **canonical CRT lift**
[
x=(ho,L)
]
of one genuine selected binary-score cell, with
[
S(x)=ho+pqL,
qquad
0leho<pq.
	ag{25}
]

The relations
[
x,quad x+d_L,quad x+t,quad x+t+d_RinGamma
	ag{26}
]
retain more discrete information than the four equalities of exact score differences in (14):

1. the residue and lift differences are fixed separately;
2. there is no modular wrap in the selected canonical coordinates;
3. all four states belong to the same sparse graph (Gamma);
4. every state comes from the same finite physical root set (A);
5. the root-private strip forbids cross-record endpoint reuse.

None of 1--5 is represented by a new characteristic-zero polynomial once one keeps only the combined scores (S_i).

The arithmetic divisor theorem
[
S	ext{ fixed}Longrightarrow M^{o(1)}
	ext{ physical records}
	ag{27}
]
is also a sparse-integer theorem, not an algebraic dimension reduction.

Therefore (24) does **not** refute the physical checkpoint-92 inverse. It proves that the inverse must use its discrete arithmetic hypotheses essentially.

## 6. Consequence for incidence closure

Do not spend another round computing a bare characteristic-zero resultant from
[
S, S+T_L, S+T_0, S+T_0+T_R
]
and the complete-word equality.

Such a resultant vanishes identically on the formal clean family.

The first viable successors are instead:

### A. No-wrap lift inverse

Use the full canonical states
[
(ho,L), 
(ho,L)+d_L, 
(ho,L)+t, 
(ho,L)+t+d_R
]
before applying (S=ho+pqL).

A useful theorem would show that a near-linear physical family satisfying (17) forces either

- a bounded menu for one of (ho,L) differences;
- a repeated exact divisor/resultant contact;
- or a bounded-degree carrier after one additional physical root is exposed.

### B. Sparse-root-set expansion

Treat the one-port maps on the **actual** finite root set rather than the algebraic record surfaces. Prove that a set of (K^{1-o(1)}) score-translated physical records cannot realize the six-dimensional formal freedom of Section 3 unless it has a paid repeated-root / low-degree concentration.

### C. Add one exact companion code before elimination

Any exact two-scalar physical coordinate which sees the unused companion roots changes the dimension ledger. Examples already typed in the repository include a suitable A02 natural-coordinate pair or B03 companion turn code.

The coordinate must be retained before elimination; adding it after the positive collapse is not valid.

## 7. Relation to the earlier one-port dimension no-go

Checkpoint 91 proved
[
	ext{one fixed score translation}
+
	ext{one relative one-port label}
]
leaves a three-dimensional ambient fibre.

The present theorem is the companion-complete analogue:

[
oxed{
	ext{four fixed exact scores}
+
	ext{the translated two-port word equality}
]
still leaves a six-dimensional generic fibre.
]

Synchronizing the two ports is combinatorially essential, but it does not by itself make the characteristic-zero geometry curve-scale.

The remaining gain must come from the **canonical lift graph and sparse physical sampling**, not from the bare algebraic word.

**Main scalar eighth estimate remains OPEN.**
