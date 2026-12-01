# A02 checkpoint — hybrid exact-\(\tau\)/mod-\(W\) energy is \(n^{-2}\)

## CLAIM — PROVED

Inside one exact color cell \((p,t)\), fixing one record and an exact outer
pair-score shift \(\tau\) fixes the target outer and inner cubic pair sums.
Each has only \(M^{o(1)}\) binary representations, so

\[
\deg_\tau(r)\ll M^\eta.
\]

For complex record coefficients with positive majorants
\(b_r\le\beta\) and total mass \(\mu\), grouping record pairs by exact
\(\tau\) and **any** secondary label \(\rho\) gives

\[
\sum_{\tau,\rho}|\nu(\tau,\rho)|^2
\ll M^\eta\beta\mu^3.
\]

For the genuine conditional atoms,

\[
\beta=n^{-2}.
\]

Summing over exact scalar levels of one prime, whose total positive base mass
is at most one,

\[
\boxed{
\sum_{t,\tau,\rho}
|\nu_{p,t}(\tau,\rho)|^2
\ll M^\eta n^{-2}.
}
\]

This holds in particular for

\[
\rho=W_\square\bmod p.
\]

Thus retaining exact \(\tau\) recovers the full factor missing from the fully
modular three-code energy.

## HYBRID TRANSFORM

For

\[
\mathcal H_{p,t,\chi}(\beta)
=
\sum_{\tau,\rho}
\nu_{p,t}(\tau,\rho)\chi(\rho)e(\beta\tau),
\]

Parseval/Mellin gives

\[
\sum_t\int_{\mathbb T}\sum_\chi
|\mathcal H_{p,t,\chi}(\beta)|^2d\beta
\ll
M^\eta p/n^2
=
n^{o(1)}.
\]

## REMAINING BOUNDARY

The physical same-level signed coefficient corresponds to the single point

\[
\beta=0.
\]

The outer/inner exact \(-\tau,+\tau\) phases cancel there, so the hybrid
\(L^2\) bound cannot be evaluated at \(\beta=0\) for free.

The remaining problem is now precisely to transfer this \(L^2\) saving to
the physical zero auxiliary frequency, or show that zero-frequency coherence
forces a paid root/row alignment.

## FILE

- \`notes/a02-hybrid-exact-shift-modular-energy.md\`

## NEXT

Attack the \(\beta=0\) transfer.  First test many-prime averaging and the A01
cofactor-chirp phases while keeping exact \(\tau\).  If coherence persists,
extract the responsible shared-root / row-aligned structure and pass it to
A04/A05.
