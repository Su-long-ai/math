# A09 — arbitrary-set determinant saving starts at \(3\times3\); \(2\times2\) box counts are intrinsically too large

Status: **REJECTED external determinant-matrix candidates with exact dimension/scale audit.**

Two recent determinant papers look superficially close to A02's primitive
matrix endpoint:

1. Shkredov--Shparlinski, *On the determinants of matrices with elements
   from arbitrary sets* (Mathematika 2025);
2. Dhanda--Haynes--Prasala, *Counting \(2\times2\) matrices with fixed
   determinant and bounded coefficients* (2026).

Neither reduces the live residual.

## 1. Shkredov--Shparlinski does not contain a \(2\times2\) power-saving theorem

Their Theorem 1.1 is explicit.

For an arbitrary real set \(\mathcal X\), the power-saving statements are

- \(3\times3\):
  \[
  D_3^\ast(\mathcal X)
  \ll
  X^{59/8-\eta};
  \]
- \(n\times n\), \(n\ge4\):
  \[
  D_n^\ast(\mathcal X)
  \ll
  X^{n^2-13/8-\eta}.
  \]

There is no \(n=2\) clause.

The paper introduces the theorem by recalling that for \(n=2,d=0\) the
trivial arbitrary-set bound is sharp.  Their proof is organized separately
for \(n=3\) and \(n\ge4\), using higher-dimensional incidence structure.

A02's live primitive determinant is exactly
\[
\det
\begin{pmatrix}
s_0&r_0\\
b_0&a_0
\end{pmatrix}
=
s_0a_0-r_0b_0
=
\frac{\tau}{gh}\ne0.
\]
Hence the Shkredov--Shparlinski theorem is dimensionally inapplicable.

Embedding this \(2\times2\) matrix into a \(3\times3\) matrix by adjoining
artificial entries cannot help: it introduces independent degrees of freedom
not present in the physical pair-sum classes and any resulting count would
need to be divided by exactly those artificial multiplicities.

## 2. The 2026 \(2\times2\) theorem confirms the ambient scale is much too large

Dhanda--Haynes--Prasala treat the complete integer box
\[
|a|,|b|,|q|,|r|\le X,
\qquad
ar-bq=d\ne0.
\]

The prior uniform asymptotic of Afifurrahman, quoted in their paper, is
\[
\boxed{
S_{2,\|\cdot\|_\infty}(d,X)
=
\frac{96}{\pi^2}\sigma_{-1}(d)X^2
+
O\!\left(
X^{o(1)}\max\{X^{5/3},|d|\}
\right).
}
\tag{1}
\]

Their sharp critical examples show that when
\[
d=p,\qquad X=\sqrt p,
\]
one still has
\[
\boxed{
S_{2,\|\cdot\|_\infty}(p,\sqrt p)
=
4\left(\frac{12}{\pi^2}-1\right)p
+
O(\sqrt p\log p).
}
\tag{2}
\]

So at determinant-size square-root height the complete \(2\times2\)
determinant equation naturally has \(\asymp X^2\) solutions.

This is the opposite of what A02 needs.  The live target is to show that the
**physical** cubic pair-sum architecture cannot support more than
\[
n^{1+o(1)}
\]
distinct pair-sum/active-row classes, with
\[
M\asymp p\asymp n^2.
\]
A generic integer-box determinant theorem leaves a quadratic-size reservoir
and therefore cannot supply the missing physical power.

## 3. Why the nonzero determinant does not rescue the arbitrary-set route

The obstruction \(n=2,d=0\) in Shkredov--Shparlinski is not the only reason
their result cannot be used.  Even for nonzero determinant, the 2026
critical-box asymptotic (2) shows that \(2\times2\) determinant geometry
itself admits order-\(X^2\) families.

Thus any theorem closing A02 must use more than

- a fixed nonzero determinant;
- primitive entries;
- a large prime dividing the determinant;
- or a generic box-height restriction.

The essential extra information is exactly what A02 has already isolated:

1. \((s,r)\) are physical pair sums;
2. \((a,b)\) are their cubic quadratic cofactors;
3. fixed \((\tau,s,r)\) has only divisor-sized physical completion fibre;
4. the first prime divides the reduced determinant while none of its four
   primitive entries is divisible by \(p\).

These constraints are absent from the generic matrix-counting problem.

## 4. Consequence for the next search

Reject the following direct routes:

- arbitrary-set \(n\times n\) determinant theorems transplanted to \(n=2\);
- complete \(2\times2\) integer-box determinant asymptotics;
- artificial \(3\times3\) embeddings.

The next theorem must count **physically generated determinant incidences**,
not matrices with four independent entries.

Two promising exact reformulations remain:

- a point-line / point-plane incidence for the physical maps
  \[
  (x,w)\mapsto (s,a),
  \qquad
  (y,z)\mapsto(r,b),
  \]
  under
  \[
  sa-rb=\tau;
  \]
- a projective-slope collision theorem for the reduced pairs
  \[
  s_0/r_0\equiv b_0/a_0\pmod p
  \]
  retaining the exact nonzero determinant over \(\mathbb Z\).

## NEXT

Audit finite-field/real incidence theorems for the bilinear equation
\[
sa-rb=\tau
\]
when \((s,a)\) and \((r,b)\) lie on the **same cubic two-root physical image**
rather than Cartesian products of arbitrary sets.
