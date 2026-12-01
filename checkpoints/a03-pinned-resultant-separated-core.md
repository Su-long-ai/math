# A03 checkpoint 35 — pinned fan contains a pairwise strongly separated resultant core

## CLAIM

PROVED.

For the fixed-chord fan of checkpoint 34 with L distinct carries, one can
retain

\[
L^{1/2-o(1)}
\]

carries such that their normalized pinned resultants rho_i are pairwise:

1. additively separated:
   \[
   |\rho_i-\rho_j|>L^{1/2-o(1)};
   \]
2. multiplicatively incommensurate:
   \[
   \frac{\min(|\rho_i|,|\rho_j|)}
   {\gcd(|\rho_i|,|\rho_j|)}
   >L^{1/2-o(1)}.
   \]

Reason:
- fixed rho has M^{o(1)} carry fibre;
- for fixed rho_i, only O(K) exact rho_j lie within difference K;
- only K M^{o(1)} exact rho_j have reduced ratio <=K;
- greedy thinning with K=L^{1/2} finishes.

For A05's L>=n^{delta/2-o(1)} fan this gives
n^{delta/4-o(1)} pairwise separated central carries.

Combined with A05's n^{delta/4-o(1)} partner-row width per high carry, one
obtains a square pinned array where all cross-carry central resultants are
already strongly separated.

## FILE

- notes/a03-pinned-resultant-separated-core.md

## NEXT

Bound cross-carry repetition of right-side resultant comparison labels.
Any such repetition must now make the right witnesses track a pairwise
separated central resultant set.
