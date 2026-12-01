# Checkpoint: pointwise short-crossing cut and critical-window dichotomy

**A07 status: PROVED physical reduction; full generic nonzero fixed-level
target remains OPEN.**

For a fixed nonzero four-distinct level on the standard one-sign depressed
tail, let
\[
\mu_A(H)=\max_{|I|\le2H+1}|A\cap I|.
\]
Then the records containing any opposite-sign pair of physical distance at
most (H) satisfy
\[
\boxed{
c_\tau^{\rm short}(H)
\ll M^\eta n\mu_A(H).
}
\]

Proof: choose the short actual cross pair in at most (n\mu_A(H)) ways.
The remaining opposite-sign pair has a prescribed nonzero cubic difference;
if that difference were zero, four-distinctness would fail.  The factorization
\[
f(u)-f(v)
=(u-v)(u^2+uv+v^2+\kappa)
\]
gives only divisor-many completions.

At (M\asymp n^2), if a bad level has
(m\ge n^{1+\delta}), take (H\asymp n).

- If (mu_A(H)\le n^{\delta/2}), the short-cross sector is (o(m)).
  Every surviving record then has all four positive-negative gaps (>n),
  hence
  [
  |A_1|,|B_1|>n^{2-o(1)},\qquad |R|>n^{4-o(1)}.
  ]
- Otherwise an (O(n))-width actual window contains at least
  (n^{\delta/2}) roots.

So every fixed-power counterexample forces either a genuine critical-window
concentration or a long-cross-gap residual.

This also locates A08's new critical-height affine taxicab construction:
its roots occupy finitely many (O(n))-width dense bands, and in the pure
cube it is already in the paid rational-line / commensurate-template sector.
It demonstrates sharp linear scale, not a superlinear A07 obstruction.

Proof:
`notes/a07-short-crossing-critical-window-dichotomy.md`.

Regression:
`experiments/a07_short_crossing_fixed_level_checks.py`.

**NEXT:** on the concentrated side, force reuse of a bounded menu of critical
windows before applying main's sharp cluster theorems.  On the long-gap side,
combine the absolute (A_1,B_1,R) lower bounds with the primitive determinant
normal form and A03 gcd/quotient dispersion.
