# C01 checkpoint — exact full aggregate-center rank-drop ideal uses two minors, not the old single critical hypersurface

**Status: PROVED critical-locus correction + exact finite-field witness. Scalar eighth remains OPEN.**

The current main handoff correctly warns that the zero set of the previously
chosen Jacobian minor
\[
\Xi^{(2)}
=
\det\frac{\partial(Z_1,Q_1,Z_2)}
{\partial(X,j_1,j_2)}
\]
must not be called the full critical set.

On the live chart where the first physical two-port state
\[
(X,j_1,j_2)\longmapsto(Z_1,Q_1)
\]
has rank two, the complete rank-drop condition for
\[
\Psi=(Z_1,Q_1,Z_2,Q_2):\mathbb A^3\dashrightarrow\mathbb A^4
\]
is exactly the intersection of **two** scalar minors:
\[
\boxed{
A:=\det(dZ_1,dQ_1,dZ_2)=0,
\qquad
B:=\det(dZ_1,dQ_1,dQ_2)=0.
}
\tag{1}
\]

Equivalently, if
\[
v_1=\nabla Z_1\times\nabla Q_1
\]
is the tangent direction of the first fixed-label center curve, then
\[
\boxed{
dZ_2(v_1)=0,\qquad dQ_2(v_1)=0.
}
\tag{2}
\]

Thus the old condition \(A=0\) only says that the second **voltage**
coordinate is stationary along the first-state center fibre.  It does not
say that the second quotient phase is stationary.

An exact finite-field witness shows the distinction is genuine, not merely
formal: for one clean specialization over \(\mathbf F_{101}\),
\[
A=0,\qquad B\ne0
\]
with every denominator in the physical label formulas nonzero.

Therefore the live P0-A target is no longer a single bounded-degree
hypersurface.  Away from one-state rank drop it is the bounded-degree
complete intersection candidate
\[
\boxed{\mathcal C_{\rm full}=\{A=B=0\}.}
\tag{3}
\]

A divisorial full-critical obstruction can occur only when the cleared
numerators of \(A\) and \(B\) acquire a common factor.  This is the exact
algebraic object that should now be classified.

---

## 1. Linear-algebra proof of the two-minor criterion

Work on the denominator-nonzero physical chart and put
\[
r_1=dZ_1,\quad r_2=dQ_1,\quad r_3=dZ_2,\quad r_4=dQ_2
\]
as covectors in a three-dimensional tangent space.

Assume
\[
r_1\wedge r_2\ne0.
\tag{4}
\]
This is precisely the rank-two one-state chart.

Then
\[
\operatorname{span}(r_1,r_2)
\]
is a two-dimensional plane in the cotangent space.

The full map has rank below three exactly when neither \(r_3\) nor \(r_4\)
adds a third independent covector:
\[
\operatorname{rank}(r_1,r_2,r_3,r_4)<3
\]
if and only if
\[
r_3,r_4\in\operatorname{span}(r_1,r_2).
\]

In dimension three,
\[
r_3\in\operatorname{span}(r_1,r_2)
\iff
r_1\wedge r_2\wedge r_3=0,
\]
and similarly for \(r_4\).

Hence
\[
\boxed{
\operatorname{rank}d\Psi<3
\iff
A=B=0
}
\tag{5}
\]
under (4).

No other \(3\times3\) minor is needed on this chart.  The remaining two
minors vanish automatically once \(r_3,r_4\) both lie in the same plane.

---

## 2. Tangent-line interpretation

Define
\[
v_1
=
\nabla Z_1\times\nabla Q_1.
\tag{6}
\]

Under (4), \(v_1\ne0\) and it spans the tangent line to the curve obtained by
fixing the first walk label
\[
(Z_1,Q_1)=\text{constant}.
\]

The scalar triple-product identities give
\[
A=dZ_2(v_1),
\qquad
B=dQ_2(v_1)
\tag{7}
\]
up to the same harmless orientation convention.

Thus:

- \(A=0\): the second voltage is infinitesimally constant along that curve;
- \(B=0\): the second quotient phase is infinitesimally constant along that
  curve;
- full rank drop: **both** are constant to first order.

This is exactly the geometric content hidden by the old one-minor
description.

---

## 3. Exact witness that the old hypersurface strictly overcounts

Use the depressed cubic
\[
P(U)=U^3+U
\]
over
\[
\mathbf F_{101}.
\]

Use the same target specialization as the first aggregate-center Jacobian
test:
\[
(A,v)=(11,7),\qquad(B,w)=(13,9),
\]
\[
(C,v')=(17,12),\qquad(D,w')=(19,14).
\]

Evaluate at
\[
\boxed{
(X,j_1,j_2)=(10,42,19)\in\mathbf F_{101}^3.
}
\tag{8}
\]

The accompanying exact dual-number regression verifies:

1. every denominator in all four physical labels
   \[
   Z_1,Q_1,Z_2,Q_2
   \]
   is nonzero;
2. the first-state gradients are independent:
   \[
   \nabla Z_1\times\nabla Q_1\ne0;
   \]
3. the old selected minor vanishes:
   \[
   \boxed{A=0;}
   \tag{9}
   \]
4. the missing second minor does not:
   \[
   \boxed{B\ne0.}
   \tag{10}
   \]

Hence the full Jacobian has rank three at this point despite
\[
\Xi^{(2)}=A=0.
\]

Therefore
\[
\boxed{
\{A=0\}
\supsetneq
\{\operatorname{rank}d\Psi<3\}
}
\tag{11}
\]
already on a clean exact finite-field specialization.

---

## 4. Correct global decomposition of P0-A

The aggregate-center exceptional geometry should now be split into two
pieces.

### A. One-state degeneracy

\[
\mathcal C_{\rm one}
=
\{dZ_1\wedge dQ_1=0\}.
\tag{12}
\]

This is the locus where the first physical walk label itself fails to define
a center curve with one-dimensional tangent.

It is a bounded-degree algebraic condition and should be compared directly
with the already-known single/two-port pole, alignment, constant-phase and
birationality exceptions.

### B. Genuine two-state tangency

On the complement of (12),
\[
\boxed{
\mathcal C_{\rm joint}
=
\{A=B=0\}.
}
\tag{13}
\]

This is the true shared-center rank-drop locus.

The old hypersurface
\[
A=0
\]
is only a convenient superset.

---

## 5. Consequence for divisorial exceptional components

Clear only the already-live denominators and let
\[
\widetilde A,\widetilde B
\]
be the polynomial numerators of the two minors.

On the rank-two first-state chart, a codimension-one component of the full
critical set can exist only if
\[
\boxed{
\gcd(\widetilde A,\widetilde B)\ne1
}
\tag{14}
\]
in the center variables after the outer physical state is specialized.

Thus the next exact classification problem is substantially smaller than
factoring the entire old Jacobian numerator:

> classify the physical outer states for which the two true tangent
> derivatives acquire a common irreducible factor.

If the gcd is one, the genuine joint critical set has codimension at least
two in the three center variables.

The finite-field witness in Section 3 also proves that
\[
\widetilde A
\]
does not universally divide
\[
\widetilde B.
\]

So any common-factor phenomenon is a proper bounded-degree specialization
of the outer-state parameters, not a universal identity of the cubic
geometry.

---

## 6. Symmetric formulation

The same argument may start from the second state.

On
\[
dZ_2\wedge dQ_2\ne0,
\]
put
\[
v_2=\nabla Z_2\times\nabla Q_2.
\]

Then full rank drop is equivalent to
\[
dZ_1(v_2)=dQ_1(v_2)=0.
\]

Equivalently, on the chart where both one-state maps have rank two,
\[
\boxed{
v_1\parallel v_2.
}
\tag{15}
\]

This is the clean intrinsic description of the full critical locus:
the two physical fixed-label center curves have the same tangent line.

---

## 7. Updated successor

Do not spend arithmetic effort on all of
\[
\widetilde A=0.
\]

The correct next target is:

1. classify/pay the one-state rank-drop locus (12);
2. on its complement, compute the common-factor/resultant condition for
   \[
   \widetilde A,\widetilde B;
   \]
3. if no common factor is present, use the codimension-two center geometry
   in the weighted fixed-\(t\) incidence ledger;
4. only the outer-state discriminant where a common factor appears needs a
   separate component classification.

This replaces the old “Jacobian critical hypersurface” by the exact
rank-drop ideal required by the main handoff.

No global STATUS.md or HANDOFF.md edit is made.
