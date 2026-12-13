# Raw gap entropy and the complete two-parameter ridge test

**Conditional diagnostics, not a supply or the scalar theorem.** The
[common-field stencil](../checkpoints/original-adjacent-moduli-and-common-field-stencils.md)
is built from the actual integer words. The first observation below
strengthens its raw tests. The second rules out a natural family of
nonlinear *formal* words, even if every ridge function is arbitrary.
It is not a classification of all valid actual digit profiles.

## 1. Gap density in each individual stencil kernel

Use the critical low-fold assumptions and notation of the common-field
stencil. Fix one of its jet blocks of total weight \(d<k/2\), and retain
any \(P^{k/2-o(1)}\) of the jointly colored words. Let \(\pi\) be the
raw block map, and \(D=\prod_i q_i^{h_i}=P^{d+o(1)}\) its **actual**
modulus. Equal block words imply the two original roots agree modulo
\(D\): the recorded raw integer Taylor quotients convert the full
block equality into genuine integer Taylor equality.

By Cauchy the number of ordered *different* roots in the same block
is at least \(P^{k-d-o(1)}\); the diagonal is smaller by the fixed
positive exponent \(k/2-d\). The
[all-grid square cap](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md)
on their actual differences is
\[
 \sum_{0<|j|\le 2M/D} m_{Dj}^{2}\le P^{k-d+o(1)}.
\]
The upper endpoint has order \(P^{k-d+o(1)}\), larger than \(n\)
in this strict range. Another Cauchy inequality gives at least
\(P^{k-d-o(1)}\) distinct actual gaps. One reduced difference word
lifts to at most \(2^k\) integer difference polynomials, because each
coefficient is the difference of two balanced digits. Hence there
are at least \(P^{k-d-o(1)}\) distinct *nonzero* reduced gap words
in \(\ker\pi\). The same conclusion holds on any subfamily of the
ordered chord stock of comparable exponent.

No fixed-degree nonzero polynomial on \(\ker\pi\), nor a union of
\(P^{o(1)}\) proper affine hyperplanes there, can receive this stock.
In particular, if \(L\) is any linear read not in the span of the
block, one cannot write \(L(R)=b(\pi R)+e(R)\) with \(b\) arbitrary
and all residuals \(e(R)\) in one \(P^{o(1)}\)-size menu. On each
actual same-block pair, \(L(R-R')\) would lie in the difference of
the common menu, and the result just proved rules this out. This
argument does not require a claim about Fourier uniformity or
independence after the colors are fixed.

## 2. Complete bilinear-in-one-parameter profiles at \(k=4\)

Let \(P>3\) be prime, and write \(f(a)\in\mathbb F_P[a]\) for a
cubic with nonzero leading coefficient. Consider the **formal**
raw family on the *whole* \(\mathbb F_P^2\)
\[
 R_{a,b}(T)=a\big(U(T)+bV(T)\big)+\sum_{j=0}^{D_0} b^jW_j(T),
\]
with \(\deg U,\deg V,\deg W_j\le3\), \(U(0)=1\), and
\(V(0)=W_j(0)=0\). Suppose \(V\ne0\). Choose at least ten distinct
nonzero taps \(\lambda\), with \(U(\lambda)V(\lambda)\ne0\), for
which the ratios \(\gamma(\lambda)=V(\lambda)/U(\lambda)\) are
pairwise distinct. If, for **every** four-tap set \(J\), there are
arbitrary functions \(h_{J,i}:\mathbb F_P\to\mathbb F_P\) such that
\[
 f(a)=c_J+\sum_{i\in J}h_{J,i}\big(R_{a,b}(\lambda_i)\big)
                  \qquad (a,b\in\mathbb F_P),                              \tag{1}
\]
then each \(W_j\), \(j\ge1\), is a scalar multiple of \(V\).
Here \(D_0\) is fixed, and \(P>D_0+2\). Thus the raw family is
contained in the affine plane \(W_0+\operatorname{span}(U,V)\).

Normalize a summand's argument to
\((1+\gamma_i b)a+\delta_i(b)\), where
\(\delta_i(b)=\sum_j b^j W_j(\lambda_i)/U(\lambda_i)\); multiplication
of the argument by \(U(\lambda_i)\ne0\) is absorbed in the summand.
Represent each \(h_{J,i}\) by its unique polynomial of degree \(<P\).
If their largest degree \(m\) exceeds three, then comparing \(a^m\)
using the *whole* \(a\) field shows
\(\sum_i v_i(1+\gamma_i b)^m=0\) for every \(b\), with some nonzero
leading \(v_i\). That polynomial has degree at most \(m<P\) in
\(b\); comparison of its first four coefficients gives a Vandermonde
system, since the binomial coefficients for \(j=0,1,2,3\) are units.
This is impossible. All degrees are therefore at most three.

Let \(c_i\) be their cubic coefficients divided by the nonzero
leading coefficient of \(f\). Comparing \(a^3\) gives
\(\sum_i c_i\gamma_i^r=1_{r=0}\), \(0\le r\le3\). These are exactly
the Lagrange evaluation-at-zero weights on the four \(\gamma_i\).
Comparing \(a^2\) and then \(b^m\), \(m\ge3\), gives
\[
  \sum_{i\in J}c_iF_m(\lambda_i)=0,\qquad
  F_m(T)=[b^m](1+\gamma(T)b)^2
                     \sum_{j=0}^{D_0}b^jW_j(T)/U(T).                      \tag{2}
\]
The quadratic summands contribute nothing to these \(b\) powers.
The comparison as a polynomial in \(b\) is valid since the degree
here is at most \(D_0+2<P\).

If every four-tap interpolation in (2) has value zero at \(\gamma=0\),
then the points \((\gamma_i,F_m(\lambda_i))\) all belong to the same
cubic polynomial with zero constant. Indeed fix three tap points
and the point \((0,0)\); the polynomial they determine also
interpolates any fourth tap point. Multiplying by \(U^3\) turns this
identity into a polynomial of degree at most nine in \(T\). Hence
ten distinct taps give the rational identity
\[
                     F_m\in\operatorname{span}(\gamma,\gamma^2,\gamma^3).
\]
Descend on \(j=D_0,D_0-1,\ldots,1\) using \(m=j+2\). The terms
involving the already treated \(W_{j+1},W_{j+2}\) are in the stated
span. It follows that \(\gamma^2 W_j/U\) is in the same span, so
\(W_j/U=\alpha/\gamma+\eta+\xi\gamma\). Regularity at \(T=0\)
forces \(\alpha=0\); \(W_j(0)=0\) then forces \(\eta=0\).
Thus \(W_j=\xi V\), as claimed. Conversely if all \(W_j\) have
this form, every normalized reading is
\(a+B\gamma_i+W_0(\lambda_i)/U(\lambda_i)\) with one common \(B\).
The ordinary cubic interpolation formula evaluated at \(\gamma=0\)
expresses \(f(a)\) as in (1).

If the planar alternative contained \(P^{2-o(1)}\) distinct raw
words, its additive energy would be at least \(P^{6-o(1)}\) by
Cauchy, contradicting the \(P^{4+o(1)}\) bound in the stencil.
For example \(a+bT+b^2T^2+abT^3\) is in this formal family but not
in the planar alternative. The same obstruction holds on a
\(P^{2-o(1)}\)-size subset of parameters **if the summands already
have uniformly bounded degree**: the polynomial identity extends
by Schwartz–Zippel before the argument. Unbounded-degree summands
on such a subset are not covered. In particular the genuinely
colored root set supplied by the stencil is not known to have this
two-parameter form, or to supply either extension hypothesis.

A possible next falsifiable test is a power-saving correlation
estimate for a nonzero cubic phase in \(a\) times four arbitrary
bounded functions of the bilinear-in-\(a\) readings for some
four-tap stencil. The absence of complete exact identities alone
does not give such a quantitative estimate.

The companion Actions test calculates finite-field incidence ranks
without pretending that they prove the statements above.
