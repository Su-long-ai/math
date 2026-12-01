# A01 checkpoint — near-diagonal pair-gap collision budget

**CLAIM — PROVED; main eighth moment remains OPEN.**

Retaining both actual pair gaps
\[
j=x-y,\qquad j'=z-w
\]
gives the exact factorization
\[
\mathcal R(\alpha,\beta,\gamma)
=
|F(\alpha,\beta)|^2|F(\alpha,-\gamma)|^2.
\]
For each fixed \(\alpha\),
\[
\left(\int|F|^4d\beta\right)^2
\le
\left(\int|F|^2d\beta\right)
\left(\int|F|^6d\beta\right)
=
n\int|F|^6d\beta.
\]
Using the existing two-phase sixth moment,
\[
\boxed{
\sum_{t,j,j'}m_{t,j,j'}^2
\ll M^\eta n^4.
}
\]

Hence all cells with multiplicity at least \(n^\varepsilon\) contain only \(o(n^4)\) marked records.  After negligible trimming, every surviving \((t,j,j')\) cell has subpower multiplicity, and the retained prime-marked family occupies \(n^{4-o(1)}\) distinct gap-pair cells.

On every retained heavy level,
\[
\#\{(j,j')\}
\ge n^{1+\delta/2-o(1)}.
\]

**IMPACT.** Together with the preceding determinant-zero elimination, the fixed-ratio residual is now an essentially simple \(n^{4-o(1)}\)-point Type-II family: nonzero slope determinant, broad in both linear gap combinations, and almost injective already in the integer labels \((t,j,j')\).

**NEXT.** Use the row normalization from the first-prime conditional walk before absolute values.  The remaining issue is not local multiplicity but possible coherent alignment when the nearly-injective gap-pair labels are summed back into the scalar frequency.
