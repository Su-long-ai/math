# C02 checkpoint — the abstract non-birational two-port label-curve locus is empty on the live nonconstant-phase chart

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED function-field strengthening of main's two-port voltage/phase label-curve theorem.

Main's
`notes/integrator-two-port-voltage-phase-label-curve.md`
introduced an abstract exceptional condition
[
mathcal B(c,a)=0
]
to cover the possibility that the joint single-port map
[
vlongmapsto
(zeta_{c,a}(v),
u_{c,a}(v))
]
has generic degree two.

That exception is unnecessary.

On every live chart where the physical quotient phase (
u) is
nonconstant, the joint map is **birational**.

Therefore the exceptional menu in the generic two-port pair-state theorem
may be reduced from
[
mathcal R_1mathcal R_2mathcal B_1mathcal B_2=0
quad	ext{or alignment}
]
to only
[
oxed{
mathcal R_1mathcal R_2=0
quad	ext{or alignment}.
}
]

The proof uses only the exact pole divisor of the physical voltage and the
degree of the fixed-boundary quotient phase.

---

## 1. Single-port functions

Use main's notation for the depressed cubic.

Fix a live source chord (c) with gap (j
e0), and a graph boundary
(a).  Let (v) be the companion endpoint.

The genuine level-weighted voltage is
[
zeta(v)
=
-v^3+jv^2+(aj-j^2-kappa)v+C
-
rac{jmathcal R(c,a)}{v-a+j},
	ag{1}
]
where
[
mathcal R(c,a)
=
3a^2j-3aj^2-g+j^3+jkappa.
	ag{2}
]

The physical one-character quotient phase
[

u(v)
]
is a ratio of two quadratics in (v).

The fixed-boundary phase theorem already separates the constant-phase
resonance.  Work below only on the live branch
[
oxed{
u 	ext{nonconstant}.}
	ag{3}
]

Hence
[
deg(
u)in{1,2}.
	ag{4}
]

Let
[
K=overline{mathbf F}_p(zeta,
u)
subset
overline{mathbf F}_p(v).
]

We prove
[
oxed{
[overline{mathbf F}_p(v):K]=1.
}
	ag{5}
]

The retained primes are odd, so every possible quadratic extension below is
separable.

---

## 2. Pole-cancelled branch: coprime degrees force birationality

Assume
[
mathcal R(c,a)=0.
]

Then (1) is a genuine cubic polynomial in (v):
[
degzeta=3.
]

Since
[
overline{mathbf F}_p(zeta)subset K
]
and
[
overline{mathbf F}_p(
u)subset K,
]
the extension degree
[
d=[overline{mathbf F}_p(v):K]
]
divides both
[
[overline{mathbf F}_p(v):
overline{mathbf F}_p(zeta)]=3
]
and
[
[overline{mathbf F}_p(v):
overline{mathbf F}_p(
u)]
in{1,2}.
]

Therefore
[
dmidgcd(3,2)=1
]
(and a fortiori (d=1) when (deg
u=1)).

Thus
[
oxed{
mathcal R=0
Longrightarrow
(zeta,
u)	ext{ is birational on the nonconstant-phase branch.}
}
	ag{6}
]

So pole cancellation is **not** a non-birational exception.

---

## 3. Generic voltage branch: a quadratic common subfield contradicts the pole divisor

Assume now
[
mathcal R(c,a)
e0.
]

From (1), the pole divisor of (zeta) on the (v)-line is exactly
[
oxed{
(zeta)_infty
=
3[infty]+[a-j].
}
	ag{7}
]

Hence
[
degzeta=4.
]

The joint extension degree (d) divides both (4) and
(deg
ule2).  The only possible nontrivial case is
[
d=2.
	ag{8}
]

Suppose (8).

Let
[
P_infty
]
be the place (v=infty) of
(overline{mathbf F}_p(v)), and let (Q) be the place of (K)
below it.

At (P_infty),
[
operatorname{ord}_{P_infty}(zeta)=-3.
	ag{9}
]

If
[
e=e(P_infty/Q)
]
is the ramification index, then
[
-3
=
e,operatorname{ord}_{Q}(zeta).
	ag{10}
]

But in a degree-two extension
[
ein{1,2}.
]
Since (2
mid3), (10) forces
[
e=1,
qquad
operatorname{ord}_{Q}(zeta)=-3.
	ag{11}
]

Over the algebraically closed constant field all residue degrees are one.
The fundamental equality for the degree-two extension then requires a
second place
[
P'
e P_infty
]
above the same (Q), also with ramification index one.

Because (zetain K),
[
operatorname{ord}_{P'}(zeta)
=
operatorname{ord}_{Q}(zeta)
=
-3.
	ag{12}
]

Thus (zeta) would have a second pole of order three.

Equation (7) shows that its only other pole is (v=a-j), and that pole has
order exactly one.

Contradiction.

Therefore the case (d=2) is impossible, and
[
oxed{
mathcal R
e0
Longrightarrow
(zeta,
u)	ext{ is birational on the nonconstant-phase branch.}
}
	ag{13}
]

---

## 4. Global conclusion

Combining (6) and (13):
[
oxed{

u	ext{ nonconstant}
Longrightarrow
overline{mathbf F}_p(zeta,
u)
=
overline{mathbf F}_p(v).
}
	ag{14}
]

Hence the normalization of every live single-port label curve
[
Gamma_{c,a}
]
is the physical companion line itself.

There is no proper non-birational locus
[
mathcal B(c,a)=0
]
to carry in later pair-state arguments.

The only excluded phase case is the already-known fixed-boundary
constant-phase resonance from main's quotient-phase fibre theorem; that
branch is independently finite/paid and is not the abstract
(mathcal B) introduced by the label-curve note.

---

## 5. Impact on the two-port common-component theorem

In the two-port comparison, a positive-dimensional fixed-((Z,Q)) fibre
forces equality of two transformed label curves.

By (14), this equality always induces an actual Möbius automorphism of the
physical companion line; no separate birationality hypothesis is needed.

Therefore main's pole comparison applies directly whenever
[
mathcal R_1mathcal R_2
e0,
]
and yields the explicit alignment condition.

The generic exceptional menu is now
[
oxed{
mathfrak E_{m reduced}
=
{mathcal R_1mathcal R_2=0}
cup
{	ext{port alignment}},
}
	ag{15}
]
plus the previously separated constant/zero phase lanes.

This materially simplifies the successor from
`c02-generic-joint-pair-state-collision-bound.md`.

---

## 6. Successor

Only two new algebraic branches remain.

1. **Pole-cancelled voltage**
   [
   mathcal R(c,a)=0.
   ]
   The single-port map is still birational by (6).  One must redo the
   transformed-curve comparison without the finite simple voltage pole.
   For fixed source chord this relation is quadratic in the boundary
   (a), so it already has a two-boundary menu.

2. **Port alignment**
   on the physical orientation:
   [
   3(a_1-a_2)=4(j_1-j_2).
   ]
   For one center record the right side is fixed, so this is a single
   translation matching between the two graph-boundary coordinates.

No abstract single-port factorization exception remains.
