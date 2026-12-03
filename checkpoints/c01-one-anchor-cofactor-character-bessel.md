# C01 checkpoint — one-anchor cofactor-character Bessel directly controls forward slice replication

**Status: PROVED arbitrary-support Hilbert-valued forward Bessel theorem. Scalar-eighth integration remains OPEN.**

C05's exact remaining operator problem is the forward copy map:
one fixed physical source vertex may participate in many different target
rows / paired B09 slices even though every reverse paired-code fibre is
constant.

This checkpoint proves that after the **genuine nonprincipal B09/A03
character is retained**, one entire side of that forward replication is
automatically Bessel at scale
\[
n^{-1+o(1)}.
\]

No paired-code degree, fixed affine offset, voltage projector, or extra
Fourier coordinate is needed.

## 1. Physical normalized-row coordinate

For every live conditional state \(q\), let
\[
r(q)=\frac{g(q)}{j(q)^2}\in\mathbf F_p
\]
be the genuine normalized original-row coordinate.

Use the actual state mass
\[
b_q=\frac{1}{n^2N_{g(q)}}
\]
times any deterministic retained physical support factor.

C05/C01 prove the uniform fixed-\(r\) mass cap
\[
\boxed{
\alpha
:=
\sup_{\rho\in\mathbf F_p}
\sum_{q:r(q)=\rho}b_q
\le
n^{-1+o(1)}.
}
\tag{1}
\]

The same bound survives arbitrary physical deletions and dyadic row
restriction.

## 2. Genuine edge character

For a live A04/B09 crossed edge \(q\to s\), the first cofactor phase is
\[
\lambda(q,s)
=
\frac{j(s)}{j(q)}
\frac{r(s)-r(q)}{r(q)}.
\tag{2}
\]

For a multiplicative character \(\chi\),
all factors depending on only one endpoint are diagonal unit phases.
Therefore, for every Hilbert-valued estimate, the edge character is
unitarily equivalent to
\[
\boxed{
\chi(r(s)-r(q)).
}
\tag{3}
\]

We work only on the retained nonzero-phase branch
\[
r(s)\ne r(q).
\]

## 3. One fixed source: exact character Bessel

Fix one source state \(q\).

Let \(E_q\) be **any** set of live target states incident to \(q\).
For each \(s\in E_q\), let
\[
h_{q,s}\in\mathcal H
\]
be an arbitrary Hilbert vector.  It may contain:

- target-row / crossed-residue labels;
- affine-offset data;
- A02/B03 codes;
- exact lifts;
- B09 phase-slice decorations;
- physical root coefficients.

Define
\[
F_q(\chi)
=
\sum_{s\in E_q}
b_s\,
\chi(r(s)-r(q))\,
h_{q,s}.
\tag{4}
\]

Then
\[
\boxed{
\frac1{p-1}\sum_{\chi}
\|F_q(\chi)\|_{\mathcal H}^2
\le
\alpha
\sum_{s\in E_q}
b_s\|h_{q,s}\|_{\mathcal H}^2.
}
\tag{5}
\]

### Proof

Character orthogonality gives
\[
\frac1{p-1}\sum_\chi
\|F_q(\chi)\|^2
=
\sum_{d\ne0}
\left\|
\sum_{\substack{s\in E_q\\
r(s)-r(q)=d}}
b_s h_{q,s}
\right\|^2.
\tag{6}
\]

For one \(d\), Cauchy with measure \(b_s\) gives
\[
\left\|
\sum_{r(s)=r(q)+d}b_sh_{q,s}
\right\|^2
\le
\left(
\sum_{r(s)=r(q)+d}b_s
\right)
\left(
\sum_{r(s)=r(q)+d}
b_s\|h_{q,s}\|^2
\right).
\tag{7}
\]

The first factor is at most \(\alpha\) by (1).  Sum \(d\).
This proves (5).

No bound on \(|E_q|\) is used.

## 4. Nonprincipal characters

All terms in the character average are nonnegative.  Therefore
\[
\boxed{
\frac1{p-2}
\sum_{\chi\ne\mathbf1}
\|F_q(\chi)\|^2
\le
\frac{p-1}{p-2}\,
\alpha
\sum_{s\in E_q}
b_s\|h_{q,s}\|^2.
}
\tag{8}
\]

At the live prime scale this is
\[
\boxed{
\mathbb E_{\chi\ne1}
\|F_q(\chi)\|^2
\le
n^{-1+o(1)}
\sum_s b_s\|h_{q,s}\|^2.
}
\tag{9}
\]

Thus the gain is available on exactly the nonprincipal block left after
A01's principal-character cancellation.

## 5. Sum all source vertices: forward-copy theorem

Now allow an arbitrary source family \(Q\), with source masses \(b_q\).

For each \(q\), allow a different physical support \(E_q\) and different
Hilbert decorations \(h_{q,s}\).

Summing (8) with weight \(b_q\) yields
\[
\boxed{
\mathbb E_{\chi\ne1}
\sum_q b_q
\left\|
\sum_{s\in E_q}
b_s\chi(r(s)-r(q))h_{q,s}
\right\|^2
\le
n^{-1+o(1)}
\sum_{q,s:\,s\in E_q}
b_qb_s\|h_{q,s}\|^2.
}
\tag{10}
\]

This is a genuine **forward-replication** estimate.

A source state may have polynomially many target rows, paired codes,
affine offsets, or phase slices.  They are not copied into orthogonal
coordinates first.  The real character acts on the coherent sum, and the
fixed-\(r\) physical mass cap pays the whole family.

## 6. Relation to C05's copy-map no-go

C05's abstract star countermodel has one source \(q_0\) connected to
\(N\) different one-edge slices.  Reverse fibre is one, but the unphased
operator norm is \(\sqrt N\).

Equation (10) shows exactly what extra physical structure defeats that
countermodel on the live nonprincipal branch:

if the \(N\) targets spread over normalized-row values \(r(s)\), character
orthogonality square-sums them;

if many targets reuse one \(r\)-value, their **total genuine mass**, not
their cardinality, is at most \(n^{-1+o(1)}\).

Thus the correct replacement for a forward paired-code degree theorem is
the weighted character Bessel estimate (10).

## 7. Important limitation: only one character gain

The character in (10) is the same native A03/B09 character already present
in the nonprincipal product block.

It is **not** a second independent randomization.

Therefore one may use (10) once in the global factorization.  A symmetric
second application on the opposite shore cannot be multiplied as an
independent \(n^{-1}\) gain without a new proof.

This is consistent with the earlier identity
\[
W_\square=-\Delta A\,\Delta B
\]
and with A01's exact principal/nonprincipal character decomposition.

## 8. Exact integration target

To close the cross-row affine-offset synthesis, it is now enough to write
the nonprincipal A01/B09 block in the form
\[
\sum_q b_q
\left\|
\sum_s
b_s\chi(r(s)-r(q))
h_{q,s}
\right\|^2
\tag{11}
\]
with all remaining physical operations contained as contractions /
Hilbert decorations \(h_{q,s}\).

If this factorization is exact before any absolute value, (10) supplies a
full factor
\[
n^{-1+o(1)}
\]
against arbitrary forward row/slice replication.

The remaining audit is purely operator ordering:
verify that the crossed B09 partial-unitary/A02 code and the second shore
can indeed remain inside \(h_{q,s}\) without applying a non-isometric
synthesis before (10).

No global STATUS.md or HANDOFF edit is made.
