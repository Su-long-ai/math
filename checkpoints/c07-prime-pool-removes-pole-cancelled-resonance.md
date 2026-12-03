# C07 checkpoint 08 — a fixed prime class removes the entire pole-cancelled two-port resonance

**Status: PROVED exceptional-lane elimination compatible with the genuine first-prime inverse.**  
Issue: #28. Branch: `research/c07-external-theorems`.

The generic two-port voltage/quotient-phase theorem leaves one algebraic
exception when a port voltage loses its finite simple pole:
[
mathcal R(c,z)=0.
]

C02 has already proved that this does **not** destroy single-port
birationality: the voltage becomes a cubic polynomial while the physical
quotient phase has degree at most two, so the joint port map is still
birational.

This note closes the remaining two-port common-component question on that
lane.

The conclusion is stronger than a weighted exceptional-set estimate:

> after replacing the already-valid first-prime pool
> [
> pequiv11pmod{12}
> ]
> by the fixed reduced residue class
> [
> oxed{pequiv263pmod{348},}
> ]
> no live pole-cancelled two-port ((Z,Q)) translate resonance exists.

The restriction costs no exponent by C01's prime-pool theorem.

---

## 1. The new prime class is admissible

C01 commit
[
85d2f4d425b51726ee082e972e91e17a5c91963e
]
proves that the genuine first-prime inverse is unchanged up to absolute
constants after restricting to **any fixed reduced residue class modulo a
fixed modulus**.

Choose
[
oxed{
pequiv263pmod{348}.
}
	ag{1}
]

Since
[
348=12cdot29,
]
(1) gives
[
pequiv11pmod{12}
]
and
[
pequiv2pmod{29}.
]

Thus all previously used consequences remain:

- (pequiv3pmod4);
- (pequiv2pmod3);
- the cube map on (mathbf F_p^	imes) is bijective;
- (-1) is a nonsquare.

In addition,
[
oxed{
left(rac{29}{p}ight)=-1.
}
	ag{2}
]

Indeed (29equiv1pmod4), so quadratic reciprocity gives
[
left(rac{29}{p}ight)
=
left(rac{p}{29}ight)
=
left(rac{2}{29}ight).
]
Since (29equiv5pmod8),
[
(2/29)=-1.
]

The class (263mod348) is reduced, so the fixed-progression prime theorem
used by C01 applies exactly as before.

---

## 2. Recall the pole-cancelled port

Use the same physical port convention as C01/C02.

A center source chord is
[
c=(X,Y),
qquad
j=X-Y
e0,
]
and the crossed target boundary is (z).

In target-gap coordinate
[
q=z-w,
]
the genuine B04 port voltage is
[
zeta_{c,z}(q)
=
q^3+(j-3z)q^2
+(j^2-3jz+kappa+3z^2)q
+	ext{constant}
+rac{R}{q-j},
	ag{3}
]
with
[
oxed{
R=-3j^2(X-z)(Y+z).
}
	ag{4}
]

On the clean live chart (X
e z).  Therefore
[
R=0
quadLongrightarrowquad
oxed{z=-Y}
	ag{5}
]
in the residue field.

When (5) holds, the finite pole cancels and (zeta) is a genuine cubic
polynomial.

C02 checkpoint
[
	exttt{c02-label-curve-birationality-no-exception.md}
]
proves that, on the nonconstant physical phase chart, the joint map
[
qmapsto(zeta(q),	heta(q))
]
is still birational because
[
degzeta=3,qquad deg	hetain{1,2}
]
are coprime.

---

## 3. One pole-cancelled port and one generic port cannot resonate

Suppose the two ports of one fixed center have a positive-dimensional fixed
walk-label fibre.

Birationality makes the two label curves translates in
[
mathbb G_a	imesmathbb G_m
]
under a Möbius reparameterization of the companion line.

If one port has (R=0) and the other has (R
e0), their additive voltage
coordinates have degrees
[
3
quad	ext{and}quad
4
]
as rational maps (mathbf P^1	omathbf P^1).

Precomposition by a Möbius transformation and postcomposition by an additive
translation preserve rational-map degree.  Hence the two voltage coordinates
cannot agree up to the required group translation.

Therefore
[
oxed{
R_1R_2=0,quad (R_1,R_2)
e(0,0)
Longrightarrow
	ext{no positive-dimensional two-port fibre}.
}
	ag{6}
]

Only the double pole-cancelled lane remains.

---

## 4. Geometry of the double pole-cancelled lane

Fix one full center record.  Its two physical source ports share the center
root (X):
[
c_1=(X,Y_1),
qquad
c_2=(X,Y_2).
]
Put
[
j_i=X-Y_i.
]

If both ports satisfy (R_i=0), (5) forces their ordered graph boundaries to
be
[
oxed{
z_i=-Y_i=j_i-X.
}
	ag{7}
]

The two port voltages are now cubic polynomials
[
zeta_i(q)
=
q^3+A_iq^2+B_iq+C_i,
	ag{8}
]
where, after (7),
[
oxed{
A_i=3X-2j_i,
}
	ag{9}
]
[
oxed{
B_i=j_i^2-3Xj_i+3X^2+kappa.
}
	ag{10}
]

Use the physical two-port orientation
[
Z_{m walk}
=
-zeta_1(q)+zeta_2(r).
]

A positive-dimensional fixed-(Z) fibre gives a Möbius relation
[
r=phi(q).
]
Because both sides of the voltage identity are polynomials, (phi) has no
finite pole and must be affine:
[
r=alpha q+eta.
]
The cubic leading coefficient gives
[
alpha^3=1.
]
On the retained prime pool (pequiv2pmod3), hence
[
oxed{alpha=1.}
	ag{11}
]

Comparing the (q^2) coefficient gives
[
oxed{
eta=-rac23(j_1-j_2).
}
	ag{12}
]

Comparing the (q) coefficient gives
[
oxed{
(j_1-j_2)(j_1+j_2-3X)=0.
}
	ag{13}
]

Distinct center ports have (j_1
e j_2), so every live common component
must satisfy
[
oxed{
j_1+j_2=3X.
}
	ag{14}
]

---

## 5. Exact quotient phase on (R=0)

Substitute the reflected boundary (z=-Y) into the exact B09 quotient-phase
formula.

After cancelling only the common live factors, one obtains
[
oxed{
	heta_{X,Y}(q)
=
C_{X,Y}
rac{
(X-Y)q-3Y^2-kappa
}{
(X+Y)q+2XY-Y^2-kappa
},
}
	ag{15}
]
where (C_{X,Y}
e0) depends only on the fixed source/boundary and is
irrelevant to whether the ratio of two phases is constant.

Thus each double-pole-cancelled phase is a genuine Möbius function of (q)
on the live nonconstant-phase lane.

A positive-dimensional fixed-(Q) fibre together with (12) therefore
requires
[
	heta_{X,Y_2}(q+eta)
=
c,	heta_{X,Y_1}(q)
	ag{16}
]
for one nonzero scalar (c).

Use
[
Y_1=X-j_1,
qquad
j_2=3X-j_1,
qquad
Y_2=X-j_2=j_1-2X.
]

Equate the three coefficients after clearing denominators in (16), then
eliminate the output scalar (c).  The resultant of the remaining two
coefficient identities with respect to (kappa) factors, up to a nonzero
absolute scalar, as
[
oxed{
Xj_1(j_1-3X)(j_1-2X)^2(j_1-X)^2
igl(j_1^2-3Xj_1-5X^2igr).
}
	ag{17}
]

Every displayed linear factor is non-live:

- (X=0): zero-coordinate lane;
- (j_1=0): first source chord has zero gap;
- (j_1=3X): by (14), (j_2=0);
- (j_1=X): (Y_1=0), zero-coordinate lane;
- (j_1=2X): (Y_1=-X), hence by (7) the first boundary is
  (z_1=X), a shared source/boundary root.

Therefore a live common component forces
[
oxed{
j_1^2-3Xj_1-5X^2=0.
}
	ag{18}
]

Since (X
e0), put
[
r=j_1/X.
]
Then
[
oxed{
r^2-3r-5=0.
}
	ag{19}
]

The discriminant of (19) is
[
oxed{29.}
	ag{20}
]

For completeness, reducing the two surviving coefficient equations modulo
(19) also gives
[
oxed{
3kappa+44X^2=0.
}
	ag{21}
]
Thus (19) is the only field-theoretic obstruction; (21) is the corresponding
cubic-parameter resonance.

---

## 6. The new prime class kills the only live candidate

By (2), (29) is a quadratic nonresidue for every retained first prime.

Therefore (19) has no solution in (mathbf F_p).

Hence
[
oxed{
R_1=R_2=0
Longrightarrow
	ext{no live positive-dimensional fixed-}(Z,Q)	ext{ fibre}.
}
	ag{22}
]

Together with (6), the complete pole-cancellation lane is empty as a source
of power-sized two-port pair degree.

---

## 7. Consequence for the joint pair-state theorem

C01's current joint voltage/holonomy pair-state theorem
[
3c4b636a9799a119f18c7338a995cd712b0dae69
]
already eliminates the non-pole-cancelled alignment/reflected-boundary
common component by imposing the actual quotient holonomy.

This checkpoint eliminates the only remaining pole-cancelled common
component after a no-cost first-prime restriction.

Therefore, on the live nonconstant-phase, endpoint-disjoint carrier with
[
pequiv263pmod{348},
]
the fixed-center joint pair-state graph has
[
oxed{
deg_+,deg_-le M^{o(1)}
}
	ag{23}
]
without a residual (R=0) exceptional branch.

The already-separated constant/zero-phase, shared-root and zero-coordinate
lanes remain on their existing paid ledgers.

---

## 8. Impact on C08's joint collision energy

For one physical joint cell ((H,
u)), fixed centers contribute at most
[
M^{o(1)}J_t^2
]
by pair-state Schur.

Summing the genuine repeated center weights contributes
[
J_t^2.
]
Thus
[
oxed{
M_{H,
u}
ll
M^{o(1)}J_t^4
}
	ag{24}
]
for every live joint cell on the refined prime pool.

No center-to-label copy map is introduced: the center pair is summed only
after applying the uniform fixed-center Schur estimate.

Combined with C03's positive two-port mass
[
Theta_{m all}ll B_t^2J_t^2,
]
this yields
[
oxed{
mathcal E_{H,
u}
=
sum_{H,
u}M_{H,
u}^2
ll
M^{o(1)}B_t^2J_t^6
}
	ag{25}
]
for the whole live nonconstant-phase branch.

This is now a global joint-collision upper, not merely a generic-cell
statement.

---

## 9. Successor

The local/joint-label multiplicity is no longer the bottleneck.

The next task is purely quantitative:

1. insert (25) into C08's exact lower
   [
   mathcal E_{H,
u}ge Theta^2/[p(p-1)];
   ]
2. use the exact hard-level relations among
   [
   D_t, B_t, J_t, Theta;
   ]
3. identify the first exponent inequality that still fails for arbitrarily
   small fixed (delta);
4. attack that specific global load rather than another local fibre.

No global `STATUS.md` or `HANDOFF.md` edit is made.
