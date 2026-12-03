# C4 / ℓ=2: tangent-Ceva becomes a critical-point pair-label Ceva relation

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact Cayley linearization of every physical tangent slope and bounded ((d,Z))-fibres. This does not yet bound the genuine all-nonzero Ceva lane.

The current critical split leaves, after the now-paid zero-bracket lanes, the genuine tangent-Ceva relation
[
(ho_{12}-ho_{02})
(ho_{13}-ho_{01})
(ho_{23}-ho_{03})
=
(ho_{12}-ho_{01})
(ho_{13}-ho_{03})
(ho_{23}-ho_{02}),
	ag{1}
]
where for an actual ordered chord ((x,y))
[
ho(x,y)
=
rac{x+y}{kappa-3xy}
]
on the affine tangent chart of
[
P(X)=X^3+kappa X.
]

This note shows that (ho) is not an arbitrary rational two-root label.

For (kappa
e0), after adjoining the two critical points of (P), one common Möbius transformation sends (ho(x,y)) to the **product of two one-root Cayley coordinates**. Since the Ceva equation is invariant under a common Möbius transformation, (1) becomes the same Ceva equation for six multiplicatively separable edge labels.

For the pure cube (kappa=0), the degeneration is additive: (ho) is an affine multiple of (x^{-1}+y^{-1}).

---

## 1. The one-root critical-point Cayley coordinate

Assume first
[
kappa
e0.
]
Work over the fixed quadratic extension containing an element (c) with
[
c^2=-rac3kappa.
	ag{2}
]

Define the one-root coordinate
[
oxed{
z(x)=rac{1+cx}{1-cx}.
}
	ag{3}
]

Up to a fixed scalar this is the cross-ratio of (x) with the two critical points of
[
P'(X)=3X^2+kappa.
]
Indeed the critical points are the two roots of (3X^2+kappa=0), and (3) is the corresponding Cayley coordinate after a fixed normalization.

For an edge root pair ((x,y)), put
[
S=x+y,qquad T=xy,qquad U=kappa-3T.
]
Then
[
z(x)z(y)
=
rac{1+cS+c^2T}{1-cS+c^2T}.
]
Using (2),
[
oxed{
Z(x,y):=z(x)z(y)
=
rac{U+kappa cS}{U-kappa cS}.
}
	ag{4}
]

Since
[
ho=rac SU,
]
equation (4) becomes
[
oxed{
Z
=
rac{1+kappa c,ho}
     {1-kappa c,ho}.
}
	ag{5}
]

Thus (Z) is one fixed Möbius transform of the physical tangent slope (ho), and at the same time factors exactly as
[
oxed{Z=z(x)z(y).}
	ag{6}
]

No approximation and no modular reduction are involved.

---

## 2. Ceva is invariant under the common Möbius transform

For any nondegenerate Möbius map
[
m(r)=rac{ar+b}{cr+d},
]
one has
[
m(r_i)-m(r_j)
=
rac{(ad-bc)(r_i-r_j)}
     {(cr_i+d)(cr_j+d)}.
	ag{7}
]

In each side of the Ceva relation (1), every one of the six edge variables
[
01,02,03,12,13,23
]
occurs exactly once among the three differences. Hence the six denominator factors in (7), and the common determinant factor, occur with identical multiplicity on the two sides.

Therefore (1) is invariant under applying the same Möbius map to all six labels.

Applying (5), the genuine tangent-Ceva equation is exactly
[
oxed{
(Z_{12}-Z_{02})
(Z_{13}-Z_{01})
(Z_{23}-Z_{03})
=
(Z_{12}-Z_{01})
(Z_{13}-Z_{03})
(Z_{23}-Z_{02}),
}
	ag{8}
]
where
[
oxed{
Z_{ij}=z(x_{ij})z(y_{ij}).
}
	ag{9}
]

The projective identity extends across the affine charts by clearing the fixed Cayley denominators.  Any lane on which one such denominator corresponds to one fixed exceptional root value can also be charged separately at fifth scale by fixing that root; it is not a new bulk branch.

---

## 3. The pure-cube degeneration is additive

Now take
[
kappa=0.
]
Then on the nonzero-root tangent chart
[
ho(x,y)
=
rac{x+y}{-3xy}
=
-rac13left(rac1x+rac1yight).
	ag{10}
]

Define the one-root reciprocal coordinate
[
w(x)=rac1x
]
and the edge label
[
oxed{
W(x,y)=w(x)+w(y).
}
	ag{11}
]

Equation (10) says simply
[
W=-3ho.
]
Since a common affine transformation is a Möbius transformation, the tangent-Ceva equation is exactly the same Ceva relation with (W_e) in place of (ho_e).

If one selected root is (0), that is a fixed root value.  On a physical (K_4), fixing one of the twelve selected roots removes one full free root choice; after choosing the remaining star roots, the three nonzero companion chord fibres are divisor-thin.  Hence the union of such zero-root charts costs
[
M^{o(1)}n^5.
]
So the reciprocal chart loses no unresolved power-scale mass.

Thus the two cases are:

- (kappa
e0): **multiplicative** one-root factorization (Z_e=z(x_e)z(y_e));
- (kappa=0): **additive** one-root factorization (W_e=x_e^{-1}+y_e^{-1}).

---

## 4. Fixed exact score plus fixed tangent/Cayley label has bounded algebraic fibre

The transformed label remains faithful to the physical chord.

Fix an exact nonzero cubic score
[
d=P(y)-P(x)
	ag{12}
]
and a tangent slope
[
ho=rac{x+y}{kappa-3xy}.
	ag{13}
]

Write again
[
S=x+y,qquad T=xy.
]
Equation (13) gives
[
S=ho(kappa-3T).
	ag{14}
]

Also
[
(y-x)^2=S^2-4T
]
and
[
d
=
(y-x)igl(x^2+xy+y^2+kappaigr)
=
(y-x)(S^2-T+kappa).
]
Squaring,
[
oxed{
d^2
=
(S^2-4T)(S^2-T+kappa)^2.
}
	ag{15}
]

Substituting (14) into (15) gives one bounded-degree polynomial equation for (T), with coefficients depending only on the fixed (d,ho,kappa).  Away from the finitely many degenerate coefficient values it has (O_P(1)) solutions; the degenerate values are also bounded-degree exceptional labels and can be handled directly from (12)--(14).

Once (T) is known, (S) is fixed by (14), and the unordered pair ({x,y}) is the root set of
[
X^2-SX+T.
]
The orientation is fixed by the sign of the nonzero score (d).

Hence
[
oxed{
#{(x,y):P(y)-P(x)=d, ho(x,y)=r}
=O_P(1).
}
	ag{16}
]

For (kappa
e0), (Z) and (ho) are related by the fixed Möbius map (5), so the same conclusion is
[
oxed{
#{(x,y):P(y)-P(x)=d, Z(x,y)=Z_0}
=O_P(1).
}
	ag{17}
]

The pure-cube reciprocal label has the analogous bounded fibre away from the already-paid zero-root chart.

---

## 5. Repackage the genuine Ceva lane as six thin score rows

Let
[
mathcal E
=
{(d,Z(x,y)):
x,yin A, x
e y, d=P(y)-P(x)}
]
in the nonzero-(kappa) case, over the fixed quadratic extension.

By the ordinary cubic chord divisor theorem, every exact score row (d
e0) contains at most
[
M^{o(1)}
]
actual root pairs.  By (17), a fixed ((d,Z)) has only (O_P(1)) root-pair lifts.

A physical hollow (K_4) therefore gives six edge states
[
(d_{ij},Z_{ij})inmathcal E
]
such that:

1. the score coordinates are a true vertex gradient,
   [
   d_{ij}=v_j-v_i;
   ]
2. all six score rows are nonzero;
3. the six (Z)-coordinates satisfy the all-differences-nonzero Ceva relation (8);
4. each edge state has bounded root multiplicity.

Thus the remaining tangent-critical branch is exactly a **Ceva energy on six divisor-thin score rows of a genuine critical-point pair-label set**.

This is a much smaller target than an arbitrary six-slope hypersurface.

---

## 6. Relation to the already-paid zero-bracket lanes

Under a common Möbius transformation,
[
ho_e=ho_f
iff
Z_e=Z_f.
]
Therefore every zero bracket already paid in
`c4-l2-tangent-slope-collision-fifth-scale.md`
is simply an edge-label collision
[
Z_e=Z_f
]
in the Cayley coordinate.

After that deletion, all six differences occurring in (8) are nonzero.

So no singular division is hidden in the genuine Ceva rewrite.

---

## 7. Exact successor

The new all-nonzero tangent branch can be attacked in either of two equivalent forms.

### A. Critical-point multiplicative pair-label energy

For (kappa
e0), use
[
Z_{ij}=z(x_{ij})z(y_{ij})
]
inside the six divisor-thin exact score rows, and bound the number of gradient-score (K_4)'s satisfying (8).

This is the natural interface to multiplicative-character / Mellin tools, because the individual edge label is literally a product of two one-root factors.

### B. Pure-cube reciprocal additive energy

For (kappa=0), use
[
W_{ij}=x_{ij}^{-1}+y_{ij}^{-1}
]
and the same projective Ceva equation.

Any theorem here must retain the exact score rows.  Dropping the (d_{ij}) coordinates would allow arbitrary products/sums of one-root labels and lose the cubic arithmetic that distinguishes the Singer support model.

The switch-coordinate critical branch (mathfrak S_kappa=0) remains separate.

**Main scalar theorem remains OPEN.**
