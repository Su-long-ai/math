# A03 — the critical affine taxicab obstruction survives the long-gap resultant cleanups

Status: **PROVED obstruction / route audit.**

A07's latest fixed-level dichotomy leaves a long-cross-gap branch in which
all four opposite-sign gaps exceed the critical spacing (n), hence
[
|R|>n^{4-o(1)}.
]
It explicitly suggests combining that branch with A03's
gcd/quotient/resultant dispersion.

The A08 critical-height affine taxicab family shows the sharp limitation of
this strategy.

After a subpower conflict thinning, one still has a **linear-size**
critical-height fixed-level family which simultaneously satisfies:

- all four cross gaps are (gg pgg n);
- resultants are pairwise separated by (gg p^3);
- the reduced resultant ratio can be forced above every threshold
  (Kle p^{3-arepsilon}), in particular far above the A03 cleanup scale;
- no cross gap of one record divides the partner resultant;
- the existing multiplicative and quotient energies are automatically at
  A03's near-minimal scale.

Thus long gaps plus all current local A03 resultant cuts cannot improve the
active-row count below the sharp linear scale.

The surviving target is necessarily the superlinear row-normalized/global
coupling isolated by A01/A02.

## 1. The A08 critical family is automatically long-gap

Use A08's fixed vectors
[
A_0=(5661696,10893168,54336,2808),
]
[
v=(289,78,2809,2808),
]
and records
[
X_r=pA_0+r v,
qquad
1le rle N:=lfloorsqrt pfloor.
]

All records lie on one nonzero pure-cube level (p^3C_0).

The four cross gaps have the form
[
L_i(r)=pD_i+r d_i,
	ag{1}
]
with
[
(D_1,D_2,D_3,D_4)
=
(-5231472, 5607360, -10890360, -51528),
]
[
(d_1,d_2,d_3,d_4)
=
(211, -2520, 2730, -1).
	ag{2}
]

Every (D_i) is nonzero. Since (rlesqrt p),
[
oxed{
|L_i(r)|asymp p
}
	ag{3}
]
uniformly for all sufficiently large (p).

In the critical extraction (nasympsqrt p). Therefore
[
|L_i(r)|gg n^2gg n.
]
So the whole family lies in A07's long-cross-gap branch.

Its resultant is
[
R(r)=prod_{i=1}^4L_i(r).
	ag{4}
]
Hence
[
oxed{|R(r)|asymp p^4.}
	ag{5}
]

## 2. Resultant differences are much larger than the existing small-difference cut

Expand
[
R(r)
=
p^4R_0+p^3R_1r+p^2R_2r^2+pR_3r^3+R_4r^4.
	ag{6}
]

For the explicit vectors above,
[
R_1
=
11868957186478563225600

e0.
	ag{7}
]

Since (rlesqrt p), the derivative satisfies
[
R'(r)
=
p^3R_1+O(p^{5/2})
]
with fixed implied constant. Thus for large (p),
[
oxed{
|R(r)-R(s)|
gg
p^3|r-s|
qquad(r
e s).
}
	ag{8}
]

At (pasymp n^2), even adjacent parameters have
[
|R(r)-R(s)|gg n^6,
]
far above every current A03 small-resultant-difference threshold.

Equal resultants are impossible as well.

## 3. Fixed bad primes can be removed once

Let (mathcal B) be the finite set of primes dividing any of

- the direction coefficients (d_i);
- the pair determinants
  [
  D_i d_j-D_j d_i,qquad i
e j.
  ]

Choose a fixed large integer (B).
Delete parameters (r) for which some (L_i(r)) is divisible by
(q^B) for a prime (qinmathcal B).

For each fixed (q,i), this removes only (O(N/q^B+1)) parameters.
Taking (B) large enough retains a positive proportion of
([1,N]).

On the retained set, the entire (mathcal B)-part of every (R(r)) is
bounded by an absolute constant depending only on (A_0,v,B).

For any prime (q
otinmathcal B), the congruences
[
qmid L_i(s),qquad qmid L_j(s)
]
with (i
e j) are impossible: eliminating (s) would force
[
qmid p(D_i d_j-D_jd_i),
]
while (q
e p) because
[
L_i(s)equiv s d_i
otequiv0pmod p
]
for (1le s<p).

Hence every good prime power dividing (R(s)) belongs to one unique linear
factor (L_j(s)).

This is the key elementary rigidity behind all the thinning below.

## 4. Large reduced-resultant ratio survives after subpower thinning

Fix (r) and a threshold (K) with
[
Kle p^{3-arepsilon}
	ag{9}
]
for any fixed (arepsilon>0).

If
[
rac{min(|R(r)|,|R(s)|)}
{gcd(|R(r)|,|R(s)|)}
le K,
	ag{10}
]
then, by (5), the gcd contains a divisor
[
Dmid R(r),qquad Dmid R(s),
]
with
[
Dgg p^4/Kge p^{1+arepsilon}.
	ag{11}
]

After removing the bounded bad-prime part, the good part of (D) is still
(gg p^{1+arepsilon}).

The integer (R(r)) has only (p^{o(1)}) divisors.
For one chosen divisor (D), divisibility
[
Dmid R(s)=prod_{j=1}^4L_j(s)
]
assigns every good prime power of (D) to a unique factor (L_j(s)).
There are only
[
4^{omega(D)}=p^{o(1)}
]
such assignments.

For each assignment, the resulting linear congruences determine (s)
modulo the good part of (D), whose modulus is (>N=sqrt p).
Therefore there is at most one (sin[1,N]) per assignment.

Thus, for every fixed (r),
[
oxed{
#{s:	ext{(10) holds}}
=
p^{o(1)}.
}
	ag{12}
]

In particular the A03 reduced-ratio cleanup scale
[
K=n^{1+delta/2}
=
p^{1/2+delta/4}
]
is far inside the permitted range.

## 5. Cross-gap divisibility also has subpower conflict degree

Fix one gap
[
m=|L_i(r)|asymp p.
]
Suppose
[
mmid R(s).
	ag{13}
]

After the same bounded bad-prime removal, every good prime power of (m)
must divide one unique factor (L_j(s)).
There are only
[
p^{o(1)}
]
ways to assign the prime powers of (m) to the four factors.

Each assignment gives one linear congruence system modulo the good part of
(m), and this modulus is (asymp p>N).
Hence it contributes at most one (sin[1,N]).

Therefore
[
oxed{
#{s:
L_i(r)mid R(s)	ext{ for some }i
}
=
p^{o(1)}
}
	ag{14}
]
for every fixed (r).

The symmetric partner condition has the same bound.

## 6. One more conflict-graph thinning preserves linear scale

Start with A08's critical family after its original genericity / root-score
conflict thinning.

Add an edge between parameters (r,s) whenever any of the following holds:

- the reduced resultant ratio fails the chosen threshold;
- one cross gap divides the partner resultant;
- any previously required local A08 condition fails.

By (12)--(14), the new conflict graph has degree
[
p^{o(1)}.
]

A greedy independent set retains
[
oxed{
N p^{-o(1)}
=
p^{1/2-o(1)}
=
n^{1-o(1)}
}
	ag{15}
]
parameters.

On this retained family all current A03 local resultant cleanups coexist
with the A08 critical-height, broad-defect, generic first-prime package.

The multiplicative and quotient energy conclusions from A03 checkpoint 1
hold automatically for this family, since they are universal consequences
of integer height and fixed-resultant fibre bounds.

## 7. Strategic consequence

The long-gap branch is not locally contradictory.

Even after imposing:

- critical height;
- all four cross gaps (>n);
- broad ordinary defect;
- globally injective first-prime root scores;
- generic secants and cofactor determinant;
- exact gap-pair injectivity;
- unequal and very widely separated resultants;
- large reduced resultant ratio;
- no cross-gap divisibility;
- near-minimal resultant multiplicative / quotient energy,

one can still have
[
n^{1-o(1)}
]
active rows on one exact fixed level.

This matches the sharp scale already identified by A02/A08.

Therefore no strengthening made only from A03's current local
gcd/quotient/resultant dispersion can prove a sublinear active-row theorem,
or close A07's long-gap branch pointwise.

The only viable target is the sharp global statement
[
R_p(t)ll n^{1+o(1)},
]
and the hypothetical contradiction is its **superlinear** violation
[
R_p(t)ge n^{1+arepsilon}.
]

That theorem must use the row-normalized common-carry / lifted-root coupling,
not another local resultant cleanup.
