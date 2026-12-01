# A03 — weighted shared-root dichotomy and endpoint Fourier energy

Status: PROVED.

This note audits the row-normalized weights in the shared-root extraction.

At one exact (p,t), give every record in row g the A01 weight

omega_g = 1/(n^2 N_g),

and write

W=W_p(t)=sum_g C_g(t)/(n^2 N_g)

for the total positive mass.

The harmonic-row counterexample killed a pointwise bound on H_p(t), but the
actual error has a useful dichotomy:

- if W is small, the harmonic error is already small without bounding H;
- if W is large, a weighted cross-row shared-root reservoir of size
  W^2/n is forced, and its transferred endpoint-color phase has a sharp
  Fourier L2 bound.

## 1. Low-W exact translations are automatically harmless at the harmonic step

Because C_g(t) is a positive integer on every active row,

1/N_g <= C_g(t)/N_g.

Therefore

H_p(t)
=
sum_{g:C_g(t)>0} 1/N_g
<=
sum_g C_g(t)/N_g
=
n^2 W.                                           (1)

Insert this into A03's exact harmonic error

Err(p,t)
<<
sqrt(p)/n^2 * W H_p(t).

Then

boxed:
Err(p,t) << sqrt(p) W^2.                          (2)

At the genuine first-prime scale p=n^(2-o(1)),

Err(p,t) << n^(1+o(1)) W^2.                       (3)

In particular if

W <= D/n

for D=n^o(1), then

boxed:
Err(p,t) << D^2/n^(1-o(1)).                        (4)

Thus the only exact translations requiring a new mechanism are the
high-W ones.

## 2. Weighted shared-root mass

Assume now that W is not tiny.

For a root x let

d_x = sum_{records R containing x} omega(R)

be its weighted record degree. Since every retained record is four-distinct,

sum_x d_x = 4W.                                   (5)

The total weighted shared-root incidence between distinct unordered record
pairs is

I
=
1/2 sum_x
[
 d_x^2
 -
 sum_{R containing x} omega(R)^2
].

By Cauchy,

sum_x d_x^2 >= 16 W^2/n.                          (6)

Also

sum_R omega(R)^2
=
1/n^4 sum_g C_g(t)/N_g^2
<=
W/n^2.                                            (7)

Hence

I >= 8W^2/n - 2W/n^2.                             (8)

## 3. Same-row shared-root weight is only D W/n^2

Inside one row g, the raw shared-root degree bound from checkpoint 13 is

d_{x,g}^{raw} <= 4D.

The weighted degree is therefore at most

4D/(n^2 N_g).

Its total weighted degree over roots is

4 C_g(t)/(n^2 N_g).

Thus the weighted same-row shared incidence is at most

8D C_g(t)/(n^4 N_g^2).

Summing g,

I_same
<=
8D/n^4 sum_g C_g(t)/N_g^2
<=
8D W/n^2.                                        (9)

Subtracting from (8), and dividing by at most four shared roots per record
pair, gives the distinct cross-row weighted pair mass

boxed:
M_shared
>=
2W^2/n - O(DW/n^2).                              (10)

Consequently, once

W >= C D/n

for a sufficiently large absolute C,

boxed:
M_shared >> W^2/n.                                (11)

This is exactly the complementary range to the low-W estimate (4).

## 4. Transfer to a weighted endpoint kernel

Pigeonhole one of the sixteen shared-root slot-orientation patterns.  It
retains a fixed positive fraction of (11).

For one such pattern, define K(a,b) to be the total product weight of
cross-row shared-root record pairs whose two nonshared chord endpoints are
a,b.

Checkpoint 13 gives the signed color identity

epsilon g - eta h = P(b)-P(a) mod p.              (12)

For fixed ordered endpoints (a,b):

- choose the shared root in n ways;
- complete the first record in at most D ways from its exact chord score and
  the fixed translation t;
- complete the second record in at most D ways;
- every record-pair product weight is at most 1/n^4.

Therefore

boxed:
K(a,b) <= D^2/n^3.                                (13)

Let

K_d = sum_{P(b)-P(a)=d mod p} K(a,b).

Because P(A) is injective modulo p, for fixed d each a has at most one b.
Thus there are at most n endpoint pairs in one residue difference and

boxed:
K_d <= D^2/n^2.                                   (14)

Let

M0=sum_d K_d

be the weighted mass in the chosen orientation pattern, so

M0 >> W^2/n                                       (15)

in the high-W regime.

## 5. Exact endpoint Fourier L2 bound

Define

F(gamma)
=
sum_d K_d e_p(gamma d)
=
sum_{a,b} K(a,b)
 e_p(gamma(P(b)-P(a))).

By exact Parseval,

sum_{gamma mod p}|F(gamma)|^2
=
p sum_d K_d^2.

Using (14),

sum_d K_d^2
<=
(max_d K_d) M0
<=
D^2 M0/n^2.

Therefore

boxed:
sum_gamma |F(gamma)|^2
<=
p D^2 M0/n^2.                                    (16)

At p=n^(2-o(1)) this is

boxed:
sum_gamma |F(gamma)|^2
<=
D^2 n^o(1) M0.                                   (17)

Equivalently the mean square per gamma is

1/p sum_gamma |F(gamma)|^2
<=
D^2 M0/n^2.                                      (18)

So after the shared-root transfer, the formerly abstract cross-row color
phase has the natural physical endpoint Fourier scale.

## 6. What is and is not closed

This does not yet include the remaining dual-hyperbola / Kloosterman factor
from A01's full operator, so it is not by itself the final signed estimate.

It does close the weight audit requested by checkpoint 13:

- low-W translations need no pointwise harmonic theorem;
- high-W translations force weighted shared roots;
- the shared-root color phase transfers to a genuine endpoint-score kernel
  with a sharp Fourier L2 estimate.

The remaining task is to combine (16) with A01's dual-hyperbola factor
without losing the n-saving from the endpoint Parseval bound.

This is now a concrete bilinear Fourier problem, not a structural inverse
problem.

## 7. Next target

Expand the high-W cross-row Kloosterman term on the shared-root reservoir
and apply Cauchy in gamma so that:

- one factor is exactly the endpoint Fourier energy (16);
- the second factor is A01's rowwise dual-hyperbola gamma-average
  p(p-1)N_g.

If the normalizations align without an extra factor n, the assigned-prime
error closes.
