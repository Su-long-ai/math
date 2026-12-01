# A03 checkpoint — multiplicative/quotient energy closed; additive four-row coupling survives

## CLAIM

PROVED. For a fixed cubic P(X)=aX^3+bX^2+cX+d, a!=0, and any marked four-distinct family:

1. at every scalar level t, the weighted multiplicative and quotient energies of the nonzero resultant profile satisfy
   E_x(t)=E_div(t) << M^eta m_t^2;
2. consequently every polynomial-sized distinct resultant support has essentially maximal product and quotient sets:
   |SS|, |S/S| >> M^(-eta)|S|^2;
3. the absolute gcd tail obeys
   C_t(G) << M^eta m_t min(m_t,M^4/G),
   and globally
   sum_t C_t(G) << M^eta M^4 n^4/G;
4. with
   X=3aq+2bh,
   C_t(h)=3a^2h^4+(12ac-4b^2)h^2-12ath,
   one has the exact square normal form
   36a^2R=X^2+C_t(h);
5. for fixed t,h,h',Delta, if
   36a^2Delta-C_t(h)+C_t(h') != 0,
   the corresponding record-pair fibre is O(M^eta);
6. the only failure is X'=+/-X, and its entire same-scalar mass is O(M^eta n^5) by the existing two-phase moment theorem.

## IMPACT

A genuine n^(5+delta) high branch cannot be carried by large multiplicative energy, repeated quotients, or a low-dimensional multiplicative progression of resultants. After deleting a fifth-scale square resonance, every fixed pair of ordinary-defect rows has near-minimal exact resultant-difference energy.

This narrows A03 to additive coupling across four varying h-rows and the middle absolute-gcd range.

## OBSTRUCTION / strongest surviving replacement

Plain sum-product is the wrong successor: multiplicative expansion is already essentially maximal for purely divisor-theoretic reasons.

The surviving additive equation is

X1^2+X2^2-X3^2-X4^2
=
-C_t(h1)-C_t(h2)+C_t(h3)+C_t(h4).

For fixed four rows, completions are divisor-controlled, but summing over all row quadruples currently loses the needed power.

## FILES

- notes/a03-resultant-energy-dispersion.md
- experiments/a03_resultant_energy_checks.py
- this checkpoint

## NEXT

Attack the four-row additive energy of the quartic row graph {(h,C_t(h))}. First try to show that high energy forces a bounded-degree relation among the four h's; if false, construct the exact countermodel and then pass to graph-cycle extraction using the row-pair near-Sidon theorem.
