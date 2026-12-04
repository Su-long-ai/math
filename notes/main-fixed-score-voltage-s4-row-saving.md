# Fixed-score root-injective voltage \(S_4\): one full row-size saving

**Branch:** \`research/main-b09-voltage-adjoint-cross-gram-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED weighted \(S_4\) theorem for one genuine source-score / target-score block. Main scalar eighth remains OPEN pending global row/cycle synthesis.

This strengthens \`main-b09-voltage-s4-gap-product.md\`.

The exact voltage factorization
\[
\Delta_v=0
\iff
(x_1=x_2)\ \text{or}\ (y_1=y_2)\ \text{or}\ (x_1x_2=y_1y_2)
\]
becomes quantitatively strong on the bank-first globally root-injective
carrier because a fixed nonzero cubic score and a fixed ordinary gap have
only \(O(1)\) physical chord lifts.

Consequently the fourth Schatten moment of the genuine B09+voltage matrix,
averaged only over the **one physical additive frequency**, has a
row-size saving uniformly in the fixed multiplicative character.

No multiplicative Haar average is needed for this theorem.

---

## 1. Two physical chords at most for one score and one gap

Fix one good prime
\[
p>3
\]
on which the retained physical root set is globally injective.

For a chord
\[
c=(x,y)
\]
write
\[
j=x-y,\qquad
s=x+y
\]
and
\[
d(c)=P_\kappa(x)-P_\kappa(y).
\]

The standard depressed-cubic identity is
\[
d(c)
=
j\left(
\frac{3s^2+j^2}{4}+\kappa
\right).
\tag{1}
\]

Fix one score residue
\[
G\in\mathbf F_p
\]
and one nonzero gap
\[
j\in\mathbf F_p^\times.
\]

Equation (1) determines
\[
\boxed{
s^2
=
\frac{4G/j-j^2-4\kappa}{3}.
}
\tag{2}
\]

Hence there are at most two possible center residues \(s\), and for each
\[
x=\frac{s+j}{2},
\qquad
y=\frac{s-j}{2}
\]
is fixed.

Global root injectivity converts the residue statement into a physical one:
\[
\boxed{
\#\{c:\ d(c)=G,\ j(c)=j\}\le2.
}
\tag{3}
\]

Any deterministic physical masks only decrease this fibre.

This bound is independent of the size of the ambient integer height.

---

## 2. Source and target score rows with genuine weights

Let
\[
\mathcal C_G
\]
be any retained physical chord population of exact modular score \(G\), and
let
\[
\mathcal D_H
\]
be any retained physical chord population of exact modular score \(H\).

Give them arbitrary nonnegative weights
\[
u_c,\qquad v_d.
\]

Put
\[
B_L=\sum_{c\in\mathcal C_G}u_c,
\qquad
B_R=\sum_{d\in\mathcal D_H}v_d,
\tag{4}
\]
and
\[
\beta_L=\max_cu_c,
\qquad
\beta_R=\max_dv_d.
\tag{5}
\]

Let
\[
m(c,d)
\]
be any static physical mask with
\[
|m(c,d)|\le1.
\]

It may include endpoint privacy, row/outer labels, live B09 charts, exact
carry restrictions, or any deterministic subgraph.

For one fixed multiplicative character \(\chi\), define
\[
\boxed{
K_{\xi,\chi}(c,d)
=
\sqrt{u_cv_d}\,
m(c,d)\,
\chi(\varphi(c,d))\,
e_p\!\bigl(\xi v(j_c,j_d)\bigr)
}
\tag{6}
\]
on live transitions and zero elsewhere.

The same bound below holds with the literal \(\theta\) instead of
\(\varphi\), because their difference is the source-score diagonal unitary
from the preceding note.

---

## 3. Fourth Schatten expansion

Expand
\[
\|K_{\xi,\chi}\|_{S_4}^4
=
\operatorname{tr}(KK^*KK^*).
\]

After taking absolute values of the static and multiplicative unit phases,
the coefficient of one rectangle
\[
(c_1,c_2;d_1,d_2)
\]
is at most
\[
u_{c_1}u_{c_2}v_{d_1}v_{d_2}.
\tag{7}
\]

Averaging over the complete additive frequency set keeps only
\[
\Delta_v=0.
\]

By the exact factorization from
\`main-b09-voltage-s4-gap-product.md\`, every surviving live rectangle lies
in the union of

1. source-gap clone:
   \[
   j_{c_1}=j_{c_2};
   \]
2. target-gap clone:
   \[
   j_{d_1}=j_{d_2};
   \]
3. proper gap-product:
   \[
   j_{c_1}j_{c_2}=j_{d_1}j_{d_2}.
   \]

We price these three branches separately.

---

## 4. Source-gap clone branch

For one gap \(x\), define
\[
U_x
=
\sum_{\substack{c\in\mathcal C_G\\j_c=x}}u_c.
\]

By (3),
\[
U_x\le2\beta_L.
\]

Therefore
\[
\sum_xU_x^2
\le
2\beta_L\sum_xU_x
=
2\beta_LB_L.
\tag{8}
\]

The two target chords are unrestricted in this upper, so the total
source-clone rectangle mass is at most
\[
\boxed{
2\beta_LB_LB_R^2.
}
\tag{9}
\]

---

## 5. Target-gap clone branch

Symmetrically,
\[
\boxed{
\text{target-clone mass}
\le
2\beta_RB_RB_L^2.
}
\tag{10}
\]

---

## 6. Proper gap-product branch

Work with
\[
j_{c_1}\ne j_{c_2},
\qquad
j_{d_1}\ne j_{d_2}.
\]

Fix the three actual chords
\[
c_1,\quad c_2,\quad d_1.
\]

The product equation forces the fourth gap uniquely:
\[
\boxed{
j_{d_2}
=
\frac{j_{c_1}j_{c_2}}{j_{d_1}}.
}
\tag{11}
\]

All live gaps are nonzero.

By (3), the prescribed target score \(H\) and the gap (11) leave at most
two physical choices for \(d_2\).

Their total \(v\)-weight is at most
\[
2\beta_R.
\]

Hence the proper branch has weight at most
\[
\boxed{
2\beta_RB_L^2B_R.
}
\tag{12}
\]

By the symmetric reveal order it also has the bound
\[
\boxed{
2\beta_LB_LB_R^2.
}
\tag{13}
\]

Either version may be used; in particular it is bounded by the smaller of
(12)--(13).

---

## 7. Original-weight \(S_4\) theorem

Combining (9), (10), and either proper-branch bound gives the clean
symmetric estimate
\[
\boxed{
\frac1p
\sum_{\xi\in\mathbf F_p}
\|K_{\xi,\chi}\|_{S_4}^4
\le
4\left(
\beta_LB_LB_R^2
+
\beta_RB_RB_L^2
\right)
}
\tag{14}
\]
after harmless enlargement of the absolute constant.

The estimate is uniform in the fixed multiplicative character \(\chi\).

It also holds for Hilbert/block contractions in the static mask whenever
their rectangle contribution is dominated in norm by the scalar product
(7).

No multiplicative-character average and no second additive projector appear.

---

## 8. Uniform-score-row specialization

If the two score rows carry normalized uniform weights
\[
u_c=\frac1{N_L},
\qquad
v_d=\frac1{N_R},
\]
then
\[
B_L=B_R=1,
\qquad
\beta_L=N_L^{-1},
\qquad
\beta_R=N_R^{-1}.
\]

Equation (14) becomes
\[
\boxed{
\frac1p\sum_\xi
\|K_{\xi,\chi}\|_{S_4}^4
\ll
\frac1{N_L}+\frac1{N_R}.
}
\tag{15}
\]

Thus a thick fixed-score block has a genuine fourth-moment gain.

This is a physical row-size gain, not a field-size normalization.

---

## 9. Shared-mode cross-Gram consequence

Use the exact adjoint normal form from
\`main-b09-voltage-adjoint-cross-gram.md\`.

For \(k=2\), let
\[
A_{\chi,\xi}=T_{R,\chi,\xi},
\qquad
B_{\chi,\xi}=T_{L,\chi,\xi}.
\]

Then
\[
|\operatorname{tr}(AB^*)^2|
\le
\|A\|_{S_4}^2\|B\|_{S_4}^2.
\]

Average over the **same** \((\chi,\xi)\), and apply Cauchy only in that
single common mode:
\[
\boxed{
\mathbb E_{\chi,\xi}
|\operatorname{tr}(A_{\chi,\xi}B_{\chi,\xi}^*)^2|
\le
\left(
\mathbb E_{\chi,\xi}\|A_{\chi,\xi}\|_{S_4}^4
\right)^{1/2}
\left(
\mathbb E_{\chi,\xi}\|B_{\chi,\xi}\|_{S_4}^4
\right)^{1/2}.
}
\tag{16}
\]

Because (14) is uniform in \(\chi\), the right side may use (14) on both
shores without introducing a second character normalization.

For normalized rows of sizes
\[
N_{R,L}^{(1)},N_{R,L}^{(2)}
\]
this yields the schematic one-mode-shared gain
\[
\boxed{
\ll
\left(
\frac1{N_R^{(1)}}+\frac1{N_L^{(1)}}
\right)^{1/2}
\left(
\frac1{N_R^{(2)}}+\frac1{N_L^{(2)}}
\right)^{1/2}.
}
\tag{17}
\]

When all four physical rows have size \(\asymp G\), this is
\[
\boxed{O(G^{-1}).}
\tag{18}
\]

This is exactly one full row-size factor, obtained with one shared
\((\chi,\xi)\) average.

---

## 10. Scope and remaining normalization

Equation (18) is potentially decisive on thick score rows, but it is not
yet a global scalar theorem.

The complete weighted-cycle coefficient in the main integrator is stored as
a Hilbert vector indexed by the complementary cycle, rather than
automatically as a scalar matrix with factored vertex weights (6).

To insert (14)--(18) into the full cycle source, one still has to verify one
of:

1. the complementary-cycle Hilbert coefficient satisfies the block
   domination required after (7), with no rooted-load loss; or
2. the weighted cycle-pair incidence maps factor the actual coefficient into
   the row-normalized form used above; or
3. the non-factored residue is paid by the existing all-\(\delta\)
   covariance contraction.

So this note closes the **fixed-score local \(S_4\) arithmetic**, not the
global cycle coefficient typing.

The next highest-value check is now concrete: transport (14) through the
existing weighted cycle incidence, rather than searching for another B09
phase identity.

**Main scalar eighth remains OPEN.**
