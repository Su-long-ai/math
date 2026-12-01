# A09 — ordinary defect is the double-chirp separation; fixed separation has a bounded frame

Status: **PROVED analytic bridge / exact remaining coefficient obstruction.**

This connects the colored Lai--Wu defect spread to A01's current quadratic
endpoint-transition frame and to the standard finite Moyal identity.

## 1. The four-root ordinary defect is exactly a difference of endpoint-transition gaps

Take two oriented score chords in one score-residue row,
\[
c=(x,y),\qquad c'=(z,w).
\]
Their exact carry record is
\[
t=P(x)-P(y)-P(z)+P(w).
\]
Introduce the two endpoint-transition gaps
\[
h_1=z-x,\qquad h_2=w-y.
\]
Then the record ordinary defect is
\[
\boxed{
h_{\rm rec}=x-y-z+w=h_2-h_1.
}
\tag{1}
\]

Thus A09 checkpoint 22 has an exact interpretation in A01's chirp
coordinates: the supercritical same-\((p,t)\) colored reservoir must occupy
\[
n^{1/23750+\delta/2-o(1)}
\]
effective values of
\[
d=h_2-h_1.
\tag{2}
\]

No change of variables or heuristic identification is involved.

## 2. Recall the single-transition quadratic chirp

For
\[
P(X)=aX^3+bX^2+cX+d_0,\qquad
\phi(X)=3aX^2+2bX,
\]
and a good prime \(p\nmid 6a\), A01 proved that
\[
\xi=\phi(u+h)-\phi(u)
\]
is an affine coordinate in \(u\) for fixed \(h\ne0\), and
\[
P(u+h)-P(u)
=
\tau_h(\xi)
=
\frac{\xi^2}{12ah}
+\frac{(12ac-4b^2)h}{12a}
+\frac{ah^3}{4}.
\tag{3}
\]

Fix a nonzero additive frequency \(s\).  Let
\[
v_h(\xi)
=
p^{-1/2}e_p(s\tau_h(\xi)).
\tag{4}
\]

## 3. Fixed ordinary defect: the tensor double-chirp family has norm at most two

Fix
\[
d\in\mathbf F_p
\]
and restrict to
\[
h\ne0,\qquad h+d\ne0.
\]
Define the normalized double-transition vector
\[
V_{h,d}(\xi_1,\xi_2)
=
p^{-1}
e_p\!\left(
s\bigl[\tau_{h+d}(\xi_2)-\tau_h(\xi_1)\bigr]
\right)
=
\overline{v_h(\xi_1)}\,v_{h+d}(\xi_2).
\tag{5}
\]

For \(h\ne k\), the two quadratic Gauss correlations give
\[
|\langle V_{h,d},V_{k,d}\rangle|=p^{-1}.
\]
More is true.  The product of their quadratic characters is
\[
\chi\!\left[
\left(\frac1h-\frac1k\right)
\left(\frac1{h+d}-\frac1{k+d}\right)
\right]
=
\chi\!\left(
\frac{(k-h)^2}{hk(h+d)(k+d)}
\right).
\tag{6}
\]
Since the numerator is a square,
\[
(6)
=
\chi(h(h+d))\,\chi(k(k+d)).
\tag{7}
\]
All remaining constant chirp phases are likewise a product of one unit
depending only on \(h\) and one conjugate unit depending only on \(k\).

Therefore, after a diagonal unitary conjugation, the Gram matrix is exactly
\[
\boxed{
G_d
=
\left(1-\frac1p\right)I+\frac1p J
}
\tag{8}
\]
on the admissible \(h\)'s (with the same conclusion, up to the harmless
global unit convention, if the quadratic Gauss sum is written with the
opposite inner-product orientation).

Hence
\[
\boxed{\|G_d\|_{\rm op}<2.}
\tag{9}
\]

Equivalently, for arbitrary **scalar** coefficients \(a_h\),
\[
\boxed{
\sum_{\xi_1,\xi_2\in\mathbf F_p}
\left|
\sum_{\substack{h\ne0\\h+d\ne0}}
a_h
e_p\!\left(
s[\tau_{h+d}(\xi_2)-\tau_h(\xi_1)]
\right)
\right|^2
\le
2p^2\sum_h|a_h|^2.
}
\tag{10}
\]

This is stronger than the single-chirp pairwise \(p^{-1/2}\) coherence:
for fixed ordinary defect the two Gauss factors square away the Paley
character and give an explicit rank-one perturbation of the identity.

## 4. The physical rank-one coefficient is an ambiguity atom

A01's remaining obstacle is that the true endpoint coefficient is not a
scalar \(a_h\); it contains
\[
u_x\overline{u_{x+h}}.
\]
But the cubic transition phase has a useful exact absorption.

For fixed \(s\), set
\[
z_x=u_x e_p(-sP(x)).
\tag{11}
\]
Then
\[
\boxed{
u_x\overline{u_{x+h}}\,
e_p\!\left(s[P(x+h)-P(x)]\right)
=
z_x\overline{z_{x+h}}.
}
\tag{12}
\]

Thus the chirped physical rank-one coefficient is exactly a finite
time-frequency **ambiguity/autocorrelation atom**.

For
\[
\mathcal A_z(h,r)
=
\sum_x z_x\overline{z_{x+h}}e_p(rx),
\tag{13}
\]
the standard finite Moyal identity gives
\[
\boxed{
\sum_{h,r}|\mathcal A_z(h,r)|^2
=
p\left(\sum_x|z_x|^2\right)^2,
}
\tag{14}
\]
and in cross form
\[
\boxed{
\sum_{h,r}
\mathcal A_z(h,r)
\overline{\mathcal A_w(h,r)}
=
p\,|\langle z,w\rangle|^2.
}
\tag{15}
\]

So the physical coefficient class is substantially narrower than the
arbitrary \((h,\xi)\)-dependent amplitude class: globally it has an exact
Hilbert-space norm identity.

This is the finite Heisenberg/Gabor Moyal orthogonality used in finite
ambiguity-function theory; it is an identity, not an asymptotic estimate.

## 5. What the combination now proves

Three independent facts now meet in exactly the same variable:

1. colored Lai--Wu:
   the same-\((p,t)\) reservoir is broad in
   \(d=h_2-h_1\) by a fixed power;
2. double-chirp algebra:
   for each fixed \(d\), the complete scalar kernel has frame norm \(<2\);
3. finite Moyal:
   the true rank-one endpoint amplitudes have exact global
   time-frequency \(L^2\) norm.

Therefore a surviving zero-mode obstruction cannot be explained by

- one exceptional ordinary defect \(d\);
- accumulation of scalar double-chirp Gram coherence;
- arbitrary large Hilbert norm of the physical endpoint autocorrelations.

The only remaining issue is the **row-normalized restriction**:
the reciprocal score-row factors \(1/N_g\) select a sparse, \(g\)-dependent
subset of the ambiguity plane before Moyal orthogonality is summed.

In other words, the live analytic statement is now a restricted-Moyal
inequality for the physical row projection, not a generic chirp estimate.

## 6. Exact next external interface

A theorem of the following form would close the current analytic gap.

Let \(\Pi_p\) be A01's orthogonal projection onto functions constant on each
physical score-residue row.  For the ambiguity atoms generated by (11),
prove a Moyal/Bessel estimate after this row restriction with only
\(n^{o(1)}\) loss, uniformly on the tiny-row sector
\[
N_g\le n^{\delta/4+o(1)}.
\]

Equivalently, one needs to show that the sparse row selection does not turn
the exact global identity (14) into an \(\ell^1\)-sum across the
\(n^{1+\delta/2}\) active rows.

This is much narrower than the previous “bilinear chirp frame” formulation.

## NEXT

1. Search finite Gabor/ambiguity uncertainty and restricted-Moyal results for
   row-sparse masks / erasures.
2. Test whether the tiny mutually-Sidon score rows imply the needed restricted
   Bessel property directly.
3. Feed the \(d\)-broadness from checkpoint 22 into any restricted-Moyal
   inequality before taking the physical \(\beta=0\) evaluation.
