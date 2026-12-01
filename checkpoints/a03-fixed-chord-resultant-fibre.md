# A03 checkpoint 34 — fixed-chord multi-carry fans are automatically resultant-broad

## CLAIM

PROVED.

Fix one actual central chord c_*=(x_*,y_*).  For a partner c=(z,w), define

R(c)=(x_*-y_*)(x_*-z)(w-y_*)(w-z)

and strip the fixed factor

rho(c)=R(c)/(x_*-y_*)
      =(x_*-z)(w-y_*)(w-z).

For fixed nonzero rho, writing

A=x_*-z,
B=w-y_*,
C=w-z

gives ABC=rho.  One ordered signed three-factorization fixes z,w, and
consistency requires

C=A+B-(x_*-y_*).

Hence

\[
\#\{c:\rho(c)=\rho\}\le M^{o(1)}.
\]

So A05's fixed-chord fan with
\(L\ge n^{\delta/2-o(1)}\) distinct carries automatically realizes

\[
n^{\delta/2-o(1)}
\]

distinct raw resultants and normalized pinned resultants.

Moreover the normalized resultant profile has

\[
E_\times,\ E_{\div}\le M^{o(1)}L^2,
\]

so its product and quotient sets are essentially maximal.

## IMPACT

The pinned carry fan is simultaneously broad in

- carry,
- ordinary defect,
- modular slope,
- determinant residue,
- raw resultant,
- normalized pinned resultant.

Cross-carry reuse in A05's two-dimensional fan can therefore use rho as a
stable divisor-thin A03 coordinate; repeated central resultants are not a
possible explanation.

## FILE

- notes/a03-fixed-chord-resultant-fibre.md

## NEXT

Test cross-carry repetition of right-side resultant differences/ratios in
A05's carry-by-partner-row array using the new divisor-thin central rho_t
coordinate.
