# B09/A02 — stability of the global shared-root saturation

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED weighted inverse for the only worst-case residual
[
B_t=n^{1-o(1)}J_t.
]
A surviving residual contains near-linear effective same-root record stars spread across near-linearly many genuine original row colours. Scalar eighth remains OPEN because one such star is not yet a two-boundary theta.

The preceding global theorem gives
[
mathbb E_chi|M_chi|_{HS}^2
ll M^{o(1)}B_tJ_t^3
]
and the universal rooted estimate
[
B_tll M^{o(1)}nJ_t.
]

This note records the equality structure of that last inequality.

---

## 1. Rooted quadratic masses

Fix one exact nonzero level (t).  For every record (R), put
[
m_R=rac1{N_{g(R)}}.
]

For every physical root (a), define
[
L_a
=
sum_{R
i a}m_R,
	ag{1}
]
[
Q_a
=
sum_{R
i a}m_R^2,
	ag{2}
]
and the unweighted rooted degree
[
d_a
=
#{R: ain V(R)}.
	ag{3}
]

Then
[
B_t=sum_aL_a^2.
	ag{4}
]

On the four-distinct record convention,
[
oxed{
sum_aQ_a=4J_t.
}
	ag{5}
]
With a finite role refinement, the constant (4) is replaced by another
absolute constant only.

Cauchy on one rooted star gives
[
L_a^2
le
d_aQ_a.
	ag{6}
]

Define its weighted effective size
[
oxed{
e_a
:=
rac{L_a^2}{Q_a}
}
	ag{7}
]
when (Q_a>0).

Thus
[
1le e_ale d_a
	ag{8}
]
on a nonempty star, and
[
oxed{
B_t
=
sum_a e_aQ_a.
}
	ag{9}
]

The number (e_a) is the inverse collision probability of the normalized
record weights in the star.  It equals the actual star size iff those
weights are equal.

---

## 2. Physical maximum of one rooted star

On the current raw-injective old-prime clean chart, fixing

- the physical root (a);
- the original row (g);
- the exact level (t);
- one of the finite root roles

leaves only (M^{o(1)}) records, as proved in
`b09-a02-rooted-load-to-harmonic-row.md`.

As (g) varies, the row residue is determined by pairing the fixed root
with one actual opposite chord root.  Hence there are at most
(nM^{o(1)}) compatible row/role choices.

Therefore
[
oxed{
d_ale nM^{o(1)}.
}
	ag{10}
]

Combining (8)--(10),
[
e_ale nM^{o(1)}.
	ag{11}
]

Together with (5) and (9), this recovers
[
B_tle M^{o(1)}nJ_t.
	ag{12}
]

---

## 3. Near-sharp global mass forces near-linear effective stars

Normalize the rooted (m_R^2)-mass by
[

u(a)
=
rac{Q_a}{sum_bQ_b}
=
rac{Q_a}{4J_t}.
	ag{13}
]

Then (9) gives
[
mathbb E_
u e_a
=
rac{B_t}{4J_t}.
	ag{14}
]

Assume the only surviving worst-case branch:
[
oxed{
B_tge n^{1-arepsilon_n}J_t,
qquad
arepsilon_n	o0.
}
	ag{15}
]

Absorb the standing (M^{o(1)}) factor in (11) into a sequence
(eta_n	o0), so
[
e_ale n^{1+eta_n}.
	ag{16}
]

Put
[
Y_a:=rac{e_a}{n^{1+eta_n}}in[0,1].
]
From (14)--(16),
[
mathbb E_
u Y_a
ge
rac14
n^{-(arepsilon_n+eta_n)}.
	ag{17}
]

Let
[
alpha_n
=
rac18
n^{-(arepsilon_n+eta_n)}.
]
For any random variable (0le Yle1),
[
mathbb E Y
le
alpha+Pr(Ygealpha).
]
Therefore (17) implies
[
oxed{

u{a:Y_agealpha_n}
ge
rac18
n^{-(arepsilon_n+eta_n)}.
}
	ag{18}
]

In particular a subpower fraction of all rooted (m_R^2)-mass lies on
roots satisfying
[
oxed{
e_age n^{1-o(1)}.
}
	ag{19}
]

Because (e_ale d_a),
[
oxed{
d_age n^{1-o(1)}
}
	ag{20}
]
on the same extracted roots.

So the worst-case pair-state residual is supported on genuine near-linear
same-root record stars.

---

## 4. Those stars use near-linearly many original rows

Let
[
d_{a,g}(t)
=
#{R: ain V(R), g(R)=g, t(R)=t}.
]
The fixed-root/fixed-row theorem gives
[
d_{a,g}(t)le M^{o(1)}.
	ag{21}
]

Hence a root with
[
d_age n^{1-o(1)}
]
is incident to
[
oxed{
n^{1-o(1)}
}
	ag{22}
]
distinct genuine original first-prime rows.

This conclusion is stronger than merely having a large harmonic load: it is
an unweighted physical row-colour spread on the same exact level.

No crossed B09 row has been substituted.

---

## 5. Local Cauchy efficiency is also subpower-nondegenerate

Define the local rooted Cauchy efficiency
[
ho_a
=
rac{L_a^2}{d_aQ_a}
=
rac{e_a}{d_a}
in(0,1].
	ag{23}
]

On the extracted set, (19), (20), and the upper bound
(d_ale n^{1+o(1)}) imply
[
oxed{
ho_age n^{-o(1)}.
}
	ag{24}
]

Thus the near-linear star is not created by one or two very heavy records
plus many negligible records.

Equivalently, its weight effective support
[
rac{(sum_{R
i a}m_R)^2}
{sum_{R
i a}m_R^2}
]
is itself (n^{1-o(1)}).

A standard dyadic decomposition of the incident record weights therefore
extracts, at only subpower cost, one row-size dyad containing
[
oxed{
n^{1-o(1)}
}
	ag{25}
]
effective incident records/rows in the weighted sense.

---

## 6. Why A08 matching is excluded

The finite A08 complete-chord fixture has 68 exact-level records and root
loads close to uniform, but every root participates in only (O(1))
exact-(t) records.

Consequently its effective rooted star sizes (e_a) are (O(1)), not
(n^{1-o(1)}).

This explains why that fixture nearly saturates
[
R_{3/2}^2le(sum L)B_t
]
but has
[
B_t/(nJ_t)approx0.2286
]
at (n=68) and is structurally far from the new asymptotic saturation
condition.

The old matching boundary is therefore no longer a model for the only
worst-case residual of the global pair-state theorem.

---

## 7. Relation to the scalar-selected common-boundary theta

A single high-degree rooted star does not by itself form a (C_4): all its
records share one physical root.

The scalar-selected hard level, however, independently supplies a
superlinear row-coloured graph and hence a polynomial-arm common-boundary
theta with endpoint-disjoint/root-private arms.

Therefore the next interface is now sharply stated:

> show that a subpower fraction of the high-(e_a) rooted quadratic mass
> survives on the same row-coloured carrier used by the scalar theta, or
> else charge its loss to the already-paid shared-root budget (B_t).

This is a genuine two-structure intersection problem.  It is not another
single-edge B09 fibre problem.

---

## 8. A useful exact reformulation

Let
[
mathcal A_{m hi}
=
{a:e_age n^{1-o(1)}}.
]

Equation (18) states
[
oxed{
sum_{ainmathcal A_{m hi}}Q_a
ge
n^{-o(1)}J_t.
}
	ag{26}
]

Since
[
Q_a
=
sum_{R
i a}m_R^2,
]
this says a subpower share of the entire record square-mass has at least one
incidence with a near-linear effective rooted star.

Counting the finite four root roles, there is one fixed role for which
[
oxed{
sum_{substack{R: 	ext{that role root}inmathcal A_{m hi}}}
m_R^2
ge
n^{-o(1)}J_t.
}
	ag{27}
]

Thus the high-star extraction can be made role-consistent before any B09/A02
walk is formed.

---

## 9. Exact successor

Work on the role-consistent high-star subset from (27).

The next theorem should prove one of:

1. **theta intersection:** the scalar-selected common-boundary
   (	heta_{2,L}) can be chosen with a polynomial/subpower share of its
   relevant record square-mass incident to (mathcal A_{m hi});
2. **paid loss:** deleting all high-star incidences from the theta source
   costs a fixed-power part of the existing (B_t) shared-root budget and
   hence leaves the pair-state upper below the signed lower;
3. **countermodel:** construct a physical same-level family in which
   (B_tasymp nJ_t) but every endpoint-disjoint superlinear row graph
   avoids the high-star mass.

The third outcome would show that the current positive/signed intersection
really needs a new multi-edge coordinate.

---

## 10. Verdict

**PROVED**
A worst-case pair-state residual
[
B_t=n^{1-o(1)}J_t
]
forces a subpower fraction of record square-mass onto roots with
[
e_a,d_a=n^{1-o(1)}.
]

**PROVED**
Each such rooted star spans
[
n^{1-o(1)}
]
distinct original first-prime rows and has subpower-nondegenerate local
weight efficiency.

**CURRENT RESIDUAL**
Intersect these high effective stars with the already-existing
endpoint-disjoint common-boundary theta on the same exact scalar level.
