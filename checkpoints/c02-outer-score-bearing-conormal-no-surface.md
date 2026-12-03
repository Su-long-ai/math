# C02 checkpoint — score-bearing outer conormal critical loci have no surface component

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED elimination of two-dimensional fixed-normal critical carriers for the CP94 companion-complete outer map. Scalar eighth remains OPEN only on score-free outer normals, exceptional fixed-center charts, and the global broad/CP92 terminals.

Continue \`c02-companion-complete-outer-conormal.md\`.

Fix one live physical center record \(e\) with its two source ports
\[
c_i=(x,y_i),\qquad j_i=x-y_i\ne0,\qquad i=1,2.
\]

On the three-dimensional outer-record chart
\[
s=(A,q_1,q_2),
\]
the two deterministic target chords are
\[
d_i=(A,A-q_i).
\]

The five-coordinate absolute outer map is
\[
\Phi_e(s)
=
\bigl(
C(s),\,Z_1(s),Q_1(s),\,Z_2(s),Q_2(s)
\bigr),
\]
where
\[
C(s)=P_\kappa(A-q_1)+P_\kappa(A-q_2)
\]
and
\[
(Z_i,Q_i)=F_i(s)
\]
are the genuine B04 voltage / B09 quotient labels.

An exceptional conormal fibre with nonzero score coefficient is the critical
locus of
\[
F
=
C
+\beta_1Z_1+\gamma_1Q_1
+\beta_2Z_2+\gamma_2Q_2.
\tag{1}
\]

This checkpoint proves
\[
\boxed{
\dim\operatorname{Crit}(F)\le1
}
\tag{2}
\]
on every live fixed-center chart, for every fixed coefficient vector.

Thus every positive-dimensional **score-bearing** exceptional-normal carrier
in the CP94 outer conormal theorem is already a bounded-degree
characteristic-zero curve and is paid by the terminal-curve / cross-prime
theorem once it is power-rich.

No generic symbolic witness is needed.

---

## 1. Port separation

Because port \(i\) depends only on \((A,q_i)\),
\[
F(A,q_1,q_2)
=
U_1(A,q_1)+U_2(A,q_2),
\tag{3}
\]
with
\[
U_i(A,q)
=
P_\kappa(A-q)
+\beta_i Z_i(A,q)
+\gamma_i Q_i(A,q).
\tag{4}
\]

Every critical point therefore satisfies
\[
\boxed{
\partial_{q_1}U_1(A,q_1)=0,
\qquad
\partial_{q_2}U_2(A,q_2)=0.
}
\tag{5}
\]

The remaining \(A\)-derivative can only decrease dimension.

It is enough to prove that each one-port equation in (5) is never
identically zero as a rational function of its own target gap \(q\), for
any fixed live \(A\).

---

## 2. Exact large-q expansion of the target voltage

For one fixed source chord
\[
c=(x,y),
\qquad
j=x-y\ne0,
\]
put
\[
g=P_\kappa(x)-P_\kappa(y).
\]

For the target
\[
d=(A,A-q),
\]
the exact target score difference is
\[
P_\kappa(A)-P_\kappa(A-q)
=
q\bigl(q^2-3Aq+3A^2+\kappa\bigr).
\]

Hence the genuine level-weighted B04 voltage is
\[
Z(A,q)
=
\frac{
q\left[
g-q(q^2-3Aq+3A^2+\kappa)
\right]
}{
j-q
}.
\tag{6}
\]

Polynomial division at infinity gives
\[
\boxed{
Z(A,q)
=
q^3+(j-3A)q^2
+\bigl(j^2-3Aj+3A^2+\kappa\bigr)q
+O(1).
}
\tag{7}
\]

Therefore
\[
\boxed{
\partial_q Z
=
3q^2+2(j-3A)q
+\bigl(j^2-3Aj+3A^2+\kappa\bigr)
+O(q^{-2}).
}
\tag{8}
\]

The \(O(q^{-2})\) term is only the derivative of the simple-pole remainder.

---

## 3. The B09 quotient has no polynomial growth

Use the exact depressed-cubic divided difference
\[
\mathcal Q(u,v)
=
u^2+uv+v^2+\kappa.
\]

For fixed source \(c=(x,y)\) and target \(d=(A,A-q)\),
\[
\lambda
=
\frac{\mathcal Q(A,A-q)}{\mathcal Q(x,y)}
-\frac qj,
\]
\[
\mu
=
\frac{\mathcal Q(A-q,y)}{\mathcal Q(A,x)}
-\frac{A-q-y}{A-x},
\]
and
\[
Q(A,q)=\lambda/\mu.
\]

Both \(\lambda\) and \(\mu\) are quadratics in \(q\), with nonzero quadratic
leading coefficients on the live denominator chart:
\[
\lambda
=
\frac{q^2}{\mathcal Q(x,y)}+O(q),
\]
\[
\mu
=
\frac{q^2}{\mathcal Q(A,x)}+O(q).
\]

Consequently
\[
\boxed{
Q(A,q)=O(1),
\qquad
\partial_qQ(A,q)=O(q^{-2})
}
\tag{9}
\]
at infinity.

Thus the multiplicative coordinate cannot cancel a positive-power term in
the derivative of the score/voltage part.

---

## 4. One-port score-bearing derivative never vanishes identically

The score term is
\[
P_\kappa(A-q)
=
-q^3+3Aq^2-(3A^2+\kappa)q+P_\kappa(A),
\]
so
\[
\partial_qP_\kappa(A-q)
=
-3q^2+6Aq-(3A^2+\kappa).
\tag{10}
\]

Combine (8)--(10):
\[
\partial_qU
=
3(\beta-1)q^2
+
\bigl(
6A+2\beta(j-3A)
\bigr)q
+O(1).
\tag{11}
\]

If
\[
\beta\ne1,
\]
the quadratic coefficient is nonzero:
\[
3(\beta-1)\ne0.
\]

The only possible leading cancellation is
\[
\beta=1.
\]
Then the linear coefficient in (11) becomes
\[
6A+2(j-3A)
=
\boxed{2j}.
\tag{12}
\]

Since the live source gap satisfies
\[
j\ne0,
\]
this coefficient is nonzero.

Therefore for every fixed live \(A\) and every \((\beta,\gamma)\),
\[
\boxed{
\partial_q
\bigl(
P_\kappa(A-q)+\beta Z(A,q)+\gamma Q(A,q)
\bigr)
\not\equiv0
}
\tag{13}
\]
as a rational function of \(q\).

The conclusion is uniform in \(A,\kappa\) and the fixed center, away from
the standard denominator charts.

---

## 5. The two port derivative equations have no common hypersurface factor

Clear the live denominators in (5). Let
\[
A_1(A,q_1)
\]
be the numerator of
\[
\partial_{q_1}U_1,
\]
and
\[
A_2(A,q_2)
\]
the numerator of
\[
\partial_{q_2}U_2.
\]

Suppose an irreducible polynomial
\[
H(A,q_1,q_2)
\]
divides both.

Because \(A_1\) is independent of \(q_2\), every irreducible divisor of
\(A_1\) may be taken in
\[
K[A,q_1].
\]

Because the same \(H\) divides \(A_2\in K[A,q_2]\), it must lie in
\[
K[A,q_1]\cap K[A,q_2]
=
K[A].
\]

Thus any common hypersurface factor is a polynomial
\[
h(A).
\tag{14}
\]

Take a live root \(A=A_0\). Then
\[
A_1(A_0,q_1)\equiv0
\]
would force the rational function
\[
\partial_qU_1(A_0,q)
\]
to vanish identically, contradicting (13).

Hence
\[
\boxed{
\gcd(A_1(A,q_1),A_2(A,q_2))=1
}
\tag{15}
\]
on the clean chart.

---

## 6. Critical locus dimension

The outer-record chart has dimension three:
\[
(A,q_1,q_2)\in\mathbf A^3.
\]

By (15), the first two critical equations have no common hypersurface
component. Hence
\[
\dim V(A_1,A_2)\le1.
\]

The full critical locus also imposes
\[
\partial_AU_1+\partial_AU_2=0,
\]
so
\[
\boxed{
\dim\operatorname{Crit}(F)\le1.
}
\tag{16}
\]

This proves (2).

---

## 7. Consequence for CP94-A

The outer conormal theorem reduces every oversized fixed-normal rank-drop
component to
\[
\nabla_s(\lambda\cdot\Phi_e)=0.
\]

If the score coefficient of \(\lambda\) is nonzero, normalize it to one and
apply this checkpoint.

Then the exceptional fibre is either:

- zero-dimensional; or
- one bounded-degree characteristic-zero curve.

A power-rich curve with nonconstant physical root projection is already
paid by the integrated terminal-curve / cross-prime theorem.

A nonconstant curve in \((A,q_1,q_2)\) cannot keep all three target roots
\[
A,\quad A-q_1,\quad A-q_2
\]
constant.

Therefore
\[
\boxed{
\text{all score-bearing exceptional-normal fibres in CP94-A are paid.}
}
\tag{17}
\]

---

## 8. Exact remaining outer-conormal branch

The only exceptional normals not covered here have **zero score
coefficient**:
\[
\lambda
=
(0,\beta_1,\gamma_1,\beta_2,\gamma_2).
\]

These are pure label-critical normals of the complete two-port outer map.

They are the source/target-dual analogue of C08's label-only tangency branch
for the center map.

The next exact task is therefore sharply reduced:

> classify or dimension-bound positive-dimensional critical loci of
> \[
> \beta_1Z_1+\gamma_1Q_1
> +\beta_2Z_2+\gamma_2Q_2
> \]
> on one fixed-center outer-record chart.

If every such fixed-normal critical locus is at most curve-scale outside the
already-known one-port identity/reflection/denominator carriers, then CP94-A
is fully algebraically closed.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
