# C08 checkpoint — aggregate-center codegree does not control cross-boundary coherence

**Status: PROVED logical no-go + sharper sufficient target. Scalar eighth remains OPEN.**

The current edge-uniform frontier is the boundary-coherent collision
[
E_{m C08}
=
sum_{hin G}
left(sum_{eta}ho_eta(h)ight)^2,
qquad
G=mathbf F_p	imesmathbf F_p^	imes,
]
where
[
ho_eta=mu_eta*widetildemu_eta
]
and (eta=(a,b)) is the ordered physical boundary.

C01 now proves a strong **aggregate-center** theorem: two independent physical
outer/walk states have only (M^{o(1)}) common centers away from a bounded
critical locus.

That theorem is valuable, but by itself it cannot imply cross-boundary almost
orthogonality.  The reason is structural: two different boundary buckets can
use completely disjoint center sets and still carry identical walk-label
distributions.  In that case the common-center codegree is zero while the
relative-label autocorrelations are perfectly coherent.

This checkpoint records that no-go and reduces the actual missing theorem to
a simpler boundary-free half-label collision estimate.

---

## 1. Exact cross-boundary quantity

Let
[
mu_{r,eta}(ell)ge0,
qquad
ell=(Z,Q)in G
]
be the center-retained physical two-port walk measure, and synthesize
[
mu_eta(ell)=sum_rmu_{r,eta}(ell).
]
Put
[
P=sum_{eta,ell}mu_eta(ell).
]

For each boundary,
[
ho_eta(h)
=
sum_{ellin G}
mu_eta(ell)mu_eta(h^{-1}ell).
]
Then the C08 collision object is
[
oxed{
E_{m C08}
=
sum_h
left(sum_etaho_eta(h)ight)^2.
}
	ag{1}
]

The boundary-diagonal quantity already controlled by C02/C07 is only
[
E_{m bdry}
=
sum_{eta,h}ho_eta(h)^2.
	ag{2}
]

---

## 2. Aggregate-center codegree alone cannot bound (1)

Fix (B) distinct ordered boundary buckets
[
eta_1,ldots,eta_B
]
and (B) distinct center states
[
r_1,ldots,r_B.
]
Fix one half-label (ell_0in G).  Define the abstract physical-state
measure
[
mu_{r_i,eta_i}(ell)=a,1_{ell=ell_0},
]
and set every other cell to zero.

Then:

1. different boundary states have disjoint center support, so for
   (i
e j),
   [
   #{r:r	ext{ supports both }eta_i,eta_j}=0;
   ]
   in particular every aggregate-center common-neighbor bound is satisfied
   with the strongest possible constant;

2. each center/boundary/label cell has multiplicity one;

3. after center synthesis,
   [
   mu_{eta_i}(ell)=a,1_{ell=ell_0};
   ]

4. therefore
   [
   ho_{eta_i}(h)=a^2,1_{h=e}.
   ]

Hence
[
E_{m bdry}=Ba^4,
]
while
[
oxed{
E_{m C08}=B^2a^4=B,E_{m bdry}.
}
	ag{3}
]

At the physical boundary scale (Basymp n^2asymp p), (3) loses exactly
the full first-prime factor that the edge-uniform route is trying to save.

Thus:

[
oxed{
	ext{aggregate-center codegree, even zero, does not imply
cross-boundary almost orthogonality.}
}
	ag{4}
]

This is not a physical counterexample to the cubic theorem.  It is a sharp
logical counterexample to any attempted deduction that uses only the
aggregate-center common-neighbor bound plus the already-known pointwise cell
caps.

---

## 3. Boundary-free half-label synthesis is a sufficient replacement

Define the boundary-forgotten half-label measure
[
overlinemu(ell)
=
sum_etamu_eta(ell).
	ag{5}
]

Because all measures are nonnegative,
[
sum_eta
mu_eta(ell)mu_eta(h^{-1}ell)
le
left(sum_etamu_eta(ell)ight)
left(sum_{eta'}mu_{eta'}(h^{-1}ell)ight).
]
Therefore, pointwise in (h),
[
oxed{
sum_etaho_eta(h)
le
(overlinemu*widetilde{overlinemu})(h).
}
	ag{6}
]

Taking (ell^2(G)) norms and applying Young,
[
E_{m C08}
le
|overlinemu*widetilde{overlinemu}|_2^2
le
|overlinemu|_1^2
|overlinemu|_2^2.
]
Since
[
|overlinemu|_1=P,
]
we obtain the exact sufficient bound
[
oxed{
E_{m C08}
le
P^2 S_{m half},
qquad
S_{m half}
:=
sum_{ellin G}
left(sum_etamu_eta(ell)ight)^2.
}
	ag{7}
]

So the four-walk cross-boundary problem reduces to a two-walk problem:
control collisions of the **absolute physical half-label** ((Z,Q)) after
the boundary has been forgotten.

---

## 4. Relation to the existing boundary-retained theorem

C02/C07 currently prove
[
C_{m syn}
=
sum_{eta,ell}mu_eta(ell)^2
ll
M^{o(1)}K_tP.
	ag{8}
]

But
[
S_{m half}
=
C_{m syn}
+
sum_{eta
eeta'}
sum_ell
mu_eta(ell)mu_{eta'}(ell).
	ag{9}
]

The missing quantity is therefore exactly the **cross-boundary same-half-label
collision**
[
oxed{
S_{m cross}
=
sum_{eta
eeta'}
sum_ell
mu_eta(ell)mu_{eta'}(ell).
}
	ag{10}
]

This is strictly simpler than the original relative-label collision:
two walks, not four, and equality of their genuine ((Z,Q)) labels.

---

## 5. Why C01 aggregate-center theorem does not yet bound (10)

A term in (10) consists of two walks with the same absolute label but
different boundaries.  Their centers are independent physical variables.
Nothing in (10) requires those two walks to share a center.

C01's aggregate-center theorem instead bounds the number of centers
compatible with **two outer states imposed on the same center**.

The model in Section 2 shows the mismatch is essential: the two boundary
families may use disjoint centers, so the same-center incidence theorem sees
nothing while (10) is maximal.

Therefore the correct HBL state must retain an additional physical
identification between the two walks, or prove a direct cross-center
same-label theorem.  One cannot obtain (10) by merely inserting the C01
common-center codegree into a Schur inequality.

---

## 6. Sharper successor

The highest-value next statement is now:

> **Boundary-free half-label collision theorem.**  For the actual fixed-(t)
> two-port walk measure with reciprocal-row weights, prove a power-saving
> bound for
> [
> S_{m half}
> =
> sum_{Z,Q}
> left(sum_{a,b}mu_{a,b}(Z,Q)ight)^2,
> ]
> or equivalently for the cross-boundary part (10).

Useful inputs already proved:

- one fixed live source port plus prescribed physical
  ((zeta,	heta)) determines the entire target chord across all
  boundaries with (O_P(1)) residue multiplicity (C07 checkpoint 09);
- fixed-center relative joint ((H,
u)) pair-state degree is
  (M^{o(1)}) on the refined prime pool (C01/C07);
- two independent outer states have (M^{o(1)}) common centers generically
  (C01 aggregate-center theorem).

But none of these individually identifies the two centers in (10).

A successful next theorem must therefore control **cross-center reuse of one
absolute walk label**, not another same-center fibre.

---

## 7. Verifier ledger update

- boundary-retained walk-label collision: **PROVED**;
- boundary-retained relative-label collision: **PROVED**;
- aggregate-center common-neighbor theorem: **PROVED GENERICALLY**;
- aggregate-center theorem (Rightarrow) cross-boundary coherence:
  **FALSE as a logical implication** by Section 2;
- reduction
  [
  E_{m C08}le P^2S_{m half}
  ]
  : **PROVED**;
- boundary-free half-label collision (S_{m half}): **OPEN**.

No scalar-eighth closure is claimed.
