# A03 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/4

Branch: research/a03-resultant-energy

Workstream: Additive/multiplicative/gcd/quotient energy of resultants

## CLAIM

PROVED — two substantive reductions; Issue remains OPEN.

### Checkpoint 1: multiplicative / quotient rigidity

For every scalar level t in the marked four-distinct family:

- weighted multiplicative energy of nonzero resultants is O(M^eta m_t^2);
- weighted quotient energy is identical and has the same bound;
- distinct resultant supports have essentially maximal product and quotient sets;
- the absolute common-gcd tail satisfies
  C_t(G) << M^eta m_t min(m_t,M^4/G), globally
  sum_t C_t(G) << M^eta M^4 n^4/G;
- with X=3aq+2bh and
  C_t(h)=3a^2h^4+(12ac-4b^2)h^2-12ath,
  the exact identity 36a^2R=X^2+C_t(h) holds;
- outside X'=+/-X, every fixed (t,h,h',R-R') fibre is divisor-sized;
- the entire X'=+/-X resonance is O(M^eta n^5).

### Checkpoint 2: nondegenerate pair code

For a same-scalar record pair define

u=C_t(h)-C_t(h'),
v=X^2-X'^2.

Then 36a^2(R-R')=u+v.

- the entire u=0 branch is O(M^eta n^5);
- the entire v=0 branch is O(M^eta n^5);
- for uv != 0, every fixed (t,u,v) has O(M^eta) actual record-pair lifts.

Thus, after a fifth-scale deletion, (r,r')->(t,u,v) is
divisor-injective with both coordinates nonzero.

## IMPACT

Large multiplicative energy, repeated quotient concentration and
low-dimensional multiplicative carriers are ruled out as residual mechanisms.

The additive problem is now exact and global: a genuine high resultant-
difference fibre must contain many distinct nonzero lattice code points
(u,v) on one diagonal u+v=constant.  Repeated local labels and both obvious
coordinate degeneracies cannot carry it.

This matches A08's pointwise obstruction and interfaces naturally with A02's
quartic threshold and A04's rank-four rectangle kernel.

## PROOF / MECHANISM

1. Fixed (t,R) fibres are divisor-sized.
2. Integer products RR' at polynomial height have divisor-many factorizations,
   giving near-minimal multiplicative and quotient energies.
3. Gcd tails follow from divisor incidence A_t(g)=sum_{g|R}mu_t(R).
4. Eliminate the cubic defect:
   36a^2R=(3aq+2bh)^2+C_t(h).
5. For u=0, C_t(H)=C_t(h) is quartic in H, so the equality graph has
   degree at most four. Weighted mass is controlled by sum m_{t,h}^2.
6. For v=0, X'=+/-X; the (P,Q) two-phase moment with
   Q(z)=3az^2+2bz gives fifth scale.
7. For u != 0, h-h' divides u and fixing it leaves a cubic in h.
   For v != 0, (X-X')(X+X')=v. Both give divisor-many choices.
   Fixed h,X determines q; fixed (t,h,q) is divisor-sized.

## EXPONENT LEDGER

- |R| <= M^4, |RR'| <= M^8.
- all divisor/fixed-cell losses are M^eta after epsilon reassignment.
- multiplicative / quotient energy: M^eta m_t^2.
- global absolute-gcd tail: M^eta M^4 n^4/G.
- u=0 and v=0 each: O(M^eta n^5).
- nonzero (t,u,v) code fibre: O(M^eta).

## OBSTRUCTIONS / FAILED CANDIDATES

REFUTED as high-branch mechanisms:

- large multiplicative energy;
- repeated quotient concentration;
- small product/quotient-set multiplicative carriers;
- local repeated resultant differences inside a fixed row pair;
- concentration on either pair-code coordinate u=0 or v=0.

A08 independently refutes pointwise closure from separated resultants,
large reduced ratio and nondividing cross-gaps.

STILL OPEN:

- high occupancy of nonzero diagonals u+v=d;
- the middle absolute-gcd range.

## DURABLE FILES

- notes/a03-resultant-energy-dispersion.md
- experiments/a03_resultant_energy_checks.py
- checkpoints/a03-resultant-energy-dispersion.md
- notes/a03-nondegenerate-pair-code.md
- experiments/a03_pair_code_checks.py
- checkpoints/a03-nondegenerate-pair-code.md

Both exact finite regressions passed for coefficient triples
(1,0,0), (2,-3,5), and (-1,4,2) on A={1,...,6}.

## NEXT

Attack a fixed nonzero diagonal u+v=d.

Along one diagonal, uv=u(d-u) is two-to-one in u. Therefore L distinct code
points force at least L/2 distinct products uv, where

uv=(h-h')D_t(h,h')(X-X')(X+X').

Try to attach this product diversity to existing divisor/resultant cuts or
A04's rank-four bilinear rectangle kernel. If this fails, construct an exact
many-code-point same-level diagonal obstruction and formulate the strongest
surviving incidence statement.

## Integration rule

Do not edit global STATUS.md or HANDOFF.md from this branch. The integrator
owns global merge/audit decisions.
