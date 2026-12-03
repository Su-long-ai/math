# C02 checkpoint — the exact-shift n^-2 square function is sharp against the beta=0 synthesis map

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED abstract sharpness / typing obstruction. This does not claim a physical cubic-root counterexample; it proves that no beta-zero transfer can follow from the current exact-shift degree, atom-cap, mass, or arbitrary-secondary-label hypotheses alone.

C02's exact outer-shift theorem gives, at genuine atom scale,
\[
\sum_{\tau,\rho}|\nu(\tau,\rho)|^2
\ll n^{-2+o(1)}.
\]
The correction checkpoint shows that the physical same-level coefficient is the auxiliary Fourier value
\[
\mathcal H(0)
=
\sum_{\tau,\rho}\nu(\tau,\rho)\chi(\rho),
\]
not the Parseval average over the exact-shift frequency.

This checkpoint records the sharp model behind that distinction.

For every integer \(K\ge2\), there is a coefficient system satisfying all of the black-box hypotheses used in the exact-shift energy theorem such that
\[
\sum_{\tau,\rho}|\nu(\tau,\rho)|^2
\asymp K^{-1},
\]
but
\[
\left|
\sum_{\tau,\rho}\nu(\tau,\rho)\chi(\rho)
\right|^2
\asymp1.
\]

At \(K=n^2\), this is exactly
\[
n^{-2}
\quad\text{versus}\quad
1.
\]

Thus the zero-mode loss can be the full number of active exact score buckets.
No refinement by fixed-shift degree, point cap, total positive mass, or an arbitrary deterministic secondary label can remove it.

---

## 1. The model

Let the state set be
\[
\mathcal R=\{0,1,\ldots,K-1\}.
\]
Give state \(j\) the exact score potential
\[
C(j)=j
\]
and coefficient
\[
a_j=K^{-1}.
\]

Then
\[
|a_j|\le\beta:=K^{-1},
\qquad
\mu:=\sum_j|a_j|=1.
\]

For an ordered state pair define the exact shift
\[
\tau(i,j)=j-i.
\]
Take one fixed secondary label
\[
\rho(i,j)=\rho_0
\]
with
\[
\chi(\rho_0)=1.
\]

For each shift,
\[
\nu(\tau,\rho_0)
=
\sum_{\substack{i,j\\j-i=\tau}}
a_i\overline{a_j}
=
\frac{K-|\tau|}{K^2}
\]
for
\[
|\tau|\le K-1.
\]

Every source has at most one target for a prescribed exact \(\tau\):
\[
\boxed{\deg_\tau(i)\le1.}
\tag{1}
\]
So this is stronger than the physical \(M^{o(1)}\) exact-shift degree theorem.

---

## 2. Exact-shift square function is K^-1

We have
\[
\sum_{\tau}|\nu(\tau,\rho_0)|^2
=
\frac1{K^4}
\left(
K^2
+
2\sum_{m=1}^{K-1}m^2
\right).
\]

Hence
\[
\boxed{
\sum_{\tau,\rho}|\nu(\tau,\rho)|^2
=
\frac{2}{3K}+O(K^{-2}).
}
\tag{2}
\]

This matches the general A02/C02 bound
\[
\beta\mu^3=K^{-1}.
\]

So the exact-shift energy theorem is exponent-sharp under its present hypotheses.

---

## 3. The physical zero mode is order one

At the auxiliary zero frequency,
\[
\mathcal H(0)
=
\sum_{\tau}\nu(\tau,\rho_0).
\]

But every ordered state pair is counted exactly once, so
\[
\mathcal H(0)
=
\left(\sum_ia_i\right)
\left(\sum_j\overline{a_j}\right)
=1.
\]

Thus
\[
\boxed{
|\mathcal H(0)|^2=1.
}
\tag{3}
\]

Comparing (2) and (3),
\[
\boxed{
\frac{|\mathcal H(0)|^2}
{\sum_{\tau,\rho}|\nu(\tau,\rho)|^2}
=
\frac32K+O(1).
}
\tag{4}
\]

At
\[
K=n^2,
\]
the loss is the full critical factor
\[
n^2.
\]

---

## 4. This model already has perfect score-bucket thinness

Every exact score bucket contains exactly one state:
\[
\#\{j:C(j)=C\}\le1.
\]

Thus imposing the strongest possible exact bucket fibre does not improve the zero mode.

Likewise:

- each prescribed exact shift is a matching;
- no state is reused inside one fixed shift;
- the point cap is exactly \(\beta=1/K\);
- total mass is exactly one;
- the secondary-label fibre may be taken to be one label.

So any argument that uses only these features is incapable of transferring the \(K^{-1}\) square function to \(\beta=0\).

The missing theorem must use structure of the **actual physical secondary phase**, not merely the existence of a secondary label.

---

## 5. Physical interpretation of the obstruction

The model is the pair-correlation of an exact score chain:
\[
C_0,C_0+1,\ldots,C_0+K-1.
\]

It is the abstract version of the long coherent carry-chain scenario already isolated by the fixed-level C02 inverse.

The physical problem has additional data absent from the model:

- centered product / affine-center character;
- A01 cofactor/Jacobi phases;
- B09 quotient holonomy;
- actual Cartesian cubic root provenance.

Therefore the correct successor is not another exact-score or carry multiplicity bound.

It is:

> show that on a long physical exact-score chain, the genuine centered/cofactor phase cannot stay coherent at the zero shift-frequency unless the chain lies in an already-paid affine/line/shared-root branch.

Equivalently, classify the physical realizations of the abstract extremizer (1)--(4).

No global STATUS.md / HANDOFF.md edit is made.
