# A03 checkpoint 3 — every fixed-power resultant gcd is negligible

## CLAIM

PROVED, by combining the four true cross-gap factors with an existing
actual-chord mixed-gcd theorem.

If two nonzero raw resultants on the same scalar collision are

R=product_{i=1}^4 a_i,
R'=product_{j=1}^4 b_j,

then

gcd(|R|,|R'|)
<= product_{i,j} gcd(|a_i|,|b_j|).

Hence gcd(|R|,|R'|)>=M^gamma forces one of the sixteen genuine cross-gap
pairs to have gcd at least M^(gamma/16).

Section 1 of notes/true-center-quotient-primitive-denominator.md proves that
for any two designated disjoint opposite-sign actual chords, a fixed-power
common gcd M^rho is power-small in the scalar eighth record mass.  Its label
on the second chord may be the true gap itself.

Therefore, for every fixed gamma>0,

mass{gcd(|R|,|R'|)>=M^gamma}=o(T)

with a fixed power saving on the record input T.

## IMPACT

The middle gcd branch is qualitatively closed down to subpower scale.  After
discarding power-small mass, the surviving resultants may be assumed to have

gcd(|R|,|R'|)<M^gamma

for any preassigned small fixed gamma>0.

Together with the first two A03 checkpoints, a genuine residual is forced to
be simultaneously multiplicatively expanding, quotient-expanding,
power-scale almost-coprime, widely separated, and nondegenerate in the
two-coordinate additive code.

Thus large gcd is not a viable positive-power inverse mechanism.

## PROOF INTERFACE

The exact valuation lemma is branch-local and checked in
experiments/a03_resultant_gcd_transfer_checks.py.

The analytic input is already proved on main:

notes/true-center-quotient-primitive-denominator.md,
section 1, Actual mixed gcd transfer.

For one designated gap pair and H=M^rho it gives

O(M^eta [T H^(-epsilon/12)+n T^(3/4)]).

Taking rho=gamma/16 and summing the sixteen slot pairs remains power-small.

At M~n^2 and T>=n^(5+delta), epsilon may be taken as delta/2 up to slack;
the first displayed term gains a fixed M^(-gamma*delta/384) power before
eta rescaling, and the second is also power-small.

## FILES

- notes/a03-resultant-gcd-transfer.md
- experiments/a03_resultant_gcd_transfer_checks.py
- this checkpoint

## NEXT

Return to the only substantive A03 survivor: high occupancy of nonzero
pair-code diagonals

u+v=d,
u=C_t(h)-C_t(h'),
v=X^2-X'^2,
uv!=0.

Impose the new M^o(1) resultant-gcd condition simultaneously.  If a high
diagonal fibre forces a polynomially large shared true-gap divisor, the new
gcd checkpoint pays it. Otherwise isolate the genuinely transverse additive
incidence and connect it to A02/A04 rather than iterating another gcd bound.
