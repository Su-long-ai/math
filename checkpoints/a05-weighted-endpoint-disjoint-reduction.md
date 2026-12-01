# A05 checkpoint — weighted stars self-absorb; eight distinct roots are the only selector obstruction

**PROVED.**

For arbitrary complex weights,
[
F(alpha)=sum_x w_xe(alpha P(x)),qquad S_2=sum|w_x|^2,
]
let (D_{m disj}(w)) be the absolute contribution from pairs of four-distinct same-level records whose eight physical endpoints are all distinct.  Then
[
oxed{
int|F|^8
ll_{P,eta}
D_{m disj}(w)+M^eta S_2^4.
}
]

Every shared-endpoint slot pattern is at most
[
S_2int|F|^6.
]
The binary fourth moment gives
[
int|F|^4ll M^eta S_2^2,
]
and (L^4)-(L^8) interpolation plus Young absorbs the shared term into the left side.

## CONSEQUENCES

1. Rooted stars are **not** a separate weighted (Lambda(8)) obstruction.
2. The old (B_3) barrier came from the stronger-than-necessary criterion of making every fixed scalar record multiplicity small.
3. Unweighted:
   [
   E_8(P,A)ll M^eta(E_{m disj}(A)+|A|^4).
   ]
4. If
   [
   E_{m disj}(U)le N^{5+delta+o(1)},
   ]
   exact-size conditional expectation gives a deterministic unweighted good subset
   [
   |C|ge N^{(3-delta)/4-o(1)}.
   ]
   At fifth scale this is (N^{3/4-o(1)}), matching the generic low-height upper obstruction.

## REMAINING A05 TARGET

The hereditary weighted core problem is now exactly:

> sparsify the **eight-distinct collision form** in (ell^2), not the fixed-level record counts.

This is the correct place for discrepancy / partial coloring / spectral sparsification.  A01's near-injective ((t,j,j')) cells and A04/A02/A09's actual-root rectangle package are the strongest current inputs for that eight-root form.

Durable proof:
`notes/a05-weighted-endpoint-disjoint-reduction.md`.

Updated extraction:
`notes/a05-unweighted-energy-core-extraction.md`.
