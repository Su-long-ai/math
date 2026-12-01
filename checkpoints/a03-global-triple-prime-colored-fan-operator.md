# A03 checkpoint 21 — global triple-prime colored fan large sieve

## CLAIM

PROVED.

Fix an ordered pairwise-distinct genuine first-prime triple

pi=(p_0,p_1,p_2).

Let T_pi be the incidence/operator from outer pair triples
(U_0,U_1,U_2) to inner pair vertices V supported where every edge
(U_i,V) carries p_i.

Then:

- fixed outer triple: CRT modulo p_0p_1p_2=M^(3-o(1)) gives only M^o(1)
  physical inner V;
- fixed V: each prescribed p_i leaves at most n^(1+o(1)) outer pairs,
  hence n^(3+o(1)) outer triples.

Therefore for arbitrary complex entries of modulus <=1,

||T_pi||_op <= n^(3/2+o(1)),

and

||T_pi^*T_pi||_op <= n^(3+o(1)).

Taking the orthogonal direct sum over all prime triples adds no factor.

The bound also holds with an l2-valued resultant coordinate.

## IMPACT

Checkpoint 20's uncolored cross-fan coherence is removed once the genuine
prime triple is retained.  This is a GLOBAL cross-fan large sieve, not only
a one-fan code statement.

## FILES

- notes/a03-global-triple-prime-colored-fan-operator.md
- this checkpoint

## NEXT

Amplify the actual one-prime l2 collision mass to the shared-inner colored
third moment

sum_V (sum_p |f_p(V)|^2)^3,

whose expansion matches the same ordered prime triple on both sides.
Then compare its lower bound to the n^(3+o(1)) colored Gram operator.
