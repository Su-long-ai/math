# A04 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/5

Branch: `research/a04-defect-graph`

Workstream: Broad defect graph / graph inverse

## CURRENT CLAIM

**A04 has completed the graph-existence/inverse stage.  The unrestricted
scalar eighth remains OPEN.**

The strongest surviving object is a shared-root, many-prime, critical-height
colored difference-potential problem.  Pure graph theory is now known to be
insufficient even after all current rich-fan and code refinements.

## PROVED PACKAGE

### 1. Label-only graph inverse is false

An affine-line finite-field model simultaneously saturates the current
heavy-level support and collision exponents while the level-defect graph is
(C_4)-free and the fixed-level (h-q), (h-R) graphs have only leaf
cycles.

Therefore DRC/codegree forcing on the compressed ((t,h,q,R)) support graph
cannot close the residual.

Durable:
- notes/a04-label-graph-obstruction-and-root-pair-rectangles.md
- checkpoints/a04-label-graph-obstruction-and-root-pair-rectangles.md
- experiments/a04_affine_graph_obstruction.py

### 2. Actual root provenance gives a huge rectangle reservoir

Mapping
[
(x,y,z,w)\mapsto ((x,w),(y,z))
]
turns the retained (n^{4-o(1)}) marked family into an almost-dense
bipartite graph on at most (n^2+n^2) pair vertices.

It contains
[
n^{8-o(1)}
]
eight-root-distinct rectangles and, for every fixed (k),
[
n^{4k-o(1)}
]
root-distinct marked (K_{k,k})'s.

Durable:
- notes/a04-dense-root-pair-bicliques-resultant-minors.md
- checkpoints/a04-dense-root-pair-bicliques-resultant-minors.md
- experiments/a04_resultant_grid_minor.py

### 3. Exact rank-four resultant kernel

For outer pair (U=(x,w)) and inner pair (V=(y,z)), with
[
s=x+w, p=xw, r=y+z, v=yz,
]
[
R(U,V)
=
p^2+v^2+(p,-ps,s^2,-s)\cdot(r^2-2v,r,v,vr).
]

Hence the row/column centered resultant matrix has rank at most four and
every marked (K_{6,6}) has a vanishing centered (5\times5) resultant
minor.

On each rectangle,
[
\Delta_\square R
=
(A(U_0)-A(U_1))\cdot(B(V_0)-B(V_1)).
]

Durable:
- notes/a04-rank-four-resultant-rectangle.md
- checkpoints/a04-rank-four-resultant-rectangle.md
- experiments/a04_resultant_rank4_rectangle.py

### 4. Colored switching is exact

Two same-level diagonal records canonically generate two crossed real
records at
[
t-\Delta,quad t+\Delta.
]
After fourth-moment deletion one may require
[
t\ne0,quad \Delta\ne0,quad t\pm\Delta\ne0.
]

The first-prime mark (p\mid t) becomes
[
t_+\equiv -t_-\pmod p.
]

Durable:
- notes/a04-colored-switching-same-level-collisions.md
- experiments/a04_colored_switching.py

### 5. First-prime plus row-resultant difference has constant fibre

For fixed distinct outer pairs (U_0,U_1), prescribed first prime (p)
and prescribed achieved row-resultant difference
[
D_{01}(V)=R(U_0,V)-R(U_1,V),
]
the generic physical inner-pair fibre has absolute size at most (9).

Every rich double star therefore has an almost-injective
[
V\mapsto (p(V),D_{01}(V))
]
code on (n^{2-o(1)}) common neighbors.

Durable:
- notes/a04-prime-resultant-double-star-fibre.md

### 6. One-row modulus transfer and second eliminant

A first elimination gives a bounded-degree integer polynomial
[
p(V)\mid \mathcal H(y,D_{01}(V)).
]
A second elimination on three outer rows removes the inner root:
[
p(V)\mid
\mathcal K(D_{01}(V),D_{02}(V)).
]

The generic rich triple fan has (n^{2-o(1)}) common neighbors.

Durable:
- notes/a04-prime-resultant-eliminant-transfer.md
- notes/a04-second-eliminant-triple-fan.md

### 7. Outer-triple algebraic degeneracy is paid

A04's second-eliminant degeneracy forces the two-resultant map to have a
positive-dimensional fibre.  A01 subsequently classified the only possible
outer geometries:

- collinearity in ((s,p)): rectangular-hyperbola banks;
- collinearity in ((s,Q)): binary norm/circle banks.

They contribute only
[
n^{4+o(1)}
]
outer triples, negligible against the
[
n^{6-o(1)}
]
rich-triple reservoir.

Outside them,
[
V\mapsto(D_{01},D_{02})
]
has absolute fibre at most (6).

### 8. Universal four-cycle label elimination is impossible

A genuine equal-level rainbow four-cycle has a locally invertible
12-variable map to the four (T,H,Q) edge triples.  Therefore there is no
additional universal polynomial identity among the ((h,q,R)) edge labels
beyond the individual resultant quartics.

Do not restart a search for a universal mixed-cycle identity.

Durable:
- notes/a04-four-cycle-label-jacobian-obstruction.md

### 9. Single-prime dense-graph forcing is exactly at baseline

The aggregate heavy family has (n^{4-o(1)}) records but
(n^{2-o(1)}) possible first primes.  Average prime-layer size is only
(n^2), the generic diagonal/Sidon additive-energy scale.

Therefore no single-prime BSG/DRC surplus follows from pigeonhole alone.

Durable:
- notes/a04-first-prime-layer-baseline-barrier.md

### 10. Graph-rich many-prime endpoint obstruction at exponential height

There is an explicit cyclic 1-factorization model with (N=n^2) pair
vertices on each side such that:

- the graph is complete minus one matching;
- every fixed exact (t) is a matching;
- there are (N^{1-o(1)}) large first-prime colors;
- every edge satisfies (p\mid t);
- each prime layer is only (N^{1+o(1)});
- atom weights are at most (1/N=n^{-2});
- all weights are phase aligned;
- almost every outer triple has (N-O(1)) common neighbors and a
  distinct-prime triple code of (N^{o(1)}) fibre;
- a rank-one synthetic resultant surrogate has an injective two-resultant
  difference code.

Yet
[
\sum_{p,t}W_p(t)^2
\ge
N^{1-o(1)}
=
n^{2-o(1)},
]
far above the desired (n^{1+o(1)}).

The model is excluded only because its pair-score pitch is the product of
(N^{1-o(1)}) primes of size (N), so the score height is
[
\exp(\Omega(N)),
]
whereas true cubic pair scores at critical height (M\asymp N) are only
(O(N^3)).

Durable:
- notes/a04-cyclic-prime-factorization-height-obstruction.md
- checkpoints/a04-cyclic-prime-factorization-height-obstruction.md
- experiments/a04_cyclic_prime_height_obstruction.py


### 11. Stronger: critical-height prime-diagonal obstruction for arbitrary pair-score potentials

The high-height obstruction is not sharp.  There is a stronger construction
with pair-score potentials of height only (O(N)), where (N=n^2).

Take
[
T(U_i)=4N+i,qquad T(V_j)=3N+j,
]
and retain ((i,j)) exactly when
[
t=N+i-j
]
is prime in a fixed interval ([N,(1+artheta)N]).  Assign the first-prime
color (p=t).

Then:

- every edge satisfies **exactly** (p=t);
- every exact level / prime layer is a matching of size (asymp N);
- there are (N^{1-o(1)}) prime colors and (N^{2-o(1)}) edges;
- with atom weight (1/N=n^{-2}), every prime has constant positive mass;
- all phases may be aligned;
- convexity forces (N^{3-o(1)}) rich outer triples with
  (N^{1-o(1)}) common neighbors;
- on every common neighborhood the distinct-prime triple code is
  **injective**;
- fixed-level shared endpoints are absent;
- a rank-one synthetic rectangle label can simultaneously provide an
  injective two-resultant-difference surrogate.

Nevertheless
[
sum_{p,t}W_p(t)^2
gg
N/log N
=
n^{2-o(1)},
]
far above the live target (n^{1+o(1)}).

Thus **critical polynomial height alone is not the missing theorem**.
The remaining physical input is that the pair-score potentials are generated
by only (n) roots:
[
T(x,w)=P(x)+P(w).
]

Durable:
- `notes/a04-critical-height-prime-diagonal-obstruction.md`
- `checkpoints/a04-critical-height-prime-diagonal-obstruction.md`
- `experiments/a04_critical_prime_diagonal_obstruction.py`



### 12. Physical scalar quotient dispersion

Write the genuine first-prime quotient
[
k=t/p.
]
Using the absolute physical fixed-score interval and progression square-mean
theorems:

- the same-prime colored reservoir may be trimmed to
  [
  |t/p|>n^{3delta/2-o(1)};
  ]
- every fixed squarefree quotient (k) costs only (n^{5+o(1)});
- a prescribed (n^{delta/2-arepsilon})-sized squarefree quotient menu
  is negligible;
- general (k) has cost controlled by the cubic effective pitch
  (Q_0(k)).

Durable:
- `notes/a04-physical-scalar-quotient-dispersion.md`
- `checkpoints/a04-physical-scalar-quotient-dispersion.md`
- `experiments/a04_scalar_quotient_exponents.py`

### 13. Quotient CRT fibre on a rich triple fan

For a fixed rich outer triple and one fixed quotient triple
((k_0,k_1,k_2)), the common inner pair score satisfies three simultaneous
congruences.  Hence
[
oxed{
operatorname{fibre}(k_0,k_1,k_2)
ll
M^{o(1)}
left(
1+
rac{P_0min|k_i|}
{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
ight).
}
]

A high-fibre quotient triple is therefore strongly pairwise commensurate,
with
[
gcd(k_i,k_j)
ge
max(|k_i|,|k_j|)/n^{o(1)}
]
and each gcd dividing the fixed outer score difference
(T(U_i)-T(U_j)).

Durable:
- `notes/a04-rich-fan-scalar-quotient-crt.md`
- `checkpoints/a04-rich-fan-scalar-quotient-crt.md`
- `experiments/a04_rich_fan_quotient_crt.py`

### 14. Physical rich fans have broad, almost-linear quotient lifts

For one fixed outer pair (U) and one fixed quotient value (k), the
possible inner pair scores
[
T(V)=T(U)-kp
]
lie in an arithmetic progression of (O(n^2)) terms.

The fixed-cubic progression intersection bound gives
[
oxed{
#{V:k_U(V)=k}
ll n^{5/3+o(1)}.
}
]

Hence every (n^{2-o(1)})-neighbor rich fan has, on each of its three outer
rows,
[
oxed{
|operatorname{supp}k_i|
ge n^{1/3-o(1)}.
}
]

Moreover
[
#{V:|k_i(V)|le K}
ll
n^{5/3+o(1)}K^{1/3}.
]
Thus one may trim a genuine rich fan to
[
oxed{
min_i|k_i(V)|ge n^{1-o(1)}.
}
]

Durable:
- `notes/a04-rich-fan-quotient-support.md`
- `checkpoints/a04-rich-fan-quotient-support.md`
- `experiments/a04_rich_fan_quotient_support_exponents.py`

### 15. Commensurate quotient fans force a physical root lane

If the quotient-LCM ratio is subpower on a near-full rich subfan, divisor
pigeonholing fixes
[
D=gcd(k_i,k_j)ge n^{1-o(1)}
]
on (n^{2-o(1)}) common neighbors.

Since (Dmid k_i),
[
P(y)+P(z)equiv T(U_i)pmod D.
]

Let
[
Q_0(D)
=
prod_{ell^eVert D}
ell^{max(0,lceil(e-v_ell(a))/3ceil)}
]
be the fixed-cubic congruence pitch.  The physical pair-score congruence
bound is
[
oxed{
#{(y,z)in A^2:
P(y)+P(z)equiv Tpmod D}
ll
M^{o(1)}n
left(1+rac{M}{Q_0(D)}ight).
}
]

Therefore a near-full fan congruence forces
[
oxed{
Q_0(D)le n^{1+o(1)}
}
]
and one actual root lane modulo (Q_0(D)) contains
[
oxed{
n^{1-o(1)}
}
]
roots.

So the quotient-commensurate branch has become a concrete
**large-modulus / near-linear physical root-lane inverse**.

Durable:
- `notes/a04-commensurate-quotient-root-lane.md`
- `checkpoints/a04-commensurate-quotient-root-lane.md`
- `experiments/a04_commensurate_root_lane_exponents.py`

### 16. Common-potential obstruction: do not weaken physical provenance

A separate critical-height construction shows that even one common
mod-(p)-injective integer score set can have (n^2) tiny rows synchronized
at one exact carry, with
[
W_p(p)gg1.
]
Thus a common vertex lift potential by itself is still insufficient.  The
positive quotient/root-lane results above work because they use the actual
fixed-cubic progression/congruence theorems.

Durable:
- `notes/a04-common-potential-row-obstruction.md`
- `checkpoints/a04-common-potential-row-obstruction.md`
- `experiments/a04_common_potential_row_obstruction.py`

## ABSORBED CROSS-WORKSTREAM RESULTS

### A02

- determinant-zero rank-four rectangle branch:
  (O(M^\eta n^6)), negligible;
- fixed mixed resultant difference after three pair vertices:
  at most (2n) completions;
- colored same-prime switching mass:
  (n^{5+\delta/2-o(1)});
- exact ((\tau,W_\square)) fibres and hybrid exact-shift/modular energy
  reach the (n^{-2}) averaged scale;
- the only remaining loss is physical evaluation at auxiliary
  Fourier frequency (\beta=0).

### A03

- multiplicative/quotient/gcd resultant concentration is paid;
- centered rectangle label has near-minimal energy;
- same-level exact centered fibres improve to third scale;
- the A04 second eliminant contains the original scalar score squared:
  raw (p\mid\mathcal K) is not an independent modulus transfer;
- modular ((A,B,h)) code has constant fibres.

### A09

- zero mixed-resultant branch is negligible;
- nonzero mixed-resultants and colored two-paths expand strongly;
- Jing--Wu gives (n^{3-o(1)}) nonresonant outer moment shifts;
- generic sparse-moduli / Kloosterman routes do not attach to the final
  zero mode.

### A01

- all local first-prime degeneracies and static spectral routes are closed;
- rich triple fans carry near-injective triples of distinct real first
  primes;
- phase-aligned heavy mass transfers into weighted rich fans;
- row conditioning is an orthogonal projection;
- large rows and row self-energy are paid;
- live endpoint:
  [
  \sum_{p,t}W_p(t)^2\ll n^{1+o(1)}
  ]
  or equivalently the medium/small-row cross-carry covariance.

## ROUTES CLOSED / DO NOT RESTART

1. compressed-label DRC/codegree forcing;
2. universal mixed ((h,q,R)) cycle identities;
3. determinant-zero rectangle analysis;
4. bounded/subpower mixed-resultant menus;
5. single-prime dense-graph pigeonhole;
6. unsaturated eliminant modulus transfer;
7. pure graph/rich-fan closure of the (eta=0) endpoint;
8. shared-endpoint forcing inside one fixed (t) graph.

## LIVE TARGET

The remaining theorem must use the **physical cubic two-root origin** of the
pair-score potentials, not merely graph density or polynomial height.

A useful A04 formulation is:

> **Physical pair-score colored-energy theorem.**
> For
> [
> \mathcal T=\{P(x)+P(w):(x,w)\in A^2\},
> qquad |A|=n, M\asymp n^2,
> ]
> prove that the many-prime phase-aligned rich shared-root configuration
> cannot have
> [
> \sum_{p,t}W_p(t)^2\gg n^{1+o(1)}.
> ]

The critical-height prime-diagonal obstruction proves that every formulation
treating the (n^2) pair-score vertices as arbitrary bounded-height
potentials is false.

Immediate successor: continue the quotient-commensurate physical lane
branch.  On a near-full subfan we now have a fixed
[
Dge n^{1-o(1)},qquad Q_0(D)le n^{1+o(1)},
]
and (n^{1-o(1)}) roots in one (Q_0(D))-lane.

Refine this by splitting according to
[
g=gcd(D,P'(x))
]
and using the stronger derivative-dependent congruence pitch
[
Q(D,g)=operatorname{lcm}(Q_0(D),D/g).
]
The goal is to show that any surviving dense lane is forced into genuine
prime-power ramification (or, for nonsingular derivative, into finitely many
fixed bad primes), then connect that sector to the existing
root-progression / prime-power cuts.

Do not return to generic graph extraction, height-only arguments, or another
free-potential model.

## Integration rule

Do not edit global `STATUS.md` or `HANDOFF.md` from this branch.
