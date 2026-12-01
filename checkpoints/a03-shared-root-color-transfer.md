# A03 checkpoint 13 — heavy levels force cross-row shared roots and physicalize the color phase

## CLAIM

PROVED.

For an injective first-prime root core at fixed (p,t), let

m_{p,t}=sum_g C_g(t).

If D=M^o(1) is the binary exact-score fibre bound, then the number of
distinct cross-row record pairs sharing a root is at least

2m_{p,t}^2/n - O(Dm_{p,t}).

Using checkpoint 5,

sum_t m_{t,p_t}^2 >= n^(5+delta/2-o(1)),

so globally the selected-prime reservoir contains at least

n^(4+delta/2-o(1))

cross-row shared-root pairs.

For every such pair there are signs epsilon,eta and two nonshared endpoints
a,b such that

epsilon g - eta h = P(b)-P(a) mod p.

Thus the abstract cross-row color phase becomes a true physical two-root
score difference after an orientation split.

A fixed exact (t,D0), D0=P(b)-P(a), has only M^o(1)n shared-root pair lifts,
so at least

n^(3+delta/2-o(1))

distinct exact (t,D0) codes occur.

## IMPACT

This supplies the quantitative shared-root ingredient missing from the
critical harmonic-row countermodels.

The next A01/A03 signed step can target the shared-root reservoir and replace
e_p(gamma(g-h)) by a genuine endpoint phase
e_p(gamma(P(b)-P(a))), which is eligible for existing true-root large-sieve
machinery.

## FILES

- notes/a03-shared-root-color-transfer.md
- experiments/a03_shared_root_color_transfer.py
- this checkpoint

## NEXT

Audit row-normalized weights under the shared-root extraction.  If the
m^2/n reservoir retains the required weighted mass, apply the one-prime
additive large sieve to the transferred endpoint score difference.
