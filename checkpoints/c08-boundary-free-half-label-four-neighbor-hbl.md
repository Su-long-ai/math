# C08 checkpoint — boundary-free half-label collision via four-neighbor Loomis--Whitney

**Status: PROVED product-carrier boundary-free (L^2) theorem; one explicit
cross-code mass-comparison interface remains before using it as the final
edge-uniform scalar bound.**

The previous C08 checkpoint reduces the remaining cross-boundary coherence to
[
S_{m half}
=
sum_{ell=(Z,Q)}
left(sum_eta mu_eta(ell)ight)^2.
]
This checkpoint proves the required estimate on the natural two-port
**product carrier** before the same-code/cross-code deletion:

[
oxed{
S_{m half}^{m prod}
ll
M^{o(1)},widetilde P,K_t.
}
	ag{1}
]

Here

- (widetilde P) is the positive two-port product-walk mass;
- (K_t) is the true covariance-edge square mass;
- all original reciprocal-row weights are retained.

The proof uses the C07 all-boundary one-port theorem in the only place where
the graph boundary used to cost a factor (n^2).

If the already-selected cross-code hard carrier satisfies
[
widetilde Pll M^{o(1)}P
	ag{2}
]
(which is exactly the remaining interface to audit against the C02
same-code-subtraction ledger), then
[
oxed{
S_{m half}ll M^{o(1)}PK_t
}
	ag{3}
]
and therefore the cross-boundary relative collision obeys
[
oxed{
E_{m C08}ll M^{o(1)}K_tP^3.
}
	ag{4}
]

Thus the analytic boundary-synchronization problem is reduced to one
positive mass-comparison statement, not another voltage/phase fibre theorem.

---

## 1. Fixed-level port measures

At the selected exact nonzero level (t), write
[
m_q=rac1{N_{g(q)}}.
]

Fix one deterministic two-port role.  For every center record (r), let
[
mathcal N_1(r),qquad mathcal N_2(r)
]
be the physical neighbor records available on its two port roles before the
same-code exclusion.  All endpoint-disjoint, generic-chart, first-prime and
finite role restrictions may already be imposed; deleting records only
improves the estimates below.

Define
[
L_i(r)
=
sum_{sinmathcal N_i(r)}m_s,
	ag{5}
]
and
[
K_i(r)
=
sum_{sinmathcal N_i(r)}m_s^2.
	ag{6}
]

The parent product-walk mass is
[
oxed{
widetilde P
=
sum_r
m_r^2L_1(r)L_2(r).
}
	ag{7}
]

The port edge-square masses are
[
mathcal K_i
=
sum_r m_r^2K_i(r).
	ag{8}
]

Each port edge is an actual fixed-(t) covariance incidence, so after the
fixed finite port/role multiplicity,
[
oxed{
mathcal K_ill M^{o(1)}K_t.
}
	ag{9}
]

---

## 2. Boundary-free walk label

For one port edge ((r,s)), let
[
lambda_i(r,s)
=
igl(zeta_i(r,s),	heta_i(r,s)igr)
in
G:=mathbf F_p	imesmathbf F_p^	imes
]
be its genuine physical voltage/quotient-phase label.

For a two-port product walk
[
W=(r;s,u),
]
define its half-label
[
Lambda(W)
=
lambda_2(r,u)lambda_1(r,s)^{-1}
=
(Z(W),Q(W)),
	ag{10}
]
with the fixed physical orientation convention.

Define the boundary-forgotten product-walk measure
[
widetildemu(ell)
=
sum_{substack{r,s,u\
sinmathcal N_1(r),,
uinmathcal N_2(r)\
Lambda(r;s,u)=ell}}
m_r^2m_sm_u.
	ag{11}
]

Then
[
sum_ellwidetildemu(ell)=widetilde P.
]

Put
[
S_{m half}^{m prod}
=
sum_ellwidetildemu(ell)^2.
	ag{12}
]

---

## 3. Any three outer neighbors close the fourth with subpower fibre

Expand (12).  Fix two centers
[
r,ar r
]
and four outer records
[
s,u,ar s,ar u
]
subject to
[
Lambda(r;s,u)
=
Lambda(ar r;ar s,ar u).
	ag{13}
]

Fix any three of the four outer records, say
[
s,u,ar s.
]

The first walk label
[
Lambda(r;s,u)
]
is now fixed.  The known port label
[
lambda_1(ar r,ar s)
]
is also fixed.  Therefore (13) uniquely prescribes the missing physical
one-port label
[
lambda_2(ar r,ar u)
=
igl(zeta_*,	heta_*igr).
	ag{14}
]

C07 checkpoint 09 proves the **all-boundary** theorem
[
	ext{fixed source port}
+
	ext{prescribed }(zeta,	heta)
Longrightarrow
O_P(1)
	ext{ target chords across all graph boundaries}.
	ag{15}
]

Restoring the original fixed-(t) neighbor-record provenance costs only
(M^{o(1)}).  Hence
[
oxed{
#{ar u:	ext{(13) holds with }s,u,ar s	ext{ fixed}}
le M^{o(1)}.
}
	ag{16}
]

By symmetry the same holds for every three-coordinate projection of the
four-neighbor relation.

This is exactly the point where the graph-boundary variable disappears:
no boundary is stored as a Hilbert/direct-sum coordinate.

---

## 4. Four-variable weighted Loomis--Whitney at fixed centers

Fix (r,ar r).

Because every three-coordinate projection of the relation (13) has
(M^{o(1)}) fibre, the weighted four-variable Loomis--Whitney/Finner
inequality gives
[
sum_{substack{s,u,ar s,ar u\
Lambda(r;s,u)=Lambda(ar r;ar s,ar u)}}
m_sm_um_{ar s}m_{ar u}
]
[
ll
M^{o(1)}
prod_{xin{s,u,ar s,ar u}}
left(
sum_{x {m allowed}}
m_x^{4/3}
ight)^{3/4}.
	ag{17}
]

For one port-neighbor set,
[
E_i(r)
:=
sum_{sinmathcal N_i(r)}
m_s^{4/3}.
	ag{18}
]

Interpolation between (ell^1) and (ell^2) gives
[
|m|_{4/3}
le
|m|_1^{1/2}|m|_2^{1/2},
]
hence
[
E_i(r)
le
L_i(r)^{2/3}K_i(r)^{1/3}.
	ag{19}
]

Therefore
[
E_i(r)^{3/4}
le
L_i(r)^{1/2}K_i(r)^{1/4}.
	ag{20}
]

Substituting in (17), the fixed-center-pair outer mass is at most
[
M^{o(1)}
T(r)T(ar r),
	ag{21}
]
where
[
oxed{
T(r)
=
igl(L_1(r)L_2(r)igr)^{1/2}
igl(K_1(r)K_2(r)igr)^{1/4}.
}
	ag{22}
]

---

## 5. Sum the true center weights

The collision pair carries the repeated-center factor
[
m_r^2m_{ar r}^2.
]

Thus (21) gives
[
S_{m half}^{m prod}
ll
M^{o(1)}
left(
sum_r m_r^2T(r)
ight)^2.
	ag{23}
]

Apply Cauchy:
[
sum_r m_r^2T(r)
le
left(
sum_r m_r^2L_1(r)L_2(r)
ight)^{1/2}
left(
sum_r m_r^2sqrt{K_1(r)K_2(r)}
ight)^{1/2}.
	ag{24}
]

The first factor squared is (widetilde P).

For the second,
[
sum_r m_r^2sqrt{K_1(r)K_2(r)}
le
mathcal K_1^{1/2}mathcal K_2^{1/2}.
	ag{25}
]

Using (9),
[
mathcal K_1^{1/2}mathcal K_2^{1/2}
ll
M^{o(1)}K_t.
	ag{26}
]

Combining (23)--(26),
[
oxed{
S_{m half}^{m prod}
ll
M^{o(1)}
widetilde P K_t.
}
	ag{27}
]

This proves (1).

---

## 6. Cross-code and endpoint restrictions only delete collision tuples

The actual C08/C02 walk family is obtained from the parent product family by
imposing, among other conditions,

- the C02 cross-code inequality;
- endpoint-disjointness;
- exact lift/code restrictions;
- the live nonzero-phase chart;
- finite port/role selections.

For a fixed actual walk label (ell), the actual measure satisfies
[
0le
mu^{m act}(ell)
le
widetildemu(ell).
	ag{28}
]

Therefore
[
oxed{
S_{m half}^{m act}
le
S_{m half}^{m prod}.
}
	ag{29}
]

So no cross-code Hilbert direct sum is used in the proof.

What (29) does **not** do is replace (widetilde P) by the retained mass
(P).  That is the only remaining interface.

---

## 7. Exact mass-comparison interface

C02 checkpoint (f1604849) works precisely on the retained hard cross-code
carrier and records that

- same-code subtraction is lower order on the supercritical branch;
- the deterministic/random port split retains a fixed fraction of the
  cross-code Cartesian mass.

The interface needed to turn (27) into the final boundary-free estimate is
the explicit quantitative form
[
oxed{
widetilde P
ll
M^{o(1)}P.
}
	ag{30}
]

If (30) is already contained in the C02 Cartesian-to-physical port-split
ledger, then
[
oxed{
S_{m half}^{m act}
ll
M^{o(1)}PK_t.
}
	ag{31}
]

If not, (30) is now the exact remaining positive-mass statement to prove;
there is no further cross-boundary harmonic-analysis gap.

---

## 8. Consequence for C08 boundary coherence

The preceding C08 checkpoint proves
[
E_{m C08}
le
P^2S_{m half}^{m act}.
	ag{32}
]

Combining (31) and (32) gives
[
oxed{
E_{m C08}
ll
M^{o(1)}K_tP^3.
}
	ag{33}
]

On the edge-uniform branch
[
K_t/P
le
n^{-2+arepsilon+o(1)},
]
this becomes
[
oxed{
E_{m C08}
ll
n^{-2+arepsilon+o(1)}P^4.
}
	ag{34}
]

Equation (34) is exactly the boundary-forgotten analogue of C07's
boundary-retained Young estimate: the full (n^2) boundary coherence loss
does not reappear.

No claim is made here that (34) alone closes the entire scalar eighth; the
integrator still has to compare it against the exact hard-level lower and
the complementary concentrated branch.

---

## 9. Verifier ledger update

- all-boundary one-port ((zeta,	heta)) fibre: **PROVED** (C07 CP09);
- any three of four outer neighbors close the fourth in a same-half-label
  collision: **PROVED here from CP09**;
- product-carrier boundary-free half-label collision
  (S_{m half}^{m prod}llwidetilde P K_t):
  **PROVED**;
- actual cross-code collision is bounded by product collision:
  **PROVED**;
- parent product mass (widetilde P) is (M^{o(1)})-comparable to retained
  hard cross-code mass (P):
  **INTERFACE TO AUDIT**;
- after that interface, cross-boundary coherence costs no power:
  **CONDITIONAL ONLY ON THE MASS COMPARISON, NOT ON NEW ARITHMETIC**.

No scalar-eighth closure is claimed.
