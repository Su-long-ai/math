# A02 checkpoint — full three-code Fourier--Mellin bridge

## CLAIM — PROVED

Absorb A01's modular three-code

\[
(C,A,B)
\]

with fibre at most \(36\), where for two records

\[
\Delta_{\rm sw}=\Delta C,
\qquad
W_\square=-\Delta A\,\Delta B.
\]

For a fixed nonzero modular pair
\((\tau,c)=(\Delta C,W_\square)\), the target set from each base code point is
one translated hyperbola in the plane \(C+\tau\).  Two such curves meet in at
most two points, so a family of \(m\) records satisfies

\[
N_{\tau,c}\ll m^{3/2}.
\]

For complex normalized weights with point cap \(K\) and total absolute mass
\(M_1\),

\[
\sum_{\tau,c\ne0}|\mathcal N_{\tau,c}|^2
\le
\sqrt{3K}\,M_1^{7/2}.
\]

Taking additive Fourier transform in \(\tau\) and Mellin transform in \(c\)
diagonalizes A01's full transform:

\[
\mathcal M_{\lambda,\chi}
=
\frac{G(\chi)^2}{p^2}
\sum_{rs\ne0}
|\widehat F(\lambda,r,s)|^2\overline{\chi(rs)}.
\]

Thus, with

\[
E_{\lambda,\kappa}
=
\sum_{rs=\kappa}|\widehat F(\lambda,r,s)|^2,
\]

\[
\boxed{
\sum_{\lambda,\kappa}
|E_{\lambda,\kappa}-\overline E_\lambda|^2
\le
p^3\sqrt{3K}\,M_1^{7/2}.
}
\]

For the genuine row-normalized atoms,
\(K\le36n^{-2}\) and \(M_1\le1\), so

\[
\sum_{\tau,c\ne0}|\mathcal N_{\tau,c}|^2
\ll n^{-1},
\]

\[
\sum_{\lambda,\kappa}
|E_{\lambda,\kappa}-\overline E_\lambda|^2
\ll p^3/n
=
n^{5+o(1)}
\]

at \(p=n^{2-o(1)}\).

## IMPACT

The score-Fourier slice and dual-hyperbola obstruction are now controlled by
one exact physical energy.  Pure incidence/constant-fibre geometry yields one
factor \(n^{-1}\).

The remaining signed gap is exactly one additional factor \(n^{-1}\):

\[
\sum_{\tau,c\ne0}|\mathcal N_{\tau,c}|^2
\stackrel{?}{\ll}
n^{-2+o(1)}.
\]

This matches A01's independent static row-kernel obstruction.  Another
positive marker or local algebraic code cannot supply the missing factor.

## FILE

- \`notes/a02-three-code-fourier-mellin-bridge.md\`

## NEXT

Insert A01's cofactor-chirp orthogonality inside the physical
\((\Delta C,W_\square)\) energy **before absolute values**.  Target an extra
square-root cancellation from each side, yielding the missing full \(n^{-1}\).
If the row phases align and prevent it, extract the resulting shared-root
rectangle obstruction and hand it to A04/A09.
