# A01 checkpoint — exact switching frequency is positively near-diagonal

**CLAIM — PROVED.**

For one same-\((p,t)\) conditional family, let
\[
\nu(C)=\sum_{e:C_{\mathbf Z}(e)=C}\lambda_e.
\]
The positive-domain cubic two-sum theorem gives only \(M^{o(1)}\) physical pair vertices at any exact score sum, so
\[
\|\nu\|_\infty\ll M^\eta n^{-2},
\qquad
\|\nu\|_1=W_p(t).
\]

For the switching-frequency autocorrelation
\[
\rho(\tau)=\sum_C\nu(C)\nu(C+\tau),
\]
\[
\boxed{
\|\rho\|_\infty
\ll
M^\eta n^{-2}W_p(t),
}
\]
\[
\boxed{
\sum_\tau\rho(\tau)^2
\ll
M^\eta n^{-2}W_p(t)^3.
}
\]

Equivalently,
\[
\int_0^1|\widehat\nu(\theta)|^4d\theta
\ll
M^\eta n^{-2}W_p(t)^3.
\]

**IMPACT.** The exact switching-frequency coordinate is already near-diagonal in the genuine positive conditional measure.  No single \(\tau\) can carry the signed obstruction.

**NEXT.** Combine this \(L^4\) switching-frequency control with the fixed-\(\tau\) \(36p\) character operator.  The required gain must come from a vector-valued/signed interpolation across \(\tau\); summing the fixed-\(\tau\) estimates absolutely would discard the new \(L^4\) information.
