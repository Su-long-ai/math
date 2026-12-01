# A03 checkpoint 33 — fixed t + modular h retained has subpower row-family norm

## CLAIM

PROVED, with the first-prime modular formulation made explicit.

At one fixed nonzero exact carry t with p|t, retain the genuine modular code

(Abar,Bbar,hbar) in F_p^3,

where

Abar=phi(x)+phi(w),
Bbar=phi(y)+phi(z),
hbar=x-y-z+w
modulo p.

On the cleaned core hbar!=0.

For one dyadic row range H<=N_g<2H and arbitrary physical weights |a_e|<=1,
the normalized code matrix satisfies

||B_{t,H}||_{l2(g)->l2(F_p^3)}^2
<= 8D/H
<= M^{o(1)},

where D is the divisor-sized exact binary-score multiplicity.

Inputs:

- A03 checkpoint 12: fixed modular (Abar,Bbar,hbar), with p|t and hbar!=0,
  has at most 8 physical lifts globally over all rows;
- one score row has C_g(t)<=D N_g exact-t transitions.

Thus the modular code-row absolute sum is <=8/H and the score-row column
absolute sum is <=D; Schur finishes.

## IMPACT

The first-prime row-family problem is completely controlled BEFORE
projecting away hbar. Checkpoint 30's n-scale loss is exactly the cost of
the single hbar-zero-mode projection; there is no hidden sheaf/family loss.

## FILE

- notes/a03-fixed-carry-lifted-row-operator.md

## NEXT

Combine this lifted subpower operator with A09's colored h-dispersion and
A01/A02's superlinear tiny-row lifted-root geometry. The only live object is
the coherent zero-h frequency.
