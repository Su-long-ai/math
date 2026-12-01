# A05 — the obvious arbitrarily long fixed-level matching family is already paid

**Status.** This note classifies a natural infinite family of large same-level endpoint-disjoint matchings.  It is not a counterexample to the residual: every member lies in the existing factor-level branch where a cross-gap of one record divides the partner resultant.

Work with the pure cubic (P(x)=x^3).  Fix nonzero integers (a,c,k) with (a
e c).  For an integer parameter (s), define
[
x_s=as+c^2k,qquad
y_s=as-c^2k,
]
[
z_s=cs+a^2k,qquad
w_s=cs-a^2k.
]

## 1. Constant scalar level

Using
[
(u+v)^3-(u-v)^3=6u^2v+2v^3,
]
we get
[
x_s^3-y_s^3
=
6a^2c^2ks^2+2c^6k^3,
]
[
z_s^3-w_s^3
=
6a^2c^2ks^2+2a^6k^3.
]
Therefore every record
[
r_s=(x_s,y_s,z_s,w_s)
]
has the same exact (+--+) scalar defect
[
oxed{
t_0=x_s^3-y_s^3-z_s^3+w_s^3
=2k^3(c^6-a^6).
} 	ag{1}
]
For suitable arithmetic progressions of (s), all physical roots are positive, four-distinct inside each record, and pairwise disjoint between different records.  Thus (1) gives arbitrarily long fixed-level matchings as the ambient height grows.

So a theorem saying that every cubic fixed level has bounded matching number is false.

## 2. Exact resultant and the paid factor

The four-point resultant is
[
R_s=(x_s-y_s)(x_s-z_s)(w_s-y_s)(w_s-z_s).
]
The four factors are
[
x_s-y_s=2c^2k, 	ag{2}
]
[
w_s-z_s=-2a^2k, 	ag{3}
]
[
x_s-z_s=(a-c)igl(s-(a+c)kigr), 	ag{4}
]
[
w_s-y_s=-(a-c)igl(s+(a+c)kigr). 	ag{5}
]
Hence
[
oxed{
R_s=
4a^2c^2k^2(a-c)^2
igl(s^2-(a+c)^2k^2igr).
} 	ag{6}
]

In particular the two genuine cross-gaps
[
2c^2k,qquad 2a^2k
]
are independent of (s) and divide **every** (R_{s'}).

Therefore for any two records (r_s,r_{s'}), a nonzero cross-gap of the first divides the resultant of the second.  The whole family is contained in the already-proved factor-level off-diagonal branch of `fixed-resultant-shapes.md`, whose total contribution is
[
O_{P,eta}(M^eta n^5).
]

## 3. Meaning for the A05 matching program

Large fixed-level matchings certainly exist, even with moving ordinary and square defects.  But the most natural affine-line construction is not a genuine residual obstruction: its large matching is created by frozen pair gaps, and those frozen gaps are exactly what the existing resultant divisibility cut detects.

This narrows the open A05/A07/A08 matching question:

> construct or exclude a polynomially large same-level matching in which no cross-gap of one record divides the partner resultant, while also retaining the first-prime and other residual exclusions.

A future inverse theorem should not attempt to forbid large matchings outright.  It should show that sufficiently large fixed-level matchings force one of a small list of paid mechanisms, with the constant-gap affine family above as the first model case.
