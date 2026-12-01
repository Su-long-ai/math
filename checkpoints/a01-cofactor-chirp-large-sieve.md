# A01 checkpoint — exact cofactor orthogonality / score-chirp large sieve

**CLAIM — PROVED analytic kernel; weighted application OPEN.**

For
\[
q_j(y)=\frac{P(y+j)-P(y)}j
\]
(formally extended to all \(j\)), one has
\[
q_j(y)-q_k(y)
=
(j-k)(3ay+a(j+k)+b).
\]
Therefore for every nonzero additive frequency modulo a good prime,
the vectors
\[
p^{-1/2}e_p(sq_j(y))
\]
are exactly orthonormal as \(j\) varies.

For the full pair-score phase,
\[
(T_sf)(j)=\sum_yf(y)e_p(s(P(y+j)-P(y))),
\]
convolution with the cubic phase and the complete Weil bound give
\[
\|T_sf\|_2^2\le4p\|f\|_2^2.
\]

**LIMITATION.** The actual edge coefficient
\(u_{y+j}\overline{u_y}1_A(y+j)1_A(y)\) depends on both variables.
Treating it as a common \(f(y)\) would be invalid; its gap norm is an
additive-energy quantity. Thus this kernel does not by itself prove
the row theorem or the eighth moment.

**IMPACT.** A01 now has an exact finite-field large-sieve kernel with the
right square-root scale. The remaining task is to attach the true
row normalization / determinant structure before arbitrary edge weights
destroy the complete-field orthogonality.

**NEXT.** Try a weighted projection of the conditional walk onto the
cofactor chirp basis. If that necessarily incurs physical additive
energy, record the obstruction and move to primitive-conductor
dispersion rather than discarding the row normalization.
