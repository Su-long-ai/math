# A05 checkpoint — shared-root cross-row covariance is already target-sized

**PROVED.**  In A01's exact row-normalized first-prime formulation, let
[
D_{g,t}(x)
]
count row-(g), exact-carry-(t) chord pairs whose four-root record contains
the physical root (x).  Then
[
sum_t D_{g,t}(x)le 2d_g(x)N_g,
]
so
[
sum_{g,t}rac{D_{g,t}(x)}{N_g}
ll sum_g d_g(x)ll n.
]
Therefore
[
sum_xsum_t
left(sum_grac{D_{g,t}(x)}{N_g}ight)^2
ll n^3.
]
After the genuine (n^{-4}) first-prime normalization, the entire
shared-root cross-row contribution is
[
oxed{O(n^{-1})}.
]

## IMPACT

A01's final medium/small-row covariance may be restricted to pairs of
same-carry records with **eight distinct physical endpoints**.

Root reuse / rainbow sunflowers are no longer a positive zero-mode
obstruction once the (1/N_g) weights are retained.  Any remaining use of
them must be genuinely signed.

## NEXT

Combine the endpoint-disjoint row covariance with A07's exact
two-frequency / compressed-shift near-Sidon codes and A01's complete-field
cofactor chirp before absolute values.
