# A05 checkpoint — hereditary weighted selector depends only on level matching number

**PROVED.**

For each scalar level (t), let (
u_t) be the largest number of four-distinct records with pairwise disjoint physical endpoints.

If
[
sup_t
u_tle K,
]
then for all complex weights
[
int|F|^8ll M^eta(1+K^2)|w|_2^8.
]

A maximal level matching supplies a vertex cover of at most (4K) roots.  Group the level coefficient by its assigned cover root, apply Cauchy, and reduce to the weighted sixth moment; (L^4)-(L^8) interpolation self-absorbs the result.

## SELECTOR

If every ambient fixed level has at most (B) four-distinct records, choose density (p) with
[
p^4Ble1/4.
]
An (L=Clog M) level matching uses (4L) distinct roots, so the expected number of surviving (L)-matchings over all (O(M^3)) levels is
[
O(M^3(p^4B)^L)<1.
]
Hence an exact deterministic (pN)-subset exists with (sup_t
u_t<O(log M)), and therefore is hereditary weighted-(Lambda(8)) good.

Thus
[
|C|gg N B^{-1/4}.
]

If (B=N^{eta+o(1)}), the core exponent is
[
1-eta/4.
]

In particular, A07's desired (Ble N^{1+o(1)}) would immediately give an A05 core of size
[
N^{3/4-o(1)},
]
not (N^{2/3}).  The rooted (B_3) barrier is gone.
