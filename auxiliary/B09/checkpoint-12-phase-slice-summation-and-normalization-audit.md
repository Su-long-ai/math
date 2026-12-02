# B09 checkpoint 12 — phase slices aggregate for free; the remaining gap is endpoint-energy versus one-anchor class-square

**Status: PROVED summation audit / normalization correction. The scalar eighth remains OPEN.**

Checkpoint 11 recovers the original A01 first prime through the alternate pairing. The next question was whether summing all nonzero-level B09 phase slices \((\delta,S)\) creates an additional factor. It does not. The phase-slice aggregation is lossless by one more Cauchy–Schwarz. The unresolved step lies elsewhere: the tensor-Bessel output is a positive endpoint-energy norm, while checkpoint 11 controls a signed one-anchor class-square. These are not interchangeable.

## 1. Abstract slice lemma

Let a physical atom family be partitioned into slices
\[ \mathcal P=\bigsqcup_{\sigma\in\Sigma}\mathcal P_\sigma. \]
Suppose on every slice the B09 graph decomposition / monomial-unitary kernel gives
\[
|Z_\sigma|
\le
\left(\sum_{r\in\mathcal P_\sigma}|A_r|^2\right)^{1/2}
\left(\sum_{r\in\mathcal P_\sigma}|B_r|^2\right)^{1/2}.
\tag{1}
\]
Then
\[
\begin{aligned}
\left|\sum_\sigma Z_\sigma\right|
&\le\sum_\sigma\sqrt{E^A_\sigma E^B_\sigma}\\
&\le\left(\sum_\sigma E^A_\sigma\right)^{1/2}
     \left(\sum_\sigma E^B_\sigma\right)^{1/2}.
\end{aligned}
\tag{2}
\]

So the number of slices never appears.

If one physical atom occurs in at most \(L=O(1)\) slice representations rather than exactly one, then each endpoint energy grows by at most L and (2) loses only the same constant L.

## 2. Application to the B09 labels

For a fixed orientation of one generic physical transition, each of
\[
\delta,\quad g,\quad\rho,\quad
S=\Omega+\Omega^\times
\]
is a deterministic function of its four physical roots. The paired eight-root atom similarly determines both signs' data and the exact lift K. The A02 fixed-outer code has absolute fibre at most 8, and the graph-colouring used for the phase map has absolute fibre at most 24.

Therefore all of the following may be refined simultaneously and then summed back using (2), with only the already-existing bounded multiplicity:
- nonzero conic levels \(\delta,-\delta\);
- phase sums \(S_+,S_-\);
- B09 graph-colour classes;
- A02 fixed-outer code branches;
- the sign permutation \(K\leftrightarrow-K\).

In particular there is **no hidden factor p, p^2, number of S-values, or number of A02 code values** in passing from the local paired-Bessel lemma to the full generic physical atom family.

## 3. What the lossless resummation actually gives

After all slices are summed, the tensor Bessel output has the form
\[
\boxed{
|\mathcal Z|
\le
\left(\sum_{r\in\mathcal P}\frac{|A_r|^2}{N_{g(r)}N_{h(r)}}\right)^{1/2}
\left(\sum_{r\in\mathcal P}\frac{|B_r|^2}{N_{g(r)}N_{h(r)}}\right)^{1/2}
}
\tag{3}
\]
after splitting the original row factor symmetrically between the two endpoint energies. Equivalent unsplit conventions give the same conclusion.

The important point is that (3) is a **positive atomwise endpoint energy**.

Checkpoint 11 instead proves, after the alternate pairing, a one-anchor estimate of the schematic form
\[
\boxed{
\sum_p\left|\sum_{V\in\mathcal V_p(U)} b_{p,V}\right|^2
\le n^{1+o(1)}\sum_{p,V}|b_{p,V}|^2,
}
\tag{4}
\]
with the complementary pair-score fibre and bounded prime overlap inserted as needed. In the counting normalization used there this becomes the displayed \(n^{3+o(1)}\) bound.

Equation (4) is a **signed class-square**. It is not an upper bound for either positive endpoint energy in (3). Taking absolute values first and replacing (3) by (4) is therefore invalid.

This identifies the exact remaining operator question:

> Can the alternate-pairing one-anchor projection be applied **before** (or inside) the paired Bessel operator, so that the first-prime class-square survives the unitary phase decomposition, rather than trying to bound the positive Bessel endpoint energy afterwards?

## 4. Normalization convention: do not count n^-4 twice

Let the original root coefficients satisfy \(|u_x|\le1\). The A01 covariance expansion carries the explicit factor \(n^{-4}\). There are two equivalent conventions.

### Convention A — unnormalised roots
Keep u as written and keep the explicit outer \(n^{-4}\). An eight-root physical coefficient has modulus at most 1.

### Convention B — ell2-normalised roots
Put
\[ w_x=u_x/\sqrt n. \]
Then
\[ \sum_x|w_x|^2\le1 \]
and every eight-root product satisfies
\[
\boxed{
n^{-4}\prod_{j=1}^8 u_{x_j}^{\varepsilon_j}
=
\prod_{j=1}^8 w_{x_j}^{\varepsilon_j}.
}
\tag{5}
\]
Thus in the w-normalisation the outer n^-4 has already been absorbed. It must **not** be multiplied a second time after a bound stated for the normalised eight-root coefficient.

Accordingly, checkpoint 11's sentence combining \(\sum|w_x|^2=1\) with a later 'outer \(n^{-4}\)' must be read as two alternative bookkeeping conventions, not two simultaneous gains.

## 5. Consequence for checkpoint 11

Checkpoint 11's prime-transport theorem remains valid: the original p really is an A01 color in the alternate pairing, the anti-diagonal is exact, and p-dependent B09 coefficients are allowed.

What is **not** yet proved is that its direct-sum one-anchor inequality is the norm produced by the full paired-Bessel operator. The remaining gap is not phase-slice multiplicity; it is the order of the two operations:

1. project to the genuine A01 p-colour class in the alternate pairing;
2. apply the crossed B09 unitary/Bessel decomposition.

A closure must show these operations commute, intertwine, or admit a joint operator bound at the required row-normalised scale.

## 6. Next exact target

Write the generic endpoint-disjoint covariance as a bilinear form on pair vertices
\[
\mathcal B_p(U,V)=u_au_b\quad(U=(a,b)),
\]
with the A01 transition matrix carrying \(1/N_g\). Under the alternate matching, insert the p-colour projection on \((\widehat U_0,\widehat V_0)\) and \((\widehat U_1,\widehat V_1)\) **before expanding into B09 phase lines**.

Prove one of:
1. the B09 switching operator is a contraction on the Hilbert space already decomposed by those p-colour projections; or
2. the commutator between the p-colour projection and the B09 phase-line partial permutation has subpower Hilbert–Schmidt norm.

Either statement would legitimately combine checkpoint 11 with (2). Without such a joint operator estimate, the local n^3 class-square and the local no-loss Bessel theorem do not yet close the global covariance.

The zero-score, shared-root, repeated-root, and bounded-fibre endpoint-alias sectors remain on their separately paid bounds.