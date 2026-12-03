# C04 checkpoint 49 — convention bridge: walk-ratio and record-block-product phases are compatible, not interchangeable

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED sign/convention audit. This prevents a false regression of the already-integrated C08/CP40 edge-uniform closure. Scalar eighth remains OPEN.

Two different factorizations are currently in use:

1. the **C02/C08 two-port walk** factorization, where one walk through a center has
   \[
   Q_{\rm walk}=\theta_2/\theta_1;
   \]
2. the **opposite-B09 exact-record block** factorization from C04 checkpoints 28/47/48, where after reorienting the negative crossed leg the same physical character appears with the same exponent and the block phase is a **product** of two same-oriented quotient phases, up to a row-diagonal gauge.

These statements are not contradictory.

They live at different levels of the four-edge closed word.

This checkpoint records the exact algebraic bridge and scopes checkpoint 48 correctly:

\[
\boxed{
\text{CP48 does not replace the C08/CP40 walk half-label }Q_{\rm walk}.
}
\]

It corrects only the multiplicative typing of the signed **record-block**
factorization.

---

## 1. C08 walk half-label

Take two physical two-port walks in one closed-word collision.

For the first walk, write its two same-oriented one-port quotient phases as
\[
\theta_1,\theta_2.
\]
C08/f5ffde11 uses
\[
\boxed{
Q_A=\theta_2/\theta_1.
}
\tag{1}
\]

For the second walk, write
\[
\theta_3,\theta_4,
\]
with
\[
\boxed{
Q_B=\theta_4/\theta_3.
}
\tag{2}
\]

The one-character closed-word holonomy is the relative walk phase
\[
\boxed{
\nu_{\rm closed}
=
Q_AQ_B^{-1}
=
\frac{\theta_2\theta_3}{\theta_1\theta_4}.
}
\tag{3}
\]

Thus the C08 same-half-label collision
\[
Q_A=Q_B
\]
is exactly the physical holonomy condition
\[
\nu_{\rm closed}=1.
\]

This is the positive collision convention used in CP18/CP40/f5ffde11 and remains correct.

---

## 2. Opposite-B09 record-block products

The same four one-port factors may instead be grouped by the crossed
opposite-B09 pairing.

Define the two cross-paired block phases
\[
\boxed{
R_+=\theta_2\theta_3,
\qquad
R_-=\theta_1\theta_4.
}
\tag{4}
\]

This is the algebraic content of the same-character, same-exponent record
tensor after the negative physical leg has been reoriented; checkpoint 28
adds only a deterministic row-diagonal gauge to each block.

Equation (3) becomes
\[
\boxed{
\nu_{\rm closed}
=
R_+R_-^{-1}.
}
\tag{5}
\]

So:

- **within one signed record block**, the reoriented phase is a product;
- **between the two record blocks of the closed word**, the physical
  holonomy is their ratio;
- **within one C08 center-walk**, the half-label is a ratio of its two port
  phases.

All three descriptions produce the same closed-word one-character
condition.

---

## 3. Why checkpoint 48 must not be used to rewrite CP40

Checkpoint 48 replaces the nonphysical ratio used in checkpoint 46's
*record-block/path interpretation* by the actual same-character product
\[
Q_{\rm rec}=\theta_L\theta_R
\]
(up to the row gauge).

It does **not** say that the C08 walk half-label should be changed from
\[
\theta_2/\theta_1
\]
to
\[
\theta_1\theta_2.
\]

Doing so would mix the two factorizations and change the closed-word
holonomy.

Therefore:

\[
\boxed{
\text{CP40/f5ffde11 remain valid with their walk-ratio convention.}
}
\tag{6}
\]

The integrated edge-uniform cross-boundary closure is not invalidated by
CP48.

---

## 4. Row-reversal gauges do not alter the bridge

Checkpoint 28 gives, on reversing one physical crossed edge,
\[
\theta(d,c)
=
-\frac gh\,\theta(c,d).
\]

Hence a reoriented record block differs from the same-oriented product in
(4) by a factor depending only on the original row pair.

Write these deterministic factors as
\[
\gamma_+,\gamma_-.
\]

Then the physical block phases are
\[
\widetilde R_+=\gamma_+R_+,
\qquad
\widetilde R_-=\gamma_-R_-,
\]
and
\[
\widetilde R_+\widetilde R_-^{-1}
=
(\gamma_+/\gamma_-)\nu_{\rm closed}.
\]

The prefactor is a fixed row-block gauge already absorbed by the unitary
row conjugations of checkpoint 28. It does not create a second character or
change any fixed-row fibre cardinality.

Thus the distinction ratio/product is structural, not a gauge artefact.

---

## 5. Scope of the graph-voltage placement

Checkpoint 47 should therefore be read as follows.

For one opposite-B09 signed record block:

- literal graph voltage is placed with the correct reversal sign;
- the two same-oriented one-port phases enter with the same physical
  character exponent;
- the block phase is a product up to row gauge.

For the C08 positive two-port walk:

- retain the original half-label
  \[
  (Z_{\rm walk},Q_{\rm walk})
  =
  (W_2-W_1,\theta_2/\theta_1);
  \]
- f5ffde11 and CP40 apply exactly as written.

For the final four-edge closed word:

- the relative walk ratio and the ratio of the two cross-paired record
  products are the same holonomy by (3)--(5).

No label substitution between these levels is allowed without this bridge.

---

## 6. Consequence for the concentrated branch

The owner-routing request for C04 concerns the **actual signed two-port
input**, so checkpoints 47/48 remain the correct local placement ledger for
the opposite-B09 block.

But any comparison to C08's already-integrated positive half-label energy
must pass through the closed-word identity (5), not by directly replacing
the C08 walk ratio with the record product.

This isolates the remaining quantitative problem cleanly:

\[
\boxed{
\text{coherent synthesis of the correctly placed signed record blocks
before/into the four-edge closed-word collision.}
}
\]

The issue is no longer a sign convention, nor does it reopen CP40.

No global STATUS.md or HANDOFF.md edit is made.
