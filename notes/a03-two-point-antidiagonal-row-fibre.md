# A03 — constant row fibre for a fixed two-point anti-diagonal shape

Status: **PROVED.**

Checkpoint 27 showed that arbitrary sparse mutual-Sidon rows can remain
perfectly coherent under anti-diagonal translation. Checkpoint 28 ruled out
that mechanism for the complete genuine score-row curves, but left open
whether sparse physical pieces could imitate it across many different rows.

This note proves the first genuinely sparse rigidity theorem.

In the normalized depressed coordinates
[
F(Z)=Z^3+kappa Z,
]
let (D_G) be the derivative-potential image of the nonzero score row
(F(X)-F(Y)=G). Write a potential point as
[
(U,V),qquad s=U+V,qquad d=U-V,
]
and put
[
Y=G^2.
]

Fix (s_1,s_2,Delta) with (Delta
e0). Then there are only
**absolutely boundedly many** pairs ((G,d)) for which both
[
(s_1,d),qquad (s_2,d+Delta)
]
belong to the same row curve (D_G).

A crude uniform bound is (40).

Thus a fixed nondegenerate two-point shape modulo common anti-diagonal
translation cannot be reproduced in polynomially many genuine score rows.

## 1. Row equation in sum/difference coordinates

Recall
[
H_0(U)=U(U+kappa)^2.
]
For
[
U=rac{s+d}{2},qquad V=rac{s-d}{2},
]
set
[
S(s,d)=H_0(U)+H_0(V),
qquad
Q(s,d)=H_0(U)-H_0(V).
]
A direct expansion gives
[
4S
=
4kappa d^2+3sd^2
+4kappa^2s+4kappa s^2+s^3,
	ag{1}
]
[
4Q
=
digl(d^2+4kappa^2+8kappa s+3s^2igr).
	ag{2}
]

The row equation (H_G(U,V)=0) is exactly
[
oxed{
mathcal F_s(d,Y)
=
Y^2-2S(s,d)Y+Q(s,d)^2
=0,
}
	ag{3}
]
where (Y=G^2).

## 2. Two points give two bounded-degree equations

The requested two-point shape is equivalent to
[
mathcal F_{s_1}(d,Y)=0,
qquad
mathcal F_{s_2}(d+Delta,Y)=0.
	ag{4}
]

Both equations are monic quadratics in (Y).
Let
[
mathcal R(d)
=
operatorname{Res}_Y
igl(
mathcal F_{s_1}(d,Y),
mathcal F_{s_2}(d+Delta,Y)
igr).
	ag{5}
]

For monic quadratics
[
Y^2+aY+b,qquad Y^2+cY+e,
]
the resultant is
[
(b-e)^2+(a-c)(ae-bc).
	ag{6}
]
Using (1)--(3), (mathcal R) has degree at most (10) in (d).

It remains only to show that (mathcal R) is never the zero polynomial
when (Delta
e0).

## 3. The top three coefficients forbid a common component

Write
[
D=s_1-s_2,qquad S_0=s_1+s_2.
]

The coefficient of (d^{10}) in (5) is
[
oxed{
[d^{10}]mathcal R
=
rac9{64}igl(Delta^2+D^2igr).
}
	ag{7}
]

If this is nonzero, we are done. Suppose it vanishes:
[
Delta^2=-D^2.
	ag{8}
]
Since (Delta
e0), also (D
e0).

The coefficient of (d^9), after using (8), becomes
[
oxed{
[d^9]mathcal R
=
-rac{3}{64},
Delta D,
igl(8kappa+3S_0igr).
}
	ag{9}
]
Hence an identically zero resultant would also force
[
8kappa+3S_0=0.
	ag{10}
]

But under (8) and (10), the next coefficient is
[
oxed{
[d^8]mathcal R
=
rac3{256}D^4,
}
	ag{11}
]
which is nonzero because (D
e0).

This contradiction proves
[
oxed{
mathcal R(d)
otequiv0
quad	ext{whenever }Delta
e0.
}
	ag{12}
]

The argument is over the algebraic closure, so it is a genuine
no-common-component statement rather than a finite-field counting accident.
It applies in every good characteristic excluding the fixed small
denominators.

## 4. Absolute fibre bound

Equation (12) and (degmathcal Rle10) give at most ten possible values
of (d) over the algebraic closure.

For each (d), (3) gives at most two values of
[
Y=G^2.
]
For each nonzero (Y), there are at most two values of (G).

Therefore
[
oxed{
#{(G,d):
(s_1,d),(s_2,d+Delta)in D_G}
le40.
}
	ag{13}
]

Any sparse physical root core only decreases this count.

## 5. Interpretation for the swapped tensor

For a potential point (z=(U,V)), the coordinates
[
s=U+V,qquad d=U-V
]
are adapted to the swapped convolution:
[
z_i+operatorname{swap}(z_j)
]
has
[
s	ext{-coordinate }s_i+s_j,
qquad
d	ext{-coordinate }d_i-d_j.
]

Checkpoint 27's abstract coherent model works by translating every internal
(d_i) by a row-dependent constant while keeping the (s_i)'s fixed.

The theorem above says that **one fixed nonzero internal difference
(Delta=d_2-d_1) together with the two (s)-coordinates can occur in at
most 40 genuine score rows.**

So the most direct sparse anti-diagonal-translation coherence mechanism is
now uniformly bounded even before using row normalization.

## 6. What remains

This does not yet prove the full family large sieve.

A larger sparse subset can have homometric swapped-sum data without a
canonical matching of individual two-point shapes, and Fourier Gram
coherence need not mean exact equality of the full convolution signature.

What is now available is an atomic bounded-codegree theorem:

> every nondegenerate two-point anti-diagonal shape belongs to only
> (O(1)) genuine row colors.

Combined with checkpoint 26, a genuinely bad cell therefore needs many
different two-point shapes spread over many small rows.

## 7. Next

Use (13) as the row-color codegree input in one of two ways:

1. build a second-moment / dependent-random-choice bound for the normalized
   swapped-tensor Gram across rows of size
   (N_gle p^{1/4-delta/8+o(1)}); or
2. feed the bounded two-point row codegree directly into A01's
   row-distinct long cycles, where every turn supplies a nonzero internal
   (d)-difference after the existing degeneracy pruning.

If the second moment still loses a power, record the exact exponent and
switch immediately to the cycle eliminant rather than adding another local
label.
