# A05 — a deterministic unweighted energy core beyond the fixed-level selector

**Status.** This is a positive deterministic extraction theorem for the original **unweighted** eighth energy.  It is not yet hereditary in all subsets and does not give the simultaneous arbitrary-complex-weight (Lambda(8)) statement of the physical selector.

Let (Usubset[1,M]capmathbb Z), (|U|=N), and (P) be a fixed integral cubic.  Work on the injective tail as usual, restoring the (O_P(1)) initial roots at the end.

Write (E_{m disj}(U)) for the number of ordered pairs of four-distinct (+--+) records at the same scalar level whose two physical endpoint sets are disjoint.

## 1. Collision patterns by the number of distinct physical roots

The intra-record repeated-root and opposite-cancellation pieces are already
[
 O_{P,eta}(M^eta |C|^4)
]
for every (Csubset U), by the analytic arguments in
`physical-random-selector-lambda-eight.md` and
`deterministic-selector-derandomization-and-exponent-barrier.md`.

It remains to pair two four-distinct records at one scalar level.

* **8 distinct roots:** exactly the quantity (E_{m disj}(U)).
* **7 distinct roots:** there is exactly one shared physical endpoint.  By
  `a05-shared-endpoint-pairs-target-scale.md`, the ambient number is
  [
  O_{P,eta}(M^eta N^5). 	ag{1}
  ]
* **At most 6 distinct roots:** choose two shared slot pairs.  Because each individual record is four-distinct, these identifications use two distinct slots on each side.  Four untouched slots remain with unit coefficients (pm1); two have the same sign.  Fix all other at most four physical variables and solve the remaining same-sign binary cubic equation by the divisor bound.  Hence the total number of such pairs is
  [
  O_{P,eta}(M^eta N^4). 	ag{2}
  ]
  Extra coincidences are overcounted, harmlessly.

Thus the only off-diagonal selector costs above the diagonal scale are the 8-root term and the exactly-7-root term.

## 2. Exact-size deterministic extraction

Let (0<ple1/2) and take a uniformly random (s)-subset (Csubset U) with
[
 s=lfloor pNfloor.
]
Every prescribed (k)-set of distinct physical roots survives with probability
[
 rac{(s)_k}{(N)_k}le p^k.
]
Therefore the expected four-distinct record-pair contribution to (E_8(P,C)) is at most
[
 p^8E_{m disj}(U)
 +O_{P,eta}(M^eta p^7N^5)
 +O_{P,eta}(M^eta p^4N^4). 	ag{3}
]
Consequently, if
[
 oxed{
 p^4E_{m disj}(U)le M^eta N^4,
 qquad
 p^3Nle1,
 } 	ag{4}
]
then
[
 mathbb E,E_8(P,C)ll_{P,eta}M^eta s^4.
]
Hence at least one exact (s)-subset satisfies
[
 oxed{E_8(P,C)ll_{P,eta}M^eta |C|^4.} 	ag{5}
]
This existence proof is finite and can be derandomized by conditional expectation while preserving the exact remaining-cardinality quota.

Equivalently one may take
[
 oxed{
 pasymp
 minleft{
 N^{-1/3},
 left(rac{M^eta N^4}{E_{m disj}(U)}ight)^{1/4}
 ight}.
 } 	ag{6}
]

## 3. Exponent form

Suppose, at critical height, an available upper bound is
[
 E_{m disj}(U)le N^{5+delta+o(1)},
 qquad 0ledeltale1.
]
Then (6) yields a deterministic unweighted good subset of size
[
 |C|ge N^{alpha-o(1)},
 qquad
 oxed{alpha=minleft{rac23,rac{3-delta}{4}ight}.} 	ag{7}
]

Thus:

* the generic (N^6) eighth upper ((delta=1)) recovers the square-root exponent (1/2);
* once the endpoint-disjoint energy is below (N^{17/3-o(1)}) ((delta<2/3)), the extraction is already strictly larger than square root;
* at a fifth-scale endpoint-disjoint bound ((delta=0)), this method reaches (N^{2/3-o(1)});
* the (2/3) ceiling is caused entirely by exactly-one-shared-endpoint, seven-root configurations.

This is a different ledger from the fixed-level selector.  There the (B_4) completion bound forced (1/2).  Here one uses the **global collision count**, so any improvement in the endpoint-disjoint scalar energy immediately improves the extracted core.

## 4. Why this does not yet solve Issue #6

Equation (5) is only an unweighted statement for the extracted set itself.

It does **not** imply that every (Bsubset C) has diagonal eighth energy, and it does not control arbitrary complex weights chosen after seeing (C).  A small bad cluster can remain hidden inside a globally good (C).

The exact next barrier is therefore no longer the four-root completion (B_4).  For this weaker extraction it is the seven-root shared-endpoint family.  Removing that (N^{-1/3}) condition would raise the fifth-scale exponent from (2/3) toward the natural (3/4) ceiling:
[
pasymp (N^4/E_{m disj})^{1/4}. 	ag{8}
]

The low-height cube interval obstruction from the earlier A05 note shows that (3/4) is also a genuine generic upper scale for a hereditary diagonal core.  So the remaining (2/3	o3/4) gap is mathematically meaningful.

## 5. Successor

Seek a **weighted or hereditary star-removal theorem** for the exactly-seven-root configurations.  A pointwise bound on rooted degree is the wrong target, because the explicit A05 star can be large but cheaply pierced.  The desired statement should instead exploit the star/transversal decomposition so that the seven-root contribution can be paid without imposing (p^3Nle1).

If that succeeds, the endpoint-disjoint energy becomes the only extraction parameter, and a fifth-scale branch would support a (N^{3/4-o(1)}) core — the strongest generic exponent not already ruled out by the low-height obstruction.
