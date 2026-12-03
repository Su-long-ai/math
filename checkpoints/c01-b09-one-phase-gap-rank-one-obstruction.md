# C01 checkpoint — one B09 cofactor phase has an exact rank-one gap-scale obstruction

**Status: PROVED complete-field spectrum / no-go. Scalar eighth remains OPEN.**

For an A04-switched B09 transition built from two original score rows
\(g,h\), let the selected original chord gaps be
\[
j,\qquad k.
\]
The crossed residue is
\[
\delta=g-h.
\]

B09's first cofactor phase is
\[
\lambda_+
=
\alpha\left(1-\frac{\delta}{g}\right)-\alpha^{-1},
\qquad
\alpha=\frac jk.
\]

Therefore
\[
\boxed{
\lambda_+
=
\frac{h j^2-g k^2}{g j k}.
}
\tag{1}
\]

For a nonprincipal multiplicative character, the denominator is a
separable source/target unit. The nonseparable kernel is
\[
\boxed{
K((g,j),(h,k))
=
\chi(hj^2-gk^2).
}
\tag{2}
\]

At first sight (2) is a two-dimensional determinant-character kernel and
might appear to give a full cross-row large sieve.

It does not.

The complete operator has an exact rank-one gap-scale factor and norm
\[
\boxed{
\|K\|=(p-1)\sqrt p
}
\tag{3}
\]
up to the harmless deletion of zero coordinates.

Thus one B09 cofactor phase alone misses the desired scale by one full
factor
\[
\sqrt p=n^{1-o(1)}.
\]

The missing second phase \(\mu\), or an equivalent physical coordinate,
is genuinely necessary.

## 1. Exact derivation of the crossed phase

B09's nonzero-level phase formula is
\[
\lambda
=
\alpha(1-\delta/g)-\alpha^{-1}.
\]
For the A04 covariance switch,
\[
\delta=g-h.
\]
Hence
\[
1-\frac{\delta}{g}
=
\frac hg,
\]
so
\[
\lambda_+
=
\frac{hj}{gk}-\frac kj
=
\frac{hj^2-gk^2}{gjk}.
\]

This is an exact finite-field identity on the p-unit chart.

## 2. Normalize the row-gap ratio

Define
\[
\boxed{
r=\frac{g}{j^2},
\qquad
s=\frac{h}{k^2}.
}
\tag{4}
\]

Then
\[
hj^2-gk^2
=
j^2k^2(s-r).
\tag{5}
\]

Therefore
\[
\boxed{
K((g,j),(h,k))
=
\chi(j^2)\chi(k^2)\chi(s-r).
}
\tag{6}
\]

The change of variables
\[
(g,j)\longleftrightarrow(r,j),
\qquad
g=rj^2,
\]
is a bijection on
\[
(\mathbf F_p^\times)^2.
\]

After diagonal unitary conjugation by the factors
\[
\chi(j^2),
\]
the operator becomes
\[
\boxed{
(\mathcal Kf)(r,j)
=
\sum_{s,k}
\chi(s-r)f(s,k).
}
\tag{7}
\]

So
\[
\mathcal K
=
\mathcal P_\chi\otimes J,
\]
where

- \(\mathcal P_\chi\) is additive convolution by
  \[
  x\mapsto\chi(x)
  \]
  on the normalized ratio coordinate;
- \(J\) is the all-ones operator on the gap-scale coordinate.

## 3. Exact complete norm

For nonprincipal \(\chi\), additive Fourier diagonalization gives
\[
\boxed{
\|\mathcal P_\chi\|=\sqrt p
}
\tag{8}
\]
on the complete field, up to the standard zero-frequency convention.

The all-ones matrix on
\[
\mathbf F_p^\times
\]
has norm
\[
\boxed{p-1.}
\tag{9}
\]

Therefore
\[
\boxed{
\|\mathcal K\|
=
(p-1)\sqrt p.
}
\tag{10}
\]

Any restriction deleting a bounded number of zero rows/columns changes only
the absolute constant.

At the first-prime critical scale
\[
p=n^{2-o(1)},
\]
the gap-scale coherent factor is
\[
\sqrt p=n^{1-o(1)}
\]
larger than the desired orthogonality scale after the usual normalizations.

## 4. The exact coherent invariant

The obstruction is not generic bad conditioning. It is the explicit
normalized row-gap ratio
\[
\boxed{
r=\frac{g}{j^2}.
}
\tag{11}
\]

The first B09 phase sees only the difference
\[
s-r
\]
and is completely blind to the absolute gap scales once \(r,s\) are fixed.

Thus a family with many physical gaps on one fixed \(r\)-fibre is a true
rank-one direction for the complete \(\lambda_+\) operator.

This is the finite-field analogue of the repeated warning that one
cofactor phase cannot by itself remove the final row coherence.

## 5. Physical meaning

Since
\[
g=P(x)-P(y)
=
j\,P[x,y],
\]
\[
r
=
\frac{P[x,y]}{j}.
\tag{12}
\]

For the depressed cubic,
\[
P[x,y]
=
\frac{3(x+y)^2+j^2}{4}+\kappa,
\]
so fixing \(r\) gives a genuine quadratic correspondence between the chord
sum and gap.

It can carry a linear physical family; no subpower fixed-\(r\) theorem is
available or expected without another coordinate.

Therefore the rank-one factor in (7) is physically relevant, not merely a
complete-field artifact.

## 6. Why the paired B09 phase remains the correct target

B09 does not use \(\lambda\) alone. On the same four-root transition it
also retains the switched phase
\[
\mu
=
\beta(1+\delta/\rho)-\beta^{-1},
\]
where \(\beta\) is the crossed gap ratio.

The paired phase satisfies the exact affine-line relation
\[
g\lambda+\rho\mu=S,
\]
and the \((\lambda,\mu)\) map is a partial monomial unitary after the
bounded physical graph decomposition.

Equation (10) shows that discarding \(\mu\) before the global row/gap
aggregation loses exactly the scale one is trying to save.

So a closing cross-row theorem must preserve the **paired**
\[
(\lambda,\mu)
\]
geometry, or an equivalent second physical coordinate, until after the
gap-scale coherent fibre has been charged.

## 7. Relation to existing A01 tools

The fixed-gap cofactor orthogonality and endpoint quadratic-chirp frames
remain valid. They control different complete kernels.

This checkpoint concerns the specific A04-switched B09 phase after the
original row colors and physical chord gaps are retained simultaneously.

It explains why applying a one-phase large sieve to
\[
\chi(\lambda_+)
\]
cannot replace B09's paired-Bessel architecture.

## 8. Successor

Derive the second switched phase \(\mu_+\) in a coordinate system that
retains
\[
r=\frac{g}{j^2}.
\]

The next falsifiable question is:

> for fixed normalized first-phase ratio \(r\), does the second B09 phase
> have bounded/subpower fibres in the gap-scale variable \(j\), or does it
> produce another explicit rank-one invariant?

If it has bounded fibres, the paired \((\lambda,\mu)\) operator removes the
factor \(p-1\) in (10). If it has another coherent invariant, identify it
exactly and feed it to B03/A02 rather than hiding it in a generic Bessel
norm.

No global STATUS.md or HANDOFF.md edit is made.
