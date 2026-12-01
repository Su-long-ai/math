# A03 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/4

Branch: research/a03-resultant-energy

Workstream: Additive/multiplicative energy of resultants

## CLAIM

PROVED (first substantive checkpoint).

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
- outside the resonance X'=+/-X, every fixed
  (t,h,h',R-R') record-pair fibre is divisor-sized;
- the entire X'=+/-X resonance is O(M^eta n^5).

The overall Issue remains OPEN because four-row additive coupling is not yet closed.

## IMPACT

Repeated quotient, large multiplicative energy, and low-dimensional
multiplicative-carrier scenarios cannot support a genuine n^(5+delta)
residual.  After a fifth-scale deletion, exact resultant differences are
near-Sidon inside every fixed pair of ordinary-defect rows.

This converts A03 from a generic sum-product search into a much narrower
four-row additive-energy problem for a quartic row graph.

## PROOF / MECHANISM

1. Fixed (t,R) multiplicity is divisor-sized.
2. A product N=RR' of polynomial-height nonzero integers has only
   divisor-many ordered signed factorizations.  This gives the near-minimal
   multiplicative energy. Quotient energy is the same 4-variable equation
   after relabelling.
3. Gcd tails are bounded by divisor incidence:
   A_t(g)=sum_{g|R}mu_t(R), then
   sum_g A_t(g) << M^eta m_t and
   A_t(g) << M^eta min(m_t,M^4/g).
4. Eliminate the cubic defect from the four-point resultant identity to get
   36a^2R=(3aq+2bh)^2+C_t(h).
5. Fixed t,h,h',Delta with nonzero centered difference reduces to
   (X-X')(X+X')=N != 0, hence divisor-many (X,X') and therefore
   divisor-many actual record pairs.
6. N=0 is exactly X'=+/-X.  X is the defect of Q(u)=3au^2+2bu.
   The existing uniform two-phase sixth moment for (P,Q), times n^2,
   bounds the whole resonance by O(M^eta n^5).

## EXPONENT LEDGER

- |R| <= M^4; |RR'| <= M^8.
- fixed-resultant / fixed-cell losses are M^eta.
- multiplicative and quotient energy: M^eta m_t^2 after epsilon reassignment.
- global absolute-gcd tail: M^eta M^4 n^4/G.
- at T >= n^(5+delta), gcd >= M^4/n^(1+delta-o(1)) is power-small.
- square resonance: M^eta n^5, power-small against n^(5+delta).

## OBSTRUCTIONS / FAILED CANDIDATES

REFUTED as high-branch mechanisms:

- large multiplicative energy;
- large quotient energy / repeated quotient concentration;
- low-rank multiplicative progression with small product set.

Reason: polynomial-height integer factorization already forces near-maximal
multiplicative expansion.

STILL OPEN:

- additive energy when all four ordinary-defect rows vary;
- the middle absolute-gcd range.

The surviving additive equation is
X1^2+X2^2-X3^2-X4^2
=
-C_t(h1)-C_t(h2)+C_t(h3)+C_t(h4).

## DURABLE FILES

- notes/a03-resultant-energy-dispersion.md
- experiments/a03_resultant_energy_checks.py
- checkpoints/a03-resultant-energy-dispersion.md

Exact finite regression passed for coefficient triples
(1,0,0), (2,-3,5), and (-1,4,2) on A={1,...,6}.

## NEXT

Highest-yield successor:

Attack four-row additive energy of the quartic row graph
(h,C_t(h)).  Try, in order:

1. factor/classify C_t(h1)+C_t(h2)-C_t(h3)-C_t(h4);
2. identify low-degree diagonal or affine components that correspond to
   already-paid defect/resultant branches;
3. if generic four-row fibres remain large, build an exact parametric
   obstruction and pass the surviving statement to graph-cycle extraction.

Do not return to generic multiplicative BSG unless new information changes
the integer-height energy bound.

## Integration rule

Do not edit global STATUS.md or HANDOFF.md from this branch. Mark the Issue
ready for integrator review only when a substantive reduction of the
remaining four-row additive or gcd residual is committed.
