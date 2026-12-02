# A03 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/4

Branch: research/a03-resultant-energy

Workstream: Additive / multiplicative / gcd / quotient energy of resultants

## CLAIM

PROVED — four substantive reductions; Issue remains OPEN only at the colored
additive-incidence interface.

### Checkpoint 1 — multiplicative / quotient rigidity and square normal form

For each scalar level t:
- E_x(t)=E_div(t)<<M^eta m_t^2;
- distinct resultant supports have essentially maximal product/quotient sets;
- the elementary absolute-gcd tail is
  C_t(G)<<M^eta m_t min(m_t,M^4/G);
- with X=3aq+2bh and
  C_t(h)=3a^2h^4+(12ac-4b^2)h^2-12ath,
  36a^2R=X^2+C_t(h);
- outside X'=+/-X, fixed (t,h,h',R-R') fibres are divisor-sized;
- the X'=+/-X resonance is fifth scale.

### Checkpoint 2 — divisor-injective additive pair code

For a same-scalar record pair set
u=C_t(h)-C_t(h'), v=X^2-X'^2. Then

36a^2(R-R')=u+v.

The u=0 and v=0 branches are each O(M^eta n^5), while every fixed
(t,u,v) with uv!=0 has O(M^eta) actual lifts.

### Checkpoint 3 — fixed-power resultant gcd is negligible

If R=product_i a_i and R'=product_j b_j are the four true cross-gap
factorizations, then

gcd(|R|,|R'|) <= product_{i,j}gcd(|a_i|,|b_j|).

Thus gcd(R,R')>=M^gamma forces one of sixteen genuine disjoint cross-gap
pairs to have gcd >=M^(gamma/16).  The existing actual mixed-gcd transfer
then makes this power-small for every fixed gamma>0.  The surviving gcd is
only M^o(1) at exponent scale.

### Checkpoint 4 — centered mixed-resultant rectangle energy

On a true root-pair rectangle define base/increments
rho,kappa for h, tau,sigma for t, and xi,zeta for X.  With
B=12ac-4b^2 and

K=6h^2+6h(rho+kappa)+2rho^2+3rho*kappa+2kappa^2,

define

W_square
=
18a^2 Delta_square R
-3a^2 rho*kappa*K
-B rho*kappa
+6a(kappa*tau+rho*sigma).

Then exactly

W_square=xi*zeta.

The quadratic root potential phi(z)=3az^2+2bz is divisor-Sidon, which gives
uniform pair-increment fibres O(M^eta n^2). Therefore:
- fixed W!=0 rectangle fibre: O(M^eta n^4);
- arbitrary-rectangle W=0 fibre: O(M^eta n^6);
- full centered weighted energy: sum_W N(W)^2<<M^eta n^12;
- A04's n^(8-o(1)) genuine rectangle reservoir attains
  n^(4-o(1)) distinct nonzero centered values.

On A02's same-level diagonal cross-switch family the zero branch is also
fourth scale, so every exact W has O(M^eta n^4) lifts. Hence for scalar
eighth mass T,

sum_W N_same(W)^2 << M^eta n^4 T,
#supp(W) >> M^(-eta) T/n^4.

At T>=n^(5+delta), at least n^(1+delta-o(1)) distinct exact centered values
occur already on the same-level collision family.

For the pure cube, W_square=9cd, exactly the product of A02's row/column
square-defect increments.

## IMPACT

A03 has eliminated as possible positive-power inverse mechanisms:
- large multiplicative energy;
- repeated quotient concentration;
- small multiplicative carriers;
- fixed-power common resultant gcd;
- local repeated additive labels and both pair-code coordinate degeneracies.

The new centered rectangle label supplies the weighted energy upper requested
by A09, at the near-minimal n^12 scale, and plugs directly into A02's
first-prime switching identity.

The live bottleneck is now not raw resultant energy. It is whether enough
same-level / first-prime colored cross-switch mass survives across the prime
band to exploit the centered exact-energy and modular-dispersion bounds.

## EXPONENT LEDGER

- fixed (t,R), fixed cell, divisor losses: M^eta;
- E_x,E_div: M^eta m_t^2;
- u=0, v=0: M^eta n^5;
- nonzero (t,u,v) fibre: M^eta;
- gcd(R,R')>=M^gamma: power-small for every fixed gamma>0;
- arbitrary fixed nonzero centered W rectangle fibre: M^eta n^4;
- arbitrary centered W energy: M^eta n^12;
- same-level fixed centered W fibre: M^eta n^4;
- same-level centered W energy: M^eta n^4 T;
- same-level centered support at T>=n^(5+delta):
  n^(1+delta-o(1)).

## DURABLE FILES

Checkpoint 1:
- notes/a03-resultant-energy-dispersion.md
- experiments/a03_resultant_energy_checks.py
- checkpoints/a03-resultant-energy-dispersion.md

Checkpoint 2:
- notes/a03-nondegenerate-pair-code.md
- experiments/a03_pair_code_checks.py
- checkpoints/a03-nondegenerate-pair-code.md

Checkpoint 3:
- notes/a03-resultant-gcd-transfer.md
- experiments/a03_resultant_gcd_transfer_checks.py
- checkpoints/a03-resultant-gcd-transfer.md

Checkpoint 4:
- notes/a03-centered-mixed-resultant-energy.md
- experiments/a03_centered_mixed_resultant_checks.py
- checkpoints/a03-centered-mixed-resultant-energy.md

All exact finite regressions passed on the three standard cubic fixtures.

## OBSTRUCTIONS / PARALLEL INPUTS

A08 proves pointwise separated-resultant closure false even after one generic
first-prime mark.  A04 proves no superquadratic single-prime graph surplus is
forced.  A09 closes the raw mixed-resultant zero branch and forces
n^(8/5-o(1)) nonzero raw mixed-resultant support.

These results agree with the A03 conclusion: the next gain must be
cross-prime / colored and global, not another local resultant cut.

## NEXT

Audit the first-prime marking exponent ledger on same-level cross-switches.

Use the exact fourth-scale W fibre and the prime-band residue-energy estimate
from checkpoint 4. Determine whether the existing colored mass lower beats
the modular Cauchy barrier. If yes, derive the signed/incidence gain. If no,
record the exact exponent deficit and hand that single missing factor to
A01/A02/A04/A09.

Do not return to generic BSG, generic sum-product, or positive-power gcd.


## CHECKPOINT 5 — many-prime centered support and colored n^5 joint code

New durable proof:
- notes/a03-colored-centered-energy-interface.md
- checkpoints/a03-colored-centered-energy-interface.md

### Same-level first-prime extraction

The heavy-level theorem's m_t is already the prime-marked multiplicity.
After trimming,

H_mark=n^(4-o(1)),
m_t>=n^(1+delta/2-o(1)).

Each scalar t has only O(1) first-range prime divisors. Selecting the most
popular attached prime p_t on each retained level therefore gives

sum_t m_{t,p_t}^2
>=n^(5+delta/2-o(1))

same-exact-level, same-genuine-first-prime pairs.

The p|DeltaSigma branch is fifth scale by A02 and may be removed.

For one p, the injective p-core has at most n^3 p-divisible four-root
records, and max_t c_t<=M^eta n^2, so one p carries at most M^eta n^5
same-level pair mass. Hence the surplus occupies at least

n^(delta/2-o(1))

distinct real first primes.

The same-level centered fixed-W fibre from checkpoint 4 is M^eta n^4.
Therefore the colored surplus attains at least

n^(1+delta/2-o(1))

exact centered W values.

### Rich-fan centered energy

For one A04/A09 popular nonresonant outer pair U with
k_U=n^(2-o(1)) common neighbors,

W_square=-xi_U[Theta(V_1)-Theta(V_0)],
xi_U!=0.

The global exact Theta-difference fibre is M^eta n^2, so inside one fan:

- fixed W fibre: M^eta n^2;
- centered support: n^(2-o(1));
- centered energy: n^(6+o(1)).

A09's Jing--Wu trimming leaves n^(4-o(1)) popular outer pairs and bounds
the multiplicity of one outer shift sigma=(Delta t,Delta h,Delta q) by
n^(1+rho). Thus a fixed (sigma,W) contains at most
n^(3+rho+o(1)) rectangles, while total retained rectangle mass is
n^(8-o(1)). Consequently

# {(Delta t,Delta h,Delta q,W_square)} >= n^(5-o(1))

and the joint energy is at most n^(11+o(1)).

### Updated live barrier

The generic first-prime secant slope is local to one record. It does not
force p|W, p|Delta_square R or a bounded residue menu for W modulo p.
A08 independently shows that all current local generic-secant conditions
can coexist with separated resultants.

Thus the remaining A03 bottleneck is a weighted cross-prime
incidence/cancellation theorem coupling the real first-prime coordinate to
the exact near-minimal centered/shift code. Another generic one-label energy
estimate is not competitive.

## NEXT

1. Use A02 natural coordinates to test whether fixing W collapses enough of
   (DeltaSigma,DeltaTau,Delta h,Delta q) to improve the first-prime modular
   fibre.
2. Monitor A01/A02/A04/A09 for an actual modulus-transfer or signed
   cross-prime theorem and integrate immediately.
3. If no transfer exists, formulate and try to refute the precise weighted
   cross-prime statement using A08-style actual-root countermodels.


## CHECKPOINT 6 — near-injective two-potential code

Files:
- notes/a03-two-potential-code.md
- experiments/a03_two_potential_code_checks.py
- checkpoints/a03-two-potential-code.md

Define
A=phi(x)+phi(w), B=phi(y)+phi(z), phi(u)=3au^2+2bu.
Then X=A-B and Y=3aTau+2bSigma=A+B.

Completing the square shows a fixed pair-potential sum has M^eta actual
root-pair lifts, hence every fixed (A,B) has M^eta four-root lifts without
fixing the scalar level. For any marked family of mass H,

sum_{A,B} m(A,B)^2 << M^eta H.

For two records and their cross-switch,

W_square=-DeltaA DeltaB,
4W_square=(DeltaX)^2-(DeltaY)^2.

Thus the centered label is the product of differences of two physical,
near-injective quadratic pair-potential coordinates.

## CHECKPOINT 7 — genuine first-prime layer saturation

Files:
- notes/a03-first-prime-layer-saturation.md
- checkpoints/a03-first-prime-layer-saturation.md

On a dyadic upper band B_lambda>=n^(5+delta), the one-prime ell^2 inverse
forces all but an n^(-delta/2+o(1)) fraction of the genuine first-prime
interval

p ~ lambda^4 n^2/D

to be heavy-rich. Every heavy-rich p carries

H_p >> lambda^4 n^2

actual heavy four-distinct p-marked records.

For lambda>=n^(-delta/16),

N_rich >= n^(2-delta/4-o(1)),
H_p    >= n^(2-delta/4-o(1)).

By checkpoint 6, each such prime occupies the same scale of distinct
(A,B)-coded physical edges. This proves that the residual is genuinely
many-color: almost the whole first-prime band is populated, but each single
color remains only baseline-dense.

## CHECKPOINT 8 — same-level centered fibres improve from n^4 to n^3

Files:
- notes/a03-third-scale-centered-fibre.md
- checkpoints/a03-third-scale-centered-fibre.md

For pair vertices U=(x,w), write
T(U)=P(x)+P(w), Phi(U)=phi(x)+phi(w).
Let A(tau,xi) count pair-pairs with DeltaT=tau and DeltaPhi=xi.

Using the existing true fixed-level ordinary-square curve theorem,

A(tau,xi) << M^eta n

whenever tau!=0 and xi!=0. Also

sum_tau A(tau,xi) << M^eta n^2.

For same-level record pairs the outer and inner cubic pair shifts coincide,
while W_square=-xi zeta. Thus for fixed W!=0 and tau!=0,

N_same^*(W) << M^eta n^3.

The exceptional sectors W=0 or tau=0 have total mass only M^eta n^4.
Consequently for same-level mass T above the fifth scale,

sum_W N_same(W)^2 << M^eta n^3 T,

and after the fourth-scale deletion

#supp(W_square) >> M^(-eta) T/n^3.

Hence:
- full T>=n^(5+delta) forces n^(2+delta-o(1)) exact centered values;
- retained marked same-prime reservoir >=n^(5+delta/2-o(1)) forces
  n^(2+delta/2-o(1)) exact centered values.

This gains one complete power of n over checkpoint 4 and pushes exact
centered support beyond one first-prime residue space p~n^(2-o(1)).

## UPDATED LIVE BARRIER

A02 has now paid every one-coordinate assigned-prime degeneration, so the
surviving same-(p,t) cross-switch reservoir satisfies

p does not divide xi*zeta=W_square.

A01 supplies a super-fifth same-(p,t) reservoir and strong cofactor
determinant separation. A09 independently reaches n^(6-o(1)) exact raw and
centered four-coordinate code support.

The only substantive A03 survivor is assigned-prime nonzero multiplicative
correlation: many broad exact products W_square may still collapse modulo
their own prime colors.

Highest-value next step: combine checkpoint 8's third-scale exact W fibre
with A01's row-normalized determinant/cofactor orthogonality. Do not return
to generic resultant energy, quotient energy, gcd, or uncolored incidence.


## CHECKPOINT 9 — A04 second eliminant saturates by the original scalar square

Files:
- notes/a03-a04-eliminant-saturation-audit.md
- experiments/a03_a04_eliminant_saturation_audit.py
- checkpoints/a03-a04-eliminant-saturation-audit.md

For A04's root-free second eliminant K(D1,D2), pulled back through the two
actual achieved row-resultant differences, the score polynomial

G(Y,Z)=P(Y)+P(Z)-T0

satisfies

G(Y,Z)^2 | K(D1(Y,Z),D2(Y,Z)).

On the score curve, each first eliminant has both Y and Z as roots, so the
second Sylvester matrix has corank at least two modulo every height-one
factor of the squarefree polynomial G.

Hence on an actual edge K=t^2 L. The raw implication p|K contains the
original p|t information twice and is not an independent modulus transfer.

Exact fixture:
P=X^3, U0=(1,4), U1=(2,6), U2=(3,8), V=(5,7),
t=-403=-13*31, D1=87, D2=48,
v_31(K)=2 and K/t^2=24 mod 31.

So p need not divide the saturated quotient.

## CHECKPOINT 10 — pointwise harmonic-row subpower target is false at critical height

Files:
- notes/a03-critical-harmonic-row-obstruction.md
- experiments/a03_critical_harmonic_row_obstruction.py
- checkpoints/a03-critical-harmonic-row-obstruction.md

The sufficient target

H_p(t)=sum_{g:C_g(t)>0} 1/N_g << n^o(1)

is false even with

p~n^2, M~n^2,

globally injective root scores, locally generic first-prime secants and
injective exact (t,j,j') cells.

Use Choudhry's full (P,Q) identity with a prime Eisenstein norm

p=P^2-PQ+Q^2.

Then t=(P+Q)p.  A short p^(1/4) parameter interval, bounded-degree
hypergraph deletion, and a cube-score filler independent set give

H_p(t) >> p^(1/8) ~ n^(1/4).

The remaining concentration is h_-=P+Q fixed. Thus the countermodel does
not enter main's broad-h high branch, but it decisively kills the pointwise
harmonic-row route from row-local data.

## CHECKPOINT 11 — exact (t,A,B,h) physical code has fibre at most 8

Files:
- notes/a03-exact-tab-h-code.md
- experiments/a03_exact_tab_h_code.py
- checkpoints/a03-exact-tab-h-code.md

With phi(u)=3au^2+2bu,

A=phi(x)+phi(w),
B=phi(y)+phi(z),
h=x-y-z+w,

every fixed nonzero exact (t,A,B,h) has at most eight ordered actual record
lifts.

Let s=x+w, r=s-h. Fixed A,B determine the two pair products from s,r. The
exact scalar equation becomes a quadratic in s with leading coefficient
-9a^2h.  If h=0 and t!=0 it becomes linear.

Thus the algebraic lifting problem disappears completely once h is retained.

## CHECKPOINT 12 — constant modular (A,B,h) code and Delta h cleanup

Files:
- notes/a03-modular-tab-h-code.md
- experiments/a03_modular_tab_h_code.py
- checkpoints/a03-modular-tab-h-code.md

If p does not divide 6a, p|t and p does not divide h, every fixed modular
(A,B,h) code has at most eight residue quadruple lifts. On the injective
first-prime root core this is also a physical record bound.

For the checkpoint-5 selected-prime same-level reservoir, pairs with

p_t | h-h'

are fifth scale. At one level t only n^o(1) exact h-shifts are multiples of
p_t, each costs at most E_t=sum_h m_{t,h}^2, and sum_t E_t << M^eta n^5.

Therefore the retained same-(p,t) reservoir may impose simultaneously

Delta A !=0 mod p,
Delta B !=0 mod p,
Delta h !=0 mod p.

## UPDATED LIVE BARRIER AFTER CHECKPOINT 12

Two tempting successors are now explicitly dead:

1. A04's unsaturated p|K eliminant is not a second modulus;
2. pointwise H_p(t)<<n^o(1) is false even at critical height.

A08 additionally shows that broad h alone is locally insufficient at
polynomial height, although its broad-h obstruction has M<<p^8 rather than
the critical M~n^2 geometry.

The genuinely untested intersection is therefore:

critical density + broad h + quantitative shared-root/common-neighbor reuse
+ the signed assigned-prime phase.

A03 now has the right physical coordinate system for that intersection:
the modular (A,B,h) code has constant fibres and surviving pair differences
are nonzero in all three coordinates.

## NEXT

Do not return to generic energy, pointwise harmonic rows, or another
elimination of the same score equation.

Highest-value successor:

1. carry h through the A01 row-normalized signed transform;
2. isolate the zero h-frequency from the nonzero h-frequencies;
3. use shared-root/common-neighbor provenance to attack the zero
   h-frequency, since broad h by itself is not enough;
4. test any claimed modulus transfer only after saturating by the original
   scalar score.


## CHECKPOINTS 13--25 — cross-row / fan / trace-family reduction

The branch subsequently proved and recorded:

- checkpoint 13: heavy levels force cross-row shared roots and transfer row-color differences to true endpoint score differences;
- checkpoint 14: weighted shared-root dichotomy and endpoint Fourier L2 saving;
- checkpoint 15: generic rich triple fans have absolute fibre <=6 for two achieved resultant differences;
- checkpoint 16: prime-triple and two-resultant codes are near-bijective at exponent scale;
- checkpoint 17: Hilbert-valued tensorization is free, so the missing theorem is scalar rather than vector-valued;
- checkpoints 18--23: pre-localized signed fan transfer, colored Gram correction, triple-prime colored large sieve, exact outer-coordinate deficit, and the one-factor shared-root deficit;
- checkpoint 24: nonzero score-row cubic covers are geometrically irreducible with pairwise distinct branch divisors;
- checkpoint 25: the natural row pushforward sheaf is induced/monomial with geometric monodromy contained in (G_m)^3 semidirect S_3, so generic bountiful/gallant trace-function theorems do not attach directly.

The live issue after checkpoint 25 was a family large sieve for many row-normalized induced degree-three correspondences, or an internal substitute preserving physical provenance.

## CHECKPOINT 26 — global row-size pruning

Files:
- notes/a03-global-row-size-pruning.md
- checkpoints/a03-global-row-size-pruning.md

For rows with N_g>=H,
[
sum_{p,t
e0}W_{p,ge H}(t)^2
ll M^{1+o(1)}/H^2.
]
At critical height this is n^{2+o(1)}/H^2.

A01 later strengthened this self-bootstrap on a maximal excess band to the sharp live scale
[
N_gle n^{delta/4+o(1)},
]
while a bad cell uses superlinearly many distinct row colors.

## CHECKPOINT 27 — sparse mutual-Sidon alone is insufficient

Files:
- notes/a03-sparse-mutual-sidon-coherence-obstruction.md
- experiments/a03_sparse_mutual_sidon_obstruction.py
- checkpoints/a03-sparse-mutual-sidon-coherence-obstruction.md

The abstract family
[
S_u={(x,x^2):xin X}+(u,-u)
]
has optimal pairwise mutual-Sidon energy for arbitrarily sparse rows, yet
[
L_u(r,s)L_u(s,r)
]
is independent of u. Thus row-size sparsity plus pairwise mutual-Sidon cannot by itself imply the missing family large sieve.

## CHECKPOINT 28 — genuine rows are also mutual-Sidon for swapped sums

Files:
- notes/a03-mutual-sum-sidon-reflection.md
- experiments/a03_mutual_sum_sidon_reflection.py
- checkpoints/a03-mutual-sum-sidon-reflection.md

For genuine derivative-potential row curves D_G,
[
D_G=c-D_H
]
can occur only in the pure-cubic exceptional case
[
kappa=0,quad c=0,quad H^2=-G^2.
]
The exceptional row-partner graph has degree at most two. Away from it, every fixed swapped potential sum has at most 576 actual row-pair lifts and
[
sum_{r,s}|L_G(r,s)|^2|L_H(s,r)|^2ll p^2N_GN_H.
]

## CHECKPOINT 29 — constant row fibre for a nonzero two-point shape

Files:
- notes/a03-two-point-antidiagonal-row-fibre.md
- experiments/a03_two_point_antidiagonal_row_fibre.py
- checkpoints/a03-two-point-antidiagonal-row-fibre.md

Write a potential point as (s,d) with s=U+V, d=U-V and Y=G^2.
For fixed s_1,s_2 and Delta!=0, the two equations saying
[
(s_1,d),quad(s_2,d+Delta)in D_G
]
have at most 40 pairs (G,d).

The elimination resultant in Y has degree at most ten in d. If it vanished identically, its top coefficients force successively
[
Delta^2+(s_1-s_2)^2=0,qquad
8kappa+3(s_1+s_2)=0,
]
and then a nonzero d^8 coefficient
[
3(s_1-s_2)^4/256.
]

Thus one fixed nondegenerate sparse anti-diagonal shape cannot be reproduced in polynomially many genuine rows.

## CHECKPOINT 30 — direct physical swapped-row family large sieve

Files:
- notes/a03-physical-swapped-row-family-large-sieve.md
- checkpoints/a03-physical-swapped-row-family-large-sieve.md

For a dyadic row range H<=N_g<2H, arbitrary physical chord weights |a_e|<=1, and
[
L_g(r,s)=sum_{e=(x,y)in R_g}a_e e_p(rphi(x)+sphi(y)),
]
the normalized swapped tensors satisfy
[
sum_{r,s}
left|
sum_galpha_g
rac{L_g(r,s)L_g(s,r)}{N_g}
ight|^2
le
24n,p^2sum_g|alpha_g|^2.
]

The physical input is that one fixed swapped-potential code has at most 12n actual lifts over all row colors.  The normalized code matrix has column absolute sum <2H and row absolute sum <=12n/H, so Schur gives squared norm <=24n. Summing dyadic scales costs only a logarithm.

This supplies internally, without sheaf theory, the n-scale family large sieve that checkpoint 25 had left as an external target.

## ABSORBED LATEST PARALLEL FRONTIER

A01 has now self-bootstrapped a maximal excess band to
[
N_gle n^{delta/4+o(1)}
]
and one bad exact (p,t) cell with at least
[
n^{1+delta/2-o(1)}
]
active tiny rows. It also exposes the exact p-adic lifted-root normal form
[
V_p(x)+V_p(w)-V_p(y)-V_p(z)
=
(peta,K-eta),
]
with a common shifted vector on superlinearly many horizontal row colors.

A02 has classified local fibre/cycle routes as insufficient and isolates the same superlinear active-row theorem. A09 carries a fixed Lai--Wu saving into the genuine first-prime colored ordinary-defect energy.

## CURRENT NEXT

The induced-family / row-sheaf large-sieve subproblem is no longer the blocker: checkpoint 30 supplies the required n-scale physical operator.

The remaining endpoint is the exact-carry / zero-auxiliary-frequency projection.

Highest-value successors:

1. combine checkpoint 30 with A01's lifted-root carry coordinate, keeping the exact quotient digit until after the row-family estimate;
2. equivalently, lift the swapped-potential code by one exact switching / ordinary-defect coordinate, where checkpoints 11--12 give constant fibres, and quantify precisely the loss when that coordinate is projected to zero frequency;
3. if the projection still costs a full n, use the superlinear number of tiny active rows plus A09's colored defect dispersion to force a contradiction at that exact projected fibre.

Do not return to generic resultant multiplicative/quotient energy, bountiful/gallant sheaf search, or local bounded-cycle identities.


## CHECKPOINT 31 — final n-loss = one physical zero-mode projection

Files:
- notes/a03-final-zero-mode-projection.md
- checkpoints/a03-final-zero-mode-projection.md

For a same-row chord pair re-paired as U=(x,w), V=(y,z), define
[
T=P(x)+P(w),quad
A=phi(x)+phi(w),quad
B=phi(y)+phi(z).
]

At fixed exact carry t:

- fixed (t,T,A,B) has at most 36 physical lifts;
- projecting away T gives the exact O(n) bucket from checkpoint 30;
- equivalently, retaining ordinary defect h=(x+w)-(y+z) gives the earlier
  exact (t,A,B,h) fibre <=8.

Thus checkpoint 30's factor n is exactly one genuine zero-frequency
projection, matching A02's beta=0 endpoint. A09's colored Lai--Wu saving
shows the surviving heavy cells are broad in h, but positive broadness alone
does not cancel the zero mode.

## CHECKPOINT 32 — long-gap local resultant cuts are linearly sharp

Files:
- notes/a03-long-gap-affine-resultant-obstruction.md
- experiments/a03_long_gap_affine_resultant_obstruction.py
- checkpoints/a03-long-gap-affine-resultant-obstruction.md

A08's critical affine taxicab family lies entirely in A07's long-cross-gap
branch. Its four cross gaps are
[
L_i(r)=pD_i+r d_i,qquad 1le rlesqrt p,
]
with fixed nonzero D_i, so every gap is asymptotic to p and
[
R(r)=prod_iL_i(r)asymp p^4.
]

The p^3 r coefficient of R(r) is the nonzero integer
11868957186478563225600, hence distinct parameters have resultant
difference >>p^3|r-s|.

After stripping high powers of finitely many fixed bad primes, pairwise
linear-factor determinants force every good prime power of a resultant to
belong to one unique linear factor. Consequently each parameter has only
p^o(1) partners failing a prescribed large reduced-resultant ratio or a
cross-gap nondivisibility condition. A conflict-graph thinning retains
p^(1/2-o(1))=n^(1-o(1)) records satisfying all current A03 local resultant
cleanups.

Finite regression at p=1000003 retained all 1000 tested parameters under a
representative reduced-ratio threshold and both cross-gap nondivisibility
checks.

Therefore A07's long-gap branch cannot be closed below linear scale by any
further local strengthening of current A03 gcd/quotient/resultant cuts.

## LIVE FRONTIER AFTER CHECKPOINT 32

Latest A01/A02 reduce a maximal-excess counterexample to one exact
(p,t=pK) cell with

[
N_gle n^{delta/4+o(1)}
]

for every live row but

[
R_p(t)ge n^{1+delta/2-o(1)}
]

distinct active row colors.

With least residues
[
P(x)=ho_x+pL_x,
]
the exact carry is
[
(ho_x,L_x)+(ho_w,L_w)-(ho_y,L_y)-(ho_z,L_z)
=
(peta,K-eta),
qquad etain{-1,0,1}.
]

A08 proves the linear scale R_p(t)~n is attainable even at critical height,
with broad ordinary defect, long gaps and all local generic/resultant cuts.
So the only meaningful contradiction target is the sharp superlinear bound

[
R_p(t)ll n^{1+o(1)}.
]

The next A03 work should attack this lifted-root / row-normalized zero-mode
problem directly. No local resultant, generic sheaf, bounded-cycle or
support-only refinement can be decisive.


## CHECKPOINT 33 — fixed-carry lifted row operator

At fixed nonzero exact carry \(t\), retaining the code \((A,B,h)\) gives
a normalized row-family operator with squared norm at most
\(8D/H=M^{o(1)}\) on dyadic row size \(H\le N_g<2H\).  The only
remaining loss in the earlier physical row-family estimate is the
projection that forgets \(h\).

File: notes/a03-fixed-carry-lifted-row-operator.md.

## CHECKPOINT 34 — fixed-chord multi-carry fans are resultant-broad

For a fixed anchor chord \(c_*=(x_*,y_*)\), the normalized pinned
resultant
\[
\rho(c)=(x_*-z)(w-y_*)(w-z)
\]
has divisor-thin fibres: a fixed \(\rho\) determines a signed
three-factorization and hence only \(M^{o(1)}\) partner chords.  Therefore
A05's polynomially many exact carries already give polynomially many
distinct pinned resultants with near-maximal product/quotient expansion.

Files: notes/a03-fixed-chord-resultant-fibre.md,
checkpoints/a03-fixed-chord-resultant-fibre.md.

## CHECKPOINT 35 — pairwise separated pinned-resultant core

Greedy thinning leaves \(L^{1/2-o(1)}\) carries whose pinned resultants
are pairwise separated both additively and by reduced ratio.  This gives a
square carry-by-partner-row array after combining with A05's row-width
bound.

Files: notes/a03-pinned-resultant-separated-core.md,
checkpoints/a03-pinned-resultant-separated-core.md.

## CHECKPOINT 36 — affine two-star tracking rigidity

Two nondegenerate fixed-anchor affine stars whose exact carries and
normalized pinned resultants both track up to constants must have the same
moving direction or the trivial swapped/reversed direction.

Files: notes/a03-affine-pinned-tracking-rigidity.md,
checkpoints/a03-affine-pinned-tracking-rigidity.md.

## CHECKPOINT 37 — affine tracking is impossible at scale inside one score row

Every nonconstant affine chord lane meets a genuine irreducible score-row
cubic in at most three points.  Thus all affine tracking models from
checkpoint 36 contribute only O(1) points to A05's fixed-row fan.  A
positive integral translated-cube fixture confirms that the score-row
constraint is essential.

Files: notes/a03-affine-tracking-score-row-rigidity.md,
experiments/a03_affine_tracking_score_row_rigidity.py.

## CHECKPOINT 38 — bounded-degree nonlinear resultant trackers are row-exceptional

For two distinct fixed anchor chords, the map
\[
\Phi_{C,D}=(\rho_C,\rho_D):\mathbf A^2\to\mathbf A^2
\]
has nonzero Jacobian and is dominant.  A fixed nonzero degree-\(d\)
polynomial \(Q\) in the two pinned-resultant coordinates therefore pulls
back to a nonzero polynomial of degree at most \(3d\).  At most \(d\)
distinct irreducible score-row cubics can divide this pullback; every other
row contributes at most \(9d\) points by Bézout.  The row-specific image
curves have degree at most nine and any one image curve is shared by at most
nine row colors.  In particular, affine resultant-value trackers have at
most nine points per row (six in the equal-slope case).

Files:
- notes/a03-bounded-degree-resultant-trackers.md
- checkpoints/a03-bounded-degree-resultant-trackers.md
- experiments/a03_bounded_degree_resultant_trackers.py

Finite-field regressions passed for two cubic fixtures over primes 43 and
47, all nonzero score rows, all tested anchor pairs, and every affine slope.

## UPDATED LIVE FRONTIER

The latest A05 continuation changes priority on the maximal-excess band:
A01's self-bootstrap forces all live score rows to have
\[
N_g\le n^{\delta/4+o(1)},
\]
while one exact \((p,t)\) cell has at least
\[
n^{1+\delta/2-o(1)}
\]
records and hence at least
\[
n^{1+\delta/4-o(1)}
\]
active rows.  A05 therefore prioritizes the superlinear-many-tiny-rows
single-carry cell and its bounded fully-rainbow physical cycle; the
pointwise-linear multi-carry pinned fan remains a useful auxiliary branch,
not the primary maximal-band branch.

Main's latest carry-cycle audit also proves that carry-only phases telescope:
the exact carry is a cocycle of the integer vertex scores, so a closed
physical root cycle has no new cancellation from the carry alone.  The
nontrivial observable must retain a square-sum/Jacobi coordinate, cofactor
chirp, or mixed-resultant phase.

A03's new bounded-degree tracker theorem is now an input for the pinned
resultant side of this cycle problem.  The next task is to derive a
non-telescoping resultant/mixed-resultant cycle phase on A05's tiny-row
rainbow cycle, and to test whether any high-reuse alternative forces one
common bounded-degree tracker in two pinned-resultant coordinates.  Do not
return to carry-only cycle phases, affine-lane coefficient searches, generic
sum-product, or raw resultant gcd/quotient cuts.


## CHECKPOINT 39 — exact transition-sum lift and non-telescoping cycle code

For a record \(r=(x,y,z,w)\), define the cross-transition scores
\[
u=P(z)-P(x),\qquad v=P(w)-P(y),
\]
and their exact sum \(\Sigma=u+v\).  The original carry is
\[
t=v-u,\qquad
u=(\Sigma-t)/2,\qquad v=(\Sigma+t)/2.
\]

On the cleaned first-prime core, \(u,v\ne0\).  Each fixed nonzero cubic
difference has \(M^{o(1)}\) physical pair lifts, so every exact
\((t,\Sigma)\) fibre has \(M^{o(1)}\) records; fixing any one physical root
slot as well leaves at most \(3M^{o(1)}\).  Thus a maximal bad \((p,t)\)
cell has \(n^{1+\delta/2-o(1)}\) distinct exact transition-sum values.

In A01's endpoint-transition coordinates,
\[
t=\tau_{h_2}(\xi_2)-\tau_{h_1}(\xi_1),\qquad
\Sigma=\tau_{h_2}(\xi_2)+\tau_{h_1}(\xi_1).
\]
Because \(p\mid t\), the two chirps agree modulo \(p\), while exact
\(\Sigma\) retains their common integer lift.  This is the quotient-lift
coordinate that is lost by reducing to the first-prime residue too early.

For A05's cycle \(r_i=(x_i,x_{i+1},c_i,d_i)\), the labels
\[
\Sigma_i=P(c_i)-P(x_i)+P(d_i)-P(x_{i+1})
\]
have subpower fibres and can be added to the global rainbow-cycle
extraction.  Their cycle sum is
\[
\sum_i(P(c_i)+P(d_i))-2\sum_iP(x_i),
\]
which is not forced by the common carry or by the graph-cycle telescoping.
This supplies a non-telescoping transition observable.

The same coordinates give the exact resultant/Jacobi identity
\[
J^2=9a^2h_1^2h_2^2h^2+36a^2h_1h_2R,
\qquad J=h_2\xi_1-h_1\xi_2.
\]

Files:
- notes/a03-transition-sum-lifted-chirp-code.md
- checkpoints/a03-transition-sum-lifted-chirp-code.md
- experiments/a03_transition_sum_lifted_chirp_checks.py

Finite regression passed on a 32-root critical-height fixture over p=101:
8,640 retained records, maximum fixed nonzero cubic-difference fibre D=2,
maximum observed \((t,\Sigma)\) fibre 2 (bound 4), and maximum rooted
\((x,t,\Sigma)\) fibre 2 (bound 6).  All endpoint-chirp and resultant/Jacobi
identities passed.

## UPDATED LIVE FRONTIER AFTER CHECKPOINT 39

A01's latest continuation closes the arbitrary rank-one chirp shortcut:
physical weights can cancel the cubic phase, so the complete-field chirp
frame cannot be applied after discarding the exact first-prime row and
carry.  The surviving target is the tiny-row, row-normalized, exact-lift
family.

A03 now supplies an exact coordinate for that lift:
\[
(t,\Sigma)\longleftrightarrow
(P(z)-P(x),\,P(w)-P(y)).
\]
Its fibres are subpower, it is rainbow-compatible on A05's fully physical
cycle, and \(\Sigma\) is not the carry cocycle.  The next work is to build
the row-conditioned two-transition chirp/Bessel operator with
\((t,\Sigma)\) and \(1/N_g\) retained inside the signed sum.  Do not replace
\(\Sigma\) by \(\Sigma\bmod p\) before cancellation.
