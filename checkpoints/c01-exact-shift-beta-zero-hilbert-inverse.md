# C01 checkpoint — sharp Hilbert inverse for exact-shift beta-zero synthesis

**Status: PROVED abstract projection-order inverse. Scalar eighth remains OPEN.**

C02 now proves that after one genuine exact nonzero level is fixed, resolving
the four-state coefficient by the **exact integer outer pair-score shift**
[
Delta T
]
gives the target-scale square function.

The remaining physical coefficient is nevertheless the auxiliary Fourier
point
[
eta=0,
]
so the exact-shift pieces are summed coherently before the final square.

This checkpoint records the sharp inverse consequence of that situation.

Let
[
{v_s}_{sinmathcal S}
]
be arbitrary vectors in a complex Hilbert space, indexed by distinct exact
shifts (s=Delta T).  Put
[
E=sum_s|v_s|^2,
qquad
V=sum_s v_s.
]

If
[
oxed{
|V|^2ge R,E
}
	ag{1}
]
for some (Rge1), then there is a subset
[
mathcal S_+subsetmathcal S
]
of at least
[
oxed{
|mathcal S_+|ge R/16
}
	ag{2}
]
distinct exact shifts and a unit vector (u) such that the scalar
projections
[
z_s=langle v_s,uangle
]
all lie in one angular sector of width (pi/2), and
[
oxed{
sum_{sinmathcal S_+}|z_s|
ge
rac14|V|.
}
	ag{3}
]

Consequently every pair (s,tinmathcal S_+) satisfies
[
oxed{
operatorname{Re}
left(
e^{-iartheta}z_s,
overline{e^{-iartheta}z_t}
ight)
ge0
}
	ag{4}
]
for one common rotation (e^{-iartheta}).

Thus a power loss
[
R=n^{sigma-o(1)}
]
in beta-zero synthesis forces
[
n^{sigma-o(1)}
]
**distinct exact integer shifts with genuinely aligned physical
coefficients**.

This is stronger than merely saying that many exact shifts are active.

It is the correct carrier to feed to an existing exact return/voltage
invariant; no artificial (Delta T)-Fourier projector is introduced.

---

## 1. Proof

If (V=0), (1) with (R>0) is impossible unless (E=0), so assume
(V
e0) and set
[
u=rac{V}{|V|}.
]

Then
[
sum_s z_s
=
leftlangle
sum_s v_s,u
ightangle
=
|V|.
	ag{5}
]

Also Bessel gives
[
sum_s|z_s|^2
le
sum_s|v_s|^2
=
E.
	ag{6}
]

Partition the complex plane into four closed angular sectors of width
(pi/2).

Since
[
sum_soperatorname{Re}z_s=|V|,
]
the total absolute projected mass satisfies
[
sum_s|z_s|ge|V|.
]

At least one of the four sectors therefore contains projected mass
[
gerac14|V|.
]
Call its index set (mathcal S_+).  This proves (3).

By Cauchy,
[
left(
sum_{sinmathcal S_+}|z_s|
ight)^2
le
|mathcal S_+|
sum_{sinmathcal S_+}|z_s|^2
le
|mathcal S_+|E.
]
Using (3) and (1),
[
|mathcal S_+|
ge
rac{|V|^2}{16E}
ge
rac R{16}.
]
This proves (2).

Rotating the selected sector to
[
[-pi/4,pi/4]
]
makes every pairwise angle difference at most (pi/2), giving (4).

---

## 2. Application to the exact-shift residual

For one fixed exact level, one original row dyadic, and any remaining
already-physical signed coordinates, let
[
v_{Delta T}
]
denote the exact-shift coefficient before the auxiliary beta-zero synthesis.

C02's exact-shift theorem supplies
[
sum_{Delta T}|v_{Delta T}|^2
le
E_{m target}
]
at the required scale.

If the physical beta-zero coefficient
[
left|
sum_{Delta T}v_{Delta T}
ight|^2
]
exceeds the target by
[
n^{sigma-o(1)},
]
then (2)--(4) produce
[
n^{sigma-o(1)}
]
distinct exact integer shifts whose retained physical coefficients are
coherently aligned.

This conclusion survives any deterministic deletion of shifts and any
orthogonal refinement by already-existing vertex labels.

---

## 3. What this does not say

The lemma does **not** identify the aligned scalar projection with a B04
voltage, return coefficient, or any other convenient phase.

That typing must be proved separately.

In particular:

- one may not append an auxiliary beta average;
- support on many shifts is not itself cancellation;
- a bounded fibre in (Delta T) does not pay the beta-zero point.

The gain is only the exact inverse statement:

[
oxed{
	ext{power beta-zero excess}
Longrightarrow
	ext{power-many distinct exact shifts with common complex alignment}.
}
]

This is the right proof-order replacement for an illegal exact-shift direct
sum.

---

## 4. Next structural interface

C01 already has a two-center book theorem in which the physical exact outer
shift has Sidon-scale multiplicity, so large families really do contain many
different exact shifts rather than repeated copies of one shift.

C02/B04 now provide exact nonidentity return invariants on short theta paths,
including the (m=5) second additive voltage which is typed in the existing
physical frequency group.

The remaining integration question is precise:

> on the hard same-level carrier, does the scalar projection (z_s) from
> this Hilbert inverse retain one of those existing exact return/frequency
> coordinates before the beta-zero sum is taken?

If yes, the aligned-shift carrier can be attacked without creating a new
projector.  If no, the first operator-order mismatch is now explicit.

No global STATUS.md or HANDOFF.md edit is made.
