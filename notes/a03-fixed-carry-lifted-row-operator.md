# A03 — fixed-carry modular lifted row operator is subpower before the h-zero projection

Status: **PROVED.**

This is the first-prime version of the lifted operator audit.

Checkpoint 30 gave an n-scale physical row-family large sieve after the
ordinary-defect coordinate had already been projected away. Checkpoint 31
identified that projection as the source of the n-loss.

Here we retain the genuine modular three-code

(Abar,Bbar,hbar) in F_p^3

at one fixed nonzero exact carry t with p|t. On the cleaned core p does not
divide h, so A03 checkpoint 12 gives an absolute fibre bound 8 for this
MODULAR code. The normalized row-family operator therefore has only
subpower squared norm before the hbar-zero projection.

## 1. Fixed-t modular lifted code

Fix one genuine first prime p and one nonzero exact carry t divisible by p.

For one score row g let R_g be its actual chord set and N_g=|R_g|.

For a same-row carry pair

e=(x,y), f=(z,w),

with

P(x)-P(y)-P(z)+P(w)=t,

re-pair as

U=(x,w), V=(y,z)

and define the first-prime residues

Abar = phi(x)+phi(w) mod p,
Bbar = phi(y)+phi(z) mod p,
hbar = x-y-z+w mod p,

where

phi(u)=3a u^2+2b u.

The standard first-prime cleanup removes p|h. Thus every retained record
has

hbar != 0.                                           (1)

For arbitrary chord weights |a_e|<=1, let

Q_{g,t}(Abar,Bbar,hbar)

be the weighted sum over ordered same-row chord pairs realizing the fixed
exact carry t and the displayed modular code.

## 2. The modular code has absolute fibre 8 over all rows

A03 checkpoint 12 proves that, whenever

p does not divide 6a,
t == 0 mod p,
hbar != 0,

the residue system with fixed

(Abar,Bbar,hbar)

has at most eight quadruple solutions in F_p^4.

On the injective first-prime root core, each residue quadruple has at most
one physical lift in each slot. Hence, even after imposing the additional
exact condition that the carry equals the chosen integer t,

sum_g
#{(e,f): exact t and fixed (Abar,Bbar,hbar)}
<= 8.                                                (2)

Therefore

sum_g |Q_{g,t}(Abar,Bbar,hbar)| <= 8.               (3)

This is the correct first-prime input. No exact A,B assumption is being made.

## 3. One row has only D N_g exact-t transitions

Let

D =
sup_{omega!=0}
#{(x,y) in A^2: P(x)-P(y)=omega}
=
M^{o(1)}.

For a fixed first chord e in row g, the second chord has one prescribed
nonzero exact score difference t, hence at most D physical lifts.
Consequently

C_g(t)
=
#{(e,f) in R_g^2: omega(e)-omega(f)=t}
<= D N_g.                                           (4)

Thus

sum_{Abar,Bbar,hbar}
|Q_{g,t}(Abar,Bbar,hbar)|
<= D N_g.                                           (5)

## 4. Dyadic normalized Schur bound

Restrict to rows in one dyadic range

H <= N_g < 2H.

Define

B_{t,H}((Abar,Bbar,hbar),g)
=
Q_{g,t}(Abar,Bbar,hbar)/N_g.                       (6)

For one modular code row, (3) gives

sum_g |B_{t,H}((Abar,Bbar,hbar),g)|
<= 8/H.                                             (7)

For one score-row column g, (5) gives

sum_{Abar,Bbar,hbar}
|B_{t,H}((Abar,Bbar,hbar),g)|
<= D.                                               (8)

Schur's test yields

||B_{t,H}||_{l2(g)->l2(F_p^3)}^2
<= 8D/H.                                            (9)

Every active nonzero-carry row has H>=2, so

||B_{t,H}||^2 <= 4D = M^{o(1)}.                    (10)

The norm improves as the physical row size grows.

## 5. Fourier form

The finite-field Fourier transform in

(Abar,Bbar,hbar)

is unitary after the standard p^{-3/2} normalization. Therefore (9) is a
true first-prime family large sieve at the natural orthogonality scale.

This is stronger than checkpoint 30's n-scale theorem precisely because the
modular ordinary-defect coordinate has not been projected away.

## 6. Exact relationship to checkpoint 30

Projecting

(Abar,Bbar,hbar) -> (Abar,Bbar)

sums the hbar-slices.

For fixed exact t and fixed modular (Abar,Bbar), the direct physical
completion argument gives O(n) possible records. This is the bucket which
reappears after the projection and is responsible for the n-scale Schur
constant.

Thus the operator chain is

modular lifted fixed-t code: M^{o(1)}
        -- sum hbar -->
projected first-prime row family: up to n^{1+o(1)}.  (11)

There is no hidden induced-sheaf or row-family loss before this single
projection.

## 7. Exact versus modular fibres

For clarity, A03 has two separate constant-fibre statements.

1. Exact checkpoint 11:
   fixed integer (t,A,B,h) has at most eight actual lifts.

2. Modular checkpoint 12:
   on p|t and p not dividing h, fixed
   (Abar,Bbar,hbar) in F_p^3 has at most eight residue/physical lifts.

The present theorem uses statement 2. The exact theorem is compatible but is
not needed for the first-prime operator.

## 8. Interface with A09 colored defect dispersion

A09 proves

sum_{p,t,h} m_{p,t,h}^2
<< n^{5-rho+o(1)},
rho=1/23750,

so the surviving same-(p,t) mass is broad in the exact ordinary defect and,
because |h|=O(M) with p=M^{1-o(1)}, also cannot be explained by one modular
hbar fibre after the standard p-divisible-shift cleanup.

The present theorem says every lifted modular hbar-slice is already
operator-controlled at subpower scale.

The only missing theorem is a way to control the coherent SUM of many
hbar-slices at the physical zero h-frequency.

Positive broadness alone does not imply cancellation; the gain must use the
signed/common-root structure or the superlinear collection of tiny row
colors.

## 9. Next

Work only on

sum_{hbar} B_{t,H}((Abar,Bbar,hbar),g).

The two live inputs not yet combined at this projection are:

- A09's power-saving colored ordinary-defect collision theorem;
- A01/A02's lifted-root normal form, where the common exact carry becomes
  one fixed vector on an n-point lifted graph and the horizontal row colors
  are superlinear.

Any further local theorem before this projection is redundant.
