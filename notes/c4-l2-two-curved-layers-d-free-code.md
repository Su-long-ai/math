# C4 / ℓ=2: two curved layers remove the original hard direction from the code

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED a D-free three-label finite-fibre theorem on the nonzero curved-increment branch. Fixing the companion scalar difference and the two curved increments ((t,ell,ell^+)) determines the full hollow C4 with (M^{o(1)}) multiplicity; the original hard switch (D) is recovered rather than supplied.

This strengthens
`c4-l2-curved-label-superwide-refinement.md`,
`c4-l2-curved-curl-shifted-energy.md`, and
`c4-l2-block-offset-hard-hard-model.md`.

The previous superwide refinement treated the two re-paired fixed-(D) layers separately. On the source layer a C4 edge carries a curved increment (ell); on the target layer it carries (ell^+). Each fixed ((D,t,ell)) or ((D,t,ell^+)) had subpower full-C4 fibre.

The new observation is that **using both curved layers makes (D) redundant**.

---

## 1. The four re-paired chord states

Take one opposite parallel transition pair
[
E,Finmathcal E_D
]
coming from a retained hollow C4.

After the re-pairing involution write
[
E=(c_E,c_E^+),qquad
F=(c_F,c_F^+),
]
with exact score increment
[
V(c_E^+)-V(c_E)
=
V(c_F^+)-V(c_F)
=
D
	ag{1}
]
up to the fixed global orientation convention.

Let
[
t=V(c_F)-V(c_E).
]
Then automatically
[
V(c_F^+)-V(c_E^+)=t.
	ag{2}
]

For a true chord (c), use the curved label
[
L(c)=(x-y)(x+y)^2.
]

Define
[
ell=L(c_F)-L(c_E),
qquad
ell^+=L(c_F^+)-L(c_E^+).
	ag{3}
]

Thus the source and target chord pairs have exact two-label differences
[
X(c_F)-X(c_E)=(t,ell),
]
[
X(c_F^+)-X(c_E^+)=(t,ell^+),
qquad
X(c)=(V(c),L(c)).
	ag{4}
]

---

## 2. Nonzero ((t,ell)) recovers the source pair with subpower multiplicity

The all-subset curved-chord theorem gives, uniformly for arbitrary actual chord subsets,
[
oxed{
(Delta V,Delta L)=(t,ell),quad ell
e0
Longrightarrow
M^{o(1)}
	ext{ ordered true chord-pair lifts.}
}
	ag{5}
]

Therefore fixed exact
[
(t,ell),qquad ell
e0,
]
leaves only
[
M^{o(1)}
]
possibilities for
[
(c_E,c_F).
	ag{6}
]

No original switch (D) is used.

---

## 3. Nonzero ((t,ell^+)) independently recovers the target pair

The same theorem applied to the target re-paired layer gives
[
oxed{
(t,ell^+),quad ell^+
e0
Longrightarrow
M^{o(1)}
	ext{ possibilities for }(c_E^+,c_F^+).
}
	ag{7}
]

Again (D) is not supplied.

---

## 4. The two recovered layers determine (D)

Choose one candidate source pair from (6) and one candidate target pair from (7).

For them to come from one fixed-increment transition rectangle it is necessary that
[
V(c_E^+)-V(c_E)
=
V(c_F^+)-V(c_F).
	ag{8}
]

If (8) fails, the combination is rejected.

If it holds, the common value is exactly
[
oxed{
D=
V(c_E^+)-V(c_E)
=
V(c_F^+)-V(c_F).
}
	ag{9}
]

Thus the original hard direction is **read from the two curved layers**.

There is only the fixed finite ambiguity coming from which recovered source state is paired with which recovered target state and the global orientation convention.

Hence
[
oxed{
(t,ell,ell^+),quad
ellell^+
e0
Longrightarrow
M^{o(1)}
	ext{ opposite fixed-increment transition pairs.}
}
	ag{10}
]

The existing opposite-pair completion theorem then recovers the remaining hollow C4 slots with only (M^{o(1)}) multiplicity.

Therefore
[
oxed{
N_{m hollow}(t,ell,ell^+)
le
M^{o(1)}
qquad
(ellell^+
e0).
}
	ag{11}
]

This is global over all original switch levels (D).

---

## 5. Relation to the curved curl and transition Kummer defect

Let
[
C_E=L(c_E^+)-L(c_E),
qquad
C_F=L(c_F^+)-L(c_F)
]
be the within-transition curved defects.

Then
[
oxed{
ell^+-ell
=
C_F-C_E
=
Omega,
}
	ag{12}
]
the curved curl from the shifted-energy checkpoint.

Thus the D-free code may equivalently be written as
[
(t,ell,Omega),
qquad
ell^+=ell+Omega.
	ag{13}
]

Fixing ((t,ell,Omega)) with
[
ell
e0,qquad ell+Omega
e0
]
also has (M^{o(1)}) full-C4 fibre.

---

## 6. Zero-layer lanes are globally paid in the high superwide range

The existing one-layer theorem gives, for each original hard (D),
[
#{	ext{retained C4 edges with }ell=0}
le M^{o(1)}R_D.
]
Summing over a dyadic original hard set (mathcal D_U),
[
sum_{Dinmathcal D_U}R_D
le n^4
]
by the total scalar-mass identity.

Hence
[
oxed{
#{ell=0	ext{ lane}}
le
M^{o(1)}n^4.
}
	ag{14}
]
The same holds for (ell^+=0).

Therefore both zero-layer lanes are already within the short target
[
M^{o(1)}nU^2
]
whenever
[
Uge n^{3/2}.
	ag{15}
]

So on the high superwide branch one may impose
[
ell
e0,qquad ell^+
e0
]
before using the D-free code (11).

---

## 7. Exact support reduction

For a retained high-range family define
[
Xi_U
=
{(t,ell,ell^+):
	ext{some retained hollow C4 realizes the triple},
 ellell^+
e0}.
]

Equation (11) gives
[
oxed{
mathcal I_{2,m high}^{m hp}(U)
le
M^{o(1)}
igl(
|Xi_U|+n^4
igr).
}
	ag{16}
]

Thus every unclosed high superwide family must occupy
[
oxed{
|Xi_U|
>
M^{-o(1)}nU^2.
}
	ag{17}
]

The original hard direction (D) is not an independent entropy coordinate in this residual.

---

## 8. Consequence for the next B09 / curved inverse

The two transition curved defects satisfy
[
C_F-C_E=ell^+-ell.
]
By the curved-Kummer/lambda bridge, on the generic ordinary-defect chart each (C), together with the local ordinary transition defect, determines the native lambda ratio up to inversion.

Therefore the superwide branch can now be viewed as a genuinely three-label edge code
[
oxed{
(t,ell,ell^+)
}
]
whose fibre is already subpower, while the B09 principal equation imposes an additional modular projective relation on the same recovered physical state.

This is stronger than the previous ((D,t,ell)) description: a future principal-escape theorem does not need to carry (D) as a fourth free integer coordinate.

The highest-value successor is to determine whether the dimension-two modular B09 escape can be dominant in all three exact coordinates ((t,ell,ell^+)). Any bounded-degree loss of one coordinate would immediately convert the escape into a target-scale curved-label carrier.

**Main scalar theorem remains OPEN.**
