# Weighted CDW restriction and a nuclear-norm self-high C4 ledger

**Branch:** \`research/c4-switch-grid-block-response-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED weighted extension of the audited CDW \(J_3\) theorem and
its application to actual self-high anchor loads.  The result replaces the
pointwise edge-load cap in the earlier CDW ledger by a global trace/nuclear
norm.

The input is the audited hereditary convex-curve estimate

\[
J_3(\gamma(B))
\ll_\varepsilon
|B|^{3+\varepsilon}
\qquad
(B\subset A),
\tag{1}
\]

for

\[
\gamma(x)=(x,P(x)),
\qquad
P(x)=x^3+\kappa x
\]

on the strict one-sign tail.

The passage from a hereditary indicator estimate to a weighted Fourier
extension estimate is the same restricted-type / Lorentz-space principle
used in Proposition 5.1 of Xiyu Hu,
*Complexity-sensitive additive energy and off-diagonal Young inequalities
on bounded-degree algebraic varieties*, arXiv:2608.18956.

Here the exponent is \(6\) rather than \(4\), and the proof is included
below.

---

## 1. Weighted \(L^6\) restriction for the physical convex cubic graph

For coefficients

\[
c:A\to\mathbb C,
\]

define the exact torus extension

\[
\mathcal E c(\alpha,\beta)
=
\sum_{x\in A}
c(x)e(\alpha x+\beta P(x)),
\qquad
(\alpha,\beta)\in\mathbb T^2.
\tag{2}
\]

Because \(x,P(x)\) are integers,

\[
\|\mathcal E1_B\|_6^6
=
J_3(\gamma(B))
\tag{3}
\]

for every subset \(B\subset A\).

Fix a small parameter \(\eta>0\).  By (1),

\[
\|\mathcal E1_B\|_6
\ll_\eta
|B|^{1/2+\eta/6}.
\tag{4}
\]

Put

\[
\frac1{p_\eta}
=
\frac12+\frac{\eta}{6},
\qquad
p_\eta<2.
\tag{5}
\]

Thus \(\mathcal E\) is of restricted type \((p_\eta,6)\).

The standard restricted-type extension / dyadic decomposition gives

\[
\|\mathcal Ec\|_6
\ll_\eta
\|c\|_{\ell^{p_\eta,1}}.
\tag{6}
\]

For a sequence supported on at most \(n\) points,

\[
\|c\|_{\ell^{p_\eta,1}}
\ll
n^{1/p_\eta-1/2}
(1+\log n)
\|c\|_2.
\tag{7}
\]

Choose \(\eta\) sufficiently small in terms of a prescribed
\(\varepsilon>0\), and absorb the logarithm into \(n^\varepsilon\).
Then

\[
\boxed{
\|\mathcal Ec\|_6
\ll_\varepsilon
n^\varepsilon\|c\|_2.
}
\tag{8}
\]

This is the weighted form of the CDW theorem needed below.

No positivity of \(c\) is required.

---

## 2. Six-linear fixed-defect inequality

For six coefficient functions \(c_1,\ldots,c_6\) on \(A\), define

\[
\Lambda_H(c_1,\ldots,c_6)
\]

to be the weighted sum over ordered six-tuples satisfying

\[
x_1+x_2+x_3-x_4-x_5-x_6=H,
\tag{9}
\]

\[
P(x_1)+P(x_2)+P(x_3)
-
P(x_4)-P(x_5)-P(x_6)=0,
\tag{10}
\]

with coefficient product

\[
c_1(x_1)c_2(x_2)c_3(x_3)
\overline{c_4(x_4)c_5(x_5)c_6(x_6)}.
\]

Fourier orthogonality gives

\[
\Lambda_H
=
\int_{\mathbb T^2}
e(-\alpha H)
\prod_{i=1}^3\mathcal Ec_i(\alpha,\beta)
\prod_{i=4}^6
\overline{\mathcal Ec_i(\alpha,\beta)}
\,d\alpha\,d\beta.
\tag{11}
\]

The extra horizontal phase has modulus one.

Apply Hölder with six \(L^6\) factors and (8):

\[
\boxed{
|\Lambda_H(c_1,\ldots,c_6)|
\ll_\varepsilon
n^\varepsilon
\prod_{i=1}^6\|c_i\|_2.
}
\tag{12}
\]

The exponent \(\varepsilon\) in (12) is obtained by using
\(\varepsilon/6\) in each copy of (8).

The estimate is uniform in the integer shift \(H\).

---

## 3. Insert an arbitrary anchor-load matrix

Let

\[
M=(M_{a,b})_{a,b\in A}
\]

be any complex matrix supported on nonzero physical anchor chords
\(a\ne b\).

Define the weighted six-root count

\[
\mathcal A_H(M)
\]

by

\[
\begin{aligned}
\mathcal A_H(M)
&=
\sum_{a,b,x,y,u,v\in A}
M_{a,b}\\
&\quad\cdot
1_{\{
x+v+b-y-u-a=H
\}}\\
&\quad\cdot
1_{\{
P(x)+P(v)+P(b)
=
P(y)+P(u)+P(a)
\}}.
\end{aligned}
\tag{13}
\]

All later self-high/private masks may be inserted into (13); deleting
terms only decreases the nonnegative application below.

Take a singular-value decomposition

\[
M
=
\sum_r
\sigma_r\,u_r v_r^*,
\tag{14}
\]

where

\[
\|u_r\|_2=\|v_r\|_2=1,
\qquad
\sigma_r\ge0.
\]

For one rank-one term, (13) is a six-linear form of the type (12) with

- the \(a\)-coordinate carrying \(u_r\);
- the \(b\)-coordinate carrying \(v_r\);
- the four witness-root coordinates carrying the constant function
  \(1_A\).

Since

\[
\|1_A\|_2=\sqrt n,
\]

equation (12) gives

\[
|\mathcal A_H(u_rv_r^*)|
\ll_\varepsilon
n^{2+\varepsilon}.
\tag{15}
\]

Sum the singular values:

\[
\boxed{
|\mathcal A_H(M)|
\ll_\varepsilon
n^{2+\varepsilon}
\|M\|_{S_1}.
}
\tag{16}
\]

Here

\[
\|M\|_{S_1}
=
\sum_r\sigma_r
\]

is the nuclear/trace norm.

This is the weighted CDW anchor theorem.

For the all-ones anchor matrix on the complete ordered root-pair set,
\(\|M\|_{S_1}\asymp n\), and (16) recovers the unweighted
\(n^{3+\varepsilon}\) scale.

---

## 4. Actual C4 edge-load matrix

Fix one oriented hollow-\(C_4\) edge role.

For a retained positive family \(\mathscr C\), define

\[
M_{a,b}
=
\#\{
C\in\mathscr C:
e(C)=(a,b)
\}.
\tag{17}
\]

Then

\[
M_{a,b}\ge0
\]

and the total family size is

\[
\boxed{
N
=
|\mathscr C|
=
\sum_{a,b}M_{a,b}
=
\|M\|_{\ell^1(A\times A)}.
}
\tag{18}
\]

On the self-high branch every active anchor has score \(q\in\mathcal K_V\)
and hence carries a private \(R_q\)-witness reservoir of size

\[
\gg M^{o(1)}V.
\]

Augment every hollow state by those witnesses, exactly as in the previous
edge-load ledger.

Let \(\mathcal H\) be a set of six-root ordinary defects of size

\[
J=|\mathcal H|.
\]

Suppose a weighted fraction at least \(\theta\) of the augmented witness
mass lies in \(\mathcal H\).

The lower bound is

\[
\gg
M^{-o(1)}
\theta VN.
\tag{19}
\]

For each fixed \(H\in\mathcal H\), (16), applied to the nonnegative matrix
(17), gives

\[
\ll_\varepsilon
n^{2+\varepsilon}\|M\|_{S_1}.
\]

Therefore

\[
\boxed{
\theta VN
\ll_\varepsilon
M^{o(1)}
J n^{2+\varepsilon}
\|M\|_{S_1}.
}
\tag{20}
\]

Equivalently,

\[
\boxed{
N
\ll_\varepsilon
M^{o(1)}
\frac{J n^{2+\varepsilon}}{\theta V}
\|M\|_{S_1}.
}
\tag{21}
\]

---

## 5. Spectral edge-load ratio

Define the dimensionless edge-load spectral ratio

\[
\boxed{
\rho_{\rm edge}
=
\frac{\|M\|_{S_1}}
{\|M\|_{\ell^1}}
=
\frac{\|M\|_{S_1}}{N}.
}
\tag{22}
\]

For a nonnegative matrix,

\[
0<\rho_{\rm edge}\le1.
\]

Equation (20) becomes the necessary condition

\[
\boxed{
J\,\rho_{\rm edge}
\gg_\varepsilon
M^{-o(1)}
\theta\,{V\over n^{2+\varepsilon}}.
}
\tag{23}
\]

At the top hard scale

\[
V\asymp n^2,
\]

a bad family must therefore satisfy

\[
\boxed{
J\,\rho_{\rm edge}
\ge
n^{-o(1)}.
}
\tag{24}
\]

This is the nuclear-norm version of the defect-breadth dichotomy.

---

## 6. Interpretation of the spectral ratio

The ratio \(\rho_{\rm edge}\) distinguishes very different anchor-load
geometries.

### Dense coherent load

If

\[
M\approx d\,\mathbf1\mathbf1^*
\]

on an \(n\times n\) dense root-pair block, then

\[
\|M\|_{S_1}\asymp dn,
\qquad
\|M\|_1\asymp dn^2,
\]

so

\[
\rho_{\rm edge}\asymp n^{-1}.
\]

Equation (24) then forces

\[
\boxed{
J\ge n^{1-o(1)}.
}
\tag{25}
\]

Thus a dense coherent anchor distribution can only survive with root-scale
six-root defect breadth.

### Sparse matching-type load

For a weighted permutation/matching matrix with \(n\) equal nonzero
entries,

\[
\|M\|_{S_1}
=
\|M\|_1,
\]

so

\[
\rho_{\rm edge}=1.
\]

Then (24) gives no defect breadth beyond a nonempty support.

This is appropriate: a sparse physical anchor geometry should be paid by
incidence/row-degree tools rather than by convex-curve cancellation.

So (23) is a useful routing theorem, not a universal improvement over the
pointwise \(L^\infty\) edge-load ledger.

---

## 7. Comparison with the dyadic maximum-load ledger

If

\[
0\le M_{a,b}\le D
\]

and \(E\) anchor chords are active, the earlier theorem gives

\[
\mathcal A_H(M)
\ll
M^{o(1)}D n^3.
\tag{26}
\]

The nuclear theorem gives instead

\[
\mathcal A_H(M)
\ll
n^{2+\varepsilon}\|M\|_{S_1}.
\tag{27}
\]

One may always take the better of the two.

A crude comparison uses

\[
\|M\|_{S_1}
\le
\sqrt n\,\|M\|_{HS}
\le
\sqrt{nDN}.
\tag{28}
\]

But the intended use of (27) is not this worst-case estimate.

Its value is that \(\|M\|_{S_1}\) can be attacked by the existing physical
row/column Bessel, centered/principal, and low-rank inverse machinery
without first exposing a maximum edge load.

Thus the CDW defect route is now compatible with the spectral decomposition
of the actual hollow anchor-incidence matrix.

---

## 8. Same-carrier rooted-face form

On a genuine rooted hollow face, the six-root defect is exactly

\[
(H_{\rm face}-J_{\rm anchor},
 K_{\rm face}-Q_{\rm anchor})
\]

by
\`main-c4-rooted-face-cdw-shifted-label.md\`.

Therefore the matrix \(M\) in (17) may be the actual rooted-anchor load of
the broad high-compatible book family.

Equation (23) then says:

> a high-mass rooted family with small trace-norm-to-\(\ell^1\) ratio must
> be broad in the same ordinary CDW coordinate whose differences are the
> actual Hamiltonian ordinary curls.

This is the first direct spectral coupling between

- edge-load geometry;
- the external convex-curve theorem;
- the existing rooted joint-curl coordinates.

The quadratic CDW coordinate may still be retained for free after the
ordinary defect is fixed.

---

## 9. External input audit

The weighted extension uses only:

1. the audited hereditary CDW bound (1);
2. the standard restricted-type / Lorentz extension principle.

For comparison, the latter is written explicitly as Proposition 5.1 in
Xiyu Hu, arXiv:2608.18956, for hereditary additive-energy estimates and
weighted \(L^4\).  The proof is exponent-agnostic; replacing
\((4,a)\) there by the restricted \((6,p_\eta)\) pair gives (6)--(8)
verbatim.

No geometric theorem from Hu's algebraic-variety sections is used.

**Main scalar eighth remains OPEN.**
