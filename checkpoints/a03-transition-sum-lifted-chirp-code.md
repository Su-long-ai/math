# A03 checkpoint 39 — exact transition-sum lift and non-telescoping cycle code

## CLAIM

**PROVED.**

For a four-root record \(r=(x,y,z,w)\), define
\[
u=P(z)-P(x),\quad v=P(w)-P(y),\quad
\Sigma=u+v.
\]
The exact carry is \(t=v-u\), so
\[
u=(\Sigma-t)/2,\qquad v=(\Sigma+t)/2.
\]

On the cleaned first-prime core both \(u,v\ne0\). Each fixed nonzero cubic
difference has \(M^{o(1)}\) physical pair lifts, hence every exact
\((t,\Sigma)\) fibre has \(M^{o(1)}\) records. A fixed physical root slot
together with \((t,\Sigma)\) has at most \(3M^{o(1)}\) records.

Therefore a maximal bad \((p,t)\) cell with
\(n^{1+\delta/2-o(1)}\) records has the same scale of distinct exact
\(\Sigma\)-values. The \(\Sigma\)-label can be added to A05's global
rainbow-cycle extraction without changing its subpower conflict parameter.

In A01's endpoint-transition coordinates,
\[
t=\tau_{h_2}(\xi_2)-\tau_{h_1}(\xi_1),\qquad
\Sigma=\tau_{h_2}(\xi_2)+\tau_{h_1}(\xi_1).
\]
Thus \(\Sigma\) is the exact lift of the common chirp transition after
reducing \(t\equiv0\pmod p\); it must not be projected modulo \(p\) before
the signed step.

For an A05 physical cycle, the \(\Sigma_i\) are not a carry coboundary:
their sum is the companion pair-sum minus twice the graph-vertex sum.
The cycle can therefore be required to be \(\Sigma\)-rainbow.

The exact resultant bridge is
\[
J^2=9a^2h_1^2h_2^2h^2+36a^2h_1h_2R,
\quad J=h_2\xi_1-h_1\xi_2.
\]

## IMPACT

This supplies a concrete exact lift coordinate at the precise point where
A01 identified the p-adic quotient lift as the remaining hard variable. It
also replaces A05's carry-only cycle label with a non-telescoping
transition-sum label while retaining A03's four-gap resultant.

## FILES

- notes/a03-transition-sum-lifted-chirp-code.md
- experiments/a03_transition_sum_lifted_chirp_checks.py

## NEXT

Build the row-conditioned two-transition chirp/Bessel operator with
\((t,\Sigma)\) retained exactly and the reciprocal \(1/N_g\) weights still
inside the signed sum. Do not replace \(\Sigma\) by \(\Sigma\bmod p\) before
the cancellation step.
