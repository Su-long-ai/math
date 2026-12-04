# Bidirectional fresh ordinary radicals force a squared lower bound for the true secant denominator

Date: 2026-12-04.  This strengthens
`support-small-secant-denominator-is-power-small.md`.
The only extra arithmetic input is the truncated-support/Rankin counting principle already used in
`anchored-invariant-mark-river.md` and
`actual-vertex-and-virtual-defect-score-code.md`.

Fix one genuine exact nonzero level (t) and a hard roster (mathcal R_t) of (U) private rows
[
 E=(d,Q),qquad d
e0.
]
For two rows (E,F), let (z(E,F)) be the positive reduced denominator of the true rational secant
[
 {Q(E)/d(E)-Q(F)/d(F)over d(E)-d(F)}.
]
The standard (d(E)=d(F)) and exact-point diagonals stay in their existing paid classes.

## 1. Directional fresh radical

For an ordered pair define
[
 mathfrak r_E(F)
   :=prod_{substack{pmid d(F)\p
mid 2t,d(E)}}p,
]
the product of the **distinct** prime divisors of the companion ordinary defect which are absent from both the exact level and the exposed anchor defect.

If (pmidmathfrak r_E(F)), then (p
mid2t).  Since the Newton identity gives
[
                         gcd(d(F),Q(F))mid2t,
]
the prime (p) survives in the reduced denominator (w(F)) of (Q(F)/d(F)).  It is absent from (w(E)), because (p
mid d(E)).  The exact asymmetric-denominator valuation law therefore gives
[
                         oxed{mathfrak r_E(F)mid z(E,F).}           	ag{1}
]
This uses only distinct-prime radicals; the full unequal valuations give a stronger divisibility.

## 2. Small fresh radical has at most (LnR) companions per anchor

Fix the full physical anchor (E), hence the polynomial-height integer (2t,d(E)).  Suppose
[
                              mathfrak r_E(F)le R
]
for polynomial (R).  Enumerate the exact squarefree integer
[
                              r=mathfrak r_E(F),
]
at cost at most (R).  Every prime divisor of the target integer (d(F)) now belongs to the prime support of the single polynomial-height integer
[
                              (2t,d(E)),r.                            	ag{2}
]

The truncated Rankin bound used elsewhere in the repository implies that, for a fixed polynomial-height support (2), the number of polynomial-height integers (d(F)) using only those primes is (M^{o(1)}), even though their exponents are not bounded by the exponents in (2).  One elementary formulation is to Rankin-weight the supported integers up to (M^{O(1)}); the product of the distinct allowed primes has polynomial height, so the resulting smooth-number count is (exp(O(log M/loglog M))=M^{o(1)}).

For each exact nonzero (d(F)), the vertical exact moment-plane line contains at most (Ln) physical rows.  Hence
[
 oxed{quad
 #{Finmathcal R_t:mathfrak r_E(F)le R}
       le L nR .
 quad}                                                                	ag{3}
]
No prime bank or CRT vector has been exposed.

Summing anchors,
[
 oxed{quad
 #{(E,F):mathfrak r_E(F)le R}
       le L U nR .
 quad}                                                                	ag{4}
]

## 3. Two directions are disjoint and both divide the same secant denominator

Apply (4) once in each orientation.  Outside a union of at most
[
                               2LUnR
]
ordered pairs, we have simultaneously
[
                         mathfrak r_E(F)>R,qquad
                         mathfrak r_F(E)>R.                            	ag{5}
]
Their prime supports are disjoint: a prime in the first divides (d(F)) but not (d(E)), while a prime in the second divides (d(E)) but not (d(F)).  Both radicals divide the asymmetric denominator packet, so from (1)
[
 oxed{quad
        mathfrak r_E(F)mathfrak r_F(E)mid z(E,F).
 quad}                                                                	ag{6}
]
Consequently every pair surviving (5) satisfies
[
                              z(E,F)>R^2.                               	ag{7}
]

## 4. Hard-layer form

Take
[
                              R={Uover n^{1+eta}},
]
with any fixed (eta>0) for which (Rge1).  The deleted fraction from (4), in both orientations, is
[
                              L n^{-eta}
]
of the full (U^2) scale.  Therefore on every hard layer
(Uge n^{1+delta-o(1)}), for every fixed (0<eta<delta), all but a power-small fraction of genuine pairs obey
[
 oxed{quad
   z(E,F)>
   {U^2over n^{2+2eta}}
   ge n^{,2delta-2eta-o(1)}.
 quad}                                                                	ag{8}
]
For example (eta=delta/3) gives a deleted fraction
(n^{-delta/3+o(1)}) and
[
                              zge n^{4delta/3-o(1)}.
]

This is stronger than the one-sided small-(z) estimate: the surviving denominator is forced to contain two mutually new, mutually disjoint ordinary prime supports, one from each physical row.

## 5. Interface with the current CRT supplier

On the unconditional true secant-CRT corpus one may now assume, after a power-small deletion on each hard dyad:

1. the exact rational secant is read by its real record-dependent projective prime vector;
2. once that rational is fixed, the actual name vector has only divisor entropy;
3. its reduced denominator contains the two directional fresh radicals in (6), each larger than (U/n^{1+eta}).

The remaining task is no longer to prove that the denominator is nontrivial or to find one fresh prime.  It is to **price a rational secant carrying two large disjoint physical divisor packets without first paying for the secant itself**.  A successful splice should use those two packets in an incidence/resultant receiver, or show that the residual rational support lies in one of the already-paid bounded-degree secant coefficient cuts.

The unrestricted scalar eighth remains OPEN.
