# Two actual cycle jets retain full modular rank even when every raw cycle collapses

Take [one genuine common-level grid](support-many-mark-private-fricke-grid.md), at least two front rows and five distinct actual rear tips. Notation distinguishes the front signed ordinary sum u_i=x1_i−x2_i+y_i from the block ordinary defect h_ij=u_i−z_j. In a common cell, u_i=u_* and z_j=z_* modulo each attached horizontal prime, h_*=u_*−z_* is a unit. The two front rows have distinct exact pairs (u_i,y_i); actual equal codes are thin since fixing even the exact y_i fixes the remaining true nonzero chord at divisor cost. We may demand F(u_i)=(S−f(u_i)) and u_i−y_i are units at all these places. On true nondegenerate one-sign fronts
```
 f(u_i)−S = 3(x1_i−x2_i)(y_i−x2_i)(x1_i+y_i),
 u_i−y_i=x1_i−x2_i,
```
so both nonzero polynomial-height exclusions occur **per original quartet**, before the positive Cauchy step. This applies to both the full-reserve and many-small-prime versions. It imposes no genericity on an arbitrary completed grid after the fact.

Let F(Z)=S−f(Z) and for these two *actual* front rows use
```
 A_i(Z)=F(Z)(Z−y_i)/(u_i−Z),     K(Z)=A_i(Z)−A_k(Z).
```
Up to the universal sign/3 convention, K(z_j)−K(z_l) is the W^(−2) voltage of the all-unit leading branches on the actual i,k;j,l alternating square: the edge (front i, rear j) has t=S−f(z_j) and ordinary chord slope ratio alpha=(u_i−y_i)/(z_j−y_i), giving t/(alpha−1)=A_i(z_j). This is the literal expression even though t varies between columns; one has not assumed a fixed-t contour. At any attached r every raw 2-by-2 voltage vanishes modulo r because the two rear tips coincide there. Indeed each row's underlying first-switch correspondences at both tips agree modulo r, so one may backtrack across equal row correspondences. This is a real loss for unnormalized modular tests.

**Nevertheless the third and fourth true divided differences never both collapse after the correct normalization.** Put g=gcd(|u_i−u_k|,|y_i−y_k|)>0, j=(u_i−u_k)/g, v=(y_i−y_k)/g. For d=3,4 let D_d=[z_0,...,z_d]K, the ordinary rational Newton divided difference on the first d+1 actual distinct column tips. Then for **every** attached r
```
             min(val_r(D_3),val_r(D_4)) = val_r(g).
```
With the common denominator units understood this holds prime-by-prime even when r divides g. It is not valid to divide just the mod-r zero numerators of the separate squares; take the exact rational differences first. A constant factor 1/3 makes no change at these primes.

**Proof.** Before taking any divided difference factor g by the literal difference of rows:
```
 K(Z)/g = F(Z) [ −v/(u_i−Z) − j (Z−y_k)/((u_i−Z)(u_k−Z)) ].
```
Every denominator here is integral and a unit at the selected tips. Reducing as a rational function, not as a list of zero voltages, gives a polynomial of degree at most two plus
```
 B1/(u_*−Z) + B2/(u_*−Z)^2,
 B1=(j−v)F(u_*) + j(u_*−y_k) F'(u_*),
 B2=−j(u_*−y_k)F(u_*).
```
The map (j,v) to (B1,B2) over F_r is nonsingular by the required units. Because (j,v) is primitive, at least one B is nonzero. Divided differences of a rational function over the r-local integers whose denominator is a unit on all the nodes remain r-integral. One proof multiplies the denominator over the nodes into the numerator of the alternant formula: the resulting alternating integral polynomial is divisible by its Vandermonde, hence the quotient is polynomial without divisions at coinciding residues. At coinciding nodes the specialized divided difference is the corresponding Taylor (Hasse derivative) coefficient, either by polynomial interpolation or by expanding the two reciprocal terms. Thus the residues of D_d/g are
```
 B1/h_*^(d+1) + (d+1) B2/h_*^(d+2),     d=3,4.
```
These two linear forms are independent (subtract their numerators after multiplying by h_*^(d+2)). The two-step map from the normalized signed row direction to the two scaled jets is an invertible 2-by-2 map over F_r. CRT gives the same rank over the whole squarefree product, whether or not any *single* coordinate is a unit at all places. This proves the valuation equality. In particular a proposed congruence that annihilates **both normalized transverse jets** fails somewhere in the actual 2-by-5 grid at every selected prime; no assumption on any external leading field is needed. The existing positive supplier only warrants unnormalized coincidences, which this certificate shows are insufficient.

[BigInt divided-difference regression](../experiments/support_true_mixed_cycle_jets.js) evaluates all distinct actual tips on the positive pure cubic grid, computes both differences as rational numbers before reduction, and tests r=23,31,37,43 with r actually dividing the row gcd on every trial. The normalized jet pairs are (1,9),(5,27),(35,8),(23,35). This is a local noncollapse theorem on genuine grids, not the unrestricted global scalar upper.