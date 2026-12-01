# A05 — deterministic unweighted core at the endpoint-disjoint energy exponent

**Status.** This is a positive deterministic extraction theorem for the original **unweighted** eighth energy.  It supersedes the earlier (2/3)-barrier version of this note.  It is not yet hereditary for every subset and does not assert the simultaneous arbitrary-complex-weight (Lambda(8)) estimate.

Let (Usubset[1,M]capmathbb Z), (|U|=N), and let
[
E_{m disj}(U)
]
count ordered pairs of four-distinct records at the same scalar level whose eight physical endpoints are all distinct.

By
`a05-weighted-endpoint-disjoint-reduction.md`, for every finite (Csubset U),
[
E_8(P,C)ll_{P,eta}
E_{m disj}(C)+M^eta |C|^4. 	ag{1}
]

## 1. Exact-size extraction

Fix (0<ple1) and take a uniformly random exact
[
s=lfloor pNfloor
]
subset (Csubset U).  Every prescribed eight-distinct collision survives with probability
[
rac{(s)_8}{(N)_8}le p^8.
]
Therefore
[
mathbb E E_{m disj}(C)le p^8E_{m disj}(U). 	ag{2}
]
Some exact (s)-subset hence satisfies this same upper bound.  The finite choice can be derandomized by conditional expectation while keeping the remaining-cardinality quota exact.

Combining with (1), it is enough that
[
p^8E_{m disj}(U)le M^eta(pN)^4,
]
or equivalently
[
p^4E_{m disj}(U)le M^eta N^4. 	ag{3}
]
Thus one may take
[
oxed{
pasymp
minleft{
1,
left(rac{M^eta N^4}{E_{m disj}(U)}ight)^{1/4}
ight}.
} 	ag{4}
]

There is **no extra (p^3Nle1) condition**.  The exactly-one-shared-endpoint term that caused that condition in the first version is self-absorbed by the (L^4)-(L^8) interpolation in the weighted endpoint-disjoint reduction.

## 2. Exponent form

If
[
E_{m disj}(U)le N^{5+delta+o(1)},
qquad 0ledeltale1,
]
then there exists a deterministic unweighted good subset with
[
oxed{
|C|ge N^{(3-delta)/4-o(1)},
qquad
E_8(P,C)le M^{o(1)}|C|^4.
} 	ag{5}
]

Important endpoints:

* (delta=1): the generic sixth-scale upper gives (N^{1/2-o(1)}), recovering the physical-selector exponent.
* (delta=0): a fifth-scale endpoint-disjoint upper gives
  [
  oxed{|C|ge N^{3/4-o(1)}.} 	ag{6}
  ]
  This matches the generic (3/4) upper scale from the low-height cube-interval obstruction in
  `deterministic-selector-derandomization-and-exponent-barrier.md`.

Thus the natural unweighted extraction exponent is now continuous and sharp against the currently known generic obstruction:
[
alpha=rac{3-delta}{4}. 	ag{7}
]

## 3. Why this still does not prove the hereditary weighted core

Equation (5) controls only the extracted set with indicator weights.  A much smaller subset (Bsubset C) could still have disproportionately large endpoint-disjoint energy, and arbitrary complex weights can concentrate on exactly such a bad cluster.

The weighted reduction shows exactly what must be strengthened:

> construct (C) so that the **eight-distinct collision form** is (ell^2)-bounded on every weight vector.

No separate fixed-level rooted-degree condition is needed.  The obstruction is now genuinely eight-root and spectral.

This is the correct point at which discrepancy / partial coloring / BSS-style ideas can be reconsidered: they should sparsify the endpoint-disjoint collision operator, not the scalar-level record counts.
