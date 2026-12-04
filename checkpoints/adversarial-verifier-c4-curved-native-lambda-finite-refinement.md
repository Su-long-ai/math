# Adversarial verifier — repair the curved-to-native B09 bridge by finite physical refinement, not by identifying the two lambda ratios

**Status:** proved a type-correct replacement for the false identity
[
Lambda_{m rep}=Lambda_{m native}^{pm1}.
]

The re-paired curved label
[
(D,A,C)
]
does not equal the native B09 lambda ratio; the verifier has explicit four-root and genuine hollow-C4 counterexamples.

However the preceding curved-gap theorem already proves something stronger at the physical level:

> fixed exact (D) and fixed curved increment
> [
> (A,C)
> ]
> leave only (M^{o(1)}) actual four-root transitions.

Since the native B09 ratio is a deterministic rational function of those same four roots, it belongs to an (M^{o(1)})-sized menu after ((D,A,C)) is fixed.

Thus the correct native bridge is a **subpower physical refinement**, not an algebraic equality of the two Kummer ratios.

---

## 1. Re-paired curved label

For one original physical transition
[
E:
(a_0,a_1)longrightarrow(x_0,x_1)
]
with exact score increment
[
D,
]
the block-offset involution forms the two re-paired chords
[
widetilde c=(a_0,x_0),
qquad
widetilde e=(a_1,x_1).
]

Let
[
L(q)=
igl(
J(q),,
J(q)(x+y)
igr)
]
be the true ordinary/quadratic curved label.

Define
[
oxed{
(A,C)
=
L(widetilde e)-L(widetilde c).
}
	ag{1}
]

This is the label used in the restricted block-offset additive-energy branch.

---

## 2. Existing global fibre theorem

Commit `28b48b6f...` proves:

for every fixed nonzero exact increment
[
D
]
and every prescribed
[
(A,C),
]
the number of actual physical transition pairs realizing them is
[
oxed{
M^{o(1)}.
}
	ag{2}
]

This theorem is characteristic-zero and uses the genuine four-root moment identity.

It is stated before any native B09 character is read.

---

## 3. Native B09 ratio is a deterministic four-root function

For the original transition define
[
oxed{
Lambda_{m nat}(E)
=
rac{lambda(x_0,x_1)}
     {lambda(a_0,a_1)}
}
	ag{3}
]
on the clean native-prime chart.

This depends only on the same four physical roots
[
(a_0,a_1,x_0,x_1)
]
and the fixed cubic.

Therefore the image of one curved cell under
[
EmapstoLambda_{m nat}(E)
]
has cardinality at most the physical fibre in (2).

Hence
[
oxed{
(D,A,C)
Longrightarrow
#{Lambda_{m nat}}
le
M^{o(1)}.
}
	ag{4}
]

No relation with the re-paired Kummer ratio is required.

---

## 4. Refined edge colour

Define the type-correct refined colour
[
oxed{
mathfrak C(E)
=
(D,A,C,Lambda_{m nat}).
}
	ag{5}
]

At fixed (D), one ((A,C)) cell splits into only
[
M^{o(1)}
]
native-lambda subcells.

Therefore every counting statement which was already allowed an (M^{o(1)}) loss remains unchanged after adjoining the **actual native** B09 ratio.

In particular:

- the curved-label pair fibre remains subpower;
- restricted block-offset additive-energy exponents are unchanged;
- dyadic support breadth changes only by a subpower refinement;
- no post-target prime or answer-selected root is introduced.

---

## 5. Correct treatment of collision lanes

The verifier counterexamples show
[
Lambda_{m rep}=1

otRightarrow
Lambda_{m nat}=1.
]

So the five-root lambda-collision terminal must be invoked only when
[
oxed{
Lambda_{m nat}=1
}
	ag{6}
]
for the original source/target chord pair.

The re-paired collision
[
Lambda_{m rep}=1
]
is a separate physical condition.

After refining by (5), the native collision/noncollision split is legal and costs only subpower inside each curved cell.

---

## 6. What the explicit Kummer formula is still good for

The identity
[
Lambda_{m rep}
+
Lambda_{m rep}^{-1}
=
rac{(C+2A^2)^2}{A^4}-2
]
remains a valid algebraic invariant of the re-paired transition.

It can be used to:

- expose re-paired equal/reversed-gap structure;
- control algebraic collisions inside the block-offset model;
- define a characteristic-zero trace invariant before reducing modulo (p).

It simply must not be substituted for
[
Lambda_{m nat}
]
inside the native B09 cross-ratio.

The two coordinates may be kept jointly if useful.

---

## 7. Strongest safe bridge

The correct reusable statement is

[
oxed{
	ext{curved cell }(D,A,C)
quadLongrightarrowquad
M^{o(1)}
	ext{ actual native B09 lambda ratios}.
}
	ag{7}
]

Equivalently, the block-offset edge colour may be upgraded at subpower cost to
[
oxed{
(D,A,C,Lambda_{m nat},Lambda_{m rep}+Lambda_{m rep}^{-1}).
}
]

This preserves both the characteristic-zero curved geometry and the literal native B09 phase without conflating the two representations.

---

## 8. Verifier verdict

**FALSE**
[
Lambda_{m rep}
=
Lambda_{m nat}^{pm1}
quad	ext{in general}.
]

**PROVED REPAIR**
[
oxed{
(D,A,C)
Longrightarrow
M^{o(1)}
	ext{ possibilities for }Lambda_{m nat}.
}
]

So the curved-label route can continue after a subpower physical refinement, but every later B09 equation must use the refined **native** lambda coordinate, not the re-paired Kummer coordinate.
