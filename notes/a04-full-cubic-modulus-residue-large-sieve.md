# A04: full residue-class large sieve for sparse cubic moduli

Status: **PROVED.**

The previous A04 note established optimal shifted additive energies for the
cubic-core modulus set
[
mathcal M={r^3}.
]
A09's BMS theorem directly controlled only primitive additive characters.

This note shows that for these cube moduli the **entire exact congruence
projector**, including zero and all imprimitive characters, still admits a
square-root sparse-modulus loss.

The mechanism is Ramanujan decomposition plus the fact that every fixed
divisor layer (r^3/q) inherits the same near-minimal shifted additive
energy.

## 1. Setup

Let
[
mathcal Rsubset[R,2R]
]
be a finite set of distinct positive integers,
[
K=|mathcal R|,
]
and put
[
mathcal M={m=r^3:rinmathcal R}.
]
Thus
[
masymp mathfrak R:=R^3.
]

Let
[
F(	heta)=sum_{nin I}c_ne(n	heta)
]
with (I) an interval of (N) consecutive integers and assume
[
Nge mathfrak R.
]

For each (minmathcal M), allow an arbitrary residue (b_mmod m) and
define the exact residue-class sum
[
A_m
=
sum_{substack{nin I\nequiv b_mpmod m}}c_n.
	ag{1}
]

## 2. Ramanujan decomposition

For every positive integer (m),
[
1_{mmid x}
=
rac1m
sum_{dmid m}
c_d(x),
]
where
[
c_d(x)
=
sum_{amod d}^{*}e(ax/d)
]
is the Ramanujan sum.

Write
[
d=m/q.
]
Define the normalized primitive projection
[
B_d(b)
=
rac1d
sum_{amod d}^{*}
e(-ab/d)F(a/d).
	ag{2}
]
Then
[
oxed{
A_m
=
sum_{qmid m}rac1q B_{m/q}(b_m).
}
	ag{3}
]

This separates the exact projector into primitive denominator layers.

## 3. Cauchy with reciprocal divisor weights

Apply Cauchy in the form
[
left|sum_{qmid m}rac1q B_{m/q}ight|^2
le
	au(m)
sum_{qmid m}rac1{q^2}|B_{m/q}|^2.
]
Since all moduli have polynomial height,
[
	au(m)=n^{o(1)}.
]
Hence
[
sum_{minmathcal M}|A_m|^2
le
n^{o(1)}
sum_qrac1{q^2}
sum_{substack{rinmathcal R\qmid r^3}}
|B_{r^3/q}(b_{r^3})|^2.
	ag{4}
]

The choice of (1/q^2), rather than the coarser (1/q), is what preserves
the final square-root modulus loss.

## 4. Every fixed divisor layer has optimal additive energies

Fix (q) and define
[
mathcal R_q
=
{rinmathcal R:qmid r^3},
qquad
K_q=|mathcal R_q|,
]
[
mathcal D_q
=
{r^3/q:rinmathcal R_q}.
]

The denominators in (mathcal D_q) are distinct and lie in a fixed-factor
interval around
[
mathfrak R/q.
]
Split into (O(1)) dyadic intervals if necessary.

For zero-shift additive energy,
[
rac{r_1^3}{q}+rac{r_2^3}{q}
=
rac{r_3^3}{q}+rac{r_4^3}{q}
]
is equivalent to
[
r_1^3+r_2^3=r_3^3+r_4^3.
]
The positive two-cube divisor bound gives
[
E^+(mathcal D_q)
le
n^{o(1)}K_q^2.
	ag{5}
]

For any nonzero exact shift (h),
[
rac{r_1^3}{q}+rac{r_2^3}{q}
-
rac{r_3^3}{q}-rac{r_4^3}{q}
=h
]
becomes
[
r_1^3+r_2^3-r_3^3-r_4^3=qh.
]
Fixing ((r_3,r_4)), the positive two-cube divisor bound again gives only
(n^{o(1)}) choices for ((r_1,r_2)).  Thus
[
oxed{
E_*^+(mathcal D_q)
le
n^{o(1)}K_q^2.
}
	ag{6}
]

So **every imprimitive denominator layer** has the same optimal energy
profile as the top primitive cube-modulus layer.

## 5. BMS on one divisor layer

By Cauchy in the primitive numerator variable,
[
|B_d(b)|^2
le
rac1d
sum_{amod d}^{*}|F(a/d)|^2.
	ag{7}
]

On the (q)-layer,
[
dasympmathfrak R/q,
]
so
[
rac1dasymprac q{mathfrak R}.
]

A09's arbitrary-dyadic BMS adaptation together with (5)--(6) gives
[
sum_{dinmathcal D_q}
sum_{amod d}^{*}|F(a/d)|^2
]
[
ll
N,K_q^{1/2+o(1)}
left[
1+
left(
1+rac{(mathfrak R/q)^2}{N}
ight)^{1/4}
ight]
sum|c_n|^2.
	ag{8}
]

Combining (7)--(8),
[
sum_{rinmathcal R_q}
|B_{r^3/q}(b_{r^3})|^2
]
[
ll
rac{Nq}{mathfrak R}
K_q^{1/2+o(1)}
left[
1+
left(
1+rac{mathfrak R^2}{q^2N}
ight)^{1/4}
ight]
sum|c_n|^2.
	ag{9}
]

## 6. Sum all zero/imprimitive layers

Insert (9) into (4).  One power of (q) cancels:
[
sum_{minmathcal M}|A_m|^2
]
[
ll
rac{N}{mathfrak R}
n^{o(1)}
sum_q
rac{K_q^{1/2}}q
left[
1+
left(
1+rac{mathfrak R^2}{q^2N}
ight)^{1/4}
ight]
sum|c_n|^2.
	ag{10}
]

Now
[
sum_qK_q
=
sum_{rinmathcal R}	au(r^3)
=
K,n^{o(1)}.
	ag{11}
]
Therefore
[
sum_qrac{sqrt{K_q}}q
le
left(sum_qK_qight)^{1/2}
left(sum_{qge1}rac1{q^2}ight)^{1/2}
le
K^{1/2+o(1)}.
	ag{12}
]

The bracket in (10) is largest at (q=1).  Hence
[
oxed{
sum_{minmathcal M}
left|
sum_{substack{nin I\nequiv b_mpmod m}}
c_n
ight|^2
ll
rac{N}{mathfrak R}
K^{1/2+o(1)}
left[
1+
left(
1+rac{mathfrak R^2}{N}
ight)^{1/4}
ight]
sum_{nin I}|c_n|^2.
}
	ag{13}
]

This is the full residue-class sparse-moduli inequality.

It includes the zero additive character and every imprimitive character;
no primitive-projector remainder is left.

## 7. Physical specialization to the A04 cubic-core sector

On one dyadic core scale,
[
m=r^3asympmathfrak R.
]
For a fixed outer pair (U), every assigned cube-powerful neighbour obeys
[
mmid T(U)-T(V).
]
Thus (13) applies with
[
b_mequiv T(U)pmod m.
]

Because
[
k=pm c r^3,qquad
pasymp P_0,qquad
cle n^{6sigma+o(1)},
]
the relevant inner pair scores lie in an interval of length
[
oxed{
N
ll
n^{2+6sigma+o(1)}mathfrak R.
}
	ag{14}
]

Hence
[
rac N{mathfrak R}
ll
n^{2+6sigma+o(1)}.
	ag{15}
]

Equation (13) gives a genuine exact-congruence large sieve on the physical
cube-core row.

## 8. What is and is not solved

The earlier A04/A09 interface had two listed problems:

1. primitive BMS characters did not reconstruct the exact congruence;
2. A01's zero-mode / reciprocal-row normalization remained.

This note **solves (1)** for the cubic-core modulus family.

All zero and imprimitive additive characters are now incorporated with the
same (K^{1/2+o(1)}) sparse-modulus loss.

The remaining quantitative issue is the factor
[
rac N{mathfrak R}
asymp
p,c
]
in (13), which is roughly the length of the normalized exact-lift variable,
together with A01's (1/N_g) row weighting and the final coherent
(eta=0) projection.

So the live hard factor has become explicit:
[
oxed{
	ext{exact-lift length }p,c,
}
]
not primitive/imprimitive character bookkeeping.

This is a materially narrower endpoint.
