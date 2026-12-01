# A03 checkpoint 12 — constant modular (A,B,h) code and nonzero Delta h cleanup

## CLAIM

PROVED.

If p does not divide 6a, p divides the scalar score t, and p does not divide
the ordinary defect h, then every fixed modular code

(A mod p, B mod p, h mod p)

has at most eight residue quadruple lifts.

On an injective first-prime root core the same bound holds for physical
records.

For the selected-prime same-level reservoir, the branch

p_t | h-h'

has total fifth-scale mass:

O(M^eta n^(5+o(1))).

Therefore the retained reservoir may impose

Delta A !=0 mod p,
Delta B !=0 mod p,
Delta h !=0 mod p.

## PROOF

The pair-sum variable s=x+w satisfies the same quadratic equation as in the
exact t-A-B-h theorem.  Modulo p its leading coefficient is -9a^2h, hence
nonzero.  This gives at most two s-values and at most 2*2 pair lifts.

For the shift cleanup, at level t every exact shift d=h-h' contributes at
most E_t=sum_h m_{t,h}^2 by Cauchy.  Since p_t=n^(2-o(1)) and M~n^2, only
n^o(1) exact shifts in the physical h-range are divisible by p_t.  Summing
E_t uses the existing joint scalar/ordinary collision budget M^eta n^5.

## IMPACT

The broad ordinary-defect coordinate now survives all the way into a
constant-fibre first-prime modular code.  The false harmonic-row projection
is no longer necessary.

The live target is signed correlation in (A,B,h), with all three pair
differences nonzero modulo the assigned prime.

## FILES

- notes/a03-modular-tab-h-code.md
- experiments/a03_modular_tab_h_code.py
- this checkpoint

## NEXT

Separate nonzero h-frequencies from the zero h-frequency in the
row-normalized dual-hyperbola transform.  The zero h-frequency is the only
place where the old harmonic-row obstruction can survive.
