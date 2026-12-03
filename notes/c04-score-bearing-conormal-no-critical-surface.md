# C04 checkpoint 96 — score-bearing conormal critical loci have no surface component on the clean two-port chart

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED elimination of two-dimensional one-center critical carriers for score-coupled normals. Scalar eighth remains OPEN on fixed-output pair tangency / varying-normal synthesis.

C02 rewrites the true fixed-target relative-rank obstruction through the absolute center map
\[
\Phi(X,j,k)
=
\bigl(
C,\,
Z_L,Q_L,\,
Z_R,Q_R
\bigr),
\]
with
\[
C=P_\kappa(X-j)+P_\kappa(X-k).
\]

An exceptional conormal fibre with **nonzero score coefficient** is the critical locus of one scalar physical combination
\[
F
=
C
+\beta_1 Z_L+\beta_2 Q_L
+\beta_3 Z_R+\beta_4 Q_R,
\tag{1}
\]
after one fixed-target choice and on the standard nonzero denominator / phase chart.

This checkpoint proves:

\[
\boxed{
\dim \operatorname{Crit}(F)\le1
}
\tag{2}
\]
on every live fixed-target chart, for every fixed coefficient vector
\[
(\beta_1,\ldots,\beta_4).
\]

Thus the score-bearing conormal branch has **no new two-dimensional one-center critical surface**.

Any positive-dimensional fixed-normal critical carrier is already curve-scale and may be sent to the existing exact-curve / cross-prime ledger after the usual endpoint-projection check.

The proof uses only port separation and the cubic growth of the exact score; no generic symbolic witness is needed.

---

## 1. Port-separated scalar normal

Write
\[
L_L=(Z_L,Q_L)
\]
for the left physical one-port labels, which depend only on
\[
(X,j),
\]
and
\[
L_R=(Z_R,Q_R)
\]
for the right labels, which depend only on
\[
(X,k).
\]

Then (1) separates as
\[
\boxed{
F(X,j,k)
=
U_L(X,j)+U_R(X,k),
}
\tag{3}
\]
where
\[
U_L
=
P_\kappa(X-j)+\beta_1Z_L+\beta_2Q_L,
\tag{4}
\]
\[
U_R
=
P_\kappa(X-k)+\beta_3Z_R+\beta_4Q_R.
\tag{5}
\]

Hence every critical point satisfies
\[
\boxed{
\partial_jU_L(X,j)=0,
\qquad
\partial_kU_R(X,k)=0.
}
\tag{6}
\]

The third critical equation
\[
\partial_XU_L+\partial_XU_R=0
\tag{7}
\]
can only further decrease dimension.

So it is enough to show that the first two equations in (6) already cut a set of dimension at most one on the clean chart.

---

## 2. One-port derivative cannot vanish identically in its gap

Fix one literal target chord
\[
d=(z,w),
\qquad
r=z-w\ne0.
\]

For one source chord
\[
c=(X,X-j),
\]
the physical voltage is
\[
Z(X,j;d)
=
\bigl(G(X,j)-G(d)\bigr)
\frac r{j-r},
\tag{8}
\]
where
\[
G(X,j)
=
P_\kappa(X)-P_\kappa(X-j).
\]

The B09 quotient is
\[
Q(X,j;d)=\theta(c,d).
\]

As a rational function of \(j\) with \(X,z,w,\kappa\) fixed, exact degree-at-infinity calculation gives
\[
Z
=
rj^2+O(j),
\tag{9}
\]
\[
\partial_jZ
=
2rj+O(1),
\tag{10}
\]
while
\[
Q
=
O(j^{-3}),
\qquad
\partial_jQ
=
O(j^{-4}).
\tag{11}
\]

On the other hand
\[
\partial_jP_\kappa(X-j)
=
-P_\kappa'(X-j)
=
-3j^2+O(j).
\tag{12}
\]

Therefore
\[
\begin{aligned}
\partial_jU_L
&=
-P_\kappa'(X-j)
+\beta_1\partial_jZ_L
+\beta_2\partial_jQ_L\\
&=
\boxed{
-3j^2+O(j).
}
\end{aligned}
\tag{13}
\]

The leading coefficient \(-3\) is independent of

- \(X\);
- the fixed target;
- \(\kappa\);
- \(\beta_1,\beta_2\).

Hence
\[
\boxed{
\partial_jU_L(X,j)
\not\equiv0
}
\tag{14}
\]
as a rational function of \(j\) for every fixed live \(X\).

The same argument gives
\[
\boxed{
\partial_kU_R(X,k)
\not\equiv0
}
\tag{15}
\]
for every fixed live \(X\).

---

## 3. The two port derivatives have no common hypersurface factor

Clear the live denominators in (6), and let
\[
A(X,j)
\]
be the numerator of
\[
\partial_jU_L,
\]
\[
B(X,k)
\]
the numerator of
\[
\partial_kU_R.
\]

Suppose an irreducible polynomial
\[
H(X,j,k)
\]
divides both \(A\) and \(B\) in the algebraic closure of the coefficient field.

Since
\[
A\in K[X,j]
\]
is independent of \(k\), every irreducible divisor of \(A\) may be taken in
\[
K[X,j].
\]

Since the same \(H\) divides
\[
B\in K[X,k]
\]
which is independent of \(j\), the common factor must lie in the intersection
\[
K[X,j]\cap K[X,k]
=
K[X].
\]

Thus any common hypersurface factor is a polynomial
\[
q(X).
\tag{16}
\]

Take a root \(X=X_0\) of \(q\) which lies on the live fixed-target chart.

Then
\[
A(X_0,j)\equiv0
\]
as a polynomial in \(j\), so
\[
\partial_jU_L(X_0,j)\equiv0
\]
as a rational function away from its finitely many denominator points.

This contradicts the universal asymptotic (13).

Therefore:
\[
\boxed{
\gcd(A(X,j),B(X,k))=1
}
\tag{17}
\]
on the clean chart.

The only possible vertical \(X=X_0\) exceptions are values for which an entire one-port formula is undefined, e.g. target/source denominator coincidence. Those are exactly the standard denominator charts already routed separately.

---

## 4. Dimension of the critical locus

The ambient center state has dimension three:
\[
(X,j,k)\in\mathbf A^3.
\]

By (17), the two equations
\[
A(X,j)=0,
\qquad
B(X,k)=0
\]
have no common hypersurface component.

Hence their common zero set has codimension at least two:
\[
\boxed{
\dim V(A,B)\le1.
}
\tag{18}
\]

The actual critical locus also imposes the third equation (7), so
\[
\operatorname{Crit}(F)
\subseteq
V(A,B).
\]

Therefore
\[
\boxed{
\dim \operatorname{Crit}(F)\le1.
}
\tag{19}
\]

This proves (2).

---

## 5. Multiplicative-coordinate convention

C08 often writes the one-port multiplicative coordinate in differential logarithmic form
\[
d\log Q=\frac{dQ}{Q}.
\]

C02's conormal variety may instead be formulated using the algebraic coordinate \(Q\) itself.

The theorem above uses \(Q\), so
\[
F=C+\beta\cdot(Z,Q)
\]
is a genuine rational function.

On the live chart
\[
Q_LQ_R\ne0,
\]
passing between \(dQ\) and \(d\log Q\) is an invertible row scaling and does not change the rank-drop locus.

Thus checkpoint 96 applies to the score-bearing shared-normal branch in either ledger.

---

## 6. Consequence for the conormal exceptional-normal ledger

C02's conormal theorem says an oversized fixed-normal fibre is a critical locus
\[
\nabla(\lambda\cdot\Phi)=0.
\]

If the score coefficient of \(\lambda\) is nonzero, normalize it to one and apply checkpoint 96.

Then the critical fibre is:

- zero-dimensional; or
- a bounded-degree characteristic-zero curve.

There is no two-dimensional critical surface.

Any critical curve has some nonconstant physical root coordinate: a nonconstant curve in
\[
(X,j,k)
\]
cannot keep all of
\[
X,\ X-j,\ X-k
\]
constant.

So a power-rich synchronized-strip occupancy is in the format of the integrated terminal exact-curve / cross-prime theorem.

Thus:
\[
\boxed{
\text{score-bearing exceptional NORMAL fibres are paid.}
}
\tag{20}
\]

---

## 7. What this does NOT yet close

Branch B of C08 is a **pair** tangency:
\[
\alpha_x-\alpha_y
\in
\operatorname{span}\{h_x,h_y\}.
\]

The common score-bearing normal may vary with \((x,y)\).

Checkpoint 96 does not prove that the whole fixed-output pair tangency locus is a finite union of fixed-normal curves.

In particular an expected-dimensional conormal incidence may still have an exceptional fixed-output fibre while the normal varies.

So this checkpoint closes the “large fixed-normal critical surface” mechanism, not every score-coupled pair tangency.

The remaining Branch-B problem is now strictly a **varying-normal synthesis** problem.

---

## 8. Updated Branch-B routing

The score-coupled tangency branch now splits into:

### Fixed / finitely many normals

Paid by checkpoint 96 plus the terminal exact-curve theorem.

### Varying normal

A genuinely new component must move through a positive-dimensional family of score-bearing normals while preserving the same fixed relative output.

This is the only remaining Branch-B geometry.

A correct successor should study the map
\[
(x,y,\lambda)
\longmapsto
\bigl(
\Psi(x,y),\lambda
\bigr)
\]
on the conormal fibre product, not another one-center critical equation.

---

## 9. Successor

Parametrize the clean score-bearing conormal by one normalized normal
\[
\lambda=(1,\beta_1,\ldots,\beta_4).
\]

Use the port-separated critical equations
\[
\partial_jU_L=0,
\qquad
\partial_kU_R=0
\]
to solve \(j,k\) as finite algebraic functions of
\[
(X,\lambda)
\]
on the generic branch.

Then impose the common fixed relative output between two centers.

If the resulting varying-normal fixed-output map is generically finite, Branch B closes.

If rank drops, its determinant/resultant is the final explicit varying-normal carrier.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
