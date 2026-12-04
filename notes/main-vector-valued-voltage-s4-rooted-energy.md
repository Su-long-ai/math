# Vector-valued voltage \(S_4\): reduction to rooted coefficient energies

**Branch:** \`research/main-b09-voltage-adjoint-cross-gram-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED non-factored Hilbert-coefficient \(S_4\) theorem. Main scalar eighth remains OPEN.

This removes the factorized-weight restriction left in
\`main-fixed-score-voltage-s4-row-saving.md\`.

The complete-cycle B09 coefficient is naturally Hilbert-valued:
the complementary cycle is an orthogonal coordinate, so the coefficient
attached to one distinguished physical transition is not presented as
\(\sqrt{u_cv_d}\).

The voltage rectangle argument does not need such a factorization.

For arbitrary Hilbert vectors \(a_{c,d}\), the additive \(S_4\) average is
controlled only by the **rooted row and column energies**
\[
R_c=\sum_d\|a_{c,d}\|^2,
\qquad
C_d=\sum_c\|a_{c,d}\|^2.
\]

This is the form compatible with the weighted overlapping-cycle incidence.

---

## 1. Fixed-score physical sets

Use the same bank-first globally root-injective good prime \(p>3\).

Let
\[
\mathcal C_G
\]
be a retained source chord population of one modular cubic score \(G\), and
let
\[
\mathcal D_H
\]
be a retained target chord population of one modular cubic score \(H\).

As proved in the preceding note,
\[
\boxed{
\#\{c\in\mathcal C_G:j(c)=x\}\le2,
\qquad
\#\{d\in\mathcal D_H:j(d)=y\}\le2
}
\tag{1}
\]
for every nonzero gap \(x,y\).

---

## 2. Arbitrary Hilbert coefficients

For every live physical transition \((c,d)\), let
\[
a_{c,d}\in\mathsf H
\]
be an arbitrary vector in a common Hilbert space after zero extension.

More generally one may use row-dependent Hilbert fibres and embed them
orthogonally into their direct sum.

Put
\[
w_{c,d}:=\|a_{c,d}\|^2.
\tag{2}
\]

Define the row and column loads
\[
\boxed{
R_c=\sum_d w_{c,d},
\qquad
C_d=\sum_c w_{c,d},
}
\tag{3}
\]
and total coefficient energy
\[
\boxed{
W=\sum_{c,d}w_{c,d}
=\sum_cR_c
=\sum_dC_d.
}
\tag{4}
\]

Allow arbitrary contraction-valued deterministic decorations
\(U_{c,d}\), and put
\[
\widetilde a_{c,d}=U_{c,d}a_{c,d},
\qquad
\|\widetilde a_{c,d}\|\le\|a_{c,d}\|.
\]

For one fixed multiplicative character \(\chi\), define
\[
(A_{\xi,\chi}f)_c
=
\sum_d
\chi(\varphi(c,d))
e_p\!\bigl(\xi v(c,d)\bigr)
\widetilde a_{c,d}\,f_d,
\tag{5}
\]
as an operator
\[
\ell^2(\mathcal D_H)
\longrightarrow
\bigoplus_{c\in\mathcal C_G}\mathsf H_c.
\]

The literal \(\theta\)-version differs only by the already-legal source
diagonal unitary.

---

## 3. \(S_4\) expansion with Hilbert coefficients

We have
\[
\|A_{\xi,\chi}\|_{S_4}^4
=
\operatorname{tr}
(A^*AA^*A).
\]

After expansion, one rectangle
\[
(c_1,c_2;d_1,d_2)
\]
contains an inner-product coefficient of the form
\[
\langle
\widetilde a_{c_1,d_1},
\widetilde a_{c_1,d_2}
\rangle
\overline{
\langle
\widetilde a_{c_2,d_1},
\widetilde a_{c_2,d_2}
\rangle
}
\]
up to the same B09/voltage phases.

Its absolute value is at most
\[
\boxed{
\sqrt{
w_{c_1,d_1}
w_{c_1,d_2}
w_{c_2,d_1}
w_{c_2,d_2}
}.
}
\tag{6}
\]

Average over \(\xi\).  Only zero-voltage rectangles remain, hence the three
branches from the exact factorization:

- \(j(c_1)=j(c_2)\);
- \(j(d_1)=j(d_2)\);
- \(j(c_1)j(c_2)=j(d_1)j(d_2)\).

The fixed multiplicative character has modulus one and is irrelevant for
this upper.

---

## 4. Source-gap clone branch is controlled by row energy

Fix one gap \(x\).  By (1), its source fibre contains at most two chords.

For a fixed pair \(c_1,c_2\), put
\[
q(c_1,c_2)
=
\sum_d
\sqrt{w_{c_1,d}w_{c_2,d}}.
\]

Cauchy gives
\[
q(c_1,c_2)^2
\le
R_{c_1}R_{c_2}.
\tag{7}
\]

The full source-gap clone contribution for one fibre is bounded by
\[
\left(\sum_{c:j(c)=x}R_c\right)^2.
\]

Because that fibre has size at most two,
\[
\left(\sum_{c:j(c)=x}R_c\right)^2
\le
2\sum_{c:j(c)=x}R_c^2.
\]

Summing gaps,
\[
\boxed{
\mathcal E_{\rm src-clone}
\le
2\sum_cR_c^2.
}
\tag{8}
\]

---

## 5. Target-gap clone branch is controlled by column energy

The symmetric argument gives
\[
\boxed{
\mathcal E_{\rm tgt-clone}
\le
2\sum_dC_d^2.
}
\tag{9}
\]

---

## 6. Proper gap-product branch is a bounded-degree involution

Fix a source pair \(c_1,c_2\), and write
\[
J=j(c_1)j(c_2)\ne0.
\]

For the proper branch,
\[
j(d_1)j(d_2)=J.
\tag{10}
\]

Define
\[
A_d
=
\sqrt{w_{c_1,d}w_{c_2,d}}.
\]

On target gaps, (10) is the involution
\[
y\longmapsto J/y.
\]

By (1), every target gap has at most two physical chord lifts.
Therefore the directed physical relation
\[
d_1\leadsto d_2
\iff
j(d_1)j(d_2)=J
\]
has both in-degree and out-degree at most \(2\).

Hence
\[
\begin{aligned}
\sum_{d_1\leadsto d_2}A_{d_1}A_{d_2}
&\le
\frac12
\sum_{d_1\leadsto d_2}
(A_{d_1}^2+A_{d_2}^2)\\
&\le
2\sum_dA_d^2.
\end{aligned}
\tag{11}
\]

Thus, for fixed \(c_1,c_2\),
\[
\text{proper mass}
\le
2\sum_d
w_{c_1,d}w_{c_2,d}.
\]

Summing the source pair,
\[
\boxed{
\mathcal E_{\rm proper}
\le
2\sum_d
\left(\sum_cw_{c,d}\right)^2
=
2\sum_dC_d^2.
}
\tag{12}
\]

By the symmetric reveal order,
\[
\boxed{
\mathcal E_{\rm proper}
\le
2\sum_cR_c^2.
}
\tag{13}
\]

---

## 7. Vector-valued \(S_4\) theorem

Combine (8), (9), and either (12) or (13).  A convenient symmetric form is
\[
\boxed{
\frac1p
\sum_{\xi\in\mathbf F_p}
\|A_{\xi,\chi}\|_{S_4}^4
\le
4
\left(
\sum_cR_c^2
+
\sum_dC_d^2
\right).
}
\tag{14}
\]

The constant \(4\) is deliberately non-optimal.

Equation (14) is uniform in the fixed multiplicative character \(\chi\),
in the Hilbert dimension, and in all contraction-valued static physical
decorations.

This is the correct non-factored replacement for the scalar weighted
estimate in the preceding note.

---

## 8. Max-rooted-load corollary

Let
\[
R_*=\max_cR_c,
\qquad
C_*=\max_dC_d.
\]

Using (4),
\[
\sum_cR_c^2\le R_*W,
\qquad
\sum_dC_d^2\le C_*W.
\]

Therefore
\[
\boxed{
\frac1p\sum_\xi
\|A_{\xi,\chi}\|_{S_4}^4
\le
4(R_*+C_*)W.
}
\tag{15}
\]

So the entire local \(S_4\) problem has been reduced to a rooted coefficient
load, exactly the quantity controlled by the weighted cycle-incidence
machinery.

---

## 9. Complete-cycle coefficient interface

For the complete weighted \(2\ell\)-cycle family from the main integrator,
fix one distinguished B09 transition position and use
\[
a_{c,d}(m_C)=B_C^{1/2}z_C.
\]

Then
\[
w_{c,d}
=
\|a_{c,d}\|^2
=
\sum_{C:e_j(C)=(c,d)}
B_C|z_C|^2
\le
\sum_{C:e_j(C)=(c,d)}B_C.
\tag{16}
\]

Its total energy is
\[
W\le\mathcal M_{2\ell},
\]
with equality for the unit positive coefficient.

Thus (15) applies once the fixed-score source/target block of the
distinguished transition is retained as an orthogonal row coordinate.

The next section records the direct dyadic rooted-load bound.

---

## 10. Dyadic exact-level rooted load

Use the row-normalized cycle extraction dyad
\[
N_{g(e)}\asymp G.
\]

Every physical cycle edge has
\[
b_e\asymp \frac1{n^2G}.
\tag{17}
\]

Fix a source chord \(c\) in one modular score row \(g\).

At the exact nonzero integer level \(t\), the target chord score is fixed
once \(c\) is fixed.  The standard binary cubic-difference divisor theorem
therefore gives only
\[
M^{o(1)}
\]
physical exact-\(t\) target chords \(d\).

For each fixed physical edge \(e=(c,d)\), a simple \(2\ell\)-cycle containing
that oriented edge has at most
\[
O_\ell(n^{2\ell-2})
\]
choices for its remaining graph vertices.

Every cycle in the dyad has
\[
B_C
\asymp
(n^{-2}G^{-1})^{2\ell}.
\]

Therefore
\[
\begin{aligned}
R_c
&=
\sum_d
\sum_{C:e_j(C)=(c,d)}
B_C|z_C|^2\\
&\le
M^{o(1)}
n^{2\ell-2}
(n^{-2}G^{-1})^{2\ell}.
\end{aligned}
\]

Hence
\[
\boxed{
R_*
\le
M^{o(1)}
n^{-2\ell-2}G^{-2\ell}.
}
\tag{18}
\]

The same argument with the reverse exact-level reveal gives
\[
\boxed{
C_*
\le
M^{o(1)}
n^{-2\ell-2}G^{-2\ell}.
}
\tag{19}
\]

Substitute into (15):
\[
\boxed{
\frac1p\sum_\xi
\|A_{\xi,\chi}\|_{S_4}^4
\le
M^{o(1)}
n^{-2\ell-2}G^{-2\ell}
\mathcal M_{2\ell}.
}
\tag{20}
\]

Again, the factor
\[
n^{-2\ell}G^{-2\ell}
\]
contains the actual nondistinguished cycle atoms and is not an independent
analytic saving.  The genuine new local gain is the extra rooted
source/target factor exposed by the \(S_4\) rectangle argument.

---

## 11. What is now left to compare

Equation (20) transports the fixed-score \(S_4\) arithmetic all the way to
the complete-cycle Hilbert coefficient, without a factorized scalar matrix.

The remaining scalar ledger is no longer a coefficient-typing question.
It is to compare the shared-mode cross-Gram upper obtained from (20) with the
positive weighted cycle lower
\[
\mathcal M_{2\ell}
\ge
M^{-o(1)}
n^{-4\ell}
\left(\frac{A_t}{n}\right)^{2\ell}
\]
in the exact pair-cycle moment order.

For \(\ell=2\), this already gives a direct strong-density test; for the
small-excess regime the exponent comparison may still be insufficient and
must be combined with either

- the all-\(\delta\) covariance \(n^{-1}\) contraction, or
- a stronger structural count on the joint gap-product/B09-minor survivor.

No further prime-menu, word-copy, or Hilbert-dimension argument is required
for this local \(S_4\) module.

**Main scalar eighth remains OPEN.**
