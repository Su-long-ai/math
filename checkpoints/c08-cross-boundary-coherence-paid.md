# C08 checkpoint — cross-boundary coherence is paid on the hard cross-code carrier

**Status: PROVED.** This upgrades
`c08-boundary-free-half-label-four-neighbor-hbl.md` by discharging its only
remaining mass-comparison interface.  On the current supercritical fixed-level
hard carrier,
[
oxed{
S_{m half}ll M^{o(1)},P K_t
}
	ag{1}
]
for the actual retained cross-code two-port walk measure, and therefore
[
oxed{
E_{m C08}ll M^{o(1)},K_tP^3.
}
	ag{2}
]

In particular, on the edge-uniform branch
[
K_t/Ple n^{-2+arepsilon+o(1)},
]
[
oxed{
E_{m C08}
ll
n^{-2+arepsilon+o(1)}P^4.
}
	ag{3}
]

Thus the full (n^2asymp p) cross-boundary coherence loss identified in the
normalization audit does **not** reappear on the actual hard cross-code
carrier.  The missing first-prime-scale saving survives boundary forgetting.

No scalar-eighth closure is claimed by this checkpoint alone; the next task is
to compare (2)--(3) with the exact hard-level lower in the same (P,D_t,K_t)
normalization and then route the complementary edge-concentrated branch.

---

## 1. The only missing interface in the preceding checkpoint

The preceding C08 theorem proves on the parent product-walk family
[
S_{m half}^{m prod}
ll
M^{o(1)}widetilde P K_t,
	ag{4}
]
where (widetilde P) is the total two-port product mass before enforcing
the C02 cross-code inequality.

For the actual retained walk measure,
[
S_{m half}le S_{m half}^{m prod}.
	ag{5}
]

The sole unresolved point was whether
[
widetilde Pll M^{o(1)}P,
	ag{6}
]
where (P) is the deterministic port-split cross-code walk mass used by the
C02/C08 hard carrier.

C04 checkpoint 12 and C02 checkpoint 23 prove exactly (6) on the current
supercritical branch.

---

## 2. C04 checkpoint 12: same-code mass is linear, total product mass is quadratic

Use C04's notation for the genuine row-normalized fixed-((p,t)) cell:
[
S=sum_{g
e h}rac{A_{g,h}}{N_gN_h}.
	ag{7}
]

For one center record (r), let
[
L(r)=
sum_{ssim r}rac1{N_{h(s)}}.
	ag{8}
]

The full Cartesian two-neighbor product mass is
[
mathcal P
=
sum_grac1{N_g^2}
sum_{rinmathcal R_g(t)}L(r)^2.
	ag{9}
]

C04 checkpoint 12 proves
[
oxed{
mathcal P
ge
rac{S^2}{D n^2},
qquad D=M^{o(1)}.
}
	ag{10}
]

Resolve every neighbor by the exact C02 code (lambda(r,s)).  The same-code
part satisfies
[
oxed{
mathcal P_{m same}
le
K S,
qquad K=M^{o(1)}.
}
	ag{11}
]

Hence
[
mathcal P_{m cross}
=
mathcal P-mathcal P_{m same}.
	ag{12}
]

On the hard fixed-power branch,
[
Sge n^{2+eta-o(1)}
	ag{13}
]
for some fixed (eta>0).  Therefore
[
rac{mathcal P_{m same}}{mathcal P}
le
M^{o(1)}
rac{KS}{S^2/(Dn^2)}
=
n^{-eta+o(1)}.
	ag{14}
]

Thus
[
oxed{
mathcal P
=
(1+o(1))mathcal P_{m cross}
}
	ag{15}
]
at fixed-power scale, and in particular
[
mathcal Ple 2mathcal P_{m cross}
	ag{16}
]
for all sufficiently large (n), after absorbing (M^{o(1)}).

This is the exact positive-mass comparison needed by C08.

---

## 3. C02 checkpoint 23: deterministic port split retains a constant cross-code fraction

C02's weighted port split starts from the same
(mathcal P_{m cross}), with each ordered cross-code neighbor pair assigned
independently to opposite ports.

For every ordered pair of distinct neighbors,
[
Pr[chi_r(s)
echi_r(u)]=rac12.
]

Therefore a deterministic assignment exists with retained two-port walk mass
[
oxed{
P=mathcal P_{m port}
ge
rac12mathcal P_{m cross}.
}
	ag{17}
]

The exact product weight remains
[
rac1{N_g^2N_hN_k};
	ag{18}
]
no crossed-row population is substituted.

Combining (16) and (17),
[
oxed{
widetilde P=mathcal P
le
4P
}
	ag{19}
]
up to (M^{o(1)}) finite-role/generic-chart factors.

More invariantly,
[
oxed{
widetilde Pll M^{o(1)}P.
}
	ag{20}
]

This discharges the sole conditional interface in the preceding C08
checkpoint.

---

## 4. Insert into the boundary-free half-label HBL

The preceding C08 four-neighbor Loomis--Whitney theorem gives
[
S_{m half}^{m prod}
ll
M^{o(1)}widetilde P K_t.
	ag{21}
]

Since the actual cross-code carrier is a positive subfamily,
[
S_{m half}le S_{m half}^{m prod}.
	ag{22}
]

Using (20),
[
oxed{
S_{m half}
ll
M^{o(1)}P K_t.
}
	ag{23}
]

The prior C08 reduction
[
E_{m C08}le P^2 S_{m half}
	ag{24}
]
then yields
[
oxed{
E_{m C08}
ll
M^{o(1)}K_tP^3.
}
	ag{25}
]

No boundary direct sum, center direct sum, or extra Fourier projector is used.

---

## 5. Edge-uniform consequence

On the edge-uniform branch, C02's exact ratio condition is
[
rac{K_t}{P}
le
n^{-2+arepsilon+o(1)}.
	ag{26}
]

Substitute (26) into (25):
[
oxed{
E_{m C08}
ll
n^{-2+arepsilon+o(1)}P^4.
}
	ag{27}
]

This is the same first-prime-scale gain previously proved only for the
boundary-diagonal collision, now for the actual **boundary-forgotten** C08
relative-label collision.

Hence the cross-boundary coherence blocker from C08 checkpoint 32 / C01's
normalization correction is closed on the current hard cross-code carrier.

---

## 6. What this does not yet prove

Equation (27) is an upper bound in terms of the two-port walk mass (P).

The existing hard lower is most naturally written in terms of the original
endpoint-disjoint covariance mass (D_t).  A final contradiction requires
the exact comparison of the lower's walk/common-boundary mass with the same
retained (P), without accidentally applying the common-boundary Cauchy
loss twice.

Separately, the edge-concentrated branch
[
K_t>
n^arepsilon D_t^2/n^4
]
remains a real structural branch and must be attacked by the already-isolated
small-row phase/lift machinery.

So this checkpoint closes **placement/coherence**, not both branches of the
scalar theorem.

---

## 7. Verifier ledger update

- boundary-forgotten same-half-label four-neighbor HBL:
  **PROVED**;
- parent product mass vs cross-code mass on hard fixed-power branch:
  **PROVED by C04 CP12**;
- deterministic opposite-port retention:
  **PROVED by C02 CP23**;
- actual
  (S_{m half}ll M^{o(1)}PK_t):
  **PROVED**;
- actual cross-boundary
  (E_{m C08}ll M^{o(1)}K_tP^3):
  **PROVED**;
- full (p^{-1})-scale edge-uniform saving survives boundary forgetting:
  **PROVED**;
- normalization comparison against the exact scalar lower:
  **NEXT**;
- edge-concentrated small-row branch:
  **OPEN**.

No global `STATUS.md` or `HANDOFF.md` edit is made.
