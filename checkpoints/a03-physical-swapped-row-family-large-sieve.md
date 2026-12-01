# A03 checkpoint 30 — direct physical row-family large sieve with n-scale norm

## CLAIM

PROVED.

For one dyadic row range (Hle N_g<2H), arbitrary chord weights
(|a_e|le1), and
[
L_g(r,s)=sum_{e=(x,y)inmathcal R_g}
a_e e_p(rphi(x)+sphi(y)),
]
one has
[
oxed{
sum_{r,s}
left|
sum_galpha_g
rac{L_g(r,s)L_g(s,r)}{N_g}
ight|^2
le
24n,p^2sum_g|alpha_g|^2.
}
]

Across all dyadic row scales the right side gains only a logarithmic factor.

The proof is purely physical.  For one swapped-potential code
(c=(c_1,c_2)), all same-row chord pairs over ALL row colors have at most
(12n) actual lifts:

- choose ((x,w)) from (phi(x)+phi(w)=c_1): at most (2n);
- same-row equality forces
  (P(y)+P(z)=P(x)+P(w));
- together with (phi(y)+phi(z)=c_2), A01's modular ((T,A)) pair code
  has fibre at most (6).

For the normalized code matrix (Q_g(c)/N_g), column absolute sum is
(<2H) and row absolute sum is (le12n/H).  Schur gives squared norm
(le24n), and Plancherel gives the displayed Fourier theorem.

## IMPACT

Checkpoint 25's missing induced/monomial-sheaf family large sieve is no
longer an external-theorem problem at the required one-factor-n scale.
The physical root provenance gives it directly.

The remaining obstruction is solely the exact-carry / auxiliary
(eta=0) projection already isolated by A01/A02.

## FILE

- notes/a03-physical-swapped-row-family-large-sieve.md

## NEXT

Attach this n-scale family estimate to A01's p-adic lifted-root carry
coordinate or A02's exact switching coordinate.  If the zero-mode projection
still loses n, identify the exact physical fibre causing that loss and move
to that fibre rather than returning to trace-sheaf or generic resultant
energy.
