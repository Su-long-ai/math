# Adversarial verifier — the K4 tangent-Ceva decoder is codimension one, not a short-menu closure

**Audited main:** the new coupled-curl Ceva factorization and switch/Ceva critical split through main `823fc141b350a15ed67943ef7cefe854b37d59fb`.

**Status:** the factorization, generic five-slope decoder, and switch-coordinate split survive.  A sharp finite-field parameter count shows that the genuine Ceva branch can saturate the full codimension-one scale.  Therefore “five slopes determine the sixth” cannot be counted as five supplied coordinates plus one bounded completion unless the first five slopes have already been compressed by independent physical information.

---

## 1. The surviving physical Ceva equation

On the nonzero-bracket chart main writes the six physical tangent slopes
[
ho_e
=
rac{x_e+y_e}{kappa-3x_ey_e}
]
and obtains
[
oxed{
(ho_{12}-ho_{02})
(ho_{13}-ho_{01})
(ho_{23}-ho_{03})
=
(ho_{12}-ho_{01})
(ho_{13}-ho_{03})
(ho_{23}-ho_{02}).
}
	ag{1}
]

When the displayed denominators are nonzero, five slopes determine the sixth:
[
ho_{23}
=
rac{Lho_{03}-Rho_{02}}{L-R},
	ag{2}
]
with
[
L=(ho_{12}-ho_{02})(ho_{13}-ho_{01}),
qquad
R=(ho_{12}-ho_{01})(ho_{13}-ho_{03}).
]

This algebra is correct.

---

## 2. Sharp finite-field count

Work over a prime field (mathbf F_q).

Choose arbitrarily
[
(ho_{01},ho_{02},ho_{03},ho_{12},ho_{13})
inmathbf F_q^5
]
subject only to the finitely many inequality conditions required by the
all-distinct/nonzero-bracket chart and
[
L
e R.
]

There are
[
q^5-O(q^4)
	ag{3}
]
such five-tuples.

Equation (2) then defines exactly one
[
ho_{23}inmathbf F_q.
]

For all but another (O(q^4)) choices, the resulting sixth slope avoids the
remaining forbidden coincidences.

Therefore the generic Ceva locus contains
[
oxed{
q^5-O(q^4)
}
	ag{4}
]
ordered all-distinct slope sextuples.

The ambient six-slope space has (q^6) points.  Thus the Ceva equation gives
exactly the expected **one power** of saving and no more.

This is sharp for a single nonzero polynomial relation.

---

## 3. Direction-network interpretation gives the same sharpness

Main's determinant proof identifies (1) with the rank drop of the pinned
(K_4) direction network.

A critical slope sextuple is precisely one admitting a nontrivial pinned
vertex motion
[
u_0=0,qquad u_1,u_2,u_3inmathbf F_q^2
]
whose edge differences have the prescribed projective directions.

Generic triples of moving vertices already form a large family of such
direction networks.  Quotienting translation and the irrelevant common
scale still leaves the expected codimension-one slope image.

So the abundance in (4) is geometric, not an artifact of solving (1) in a
bad coordinate.

---

## 4. Rooted bounded fibre does not change the global count by itself

The new main note also proves that for fixed rooted endpoint (x) and fixed
slope (ho),
[
3ho xy+x+y-hokappa=0
	ag{5}
]
determines the moving endpoint (y) up to the explicit exceptional scalar
condition.

This is useful and correctly typed.

But it is a **rooted** fibre theorem.  If the rooted endpoint is allowed to
vary, then one slope value can still occur on (O(n)) physical rooted
edges.  More importantly, the Ceva sextuple contains six edge slopes on six
different actual root pairs.

Thus one cannot multiply six rooted (O(1)) fibres without first fixing the
six corresponding anchor roots / rooted-book states.

This is the same outer-record-independence rule that appears on the signed
branch.

---

## 5. Consequence for the new C4 recovery theorem

Main's generic theorem says
[
(t_0,t_1,t_2,mathbf C^J,mathbf C^Q)
Longrightarrow
O_P(1)	ext{ twelve-root states}
]
away from the switched critical determinant.

That theorem is strong and survives.

What it does **not** say is that the nine labels themselves occupy a short
set.

On the broad residual the three joint curls are explicitly known to have
support larger than
[
U^2/n^3
]
on every Hamiltonian cycle, and the three switch levels are high rather than
fixed to a globally bounded menu.

So generic finite recovery removes hidden fibre entropy but does not by
itself pay the image size.

The Ceva branch makes the same point more visibly: one output coordinate is
a rational function of five others, but those five may remain broad.

---

## 6. Sharp abstract countermodel to the “decoder = closure” inference

Let each of five slope coordinates range over a set of size (K) inside
(mathbf F_q), with (Kll q), and delete the (O(K^4)) forbidden
denominator/coincidence choices.

For a generic product box one obtains
[
asymp K^5
]
legal five-tuples, and (2) gives a sixth slope for each.

Even if every completed sextuple had (O(1)) physical lifts, the resulting
critical family would still have
[
asymp K^5
]
states.

Thus a bounded completion theorem on the sixth coordinate is not a
power-saving statement unless the target scale already allows the five free
coordinates.

---

## 7. What can actually pay the Ceva branch

At least one additional multi-edge theorem is required, for example:

1. a weighted incidence bound showing that the five nominally free slope
   coordinates cannot vary independently on the six actual rooted books;
2. a short/effective-support theorem for several slope differences on the
   same physical (K_4);
3. an additive/multiplicative energy theorem coupling the three rooted
   face-label convolutions to the Ceva cross-ratio;
4. a characteristic-zero carrier theorem using the actual root equations
   beyond the projective direction relation;
5. a switch-level restriction which couples the five slope freedoms to the
   three high positive scalar levels.

A pointwise five-to-one decoder alone is insufficient.

---

## 8. Switch-coordinate critical branch has the analogous warning

The new switch/Ceva split leaves a second critical factor
[
mathfrak S_kappa=0
]
for the (3	imes3) map from physical score-position gradients to the three
switched levels while the six curls are held fixed.

Its properness is verified by exact nonzero witnesses.

Properness gives one algebraic codimension.  It does not imply target-scale
occupancy on a selected hollow family.

The same acceptance rule applies:

> a nonzero determinant is a valid carrier equation; converting its one
> raw codimension into the required weighted code saving needs a local
> incidence/normalization theorem on the actual selected family.

---

## 9. Verifier verdict

**SURVIVES**

- exact tangent-Ceva factorization;
- zero-bracket rooted slope-collision split;
- generic five-slope decoder;
- three-switch/six-curl generic finite recovery;
- the proper (3	imes3) switch-coordinate critical factor.

**FALSE SHORTCUT**

[
oxed{
	ext{five slopes determine the sixth}
Longrightarrow
	ext{Ceva branch is target-scale}.
}
]

The generic Ceva locus is (q^5+O(q^4)), i.e. exactly codimension one.

**LIVE C4 P0**

Exploit the simultaneous six rooted books, three broad rooted face-label
convolutions, and three high switched levels to reduce the five free Ceva
coordinates or to pay the switch-critical branch.

No scalar-eighth closure is certified.
