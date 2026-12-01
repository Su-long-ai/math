# A03 checkpoint 19 — all geometric bad fans are negligible in the genuine signed S6 amplification

## CLAIM

PROVED.

On the common high-frequency set of the one-prime heavy inverse, define the
scaled pre-localized complex edge matrix by summing its genuine first-prime
Fourier atoms and multiplying by n^2.

Then

|c_UV| <= n^o(1),

and the simultaneous pointwise lower bounds for n^(2-o(1)) good primes give

|sum_UV c_UV| >= n^(4-o(1)).

Therefore

sum_V |sum_U c_UV|^6 >= n^(14-o(1)).

Writing fan vectors

b_(U0,U1,U2)(V)=c_U0V c_U1V c_U2V,

this is the exact signed fan Gram norm.

All known bad outer-triple families are negligible in this norm:

- shared outer roots: O(n^5) triples -> at most n^(12+o(1));
- repeated pair vertices: O(n^4) -> n^(10+o(1));
- equal exact outer pair scores: n^(4+o(1)) -> n^(10+o(1));
- A01's fully classified two-resultant degeneracies: n^(4+o(1)) ->
  n^(10+o(1)).

Hence the generic outer triples alone still carry signed fan Gram norm

n^(14-o(1)).

## IMPACT

Checkpoint 18's geometric transfer gap is closed.

The only remaining fan-transfer obstruction is CROSS-FAN GRAM COHERENCE:
A01's fan large sieve acts on one fan vector, while the surviving signed S6
mass may sit in off-diagonal inner products between many generic fan
vectors.

## FILES

- notes/a03-signed-sixth-generic-fan-transfer.md
- this checkpoint

## NEXT

Bound the generic fan Gram matrix using the near-injective prime-triple and
two-resultant codes.  Either off-diagonal Gram is lower order, or its
largeness yields a six-outer-row common-neighbor inverse.
