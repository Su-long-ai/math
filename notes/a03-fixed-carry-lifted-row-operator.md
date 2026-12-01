# A03 — fixed-carry lifted row operator is already subpower before the h-zero projection

Status: **PROVED.**

Checkpoint 30 gave an n-scale physical row-family large sieve after the
ordinary-defect / cross-pair coordinate had already been projected away.
Checkpoint 31 identified that projection as the exact source of the n-loss.

This note proves the complementary operator statement:

> at one fixed exact carry t, if the ordinary defect h is retained together
> with the two cross-pair potential sums (A,B), the normalized row-family
> operator has only subpower squared norm.

Thus there is no hidden row-family loss before the h-zero mode.

## 1. Fixed-t lifted code

Fix one genuine first prime p and one nonzero exact carry t divisible by p.

For one score row g let R_g be its actual chord set and N_g=|R_g|.

For a same-row carry pair
e=(x,y), f=(z,w)
with
P(x)-P(y)-P(z)+P(w)=t,
re-pair as
U=(x,w), V=(y,z)
and define
A=phi(x)+phi(w),
B=phi(y)+phi(z),
h=x-y-z+w=(x+w)-(y+z).

For arbitrary weights |a_e|<=1, put Q_{g,t}(A,B,h) equal to the weighted
sum over all ordered same-row chord pairs realizing the fixed code
(t,A,B,h).

A03 checkpoint 11 proves the global physical fibre bound

sum_g #{(e,f): (t,A,B,h) fixed} <= 8.              (1)

Therefore

sum_g |Q_{g,t}(A,B,h)| <= 8.                       (2)

## 2. One row has only D N_g exact-t transitions

Let

D = sup_{omega!=0} #{(x,y) in A^2: P(x)-P(y)=omega}
  = M^{o(1)}.

For a fixed first chord e in row g, the second chord has one prescribed
nonzero exact score difference t, hence at most D physical lifts.
Consequently

C_g(t)
=
#{(e,f) in R_g^2: omega(e)-omega(f)=t}
<= D N_g.                                           (3)

Thus

sum_{A,B,h}|Q_{g,t}(A,B,h)|
<= C_g(t)
<= D N_g.                                           (4)

## 3. Dyadic normalized Schur bound

Restrict to rows in one dyadic range

H <= N_g < 2H.

Define

B_{t,H}((A,B,h),g)
=
Q_{g,t}(A,B,h)/N_g.                                 (5)

For one code row (A,B,h), (2) gives

sum_g |B_{t,H}((A,B,h),g)| <= 8/H.                 (6)

For one score-row column g, (4) gives

sum_{A,B,h}|B_{t,H}((A,B,h),g)| <= D.              (7)

Schur's test therefore yields

||B_{t,H}||_{l2(g)->l2(A,B,h)}^2 <= 8D/H.           (8)

Every active nonzero-carry row has H>=2, so in particular

||B_{t,H}||^2 <= 4D = M^{o(1)}.                     (9)

The norm improves as the physical row size grows.

## 4. Fourier form

Fourier transform in the finite-field potential variables A,B and in any
chosen exact/additive model of the h-coordinate is unitary after the
corresponding Plancherel normalization.

Therefore (8) is the lifted fixed-t family large sieve at the natural
orthogonality scale.

It is much stronger than checkpoint 30's n-scale theorem because the one
physical coordinate responsible for the n bucket has not been forgotten.

## 5. Exact relationship to checkpoint 30

Projecting

(A,B,h) -> (A,B)

sums all h-slices.

The global fixed-(t,A,B) physical fibre is only O(n), and checkpoint 30's
Schur argument correspondingly has squared norm O(n).

Thus the chain is exact:

lifted fixed-t code: M^{o(1)}
    -- project h -->
physical row family: n^{1+o(1)}.                  (10)

There is no intermediate unidentified loss.

## 6. Interface with A09 colored defect dispersion

A09 proves

sum_{p,t,h} m_{p,t,h}^2
<< n^{5-rho+o(1)},
rho=1/23750,

so the surviving same-(p,t) mass is broad in h.

The present theorem says every individual lifted h-slice is already
operator-controlled at subpower scale.

The only missing theorem is therefore a way to control the coherent SUM of
many such h-slices at the physical zero h-frequency.

Positive broadness alone is not enough; the required gain must use signed
phases, lifted-root provenance, or the superlinear number of tiny row
colors.

## 7. Next

Work only on the projection

sum_h B_{t,H}(A,B,h).

The two viable inputs that have not yet been combined are:

1. A09's power-saving colored h-collision bound;
2. A01/A02's lifted-root normal form, where one exact carry becomes one
   fixed vector on the n-point graph and the active horizontal colors are
   superlinear.

Any further theorem before this projection is redundant.
