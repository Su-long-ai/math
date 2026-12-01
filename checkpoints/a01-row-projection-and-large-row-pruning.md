# A01 checkpoint — row conditioning is a projection; only small-row cross covariance remains

**CLAIM — PROVED exact reduction.**

For one first prime, the reciprocal score-row kernel
\[
\Pi(c,c')
=
1_{g(c)=g(c')}/N_{g(c)}
\]
is an orthogonal projection on the physical chord space.

The positive exact-carry generating function is
\[
R_p(\theta)
=
n^{-2}\langle z_\theta,\Pi z_\theta\rangle
=
n^{-2}\|\Pi z_\theta\|_2^2,
\]
and for \(t\ne0\) its Fourier coefficient is exactly
\[
W_p(t)=n^{-2}\sum_g C_g(t)/N_g.
\]

Two pruning theorems follow.

1. **Single rows are already harmless.**
   Using exact cubic-difference multiplicity \(D=M^{o(1)}\),
   \[
   \sum_g\sum_t
   \left(C_g(t)/N_g\right)^2
   \ll Dn^{2+o(1)}.
   \]
   After \(n^{-4}\) normalization this is \(n^{-2+o(1)}\).

2. **All rows with \(N_g\ge H\) are harmless even with cross terms.**
   \[
   \sum_t
   \left|
   n^{-2}\sum_{N_g\ge H}C_g(t)/N_g
   \right|^2
   \ll D/H.
   \]
   With \(H=n^{1-o(1)}\), this is \(n^{-1+o(1)}\).

Therefore the endpoint is **only**
\[
\sum_{g\ne h}
\sum_{t\ne0}
\frac{C_g(t)C_h(t)}
     {n^4N_gN_h}
\]
for medium/small rows
\[
2\le N_g<n^{1-o(1)}.
\]

**IMPACT.** Maximal within-row potential aliasing and long AP-like score rows are both removed from the live residual.  The missing factor is purely cross-row cubic carry covariance.

**NEXT.** Apply the exact cofactor-chirp orthogonality to this restricted \(g\ne h\) covariance before absolute values.
