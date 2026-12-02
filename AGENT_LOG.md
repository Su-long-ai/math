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



### 17. Derivative-ramification and sharp nonsingular bound

On a dense commensurate quotient lane, split by
[
g=gcd(D,P'(x)).
]
The stronger congruence pitch
[
Q(D,g)=operatorname{lcm}(Q_0(D),D/g)
]
must also be at most (n^{1+o(1)}), hence
[
gge D/n^{1+o(1)}.
]

For a fixed cubic with
[
Delta(P')=4b^2-12ac
e0,
]
the completed-square quadratic congruence for (P') has full pitch up to
one fixed constant at **all** primes, including discriminant primes.
Therefore (n^{1-o(1)}) roots with (gmid P'(x)) force
[
gle n^{1+o(1)},
]
and consequently
[
oxed{Dle n^{2+o(1)}}.
]

If (Delta(P')=0), the derivative is a rational square and the remaining
universal range is
[
oxed{Dle n^{3+o(1)}}.
]

Durable:
- `notes/a04-derivative-ramification-quotient-fan.md`
- `notes/a04-quadratic-derivative-congruence-pitch.md`
- matching checkpoints / regressions

### 18. Power-scale relative LCM dispersion

Let
[
Q(V)=
rac{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
{min_i|k_i|}.
]
Writing
[
D=gcd(|k_0|,|k_1|,|k_2|),qquad h_i=|k_i|/D,
]
one has
[
min h_ile Q^2,qquad h_ile Q^3.
]
The common divisor (D) divides the fixed outer score differences, hence
has only (n^{o(1)}) choices on one outer triple.

Combining with the physical fixed-quotient fibre gives
[
oxed{
#{V:Q(V)le R}
ll n^{5/3+o(1)}R^3.
}
]
Thus the subpower-commensurate branch is power-small; after trimming a
genuine rich fan,
[
oxed{Q(V)ge n^{1/9-o(1)}}.
]

This demotes the root-lane / ramification branch to an exceptional-sector
tool rather than the generic successor.

Durable:
- `notes/a04-rich-fan-quotient-lcm-dispersion.md`
- checkpoint / regression

### 19. Effective-pitch fixed-quotient fibre

Keeping the actual cubic congruence pitch sharpens
[
#{V:k_U(V)=k}
]
to
[
oxed{
ll
n^{1+o(1)}
left(
1+rac{n^{2/3}|k|^{1/3}}{Q_0(|k|)}
ight).
}
]

Define
[
mathcal E(k)=Q_0(|k|)/|k|^{1/3}.
]
For the canonical cube decomposition
[
|k|=r^3s^2t
]
with (s,t) squarefree and coprime, up to fixed coefficient primes
[
mathcal E(k)asymp_P s^{1/3}t^{2/3}.
]

Hence squarefree-like quotients with (|k|ge n^{1-o(1)}) have only
[
n^{1+o(1)}
]
physical neighbours per fixed value.  A near-full such sector therefore
uses (n^{1-o(1)}) quotient values on one row.

Durable:
- `notes/a04-effective-pitch-fixed-quotient-fibre.md`
- checkpoint / regression

### 20. A09 / Lai--Wu absorption

A09 proves the fixed saving
[
ho=rac1{23750}
]
in the genuine colored ordinary-defect energy:
[
sum_{p,t,h}m_{p,t,h}^2
ll n^{5-ho+o(1)}.
]
Thus the same-((p,t)) reservoir may be trimmed to effective ordinary
defect support
[
mathsf H_p(t)ge n^{ho+delta/2-o(1)}.
]

In endpoint-transition coordinates this is exactly fixed-power spread in the
difference of the two quadratic-chirp gaps.  Do not treat the quotient
expansion as a replacement for this defect spread; the two are independent
arithmetic axes of the final zero-mode problem.



### 21. Effective-pitch sectors interpolate LCM expansion

On a sector where one designated row satisfies
[
mathcal E(k_i)=Q_0(|k_i|)/|k_i|^{1/3}ge n^sigma,
]
the fixed-value fibre is
[
n^{alpha(sigma)+o(1)},
qquad
alpha(sigma)=max(1,5/3-sigma).
]

The low-relative-LCM counting argument therefore improves to
[
#{V:Q(V)le R}
ll
n^{alpha(sigma)+o(1)}R^3.
]

A near-full sector forces
[
oxed{
Q(V)ge
n^{min(1/3, 1/9+sigma/3)-o(1)}.
}
]

Thus the relative LCM exponent interpolates from (1/9) unconditionally to
(1/3) at the squarefree-like endpoint.

Durable:
- `notes/a04-effective-pitch-lcm-dispersion.md`
- checkpoint / regression

### 22. Cube-powerful quotient normal form

Every quotient has a unique decomposition
[
|k|=r^3c,qquad c	ext{ cube-free}.
]
The effective-pitch factor controls
[
oxed{cll_Pmathcal E(k)^6}.
]

Hence on the small-effective-pitch sector
[
mathcal E(k)le n^sigma,
]
[
cle n^{6sigma+o(1)},
qquad
rge n^{1/3-2sigma-o(1)}.
]

If all three rows lie in this sector, the universal quotient-LCM expansion
forces the cubic cores themselves to satisfy
[
oxed{
rac{operatorname{lcm}(r_0,r_1,r_2)}
{min_i r_i}
ge
n^{1/27-6sigma-o(1)}.
}
]

So the hard complement is a three-modulus system of large, multiplicatively
dispersed natural cubic moduli (r_i^3).

Durable:
- `notes/a04-cube-powerful-quotient-core.md`
- checkpoint / regression

### 23. Cubic-core triple CRT code

For fixed ((r_0,r_1,r_2)), the common inner score satisfies
[
T(V)equiv T(U_i)pmod{r_i^3}
qquad(i=0,1,2).
]
Even allowing all small cube-free coefficients (c_i) and all first primes,
the exact physical fibre is
[
oxed{
ll
n^{o(1)}
left(
1+rac{n^{2+6sigma}}
{R_{m core}^3}
ight),
qquad
R_{m core}
=
rac{operatorname{lcm}(r_0,r_1,r_2)}
{min r_i}.
}
]

Using the previous core-LCM bound,
[
oxed{
	ext{fixed core-triple fibre}
le
n^{17/9+24sigma+o(1)}.
}
]
Therefore a near-full cube-powerful fan realizes at least
[
oxed{
n^{1/9-24sigma-o(1)}
}
]
different cubic-core triples.

For (sigma=1/324):
[
r_ige n^{53/162-o(1)},quad
R_{m core}ge n^{1/54-o(1)},quad
|operatorname{supp}(r_0,r_1,r_2)|
ge n^{1/27-o(1)}.
]

Durable:
- `notes/a04-cubic-core-triple-crt.md`
- checkpoint / regression



### 24. Cubic-core modulus sets have optimal shifted additive energy

On a near-full cube-powerful row,
[
|{r}|ge n^{1/3-6sigma-o(1)}.
]
After dyadic localization the physical modulus set
[
mathcal M={r^3}
]
retains the same exponent.

For every fixed (S>0), the equation
[
x^3+y^3=S
]
has only (S^{o(1)}) positive solutions because (x+ymid S) and the
sum fixes the product.  Therefore
[
oxed{
E^+(mathcal M), E_*^+(mathcal M)
ll
|mathcal M|^{2+o(1)}.
}
]

This gives the optimal energy hypotheses for A09's arbitrary-dyadic
Baker--Munsch--Shparlinski adaptation.

Durable:
- `notes/a04-cubic-core-sparse-moduli-energy.md`
- checkpoint / regression

### 25. Full exact residue projector keeps the square-root sparse loss

For dyadic
[
mathcal M={r^3},qquad |mathcal M|=K,qquad r^3asympmathfrak R,
]
Ramanujan decomposition plus the same optimal energy on every divisor layer
proves
[
oxed{
sum_{minmathcal M}
left|
sum_{nequiv b_mpmod m}c_n
ight|^2
ll
rac N{mathfrak R}
K^{1/2+o(1)}
left[
1+
left(1+rac{mathfrak R^2}{N}ight)^{1/4}
ight]
sum|c_n|^2.
}
]

The proof incorporates **all** zero and imprimitive additive characters.
Thus the primitive/imprimitive character bookkeeping is no longer the
structural blocker in the cubic-core sector.

Physically,
[
r^3mid T(U)-T(V)
]
is an exact denominator bridge, and
[
N/mathfrak Rasymp p,c.
]
The remaining analytic loss is therefore the normalized exact-lift length
(pc), together with A01's reciprocal-row/coherent zero-(eta)
projection.

Durable:
- `notes/a04-full-cubic-modulus-residue-large-sieve.md`
- checkpoint / regression

### 26. Hard sector = huge affine matching of prime-cube values

In the cube-powerful sector,
[
k_i=arepsilon_i c_i r_i^3,
qquad
c_ile n^{6sigma+o(1)}.
]
Pigeonholing the three signs and (c_i)'s preserves a subfan of size
[
n^{2-18sigma-o(1)}.
]

Put
[
q_i=p_i r_i^3.
]
The common inner score gives two fixed affine relations
[
arepsilon_0c_0q_0-arepsilon_1c_1q_1=T_0-T_1,
]
[
arepsilon_0c_0q_0-arepsilon_2c_2q_2=T_0-T_2.
]

A fixed (q_0) determines (p_0,r_0), then one exact inner pair score, so
its physical fibre is (n^{o(1)}).  Therefore the subfan contains
[
oxed{
n^{2-18sigma-o(1)}
}
]
distinct values
[
q_0=p_0r_0^3
]
whose two fixed affine transforms are again prime-times-cube values.

After dyadic localization this becomes a fixed-scale incidence problem
among three sets
[
{p r^3:pasymp n^2, rasymp R_i}.
]

Durable:
- `notes/a04-affine-prime-cube-matching.md`
- checkpoint / regression

### 27. The affine prime-cube target must retain cube-free slopes

The unrestricted affine matching statement is too broad.  There is a
conditional Bateman--Horn obstruction even with relative cube-core LCM
dispersion: for coprime (C,D),
[
q_0=pR^3,quad q_1=(p+2)(CR)^3,quad q_2=(p+8)(DR)^3
]
satisfy
[
q_1=C^3q_0+2C^3R^3,qquad
q_2=D^3q_0+8D^3R^3,
]
and have relative cube-core LCM ((CD)^3).  The admissible prime tuple
(p,p+2,p+8) is predicted to give (n^{2-o(1)}) examples when
((CD)^3ge n^{1/9}).

This does **not** attach to the physical A04 fan: its slopes are
(d_0/d_i=arepsilon_0c_0/(arepsilon_ic_i)) with each (c_i)
cube-free.  A ratio of signed cube-free integers is a rational cube only
when it is (+1) or (-1).  Thus the actual slope is either non-cube or
exactly (pm1); nontrivial cube slopes (C^3,D^3) are excluded.

The actual shifts are also not free: they are the pair-score differences
(T_0-T_i).  The corrected successor is therefore the
**cube-free-slope, physical-shift affine matching**:
[
T_i-S=d_i p_i r_i^3,qquad d_i=arepsilon_i c_i,quad
T_i=T(U_i).
]

Split:
1. (c_i=c_0): shifted/reflected prime-cube relations with slopes
   (pm1), and
   (gcd(r_i,r_j)^3mid T_i-T_j);
2. (c_i
e c_0): choose a fixed prime valuation
   (v_ell(c_0/c_i)
otequiv0pmod3) and exploit it jointly in the two
   affine relations.

Durable:
- `notes/a04-cube-free-slope-affine-target.md`
- `checkpoints/a04-cube-free-slope-affine-target.md`
- `experiments/a04_prime_cube_affine_obstruction.py`

Exact finite regression found 83 primes (pin[101,20000]) with
(p,p+2,p+8) all prime; the sample (p=101,R=5,C=2,D=3) verifies
the affine identities and relative-LCM ratio (216).

### 28. Unequal cube-free rows have a rigid p-adic valuation triangle

For (X_i=T_i-S=d_i p_i r_i^3), (d_i=arepsilon_i c_i), fix
(ellmid c_0c_1c_2).  Since (ell<p_i), write
[
e_i=v_ell(c_i)in{0,1,2},qquad
w_i=e_i+3v_ell(r_i).
]
Then (v_ell(X_i)=w_i).  Whenever (e_i
e e_j), the two valuations
are distinct modulo 3, so
[
v_ell(T_i-T_j)=min(w_i,w_j).
]

If ((e_0,e_1,e_2)) is a permutation of ((0,1,2)), the three (w_i)
are pairwise distinct.  The fixed outer score differences must have exactly
two equal minimal (ell)-adic valuations, on the two edges incident to
the unique minimum row; the opposite edge has strictly larger valuation.
The minimum also fixes that row's (v_ell(r_i)).

This is a new exact outer-triple filter for the unequal-cube-free branch.
It does not itself give a power saving: the next step is to accumulate the
local patterns over the prime support of (c_0c_1c_2), or reduce to the
pairwise-coprime coefficient case.

Durable:
- `notes/a04-cube-free-valuation-tournament.md`
- `checkpoints/a04-cube-free-valuation-tournament.md`
- `experiments/a04_valuation_tournament.py`

Exact regression: five valuation patterns pass, including all three
permutations of the strict ((0,1,2)) pattern.

### 29. Coefficient-prime support splits into fixed outer divisors or prime moduli

For a prime (ellmid c_0c_1c_2):

- if (ell) divides two coefficients (c_i,c_j), then
  (ellmid T_i-T_j);
- if (ell) divides only (c_i) and divides neither adjacent outer
  difference, then the non-cancelling valuation formula forces
  (ell
mid r_jr_k).

Partition the coefficient prime support into six classes: three assigned
to fixed outer differences (D_{ij}=T_i-T_j), and three exclusive-core
classes.  At least one class product is at least
(operatorname{rad}(c_0c_1c_2)^{1/6}).

Hence every unequal-coefficient fan has one of:
1. a large squarefree divisor of a fixed outer score difference;
2. a large exclusive modulus coprime to the other two cores, modulo which
   both other first primes lie in explicit residue classes;
3. a low-radical coefficient remainder.

The second branch is a concrete prime-progression interface; it retains the
same row parameter and is narrower than a generic shifted-prime-cube
estimate.

Durable:
- `notes/a04-exclusive-coefficient-prime-dichotomy.md`
- `checkpoints/a04-exclusive-coefficient-prime-dichotomy.md`
- `experiments/a04_exclusive_coefficient_primes.py`

Exact regression checked 210,681 local valuation configurations.

### 30. The second-eliminant degeneracy is only the fixed-sum outer locus

The root-free second eliminant
[
mathcal K_{012}(D_{01},D_{02})
]
is nonzero.  Its pullback can vanish identically only if the map
[
Phi:(y,z)mapsto(D_{01}(y,z),D_{02}(y,z))
]
is non-dominant.

In inner symmetric coordinates (u=y+z,v=yz), write outer pair
coordinates ((s_i,p_i)) and
(alpha_i=s_i-s_0,eta_i=p_i-p_0).  Then
[
D_{0i}
=-eta_i u^2+alpha_iuv+A_i u+B_i v+C_i.
]
If the outer coefficient points are non-collinear, the (u^2)
coefficient of the Jacobian is
[
2(alpha_1eta_2-eta_1alpha_2)
e0.
]
If they are collinear, parameterize their line by (t).  The two
differences are an invertible linear transform of the linear/quadratic
coefficients (L,Q) of (R(U(t),V)); their Jacobian has (v)-coefficient
(-alpha^3), nonzero unless the line is vertical in ((s,p)).
Therefore
[
Phi	ext{ non-dominant}iff s_0=s_1=s_2.
]

Since a nonzero (mathcal K) cannot vanish identically on a dominant
image, the second-eliminant degeneracy forces all three outer pair sums
to coincide.  There are at most
[
sum_s m_s^3le n^4
]
such ordered outer triples, while the marked graph forces
(n^{6-o(1)}) rich three-row fans.  Thus the degenerate fans are negligible,
and (n^{6-o(1)}) generic rich fans remain.

This removes the second-eliminant algebraic non-dominance branch at the
full forced scale.  A03's saturation audit shows the raw prime divisibility
is nevertheless automatic from the original scalar score, so the
second-eliminant sparse-modulus route is closed unless an independent
saturated condition is found.

Durable:
- `notes/a04-second-eliminant-degeneracy-fixed-sum.md`
- `checkpoints/a04-second-eliminant-degeneracy-fixed-sum.md`
- `experiments/a04_second_eliminant_dominance.py`

Exact regression passes for non-collinear, collinear-nonvertical, and
fixed-sum cases.

### 31. Exact A04-to-A01 opposite-row covariance switching

A04 now has the exact row-level form of the off-diagonal A01 covariance.

For chord rows (g,h), take two transitions with equal nonzero lift
difference (K):
[
k(c)-k(c')=k(d)-k(d')=K.
]
The corresponding A01 covariance atom is
[
z_coverline{z_{c'}}overline{z_d}z_{d'}.
]
Cross-switching to ((c,d)) and ((d',c')), with centered residue
(delta=ho_p(g-h)), gives:
- opposite residue rows (delta,-delta);
- quotient lifts (k_+,k_-) satisfying (k_++k_-=0);
- exact coefficient product
  [
  (z_coverline{z_d})(z_{d'}overline{z_{c'}})
  =z_coverline{z_{c'}}overline{z_d}z_{d'}.
  ]

The original covariance weight (1/(N_gN_h)) remains attached to the
switched pair; it must not be replaced by (1/(N_delta N_{-delta})).

The same-orientation collision switch has lift sum (2K); the
conjugated covariance switch has lift sum zero.  This distinction is
essential.

Durable:
- `notes/a04-switching-row-covariance-midpoint.md`
- `checkpoints/a04-switching-row-covariance-midpoint.md`
- `experiments/a04_switching_row_covariance.py`

Exact complex/integer regression passes for both switch orientations.

**Next theorem:** a paired opposite-row chirp/Bessel estimate for the
zero-sum-lift family, retaining the original (1/(N_gN_h)) weights and
the rank-one coefficient product.  The unrestricted rank-one chirp
estimate is false; the zero-sum opposite-row structure is the additional
hypothesis to test.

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

The generic A04 rich fan is now a **quotient-LCM dispersed physical fan**,
not a commensurate/root-lane fan.

After current trimming, almost all common neighbours simultaneously have:

- three distinct genuine first primes;
- near-injective prime-triple code;
- absolute-six-to-one two-resultant code;
- (min_i|k_i|ge n^{1-o(1)});
- at least (n^{1/3-o(1)}) quotient values on every outer row;
- relative quotient LCM
  [
  rac{operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
       {min_i|k_i|}
  ge n^{1/9-o(1)};
  ]
- stronger near-linear fixed-value exclusion whenever the quotient has a
  large cube-free effective pitch;
- and the fixed Lai--Wu ordinary-defect spread
  (n^{ho+delta/2-o(1)}).

The live A01 endpoint remains
[
sum_{p,t}W_p(t)^2ll n^{1+o(1)}
]
or the equivalent medium/small-row exact-carry zero mode.

### Highest-yield A04 successor

The live A04/A01 object is now the **paired opposite-residue,
zero-sum-lift covariance**:
[
(g,h,K)longmapsto(delta,-delta,k_+,-k_-),
qquad k_++k_-=0,
]
with the original weight (1/(N_gN_h)) and the physical rank-one
coefficient product preserved exactly.

The next theorem should prove a paired chirp/Bessel estimate for this
restricted family.  Do not take absolute values separately on the two
transitions, and do not replace the original row normalization by the
crossed-row sizes.  The unrestricted rank-one endpoint-chirp bound is
known false; the paired opposite-row zero-sum condition is the live
additional structure.

Parallel arithmetic route:
- retain the actual signed cube-free slopes and physical pair-score shifts;
- use the valuation/divisor/progression dichotomy from §§28--29 for the
  unequal-coefficient branch;
- treat the equal-cube-free (pm1)-slope branch as a shifted/reflected
  prime-cube problem.

The second eliminant's fixed-sum dominance classification in §30 is a
geometric audit only.  A03 proved the raw pullback has a (G^2) factor, so
(p\mid\mathcal K) is not an independent modulus.  Do not restart the
unsaturated eliminant route.


## Integration rule

Do not edit global `STATUS.md` or `HANDOFF.md` from this branch.
