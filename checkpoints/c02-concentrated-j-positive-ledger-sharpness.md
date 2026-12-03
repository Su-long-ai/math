# C02 checkpoint — concentrated J is compatible with ideal B and supercritical D in the current positive ledger

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: PROVED abstract sharpness / no-go. No physical cubic counterexample is claimed.

The active-support split isolates the branch

J_t^* > n^epsilon D_t/n^2.

A tempting strategy is to combine this with the paid shared-root budget B_t^* and conclude that small-row concentration must itself create too much rooted overlap.

That is false at the level of the presently retained positive data.

There is an abstract fixed-level model with:
- minimal active row populations N_g=2;
- one fixed-t record per active row;
- supercritical endpoint-disjoint covariance D_t;
- shared-root load B_t at its ideal incidence floor D_t/n;
- but J_t larger than D_t/n^2 by a polynomial factor.

Thus concentrated J is a genuinely independent row-level coherence phenomenon. It cannot be eliminated by another positive B/J interpolation.

## 1. Row parameters

Fix 0<delta<1 and take

R = floor(n^{1+delta})

active original score rows.

For every active row g set

N_g=2,
C_g(t)=1

at one common nonzero exact level t.

Thus each row contains exactly one abstract fixed-t four-root record q_g.

Give that record its true row weight

m_g=1/N_g=1/2.

The total row-population budget is

sum_g N_g = 2R <= n^2

for fixed delta<1 and large n.

The fixed-translation bound C_g(t)<=M^{o(1)}N_g is satisfied with room to spare.

## 2. Spread the record endpoints uniformly over n physical roots

Choose the four endpoint roles of the R records so that their incidences are asymptotically uniform over n physical roots.

A random 4-uniform role-respecting model has this property with high probability; for the present information-theoretic no-go it is enough to prescribe the resulting incidence counts.

Each root x then lies in

4R/n + o(R/n)

records.

Since every record has weight 1/2,

A_x(t) = 2R/n + o(R/n).

Therefore

B_t
=
sum_x A_x(t)^2
=
(4+o(1)) R^2/n.

So B_t is exactly at the incidence-floor scale.

## 3. Most record pairs are endpoint-disjoint

For two independently spread four-root records, the probability of sharing at least one physical root is O(1/n).

Hence the number of ordered cross-row record pairs which are not endpoint-disjoint is

O(R^2/n).

All distinct rows are available, and the excluded fraction tends to zero.

Thus the endpoint-disjoint weighted covariance mass is

D_t
=
(1+o(1))
R(R-1) * (1/2)^2

=
(1/4+o(1)) R^2.

Consequently

boxed:
B_t asymp D_t/n.

So the shared-root-light condition is saturated at its strongest possible scale.

## 4. A and J scales

The fixed-level weighted record mass is

A_t
=
sum_g C_g(t)/N_g
=
R/2.

Hence

A_t asymp n^{1+delta}.

Also

D_t asymp R^2 asymp n^{2+2delta},

so the hard-level relations

D_t asymp A_t^2,
D_t >= n^{1+delta-o(1)} A_t

are saturated.

But

J_t
=
sum_g C_g(t)/N_g^2
=
R/4

asymp n^{1+delta}.

Meanwhile

D_t/n^2
asymp
R^2/n^2
=
n^{2delta}.

Therefore

boxed:
J_t / (D_t/n^2)
asymp
n^{1-delta}.

Thus J_t is polynomially above the incidence floor whenever delta<1.

## 5. Active-support condition is automatic

Every row record participates in endpoint-disjoint covariance with a 1-o(1) fraction of all other row records.

Therefore every q_g belongs to the active support V_t^*.

So the same estimates hold for the intrinsic active quantities

J_t^* = J_t,
B_t^* = B_t.

The concentrated J branch cannot be blamed on isolated or dormant records.

## 6. The model is matching-like inside each row but dense across rows

Each original row carries only one exact-t record.

Therefore there is no within-row multiplicity to exploit:
- fixed-t record graph degree inside one row is minimal;
- exact-t matching decomposition is already trivial;
- no better fixed-row fibre theorem can reduce J_t.

Nevertheless the cross-row endpoint-disjoint covariance graph is almost complete.

This separates the two notions which can otherwise be conflated:

1. small-row / matching structure inside original score rows;
2. superlinear reuse across many different rows.

The hard scalar mass can be large while every individual row is at the sharp matching boundary.

## 7. Why B cannot rescue the branch

The model simultaneously has

B_t asymp D_t/n

and

J_t >> D_t/n^2.

Hence no inequality of the form

J_t <= n^{o(1)} Phi(D_t,B_t)

with Phi forcing the ideal J floor from the ideal B floor can follow from positive incidence data alone.

In particular:
- another Cauchy over physical roots;
- the paid shared-root covariance theorem;
- a better fixed-row exact-t matching theorem;
- or a row-population budget

cannot close the concentrated-J branch by themselves.

## 8. What arithmetic input is genuinely missing

The model deliberately ignores the fact that the R active rows must all come from the same cubic physical root set and carry the real B09/A03 phases.

That is exactly the missing information.

C01 already proves that every fixed row-pair exact-t block is an n^{-2+o(1)} operator contraction. The remaining factor is the coherent synthesis over R=n^{1+delta} distinct rows.

Therefore the concentrated-J branch should be attacked only by a row-level signed/arithmetic coordinate, for example:
- the B09 crossed residue delta=g-h;
- A03's single Mellin / centered-residue phase;
- the row-difference square function;
- a genuine superlinear cross-row cycle theorem retaining those phases.

Do not return to positive small-row counting.

## 9. Verdict

PROVED ABSTRACT SHARPNESS:

A_t asymp n^{1+delta},
D_t asymp n^{2+2delta},
B_t asymp D_t/n,
J_t asymp n^{1+delta}
    = n^{1-delta} D_t/n^2

are mutually compatible with:
- N_g=2,
- C_g(t)=1,
- active endpoint-disjoint support,
- and all current positive row/root budgets.

No physical cubic realization is claimed.

NEXT:
concentrated J is a row-level signed-coherence problem. The positive B/J route is exhausted on this branch.
