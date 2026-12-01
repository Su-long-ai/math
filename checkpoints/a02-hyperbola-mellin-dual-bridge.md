# A02 checkpoint — physical/dual hyperbola Mellin bridge

## CLAIM — PROVED

For any complex weight
\(f:\mathbf F_p^2\to\mathbf C\) whose absolute coordinate buckets are at most
\(L\), let

\[
N_c(f)
=
\sum_{(\Delta A)(\Delta B)=c}
f(z)\overline{f(z')},
\qquad c\ne0.
\]

The A02 weighted incidence theorem gives

\[
|N_c(f)|\le\sqrt{3L}\,\|f\|_1^{3/2},
\]

and therefore

\[
\sum_{c\ne0}|N_c(f)|^2
\le
\sqrt{3L}\,\|f\|_1^{7/2}.
\]

For the additive Fourier transform \(\widehat f(r,s)\), define dual-hyperbola
mass

\[
E_\kappa
=
\sum_{rs=\kappa}|\widehat f(r,s)|^2.
\]

Mellin transform in the physical product \(c\) gives exactly

\[
\sum_{c\ne0}\chi(c)N_c(f)
=
\frac{G(\chi)^2}{p^2}
\sum_{\kappa\ne0}
E_\kappa\overline{\chi(\kappa)}
\]

for every nontrivial multiplicative character \(\chi\).

Hence

\[
\boxed{
\sum_{\kappa\ne0}|E_\kappa-\overline E|^2
\le
p^2\sqrt{3L}\,\|f\|_1^{7/2}.
}
\]

For the genuine first-prime conditional atoms, A02's feature-bucket count and
the atom bound \(n^{-2}\) give

\[
L\ll M^\eta/n.
\]

Thus the dual-hyperbola variance is

\[
\ll
p^2 M^{\eta/2}n^{-1/2}\|f\|_1^{7/2}.
\]

## IMPACT

A01's current signed obstruction is concentration on the dual hyperbolas
\(rs=\kappa\).  This checkpoint proves that those dual hyperbolas are exactly
Mellin dual to A02's physical centered residues and gives a quantitative
variance upper that survives arbitrary unit phases.

The remaining issue is no longer geometric.  It is to insert the conserved
score / row-normalized A01 slices and check whether the summed exponent beats
the super-fifth colored lower bound.

## FILE

- \`notes/a02-hyperbola-mellin-dual-bridge.md\`

## NEXT

Perform the A01 row-slice exponent insertion.  If the variance bound closes
the signed sum, integrate it; otherwise record the exact residual power loss
and seek the smallest additional orthogonality needed.
