# Integrator checkpoint — q-transpose A01 centering deletes the scalar source instead of bounding it

**Status: PROVED projection-order no-go. Scalar eighth remains OPEN.**

The dual-prime CRT transpose turns a fixed pair of (p)-rows into genuine
(q)-native records
[
R_j=(U_{ij},U_{i'j}),qquad h_j=s_{ij}-s_{i'j},qquad qmid h_j.
]
This makes it tempting to apply the original A01 multiplicative
diagonalization again at the second prime (q): in the genuine A01
comparison the negative rank-one term suppresses the principal
multiplicative character by an extra (q^{-2}).

That operation is **not** a valid upper for the CRT zero-curl source.  On
the transposed state space the positive scalar mass we need to control is
precisely the principal native-code component which the A01 centering would
remove.

## 1. Scalar zero curl is the principal code sum

For one fixed (p)-row pair (i,i'), put
[
b_j=w_{ij}overline{w_{i'j}}.
]
The exact integer-curl identity is
[
mathcal R_{i,i'}
=
sum_h
left|
sum_{j:h_j=h}b_j
ight|^2.
]

At fixed (h), resolve an ordered pair of vertical (q)-records by the
genuine native difference code
[
(	au,z)
=
(Delta C,-Delta A,Delta B),
]
and let (H_h(	au,z)) be the corresponding pair sum.  Then
[
left|
sum_{j:h_j=h}b_j
ight|^2
=
sum_{	au,z}H_h(	au,z).
]

For each fixed ((h,	au)), the multiplicative Mellin transform in the
actual native product coordinate (z) is
[
widetilde H_{h,	au}(chi)
=
sum_{z
e0}chi(z)H_h(	au,z).
]
Therefore
[
oxed{
widetilde H_{h,	au}(1)
=
sum_{z
e0}H_h(	au,z)
}
]
and after summing (	au,h), the CRT scalar source is exactly the
**principal multiplicative component** (up to the already separated
(z=0) axes).

## 2. What A01 centering would control

The original A01 nonzero-frequency Gram has a negative rank-one term.
After multiplicative diagonalization it controls
[
sum_{chi
e1}
|widetilde H(chi)|^2
]
with the principal character suppressed by the signed subtraction.

Equivalently, in physical native variables this is the variance
[
sum_z
|H(z)-ar H|^2,
]
not the positive total
[
left|sum_z H(z)ight|.
]

On the original first-prime covariance, that subtraction is part of the
actual signed comparison and is therefore legitimate.

On the recovered dual-prime CRT source, however, the lower bound was
obtained from the **positive scalar count**
[
n^{3+delta-o(1)}
]
of true zero-integer-curl rectangles at fixed ((p,q)).  There is no second
negative rank-one term at (q) in this lower bound.

Thus applying A01 centering at (q) would change the quantity: it would
subtract exactly the coherent principal component which may carry the
large common-translate mass.

## 3. The common-translate control shows the distinction is sharp

The recovered fixed-((p,C,D,h)) common-translate lists can be
polynomially large.  For two fixed (p)-rows, if (K) common columns have
the same exact vertical level (h), then the CRT scalar contribution is
[
K^2
]
for unit weights.

This configuration is maximally coherent in the principal (q)-native
code sum.  Centering in the product label can make its nonprincipal
variance small without reducing the original (K^2) scalar rectangle
mass.

So the difference is not an artifact of normalization; it is realized by
the actual physical control family.

## 4. Consequence

The first-prime statement

> “A01's rank-one subtraction pays the principal multiplicative mode”

may **not** be transplanted to the second-prime transpose unless one first
derives, from the original scalar expansion, an actual signed
(q)-rank-one subtraction with the same coefficient.

No such subtraction is presently present in the dual-prime CRT lower.

Hence the projection-order gap remains:
[
oxed{
	ext{scalar zero curl}
=
ell^1_{	au,z}	ext{ principal mass},
qquad
	ext{available q-four-state/A01 variance}
=
ell^2/	ext{nonprincipal control}.
}
]

The legitimate successors remain:
1. a signed observable already present in the original scalar source before
   positivity;
2. a proof that broad native code forces a paid bounded-degree carrier;
3. a direct arithmetic (n^{3+o(1)}) upper for the curve-poor true cubic
   zero-curl family.

Do not count q-side A01 centering as an independent saving.
