# A09 checkpoint — first-digit refinement is exact, but square-modulus large sieve is two powers short

**Status: PROVED refinement identity / REJECTED large-sieve route.**

For a chord score
\[
S=g+pk,
\]
the pair
\[
(g,k\bmod p)
\]
is exactly
\[
S\bmod p^2.
\]
Grouping exact carries by \(K\bmod p\) gives a positive coarse energy which
dominates the exact carry energy.

For the row Fourier sum
\[
S_{g,a}=\sum_{c\in\mathcal R_g}e_p(a\,k(c)),
\]
one has the exact formula
\[
\sum_g|S_{g,a}|^2
=
\frac1p
\sum_{b\bmod p}
\left|
\sum_{x\in A}
e_{p^2}((a+bp)P(x))
\right|^4.
\]

After the most optimistic removal of row normalization,
\[
\sum_\kappa W_p^{[1]}(\kappa)^2
\le
\frac1{n^4p^2}
\sum_{(c,p)=1}|F_{p,c}|^8+\frac1p.
\]
Writing
\[
F_{p,c}^4=\sum_m\alpha_m e_{p^2}(cm)
\]
gives
\[
\sum_m|\alpha_m|^2=E_8(P,A),
\]
with coefficient length
\[
N\asymp M^3\asymp Q^3.
\]

Even Zhao's **conjecturally optimal** square-modulus large sieve would then
give only
\[
\sum_{p,\kappa}W_p^{[1]}(\kappa)^2
\ll
Q^{-1}E_8(P,A)
\asymp n^{3+o(1)}
\]
at the target scalar scale, versus the required \(n^{1+o(1)}\).

Baier's 2026 conditional improvement under \(R^*\) still has an additional
\(Q^{1/3}=n^{2/3}\) loss at this critical point.

So ordinary square-modulus large sieve is not the missing theorem; a useful
\(p^2\)-tool must preserve the reciprocal row projection before squaring.
