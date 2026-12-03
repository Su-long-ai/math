# C03 checkpoint 99 — the averaged cofactor zero-mode gain does not survive fixed-character localization automatically

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED sharp operator-order no-go. Scalar eighth remains OPEN at the genuine fixed-\((\chi_*,\tau_*)\) B09-modulated middle kernel.

C01 proves two individually correct statements:

1. the dangerous parallel-potential-line native zero mode is paid after
   averaging over the full multiplicative-character family;
2. any centered cross-row synthesis excess localizes losslessly to one fixed
   genuine nonprincipal character
   \[
   \chi_*.
   \]

These cannot be concatenated formally.

The fixed-slope cofactor mass cap
\[
\|\mu_\rho\|_\infty
\le
\alpha,
\qquad
\alpha=n^{-1+o(1)},
\tag{1}
\]
implies
\[
\frac1{p-1}
\sum_\chi
|\widehat C_\rho(\chi)|^2
\le
\alpha W_\rho
\tag{2}
\]
for arbitrary complex coefficients
\[
|C_\rho(\lambda)|\le\mu_\rho(\lambda).
\]

But for **one prescribed character** \(\chi_*\), (1) gives no cancellation
at all.

Indeed the admissible choice
\[
\boxed{
C_\rho(\lambda)
=
\mu_\rho(\lambda)\,
\overline{\chi_*(\lambda)}
}
\tag{3}
\]
satisfies the same coefficient majorant and gives
\[
\boxed{
\widehat C_\rho(\chi_*)
=
\sum_\lambda
\mu_\rho(\lambda)
=
W_\rho.
}
\tag{4}
\]

Thus the fixed-character zero mode can attain the full positive mass.

In the model with
\[
M\asymp n
\]
cofactor-phase cells, each of mass
\[
\alpha\asymp n^{-1},
\]
one has
\[
W_\rho\asymp1,
\]
while
\[
\frac1{p-1}\sum_\chi|\widehat C_\rho(\chi)|^2
\asymp n^{-1}.
\]

So the character average has the desired \(n^{-1}\) gain even though one
individual character is maximally coherent.

Therefore:

\[
\boxed{
\text{full-character Parseval gain}
\not\Longrightarrow
\text{fixed-}\chi_*\text{ gain}.
}
\tag{5}
\]

The current fixed-\((\chi_*,\tau_*)\) angular row book must use the **actual
B09/native coefficient relation** inside
\[
\mathcal K^{\rm true},
\]
not merely the marginal cofactor-phase mass cap.

## 1. Sharp finite model

Let
\[
\Lambda=\{\lambda_1,\dots,\lambda_M\}
\subset\mathbf F_p^\times
\]
and assign equal positive mass
\[
\mu(\lambda_j)=\frac1M.
\]

Then
\[
W=\sum_j\mu(\lambda_j)=1,
\qquad
\|\mu\|_\infty=\frac1M.
\]

Fix any nonprincipal character \(\chi_*\) and take
\[
C(\lambda_j)
=
\frac1M\overline{\chi_*(\lambda_j)}.
\]

Then
\[
|C(\lambda_j)|=\mu(\lambda_j)
\]
and
\[
\widehat C(\chi_*)
=
\sum_j
C(\lambda_j)\chi_*(\lambda_j)
=
1.
\tag{6}
\]

By Parseval,
\[
\frac1{p-1}
\sum_\chi|\widehat C(\chi)|^2
=
\sum_j|C(\lambda_j)|^2
=
\frac1M.
\tag{7}
\]

At
\[
M=n^{1-o(1)}
\]
this is exactly the C01 averaged \(n^{-1+o(1)}\) scale, while the selected
character has amplitude \(1\).

So (2) is quantitatively sharp and cannot be strengthened pointwise from
the same hypotheses.

## 2. Bilinear zero-mode form is equally sharp

The dangerous parallel-line TT* zero mode is bilinear:
\[
Z_\chi
=
\widehat C_\rho(\chi)
\overline{\widehat D_\rho(\chi)}.
\]

Choose
\[
C_\rho(\lambda)
=
\mu_\rho(\lambda)\overline{\chi_*(\lambda)},
\qquad
D_\rho(\lambda)
=
\nu_\rho(\lambda)\overline{\chi_*(\lambda)}.
\]

Then
\[
Z_{\chi_*}
=
W_\rho W'_\rho
\tag{8}
\]
with no power saving, whereas the full-character average remains
\[
\ll
n^{-1+o(1)}
\sqrt{W_\rho W'_\rho}.
\]

Thus even the exact bilinear statement used to pay the parallel zero mode is
an averaged theorem, not a fixed-character theorem.

## 3. Why this matters after the angular-book inverse

C01's fixed-character/fixed-shift inverse proves that a power excess may be
localized to one
\[
(\chi_*,\tau_*),
\qquad
\chi_*\ne1,
\]
and a polynomial family of near-aligned original row-pair amplitudes.

Once this localization is made, one no longer has the freedom to average
the same amplitude over all \(\chi\).

Therefore the proof order

\[
\text{localize to }\chi_*
\quad\longrightarrow\quad
\text{invoke full-character Parseval}
\]

is invalid unless the character average acts on a **different independent
physical coordinate**.

No such independent character is currently available; introducing one
would violate the single-character typing constraints already audited in
C03/C01.

## 4. Relation to the true refined-state kernel

C01's refined-state theorem writes
\[
\mathcal T_{G,H}
=
\widetilde{\mathcal A}_G^\ast
\mathcal K^{\rm true}_{G,H}
\widetilde{\mathcal A}_H,
\]
where
\[
\mathcal K^{\rm true}(q,d)
=
\chi_*(W_\square(q,d))
\,
\mathcal B_{\rm B09}(q,d)
\]
together with the legitimate fixed-shift and finite physical decorations.

The cofactor phase
\[
\lambda_{\rm cof}(q)
\]
is a genuine vertex label, but
\[
\mathcal B_{\rm B09}(q,d)
\]
is a **pair-dependent physical modulation**.

Checkpoint 99 says the next theorem must exploit this pair dependence.

A theorem using only
\[
\#\{q:\rho(q)=\rho,\lambda_{\rm cof}(q)=\lambda\}
\ll nM^{o(1)}
\]
cannot bound one fixed-\(\chi_*\) zero mode: the adversarial coefficient
model (3) is still compatible with that marginal count.

## 5. The exact P0 target is now smaller

Checkpoint 98 proves that the bare native parallel-line blocks have a
maximally coherent zero mode:
\[
\|K_\beta K_{\beta'}^\ast\|\asymp p.
\]

Checkpoint 99 proves that the existing full-character cofactor average does
not remove this mode after fixed-character localization.

Therefore the smallest live fixed-character target is:

> **Fixed-\(\chi_*\) parallel-zero-mode modulation theorem.**  
> On one generic potential-line slope \(\rho\), project the native factor to
> its additive zero mode and retain the actual crossed B09 modulation from
> \(\mathcal K^{\rm true}\).  Prove the resulting line-intercept/cofactor
> matrix has operator norm \(M^{o(1)}\) after the legal row/cofactor vertex
> normalization; or exhibit a physical polynomial coherent family.

This is strictly narrower than the full
\[
\|\mathcal K^{\rm true}_{G,H}\|
\le M^{o(1)}\sqrt{GH}
\]
problem.

Distinct-slope blocks and nonzero internal additive frequencies do not need
to be reopened before this lane is settled.

## 6. What would count as a valid closure

Any one of the following suffices on this lane:

1. show the actual B09 quotient phase is nonconstant across the native
   zero-mode line-intercept family and has subpower fixed-value fibres in
   both directions, so Schur applies at fixed \(\chi_*\);
2. show fixed-character coherence forces one fixed cofactor-phase cell,
   whose **physical coefficient**, not merely its positive mass, is already
   target-scale;
3. classify a positive-dimensional coherent family and route it to an
   already-paid reflection/shared-root/low-height branch.

What does **not** suffice:

- another full-character average;
- a second independent Mellin character;
- the fixed-\((\rho,\lambda)\) positive mass cap by itself.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
