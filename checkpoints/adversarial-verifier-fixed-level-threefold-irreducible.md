# Adversarial verifier — fixed nonzero B09 transition-level threefold is absolutely irreducible

**Purpose:** repair the implicit irreducibility premise in main commit
`2630c002d525a56f638c3be5f22bd32d0016113b`
when excluding a universal dimension-3 principal-holonomy component.

**Status:** proved. Therefore the specialization (a=a_i) used in the universal-degeneracy exclusion is legal: there is only one characteristic-zero dimension-3 component of the fixed-level hypersurface.

After the fixed integral affine depression, write
[
P(X)=X^3+kappa X
]
(the constant term is irrelevant).

For one fixed exact nonzero transition level
[
D
e0,
]
the physical transition hypersurface in four root variables is
[
oxed{
mathcal T_D:
P(z)-P(w)-P(x)+P(y)=D.
}
	ag{1}
]

We prove (1) is absolutely irreducible over characteristic zero.

---

## 1. Two-variable specialization

Set
[
y=w=0.
]

Because (P(0)=0), the specialized polynomial is
[
oxed{
F_D(x,z)=P(z)-P(x)-D.
}
	ag{2}
]

We first prove (F_D) irreducible over (mathbf C[x,z]).

Regard it as a monic cubic in (z) over the field (mathbf C(x)).

If it were reducible, a cubic over a field would have a root
[
z=r(x)inmathbf C(x)
]
satisfying
[
oxed{
P(r(x))=P(x)+D.
}
	ag{3}
]

---

## 2. A rational solution of (3) would have degree one

As rational maps on (mathbf P^1),
[
deg(Pcirc r)=3deg r.
]

The right side (P(x)+D) has rational-map degree (3).

Hence
[
oxed{deg r=1.}
	ag{4}
]

So (r) is Möbius.

But (P(r(x))) has a pole at every pole of (r), whereas (P(x)+D) has only the pole at infinity.

Therefore (r) has no finite pole and must be affine:
[
oxed{r(x)=ax+b,qquad a
e0.}
	ag{5}
]

---

## 3. Coefficient comparison kills the affine possibility

Insert (5) into
[
(ax+b)^3+kappa(ax+b)
=
x^3+kappa x+D.
]

The (x^3)-coefficient gives
[
a^3=1.
	ag{6}
]

The (x^2)-coefficient gives
[
3a^2b=0,
]
hence
[
oxed{b=0.}
	ag{7}
]

Then the constant term on the left is (0), while the right constant term is (D).

Thus
[
D=0,
]
contrary to the fixed nonzero level.

So (3) has no rational solution and
[
oxed{
P(z)-P(x)-D
	ext{ is irreducible in }mathbf C[x,z]
quad(D
e0).
}
	ag{8}
]

This argument includes the pure-cube case (kappa=0).

---

## 4. Lift irreducibility back to four variables

Let
[
mathcal F_D(x,y,z,w)
=
P(z)-P(w)-P(x)+P(y)-D.
]

It is monic of degree three in (z).

Suppose it factored nontrivially over
[
mathbf C[x,y,w,z].
]

By Gauss and monicity, after multiplying factors by constants we could write
[
mathcal F_D=G,H
]
with both (G,H) monic in (z) and
[
1ledeg_zG,deg_zHle2.
]

Specialize
[
y=w=0.
]

Monicity preserves the positive (z)-degrees of both factors, so this would give a nontrivial factorization
[
F_D(x,z)=G(x,0,z,0)H(x,0,z,0),
]
contradicting (8).

Therefore
[
oxed{
mathcal T_D
	ext{ is absolutely irreducible for every }D
e0.
}
	ag{9}
]

---

## 5. Consequence for the latest universal-principal audit

Main considers a principal-holonomy polynomial
[
H_i(a,b)
]
on the fixed-level threefold
[
d(b)-d(a)=D.
]

A possible dimension-3 escape would mean that (H_i) vanishes identically on a dimension-3 irreducible component of that threefold.

By (9), there is only one such component: the entire fixed-level threefold.

Hence one may legally specialize to
[
a=a_i
]
inside the identity.

The antisymmetric kernel then gives
[
H_i(a_i,b)=w_iarphi(a_i,b).
]

Main's remaining argument shows (arphi(a_i,b)) is not identically zero on the fixed target-score curve, so (H_i) cannot vanish identically.

Thus the latest conclusion survives:

[
oxed{
	ext{no universal dimension-3 fixed-level principal-holonomy component}
}
]
on the clean (D
e0) chart.

---

## 6. Scope

The lemma is characteristic-zero / sufficiently good characteristic.

It does not classify the remaining dimension-2 two-way B09 correspondences.

It only supplies the missing irreducibility premise needed for the universal-component exclusion.


---

## 7. Scope correction after the modular-prime audit

Main has since correctly withdrawn the step which treated one B09 principal congruence modulo a chosen prime as a characteristic-zero equality.

The irreducibility theorem above is therefore **not** a bypass of the new prime-scale gate.

Its lawful use is conditional:

- after a modular B09 correspondence has been independently exactified to characteristic zero, or
- in a genuinely characteristic-zero B09 equation supplied before reduction,

the fixed nonzero level hypersurface has only one dimension-3 component, so the universal-component specialization argument is valid.

At one prime alone, a dimension-2 or dimension-3 modular component must still be handled in finite-field language with the physical residue multiplicity (ho_p), or exactified using additional prime/selector information.
