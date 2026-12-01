# A03 checkpoint 23 — global shared-root budget is exactly one factor n short

## CLAIM

PROVED.

For one genuine first prime p, let d_{p,t}(r) be the total row-normalized
positive mass of exact-t records containing root r.

Root-score injectivity and the 1/(n^2 N_g) row atom give

sum_t d_{p,t}(r) << 1/n.

Hence

sum_t sum_r d_{p,t}(r)^2 << 1/n

for one p, and after summing all first primes,

S_shared << n^(1+o(1)).

Checkpoint 14 forces

M_shared(p,t)
>=
2W_p(t)^2/n
-
O(DW_p(t)/n^2).

Therefore plain shared-root incidence yields only

sum_{p,t} W_p(t)^2 << n^(2+o(1)).

The normalized A01 target is n^(1+o(1)).

So the residual deficit is EXACTLY one factor n.

## IMPACT

No further improvement in raw shared-root counting is needed or expected.
A01's rich-fan color large sieve gains exactly one n in squared norm, so its
scale matches the residual perfectly.

## FILES

- notes/a03-global-weighted-shared-root-budget.md
- this checkpoint

## NEXT

Prove the normalized weighted transfer from same-(p,t) energy to the rich-fan
colored l2 quantity before absolute values.
