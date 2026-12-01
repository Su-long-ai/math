# A01 checkpoint — supercritical energy lives on fixed-power sublinear rows

**CLAIM — PROVED.**

Dyadically restrict to first-prime score rows of size
\[
N_g\asymp R.
\]
For their normalized carry mass
\[
W_{p,R}(t)
=
n^{-2}\sum_{N_g\asymp R}C_g(t)/N_g,
\]
exact cubic-difference multiplicity gives
\[
\|W_{p,R}\|_\infty\ll M^{o(1)}/R.
\]
The total \(L^1\) mass over all row scales is at most \(1\) per prime, hence at most \(n^{2+o(1)}\) over all usable first primes. Therefore
\[
\boxed{
\mathcal E_R
=
\sum_{p,t}W_{p,R}(t)^2
\ll
M^{o(1)}n^2/R.
}
\]

If the heavy inverse forces
\[
\sum_{p,t}W_p(t)^2
\ge
n^{1+\delta/2-o(1)},
\]
then some dyadic scale carrying this energy must satisfy
\[
\boxed{
R\le n^{1-\delta/2+o(1)}.
}
\]

So the live residual is supported on genuinely fixed-power sublinear score rows.  Near-linear / AP-like first-prime rows cannot carry the counterexample.

**NEXT.** Exploit sparse sampling of the smooth score cubics at this selected row scale; either prove a cross-row carry saving directly or transfer this scale into the phase-aligned rich-fan geometry.
