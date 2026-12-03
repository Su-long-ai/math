# C03 checkpoint 124 — companion-derivative dispersion is real, but is not a free scalar saving

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED normalization/placement no-go for C04 checkpoint 94 Branch B. Scalar eighth remains OPEN.

C04 checkpoint 94 starts from one genuinely heavy same-pair first-port
derivative fibre
\[
A
=
\{s:\ s+d\in\mathcal B,\ \partial_d\ell_e(s)=b\},
\qquad
|A|=K^{1-o(1)},
\]
and evaluates the **other physical port on the same ordered record pair**
\[
c(s)
=
\partial_d\rho_e(s).
\]

It gives the lossless dichotomy:

1. one companion value \(c_*\) occurs on \(K^{1-\delta-o(1)}\) same
   physical pairs — companion-complete and curve-scale;
2. or the companion derivative has effective support
   \[
   R_{\rm comp}^{\rm eff}
   =
   \frac{|A|^2}{\sum_c n(c)^2}
   \ge K^\delta.
   \]

Branch 2 is genuine arithmetic information, but it does **not** by itself
give a \(K^{-\delta}\) scalar/operator saving.

The reason is exact proof-order typing.

In the physical two-port Hilbert--Schmidt factorization
\[
M=XDY,
\]
the left analysis operator \(X\) uses the left-port atom
\[
\ell_e(s)
\]
of a neighbor record \(s\), while the right synthesis \(Y\) uses
\[
\rho_e(u)
\]
of an independently chosen right-port neighbor \(u\).

The deterministic companion label
\[
\rho_e(s)
\]
of a record currently used as a left-port atom is **not** an existing
orthogonal intermediate coordinate of \(XDY\).

One may certainly refine every left atom by its deterministic companion
derivative \(c\), obtaining a direct sum
\[
X^\sharp=\bigoplus_c X_c.
\]
This refinement creates no physical multiplicity.

But the original scalar operator is recovered by the coherent synthesis
\[
X=\sum_c X_c.
\]

On \(R\) active companion cells the synthesis map
\[
\Sigma:\bigoplus_{c=1}^R\mathcal H_c\to\mathcal H,
\qquad
(v_c)_c\mapsto\sum_c v_c
\]
has norm
\[
\boxed{\|\Sigma\|=\sqrt R}.
\]

Thus the exact \(R^{-1/2}\) gain suggested by an \(L^2\)-spread of the
companion cells is neutralized by the \(\sqrt R\) scalar synthesis cost
unless the companion coordinate is retained by an **already physical**
orthogonality/projector through the next square.

This is sharp: equal coherent cell vectors saturate the cancellation.

Therefore C04 Branch B must be integrated as

\[
\boxed{
\text{physical companion dispersion: PROVED;}
\qquad
\text{free scalar }K^{-\delta}\text{ gain: FALSE.}
}
\]

A legal use of the dispersion requires one of:

- same-pair companion concentration (Branch A), which is already curve-scale;
- a genuine scalar moment in which the companion label survives as an
  existing relative two-port word coordinate before squaring;
- a characteristic-zero carrier / exact-divisor inverse forced by broad
  companion values;
- or a two-port symmetrization which keeps both roles without a
  \(\sqrt R\)-norm synthesis.

No auxiliary second character or invented direct-sum coordinate may be
counted as an independent saving.

---

## 1. Where the companion label is lost in the exact operator

The canonical two-port normal form is
\[
M=XDY.
\]

For one center record \(r\),
\[
X_{a,(r,\sigma)}
\]
sums physical **left-port** neighbors \(s\) whose crossed edge has boundary
\(a\), while
\[
Y_{(r,\sigma),b}
\]
sums independently chosen **right-port** neighbors \(u\) with boundary
\(b\).

The common intermediate coordinate is
\[
(r,\sigma),
\]
not the outer record.

Hence the product contains
\[
\sum_{s,u}
(\text{left coefficient of }s)
(\text{right coefficient of }u),
\]
with no diagonal condition
\[
u=s.
\]

For a left atom \(s\), the other physical label \(\rho_r(s)\) exists
deterministically, but it is not used by that atom in the scalar walk.

So attaching \(\rho_r(s)\) to \(X\) is a **refinement** of the scalar state,
not an existing shared state of \(XDY\).

---

## 2. Abstract synthesis lemma

Let a finite family of coefficients be partitioned into cells
\[
A=\bigsqcup_{c\in\mathcal C}A_c.
\]

Suppose the cell masses are
\[
m_c\ge0,
\qquad
\sum_c m_c=M,
\]
and
\[
\sum_c m_c^2
\le
\frac{M^2}{R}.
\tag{1}
\]

Equation (1) is the abstract form of the C04 effective-support gain
\[
R=R_{\rm comp}^{\rm eff}.
\]

In the refined Hilbert space,
\[
v^\sharp=(v_c)_c,
\]
the best possible cellwise \(L^2\) scale is
\[
\|v^\sharp\|
\asymp
\left(\sum_c m_c^2\right)^{1/2}
\le
M/\sqrt R.
\tag{2}
\]

But scalar reconstruction is
\[
\Sigma v^\sharp=\sum_c v_c.
\]

For \(R\) active orthogonal cell coordinates,
\[
\|\Sigma\|=\sqrt R.
\tag{3}
\]

Combining (2)--(3) gives only
\[
\|\Sigma v^\sharp\|
\le M,
\]
the original phase-blind scale.

There is no net power gain.

---

## 3. Sharpness

Take exactly \(R\) cells and one common unit vector \(v\) in the scalar
output space.

Put
\[
v_c=\frac{M}{R}v.
\]

Then
\[
\sum_c\|v_c\|^2
=
\frac{M^2}{R},
\]
so the refined direct-sum norm has the full \(R^{-1/2}\) improvement.

But
\[
\sum_cv_c=Mv,
\]
so after scalar synthesis the norm is exactly \(M\).

Thus the synthesis cancellation is not an artefact of Cauchy--Schwarz.

---

## 4. Why the genuine two-port character average does not automatically fix it

The physical twisted walk operator retains one additive frequency and one
multiplicative character applied to the **actual port label used by each
edge**.

On a left atom this is the left-port label.  The companion derivative
\[
\partial_d\rho_e(s)
\]
is not an additional physical Fourier coordinate on that atom.

Introducing an independent character of the companion label would change
the scalar object.

Likewise, declaring \(c\) to be a Hilbert direct-sum colour and summing the
colour only after estimating each block changes the norm unless one pays
the synthesis map (3).

So Branch B cannot be converted into a second \(q^{-1}\) or
\(K^{-\delta}\) factor by character orthogonality alone.

---

## 5. What is nevertheless gained

The C04 dichotomy is still strong.

### Branch A
A fixed pair
\[
(d,b,c_*)
\]
occurs on
\[
K^{1-\delta-o(1)}
\]
same ordered physical record pairs.

This is exactly the companion-complete two-record state.  C01's
complementary two-port rank theorem makes its generic characteristic-zero
fibre one-dimensional, hence it is routed to the existing terminal-curve
payment; residual rank drop stays in the finite CP90 ledger.

### Branch B
The same-pair companion derivative is genuinely broad:
\[
R_{\rm comp}^{\rm eff}\ge K^\delta.
\]

This rules out any proof model in which the missing companion port is
silently constant on the heavy first-port fibre.

It also supplies a real arithmetic inverse target: the four-divisor exact
normal form from C02 must support polynomially many distinct values of the
second physical rational label while the first label is frozen.

That is substantially narrower than an arbitrary three-dimensional
one-port fibre.

---

## 6. Legal successor for Branch B

Use C02's exact translated-record coordinates
\[
(S;\sigma,\tau,\sigma',\tau';
\Delta_\sigma,\Delta_\tau,
\Delta_{\sigma'},\Delta_{\tau'})
\]
with fixed-support pairwise gcd.

On the heavy first-port fibre, two bounded-degree rational equations are
already fixed:
\[
\partial_d\ell_e=b.
\]

Branch B says the complementary rational map
\[
\partial_d\rho_e
\]
has polynomial effective image on the same integer solutions.

The next useful theorem is therefore one of:

1. **arithmetic expansion:** prove that broad companion image forces a
   power-rich bounded-degree exact carrier in the divisor coordinates;
2. **same scalar moment retention:** find a pre-existing two-port moment in
   which the companion value is retained before coherent synthesis;
3. **counterfamily:** construct a synchronized exact-\(h\) divisor family
   with fixed first derivative and polynomially broad second derivative,
   showing this branch is genuinely sharp.

The broad support itself is not yet a scalar norm estimate.

---

## 7. Verdict

**PROVED:** C04 Branch B is physically meaningful companion dispersion.

**REFUTED as automatic:** counting its effective support as a free
\(K^{-\delta}\) spectral/operator gain.

**FIRST LOSS:** coherent collapse of the deterministic companion label when
a record is assigned one port role in the scalar \(XDY\) factorization.

**NEXT:** exact-divisor arithmetic expansion or a genuinely retained
two-port moment, not an auxiliary direct-sum/second-character trick.
