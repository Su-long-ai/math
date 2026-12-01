# A03 checkpoint 33 — fixed t + h retained has subpower row-family norm

## CLAIM

PROVED.

At fixed nonzero exact carry t, retain the code

(A,B,h)

with

A=phi(x)+phi(w),
B=phi(y)+phi(z),
h=x-y-z+w.

For one dyadic row range H<=N_g<2H and arbitrary physical weights |a_e|<=1,
the normalized code matrix satisfies

||B_{t,H}||_{l2(g)->l2(A,B,h)}^2
<= 8D/H
<= M^{o(1)},

where D is the divisor-sized exact binary-score multiplicity.

Inputs:
- fixed (t,A,B,h) has at most 8 actual lifts globally over all rows;
- one row has C_g(t)<=D N_g exact-t transitions.

So code-row absolute sum <=8/H and column absolute sum <=D; Schur finishes.

## IMPACT

The row-family problem is completely controlled BEFORE projecting away h.
Checkpoint 30's factor n is exactly the cost of the single h-zero-mode
projection, with no hidden sheaf/row loss.

## FILE

- notes/a03-fixed-carry-lifted-row-operator.md

## NEXT

Combine this lifted subpower operator with A09's colored h-dispersion and
A01/A02's superlinear tiny-row lifted-root geometry. The only live object
is the coherent zero-h-frequency sum.
