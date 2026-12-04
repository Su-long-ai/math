# Shared-mode \(S_4\): voltage rectangles are exactly gap-product rectangles

**Branch:** \`research/main-b09-voltage-adjoint-cross-gram-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exact \(S_4\) reduction. Main scalar eighth remains OPEN.

This continues \`main-b09-voltage-adjoint-cross-gram.md\`.

The adjoint normal form reduces the alternating fourth closed-word problem to
one shared-mode \(S_4\) / covariance question.  The additive part of that
question has a much stronger algebraic normal form than a generic four-state
relation:

> on the live chart, the B04/B09 voltage rectangle factors completely.  Away
> from repeated source or target gaps, zero additive rectangle curl is
> **equivalent to equality of the two shore gap products**.

Thus the shared \((\xi,\chi)\) fourth moment is supported on the intersection
of

1. one exact multiplicative gap-product equation; and
2. one literal B09 principal-minor equation.

The additive projector does not leave an arbitrary four-variable surface.

---

## 1. Voltage as a rational function of the two ordinary gaps

For a source chord with nonzero ordinary gap \(x\) and a target chord with
nonzero ordinary gap \(y\), put
\[
 \alpha=\frac{x}{y}.
\]

The live B04 voltage coordinate is
\[
 v(x,y)
 =
 \frac1{\alpha-1}
 =
 \boxed{\frac{y}{x-y}}.
 \tag{1}
\]

Assume below that
\[
 x_i\ne y_j
 \qquad
 (i,j\in\{1,2\}),
 \tag{2}
\]
so all four voltage values are defined.

---

## 2. Exact factorization of the additive rectangle

Consider the alternating rectangle curl
\[
 \Delta_v
 =
 v(x_1,y_1)-v(x_2,y_1)
 +v(x_2,y_2)-v(x_1,y_2).
 \tag{3}
\]

Using (1),
\[
 v(x_1,y)-v(x_2,y)
 =
 \frac{y(x_2-x_1)}
 {(x_1-y)(x_2-y)}.
 \tag{4}
\]

Therefore
\[
\begin{aligned}
\Delta_v
&=
(x_2-x_1)
\left[
\frac{y_1}{(x_1-y_1)(x_2-y_1)}
-
\frac{y_2}{(x_1-y_2)(x_2-y_2)}
\right]\\
&=
\boxed{
\frac{
 (x_2-x_1)(y_1-y_2)(x_1x_2-y_1y_2)
}{
 (x_1-y_1)(x_2-y_1)(x_1-y_2)(x_2-y_2)
}.
}
\end{aligned}
\tag{5}
\]

This identity is valid over every field on the declared live chart.

Hence
\[
 \boxed{
 \Delta_v=0
 \iff
 (x_1=x_2)
 \ \text{or}\
 (y_1=y_2)
 \ \text{or}\
 (x_1x_2=y_1y_2).
 }
 \tag{6}
\]

In particular, on the clone-free lane
\[
x_1\ne x_2,\qquad y_1\ne y_2,
\]
we have the exact equivalence
\[
 \boxed{
 \Delta_v=0
 \iff
 x_1x_2=y_1y_2.
 }
 \tag{7}
\]

No incidence theorem is used.

---

## 3. Reciprocal pairing of the four gap ratios

Define
\[
 \alpha_{ij}=\frac{x_i}{y_j}.
\]

On the proper branch (7),
\[
 x_1x_2=y_1y_2.
\]

Therefore
\[
 \boxed{
 \alpha_{11}\alpha_{22}=1,
 \qquad
 \alpha_{12}\alpha_{21}=1.
 }
 \tag{8}
\]

So every proper additive-surviving rectangle has the exact reciprocal form
\[
 \boxed{
 (\alpha_{11},\alpha_{12},\alpha_{21},\alpha_{22})
 =
 (a,b,b^{-1},a^{-1})
 }
 \tag{9}
\]
for some nonzero \(a,b\).

This is stronger than merely knowing one additive linear relation among four
voltage values.

---

## 4. Exact shared-mode fourth Schatten expansion

Let
\[
T_{\chi,\xi}(c,d)
=
{\bf1}_{\mathcal E}(c,d)
\sqrt{b_cb_d}\,
\chi(\varphi(c,d))\,
e_p(\xi v(j_c,j_d))
\tag{10}
\]
be the antisymmetric-gauge transfer from the preceding note.

Expand
\[
\|T_{\chi,\xi}\|_{S_4}^4
=
\operatorname{tr}(TT^*TT^*).
\]

A term is indexed by
\[
(c_1,c_2;d_1,d_2)
\]
with all four required physical transitions present, and has positive atom
\[
 b_{c_1}b_{c_2}b_{d_1}b_{d_2}
\]
times the phase
\[
 \chi\!\left(
 \frac{
 \varphi(c_1,d_1)\varphi(c_2,d_2)
 }{
 \varphi(c_2,d_1)\varphi(c_1,d_2)
 }
 \right)
\tag{11}
\]
and additive factor
\[
 e_p\!\left(
 \xi[
 v(c_1,d_1)-v(c_2,d_1)
 +v(c_2,d_2)-v(c_1,d_2)
 ]
 \right).
\tag{12}
\]

Average over the complete additive character set:
\[
 \frac1p\sum_{\xi\in\mathbf F_p}e_p(\xi z)
 =
 {\bf1}_{z=0}.
\]

Thus
\[
\boxed{
\frac1p\sum_\xi
\|T_{\chi,\xi}\|_{S_4}^4
=
\sum_{\mathcal R_v}
 b_{c_1}b_{c_2}b_{d_1}b_{d_2}
 \chi(\mathcal H_\varphi),
}
\tag{13}
\]
where \(\mathcal R_v\) is the physical rectangle family satisfying
\[
 \Delta_v=0
\]
and
\[
 \mathcal H_\varphi
 =
 \frac{
 \varphi(c_1,d_1)\varphi(c_2,d_2)
 }{
 \varphi(c_2,d_1)\varphi(c_1,d_2)
 }.
\tag{14}
\]

On the proper gap lane, (7) shows that \(\mathcal R_v\) is exactly the
gap-product carrier
\[
 \boxed{
 j_{c_1}j_{c_2}=j_{d_1}j_{d_2}.
 }
 \tag{15}
\]

---

## 5. Averaging the same multiplicative character gives one second exact equation

Now average (13) over all multiplicative characters.  On the live
nonzero-\(\varphi\) chart,
\[
 \frac1{p-1}
 \sum_\chi\chi(z)
 =
 {\bf1}_{z=1}.
\]

Therefore
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|T_{\chi,\xi}\|_{S_4}^4
=
\sum_{\mathcal R_{\rm joint}}
 b_{c_1}b_{c_2}b_{d_1}b_{d_2},
}
\tag{16}
\]
where the proper joint survivor satisfies simultaneously
\[
 \boxed{
 j_{c_1}j_{c_2}=j_{d_1}j_{d_2}
 }
 \tag{17}
\]
and
\[
 \boxed{
 \varphi(c_1,d_1)\varphi(c_2,d_2)
 =
 \varphi(c_2,d_1)\varphi(c_1,d_2).
 }
 \tag{18}
\]

Equation (18) is exactly the gauge-free B09 principal/minor relation for the
antisymmetric kernel.

So the shared-mode \(S_4\) problem is now a **two-equation physical
rectangle problem**:
\[
 \boxed{
 \text{gap-product equality}
 \quad+\quad
 \text{literal B09 antisymmetric minor}.
 }
 \tag{19}
\]

The two equations use the same four physical chord states and the same
shared \((\xi,\chi)\) projector.  No second Fourier normalization has been
introduced.

---

## 6. The decomposable numerator cancels only partially

Recall
\[
 \varphi(c,d)
 =
 \frac{
 j_cj_d(\lambda(d)-\lambda(c))
 }{
 \mu(c,d)
 }.
\tag{20}
\]

In the B09 minor (18), the total monomial factor in the ordinary gaps is the
same on both sides:
\[
 j_{c_1}j_{c_2}j_{d_1}j_{d_2}.
\]

Hence it cancels regardless of (17), leaving
\[
\boxed{
\frac{
(\lambda(d_1)-\lambda(c_1))
(\lambda(d_2)-\lambda(c_2))
}{
(\lambda(d_1)-\lambda(c_2))
(\lambda(d_2)-\lambda(c_1))
}
=
\frac{
\mu(c_1,d_1)\mu(c_2,d_2)
}{
\mu(c_2,d_1)\mu(c_1,d_2)
}.
}
\tag{21}
\]

The additive projector contributes the independent exact restriction (17).

Thus the nonlinear survivor is no longer an arbitrary B09 principal
rectangle: it is a B09 principal rectangle **inside one fixed gap-product
threefold**.

The remaining obstruction is carried entirely by the pair-dependent
symmetric switched factors \(\mu\), together with the projective
\(\lambda\)-cross-ratio.

---

## 7. Weighted gap-product energy is the exact additive envelope

For any weighted source and target chord populations define gap marginals
\[
 m_L(x)=\sum_{c:j_c=x}b_c,
 \qquad
 m_R(y)=\sum_{d:j_d=y}b_d.
 \tag{22}
\]

After discarding/charging the repeated-gap lanes, the additive-surviving
mass is bounded by
\[
 \boxed{
 E_\times(m_L,m_R)
 :=
 \sum_{x_1x_2=y_1y_2}
 m_L(x_1)m_L(x_2)m_R(y_1)m_R(y_2).
 }
 \tag{23}
\]

The joint B09 average (16) is a submass of (23).

This is a useful guardrail:

- a theorem controlling (23) immediately gives a shared-mode \(S_4\) upper;
- but (23) alone may be large on dense root-scale gap sets, so a generic
  multiplicative-energy estimate is not expected to close the branch;
- any final gain may use the second equation (21), not merely (17).

Thus the additive factorization identifies exactly where the remaining
arithmetic must enter.

---

## 8. Relation to the current all-\(\delta\) gate

The covariance form from the adjoint note was
\[
 \operatorname{tr}
 \left(
 T_R^*T_R T_L^*T_L
 \right).
\]

Equations (16)--(19) describe the full shared-\((\xi,\chi)\) average of the
corresponding fourth moments before any full-frequency
\((\gamma,r,s)\)-Gramization.

The survivor already has two genuine equations, but it is not automatically
the all-\(\delta\) relation.  The latter also retains its exact pair-score /
potential-product constraints from the C01 full-frequency Gram.

Therefore the root-injective \(n^{-1}\) Schur factor still cannot be appended
for free.

What has changed is the residual geometry:

> the missing covariance insertion only has to analyze the
> gap-product/B09-minor family (19), rather than arbitrary raw shared-root
> tensor adjacency.

---

## 9. Exact successor

A sufficient next theorem is any one of:

1. **joint rectangle count:** prove the original-weight mass of (17)--(18)
   is power-smaller than the unrestricted physical rectangle mass;

2. **carrier inverse:** show that a power-rich family satisfying
   (17)--(18) forces one of the already-paid
   \(\lambda\)-collision / exact-score / bounded-degree carrier lanes;

3. **all-\(\delta\) transport:** show that after the genuine
   \((\gamma,r,s)\) Gramization, the part of (17)--(18) not lying in the
   all-\(\delta\) kernel is target-scale.

The additive part of this theorem is now fully solved by (5).

**Main scalar eighth remains OPEN.**
