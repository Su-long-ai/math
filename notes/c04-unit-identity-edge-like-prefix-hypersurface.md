# C04 checkpoint 59 — unit-identity return forces the prefix onto a fixed one-edge germ hypersurface

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED algebraic reduction of exact selected-unit identity on the generic-cubic branch. Scalar eighth remains OPEN at avoidance/exceptional-component aggregation.

Checkpoint 58 shows that on the edge-disjoint return-packing branch the
**full** exact B04 return correspondence is never the identity and has
subpower color multiplicity.

The only surviving exact identity phenomenon is the selected canonical
all-unity branch.

For a non-pure ambient cubic
\[
D_c=3ac-b^2\ne0,
\]
this checkpoint reduces that infinite-series identity to one fixed
bounded-degree algebraic condition on the \(2k-1\)-edge prefix.

Use the four already-integrated exact unit-return coordinates
\[
\boxed{
\bigl(
C,\ F,\ I,\ A
\bigr)
=
\bigl(
c_2,\ c_5,\ c_8,\ \mathcal A_{10}
\bigr).
}
\tag{1}
\]

Then there exists a nonzero bounded-degree polynomial
\[
\boxed{
R_{\rm edge}(C,F,I,A;D_c)
}
\tag{2}
\]
depending only on the ambient cubic such that:

1. every oriented **single physical B04 edge** unit germ satisfies
   \[
   R_{\rm edge}=0;
   \]
2. the relation is not a universal identity on physical path germs;
3. if a nonempty return word
   \[
   \mathcal W=e_1\cdots e_m
   \]
   has
   \[
   F^{\rm unit}_{\mathcal W}=\operatorname{Id},
   \]
   then its prefix
   \[
   \mathcal P=e_1\cdots e_{m-1}
   \]
   satisfies
   \[
   \boxed{
   R_{\rm edge}
   \bigl(
   C(\mathcal P),
   F(\mathcal P),
   I(\mathcal P),
   A(\mathcal P);
   D_c
   \bigr)
   =0.
   }
   \tag{3}
   \]

Thus exact unit-return identity is contained in a fixed algebraic
**edge-like-prefix locus**.

This creates no new projector.  It is a deterministic conflict/avoidance
condition.

---

## 1. The one-edge unit-germ image has dimension three

For one oriented live B04 edge, use C03 checkpoint 73:
\[
B=\alpha-1\ne0,\qquad L,\qquad K=9a^2t\ne0.
\]

The first three active exact unit coordinates are
\[
C=c_2=\frac KB,
\tag{4}
\]
\[
F=c_5=-A_1\frac{K^2}{B^3},
\tag{5}
\]
and
\[
I=c_8
=
\frac{K\bigl(
6A_1^2K^2-A_2BK^2-3B^4D_c^3
\bigr)}
{3B^5}.
\tag{6}
\]

Checkpoint 73 proves that
\[
(C,F,I)
\]
recovers
\[
(B,L,K)
\]
with absolute multiplicity at most three.

Therefore the rational map
\[
(B,L,K)\longmapsto(C,F,I)
\]
is generically finite.

In particular the one-edge unit-germ family has algebraic dimension exactly
three.

---

## 2. Add the exact order-10 additive coordinate

C03 checkpoint 94 defines the exact additive physical path voltage
\[
A=\mathcal A_{10}
\]
and gives the one-edge formula
\[
\boxed{
A(e)
=
-\frac{D_cK}{9B^5}
\mathcal P_{10}(B,L;K,D_c),
}
\tag{7}
\]
where \(\mathcal P_{10}\) is an explicit bounded-degree polynomial.

Thus the oriented one-edge unit germs map rationally into
\[
\mathbf A^4_{C,F,I,A}
\]
from a three-dimensional parameter space.

After clearing the fixed live denominators and taking Zariski closure, the
image
\[
\mathcal E_{D_c}
\]
has
\[
\dim\mathcal E_{D_c}=3.
\]

Hence its ideal contains a nonzero polynomial.

Choose one nonzero bounded-degree eliminant
\[
\boxed{
R_{\rm edge}(C,F,I,A;D_c)=0
}
\tag{8}
\]
vanishing on the one-edge image.

Orientation reversal gives the inverse canonical unit germ of the same
physical edge with exact level sign reversed.

The reversed oriented-edge family is again a three-dimensional rational
image of the same bounded-degree physical edge parameter space.  Replacing
\(R_{\rm edge}\) by the product of the forward and reverse eliminants if
necessary, we may assume (8) vanishes on **every oriented one-edge unit
germ**.

The degree remains absolute.

---

## 3. The edge relation is not a universal physical-path identity

This point is essential.

C03 checkpoint 93/94 supplies an actual alternating three-edge physical
fixture
\[
(B_1,L_1)=(1,1),\quad
(B_2,L_2)=(2,1),\quad
(B_3,L_3)=(3,1),
\]
with
\[
D_c=K=1
\]
for which
\[
\boxed{
\rank
d(c_2,c_5,c_8,\mathcal A_{10})
=4.
}
\tag{9}
\]

A four-dimensional local image cannot be contained in the
three-dimensional one-edge variety
\[
\mathcal E_{D_c}.
\]

Therefore
\[
\boxed{
R_{\rm edge}
\text{ is not identically zero on the generic physical path-germ variety.}
}
\tag{10}
\]

So (8) is a genuine bounded-degree exceptional condition, not another
universal Laurent identity such as
\[
c_4=-D_cc_2.
\]

---

## 4. Exact unit identity forces the prefix to be edge-like

Let
\[
\mathcal W
=
e_1e_2\cdots e_m
\]
be a nonempty oriented physical return word on the live unit chart.

Write
\[
\mathcal P
=
e_1\cdots e_{m-1}
\]
and let
\[
F_{\mathcal P},
\qquad
F_{e_m}
\]
be the exact canonical unit germs.

Then
\[
F_{\mathcal W}
=
F_{e_m}\circ F_{\mathcal P}.
\tag{11}
\]

Suppose
\[
F_{\mathcal W}
=
\operatorname{Id}.
\]

Because the canonical unit edge germ is compositionally invertible,
\[
\boxed{
F_{\mathcal P}
=
F_{e_m}^{-1}.
}
\tag{12}
\]

The right side is the canonical unit germ of the same physical edge with
reversed orientation.

By construction of \(R_{\rm edge}\), every reversed one-edge unit germ lies
on
\[
\mathcal E_{D_c}.
\]

Hence the prefix coordinates satisfy
\[
\boxed{
R_{\rm edge}
\bigl(
C(\mathcal P),
F(\mathcal P),
I(\mathcal P),
A(\mathcal P);
D_c
\bigr)
=0.
}
\tag{13}
\]

This proves (3).

No finite truncation is used to infer identity; exact identity implies the
finite algebraic necessary condition.

---

## 5. Compatibility with B03/C06 avoidance

The four coordinates in (13) are bounded-degree rational functions of a
fixed-length physical path code on every retained denominator chart:

- \(C=c_2\): first B04 additive voltage;
- \(F=c_5\): second additive voltage;
- \(I=c_8\): Heisenberg central coordinate;
- \(A=\mathcal A_{10}\): exact order-10 additive voltage.

Therefore, after clearing the already-retained denominators,
\[
R_{\rm edge}=0
\]
pulls back to one bounded-degree algebraic condition on the augmented
B03/C06 prefix code.

By (10), on every code component that retains the generic rank-four
three-edge variation, this pulled-back polynomial is nonzero.

Thus the selected-unit identity branch is eligible for the existing
hypersurface-avoidance machinery on those components.

What remains is quantitative placement:

- the return prefix depends on an ordered pair of theta arms;
- B03 avoidance is performed before the final common-boundary pair is
  chosen.

So checkpoint 59 does **not** claim that the current theta extraction has
already deleted (13).

It supplies the exact algebraic conflict which that extraction must avoid or
classify.

---

## 6. Exceptional components are now explicit

If a path-code component is not handled by generic hypersurface avoidance,
then one of two things happens:

1. the rank-four chart
   \[
   (c_2,c_5,c_8,\mathcal A_{10})
   \]
   degenerates there; or
2. the whole component is mapped into the one-edge germ variety
   \[
   \mathcal E_{D_c}.
   \]

These are concrete algebraic exceptional components.

The first is a fixed Jacobian/rank-drop locus of the type C02/C06 already
knows how to pre-delete on the shortest carrier.

The second is the genuinely new **edge-like long-prefix** obstruction:
a long physical prefix has the same four active unit coordinates as a single
physical edge throughout the component.

No other generic-cubic selected-unit identity mechanism survives (13).

---

## 7. Pure-cube branch

If
\[
D_c=0,
\]
C03 checkpoint 94 proves
\[
\mathcal A_{10}\equiv0
\]
on every finite physical path.

Therefore the four-coordinate separation used above collapses.

Checkpoint 59 makes no claim that the corresponding
\[
R_{\rm edge}
\]
is proper on the pure-cube path variety.

The pure-cube branch must instead use the later \(J_{17}\) coordinates /
full-series correspondence structure.

This separation is intentional.

---

## 8. Impact on the current edge-disjoint return packing

On the generic-cubic branch, C02 checkpoint \`6e66e31f\` leaves a polynomial
packing of physical-edge-disjoint return words.

Checkpoint 58 pays their full exact correspondence colors.

Checkpoint 59 now says:

\[
\boxed{
\text{every selected-unit identity word in that packing has an edge-like
}\,(2k-1)\text{-edge prefix.}
}
\tag{14}
\]

So the remaining selected-branch problem is no longer an arbitrary
full-series equality.

It is a single bounded-degree edge-like-prefix condition plus the explicit
rank-drop components.

---

## 9. Successor

Two high-value routes remain.

### Generic code components
Integrate (13) into the B03/C06 pre-theta avoidance / conflict construction,
using the already-proved rank-four chart to guarantee nonconstancy.

### Edge-like exceptional components
Classify a long prefix whose
\[
(c_2,c_5,c_8,\mathcal A_{10})
\]
lies in the one-edge germ variety.

A successful classification should force one of:

- repeated physical edge/root;
- low-height / affine lane;
- exact short factorization through a single B04 edge;
- or a lower-dimensional determinant/lift carrier already paid elsewhere.

No new Fourier projector is needed.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
