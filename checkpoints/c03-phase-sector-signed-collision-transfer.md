# C03 checkpoint 12 — phase-sector reduction of signed same-(p,t) collision energy

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED signed-to-positive cell-energy transfer with constant loss. Scalar eighth remains OPEN.

A01's rich-fan notes isolate an open bridge:

> transfer the genuine same-\((p,t)\) collision energy to a rich shared-root structure **before taking absolute values**.

Checkpoint 11 removes coefficient-amplitude ambiguity. This checkpoint removes the purely complex-phase part of that bridge.

For any physical cell decomposition, a fixed constant number of phase sectors suffices to pass from the signed \(\ell^2\) cell energy to a positive cell-mass square with only an absolute constant loss.

Therefore the remaining transfer problem is combinatorial/geometric:

\[
\boxed{
\text{positive same-cell square}
\longrightarrow
\text{rich shared-root / multi-edge structure}.
}
\]

It is no longer necessary to preserve arbitrary complex phases through that extraction.

## 1. Abstract cell energy

Let \(\mathcal C\) be any set of cells; in the live application
\[
c=(p,t).
\]

Let the physical atoms in cell \(c\) have coefficients
\[
z_r=\lambda_r\zeta_r,
\qquad
\lambda_r\ge0,
\qquad
|\zeta_r|=1.
\]

Define the signed cell sum
\[
S_c=\sum_{r\in c}z_r
\]
and collision energy
\[
\boxed{
\mathfrak E_{\rm sgn}
=
\sum_{c\in\mathcal C}|S_c|^2.
}
\tag{1}
\]

All row weights and physical multiplicities are already included in \(\lambda_r\).

## 2. Partition the unit circle into a constant number of sectors

Choose an integer
\[
Q\ge8
\]
and partition the unit circle into \(Q\) half-open arcs
\[
I_0,\dots,I_{Q-1}
\]
of angular width
\[
2\pi/Q\le\pi/4.
\]

Let
\[
z_r^{(j)}
=
z_r\,1_{\{\zeta_r\in I_j\}},
\]
and
\[
S_{c,j}
=
\sum_{r\in c}z_r^{(j)}.
\]

Then
\[
S_c=\sum_{j=0}^{Q-1}S_{c,j}.
\]

Taking the \(\ell^2(\mathcal C)\) norm and using Minkowski,
\[
\left(\sum_c|S_c|^2\right)^{1/2}
\le
\sum_j
\left(\sum_c|S_{c,j}|^2\right)^{1/2}.
\]

Hence some fixed sector \(j_*\), independent of the cell, satisfies
\[
\boxed{
\sum_c|S_{c,j_*}|^2
\ge
Q^{-2}\mathfrak E_{\rm sgn}.
}
\tag{2}
\]

Thus a **single global phase sector** retains a constant fraction of the signed collision norm.

## 3. Inside one narrow sector, complex sum and positive mass are comparable

Let \(\eta_{j_*}\) be the unit complex number pointing to the centre of the selected arc.

For every retained atom,
\[
\Re(\overline{\eta_{j_*}}\zeta_r)
\ge
\cos(\pi/Q).
\]

Define the positive selected cell mass
\[
m_c
=
\sum_{\substack{r\in c\\\zeta_r\in I_{j_*}}}
\lambda_r.
\]

Then
\[
\begin{aligned}
|S_{c,j_*}|
&\ge
\Re\bigl(
\overline{\eta_{j_*}}S_{c,j_*}
\bigr)\\
&\ge
\cos(\pi/Q)\,m_c.
\end{aligned}
\tag{3}
\]

Also trivially
\[
|S_{c,j_*}|\le m_c.
\tag{4}
\]

Therefore
\[
\boxed{
\cos^2(\pi/Q)
\sum_c m_c^2
\le
\sum_c|S_{c,j_*}|^2
\le
\sum_c m_c^2.
}
\tag{5}
\]

Combining (2) and the right inequality in (5),
\[
\boxed{
\sum_c m_c^2
\ge
Q^{-2}\mathfrak E_{\rm sgn}.
}
\tag{6}
\]

Thus the selected positive same-cell square retains a constant fraction of the original signed collision energy.

For \(Q=8\), the loss is an absolute constant.

## 4. The genuine prime and exact carry are untouched

The sector selection depends only on the coefficient phase \(\zeta_r\).

It does not alter:
- the actual first prime \(p\);
- the exact nonzero carry \(t\);
- the original score row \(g\);
- any B03/A02/B09 physical label;
- endpoint-disjointness;
- the original reciprocal row weight.

Hence (6) is a transfer **inside the same \((p,t)\) cells**.

No fake prime or surrogate frequency is introduced.

## 5. Fourier phase from the exact carry causes no difficulty

If a physical atom enters a Fourier polynomial with an extra factor
\[
e(\alpha t),
\]
then that factor is constant on one exact-\(t\) cell.

It multiplies \(S_c\) and every \(S_{c,j}\) by the same unit complex number, so all norms in (1)--(6) are unchanged.

Therefore the phase-sector argument may be performed on the root/physical coefficient phase before or after the common exact-carry Fourier factor.

## 6. Unit-torus reduction makes the positive mass genuine

By checkpoint 11, for the worst coefficient problem we may assume
\[
|u_x|=1
\]
for every physical root.

Then \(\lambda_r\) may be taken to be the **actual modulus** of the physical conditional atom coefficient, including the genuine row normalization.

So the selected \(m_c\) in (6) is not an artificial envelope. It is the positive mass of an actual subset of physical atoms.

## 7. What this closes

The phrase

> “the signed same-\((p,t)\) collision energy may cancel before the positive rich-fan extraction”

is no longer a separate obstruction.

If the signed collision norm is large, one fixed phase sector has:
- comparable signed cell norm;
- comparable positive mass inside each selected cell;
- positive cell-square at least a constant fraction of the original signed energy.

Thus the next extraction may work with nonnegative atom weights while preserving the same true \((p,t)\) labels.

## 8. What remains open

A01's existing weighted rich-fan theorem starts from large **total positive edge mass** and extracts rich shared-root fans.

The present checkpoint gives large **positive same-cell square**
\[
\sum_{p,t}m_{p,t}^2.
\tag{7}
\]

It is still necessary to transfer a power-scale portion of (7), not merely
\[
\sum_{p,t}m_{p,t},
\]
into a shared-root/multi-edge object where the first-prime large-sieve gain is applicable.

A cell can be heavy while being matching-like at one incidence level, so this is a genuine combinatorial problem.

## 9. Exact updated bridge

The open bridge can now be stated without complex coefficients:

> Given the genuine nonnegative atom weights in one fixed phase sector, with large
> \[
> \sum_{p,t}m_{p,t}^2,
> \]
> extract either
> 1. a weighted rich shared-root fan that retains a power-scale portion of the same-cell square, or
> 2. a superlinear same-cell matching/cycle obstruction already covered by the A05/B03/B01 multi-edge alternatives.

Once case 1 is available, A01's proved rich-fan first-prime large sieve supplies the missing factor \(n\). Case 2 is already the live structural residual architecture.

## 10. Verdict

**PROVED**
- worst-case coefficients may be unit-modulus;
- one global constant phase sector retains constant signed \(\ell^2\) collision energy;
- inside that sector signed cell sums and positive cell masses are comparable;
- genuine \((p,t)\) provenance and row weights survive exactly.

**REMAINING**
- positive collision-energy-to-fan/multi-edge transfer.

This is a smaller bridge than the previous “signed transfer” formulation.