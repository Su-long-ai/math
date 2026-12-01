# A01 checkpoint — fixed gap-pair resonance fully classified

**CLAIM — PROVED.**

For fixed nonzero scalar level \(t\) and pair gaps
\(j=x-y,\ j'=z-w\), define
\[
K(t,j,j')
=
12at-3a^2(j^3-j'^3)-(12ac-4b^2)(j-j').
\]
The four-root equation is exactly
\[
j[3a(x+y)+2b]^2-j'[3a(z+w)+2b]^2=K(t,j,j').
\]

If \(K\ne0\), the resulting binary norm/Pell equation has only
\(M^{o(1)}\) integer solutions of polynomial height, so
\[
m_{t,j,j'}\ll M^\eta.
\]

If \(K=0\), the fixed gap pair can contain a one-parameter rational line,
but writing
\[
h=j-j',\qquad s=j+j'
\]
gives
\[
48at=h\,[9a^2s^2+3a^2h^2+4(12ac-4b^2)].
\]
Hence \(h\mid48at\).  There are only \(M^{o(1)}\) resonant gap pairs on
one nonzero level, and each contributes at most \(O(n)\) actual records.
Therefore the whole resonant fixed-gap contribution is
\[
O(M^\eta n)
\]
pointwise in \(t\).

**IMPACT.** Every remaining high fixed level / active-row obstruction
must spread over many distinct **nonresonant** gap pairs.  No heavy
one-gap-pair or one-parameter resonant family remains hidden inside A01.

**NEXT.** Attack the cross-cell row count on the nonresonant gap-pair
family; use the exact first-prime normalization rather than another
positive marker refinement.
