# A01 — dyadic row-size localization of supercritical weighted colored energy

Status: **PROVED reduction.**  Any fixed-power excess in the normalized same-color energy must come from a fixed-power sublinear score-row scale.

Fix the usable first-prime family on a fixed-ratio band.  For one prime \(p\), let
\[
N_{p,g}=|\mathcal R_{p,g}|
\]
be the physical chord count in score-residue row \(g\), and
\[
W_p(t)
=
\frac1{n^2}
\sum_g\frac{C_{p,g}(t)}{N_{p,g}}.
\]

Let \(D=M^{o(1)}\) be the exact nonzero cubic-difference multiplicity.

## 1. Dyadic decomposition

For a dyadic \(R\ge1\), define
\[
\mathcal G_{p,R}
=
\{g:R\le N_{p,g}<2R\},
\]
and
\[
W_{p,R}(t)
=
\frac1{n^2}
\sum_{g\in\mathcal G_{p,R}}
\frac{C_{p,g}(t)}{N_{p,g}}.
\tag{1}
\]
There are only
\[
L=O(\log n)
\]
nonempty row scales because \(N_{p,g}\le n^{1+o(1)}\).

For nonzero \(t\), exact score multiplicity gives
\[
C_{p,g}(t)\le D N_{p,g}.
\]
Hence
\[
\boxed{
W_{p,R}(t)
\le
\frac{D}{n^2}|\mathcal G_{p,R}|
\le
\frac{D}{R}.
}
\tag{2}
\]

## 2. The \(L^1\) mass of one row scale

For one row,
\[
\sum_t C_{p,g}(t)\le N_{p,g}^2.
\]
Therefore
\[
\sum_tW_{p,R}(t)
\le
\frac1{n^2}
\sum_{g\in\mathcal G_{p,R}}N_{p,g}
=: \mu_{p,R}.
\tag{3}
\]
The row scales partition the physical chord set, so
\[
\sum_R\mu_{p,R}\le1+o(1).
\tag{4}
\]

Summing over the
\[
N_{\mathcal P}=n^{2-o(1)}
\]
usable first primes,
\[
\boxed{
\sum_p\sum_R\mu_{p,R}
\le
n^{2+o(1)}.
}
\tag{5}
\]

## 3. Energy upper on one dyadic scale

From (2)--(3),
\[
\sum_tW_{p,R}(t)^2
\le
\|W_{p,R}\|_\infty
\|W_{p,R}\|_1
\le
\frac{D}{R}\mu_{p,R}.
\]
Hence
\[
\boxed{
\mathcal E_R
:=
\sum_p\sum_tW_{p,R}(t)^2
\le
\frac{D\,n^{2+o(1)}}{R}.
}
\tag{6}
\]

This uses only the genuine reciprocal row normalization and exact binary-score multiplicity.

## 4. Supercritical energy forces a sublinear row scale

By Cauchy over the \(L=O(\log n)\) dyadic pieces,
\[
\sum_{p,t}W_p(t)^2
\le
L\sum_R\mathcal E_R.
\tag{7}
\]
If the fixed-ratio heavy inverse forces
\[
\sum_{p,t}W_p(t)^2
\ge
n^{1+\delta/2-o(1)},
\tag{8}
\]
then for some dyadic \(R\),
\[
\mathcal E_R
\ge
n^{1+\delta/2-o(1)}.
\tag{9}
\]
Combining (6) and (9),
\[
R
\le
D\,n^{1-\delta/2+o(1)}.
\]
Since \(D=n^{o(1)}\),
\[
\boxed{
R\le n^{1-\delta/2+o(1)}.
}
\tag{10}
\]

Thus every fixed-power counterexample has a genuinely sublinear score-row scale carrying a fixed-power part of the weighted same-color energy.

This is stronger than merely deleting the near-linear rows at the target \(n^{-1}\) scale.

## 5. Mass forced on the selected scale

Equation (6) also gives
\[
\sum_p\mu_{p,R}
\ge
\frac{R}{D}\mathcal E_R.
\]
For the scale selected in (9),
\[
\boxed{
\sum_p\mu_{p,R}
\ge
R\,n^{1+\delta/2-o(1)}.
}
\tag{11}
\]

Since every \(\mu_{p,R}\le1\), the number of primes actually contributing at this scale is at least the right side of (11), capped by \(n^{2+o(1)}\).

So the residual cannot be a negligible collection of exceptional primes unless \(R\) is correspondingly tiny.

## 6. Structural interpretation

A live score row now has size
\[
N_{p,g}\asymp R
\le
n^{1-\delta/2+o(1)}.
\]
The row is a physical subset of one smooth first-prime secant cubic
\[
P(x)-P(y)\equiv g\pmod p.
\]

Thus the final cross-row theorem may assume a fixed-power sparse sampling of every relevant finite-field score cubic.

This removes the large-row / AP-like endpoint from the residual.  In particular, any countermodel whose active first-prime rows have size \(n^{1-o(1)}\) cannot support the supercritical normalized energy forced by the fixed-ratio inverse.

## 7. Next

Work at the selected row scale \(R\).

The exact target is now to beat the generic bound
\[
\mathcal E_R\ll Dn^2/R
\]
by the additional factor
\[
n^{\delta/2-o(1)}
\]
on the same physical cubic-difference input.

Possible inputs that are now quantitatively relevant:

- the rows are sparse subsets (\(R\le n^{1-\delta/2+o(1)}\)) of smooth score cubics;
- the determinant-zero and exceptional secant directions are already deleted;
- fixed \((t,j,j')\) and fixed \((t,\Omega)\) fibres are subpower;
- the phase-aligned rich-fan transfer is available if a graph extraction is more efficient than direct row analysis.
