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
