# A05 — the (3/4) hereditary obstruction survives maximal physical expansion

The earlier interval example showed that an arbitrary critical-height input need not contain a hereditary diagonal core larger than (N^{3/4+o(1)}).  One might hope that the residual condition of large physical additive expansion removes that obstruction.  It does not.

Take the pure cube and, for (Pge2), put
[
 s=P+1,qquad
 M=sP=P(P+1),
]
[
 A=[1,P]cup s[1,P].
]
Then
[
 |A|=2Pasymp M^{1/2}.
]
As recorded in `fixed-level-padding.md`,
[
 |2A-2A|ge P^2asymp |A|^2. 	ag{1}
]
Thus this input has essentially maximal physical additive expansion at the critical density.

Now let (Csubset A) be any **hereditary** unweighted diagonal core, meaning every (Bsubset C) obeys
[
 E_8(x^3,B)ll M^eta |B|^4. 	ag{2}
]
(The arbitrary-complex-weight hereditary property is stronger, so the same upper applies.)

Split
[
 C_0=Ccap[1,P],qquad
 C_1=Ccap s[1,P].
]
Heredity applies separately to both (C_i).

For any (Bsubset[1,P]),
[
 |4B^3|le4P^3+1.
]
For any (Bsubset s[1,P]), scaling all cubes by (s^3) does not change the number of fourfold sum values, so again
[
 |4B^3|le4P^3+1.
]
Cauchy on the fourfold representation function gives
[
 E_8(x^3,B)
=sum_u r_{4,B}(u)^2
ge rac{|B|^8}{|4B^3|}
gg rac{|B|^8}{P^3}. 	ag{3}
]
Combining (2)--(3),
[
 |B|^4ll M^eta P^3,
]
hence
[
 |B|ll M^{eta/4}P^{3/4}. 	ag{4}
]
Apply this to (C_0,C_1):
[
oxed{
 |C|
 le |C_0|+|C_1|
 ll M^{eta/4}P^{3/4}
 =|A|^{3/4+o(1)}.
} 	ag{5}
]

Therefore the generic (3/4) ceiling for a hereditary diagonal core persists even under
[
|2A-2A|asymp |A|^2.
]

## Consequence for A05

Large physical expansion by itself cannot justify a near-linear deterministic hereditary core.  Any exponent above (3/4), and in particular a near-linear core, must use genuinely counterexample-specific information that this padded set does not encode: the first-prime marked high branch, eight-root provenance, signed Type-II structure, or comparable spectral data.

This also shows that the (N^{3/4-o(1)}) unweighted extraction obtained from a fifth-scale endpoint-disjoint budget is at the correct generic scale even after imposing the standard large-(2A-2A) residual condition.
