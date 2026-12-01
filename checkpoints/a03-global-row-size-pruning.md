# A03 checkpoint 26 — all rows above the quarter-power physical scale are globally negligible

## CLAIM

PROVED.

For any H>=1, let W_{p,>=H}(t) be the normalized first-prime carry mass
restricted to score rows with N_g>=H. Then

[
sum_psum_{t
e0} W_{p,ge H}(t)^2
ll
rac{M^{1+o(1)}}{H^2}.
]

At M=n^(2+o(1)),

[
sum_psum_{t
e0} W_{p,ge H}(t)^2
ll
rac{n^{2+o(1)}}{H^2}.
]

The proof is immediate but global:

- W_{p,>=H}(t) <= C(t)/(n^2H);
- same-row carry implies p|t;
- one nonzero polynomial-height t has only M^o(1) first-range prime divisors;
- sum_t C(t)^2 is the scalar eighth moment, bounded by
  M^(1+o(1))n^4.

Against the current colored lower

[
sum_{p,t}W_p(t)^2ge n^{1+delta/2-o(1)},
]

choose

[
H=n^{1/2-delta/4+arepsilon}.
]

The whole N_g>=H sector is then power-smaller. Hence the surviving
counterexample energy may be restricted to

[
oxed{
2le N_gle n^{1/2-delta/4+o(1)}
=
p^{1/4-delta/8+o(1)}.
}
]

## IMPACT

Checkpoint 25's induced/monomial trace-family obstruction now lives only on
quarter-power physical row supports.  The former near-linear row range is
not merely harmless; everything above n^(1/2-delta/4+o(1)) is globally
negligible after the real first-prime sum.

This is the new input for either:

- a sparse-support large sieve for the induced row family; or
- A01's row-distinct cycle eliminant.

## FILE

- notes/a03-global-row-size-pruning.md

## NEXT

Work only in the sparse-row regime above.  First test whether the
mutual-Sidon potential theorem plus N_g<=p^(1/4-delta/8+o(1)) yields a
family large sieve at the missing normalized n^(-1) scale.  If not, record
the exact remaining factor and pass immediately to the row-distinct cycle
interface.
