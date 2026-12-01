# Checkpoint: unit-level A03 pair codes are signed and far from both axes

**A07 status: PROVED reduction; full target remains OPEN.**

For every canonical-tail unit record,
\[
h<0,\qquad Q<0,
\]
where \(h\) and \(Q\) are the ordinary and square defects.

The square-defect sign follows from Hadamard coordinates
\[
T=a+b+c+d,\quad
X=p+r,\quad
Y=p+r+2q,\quad
k=-h>0,
\]
for which
\[
2Q=XY-kT,
\]
\[
16\epsilon
=
-k(3T^2+k^2+16\kappa+3X^2+3Y^2)+6TXY,
\]
and
\[
T>X+Y+k.
\]
If \(Q\ge0\), then \(XY\ge kT\), forcing the right side to exceed the unit
scale on the fixed tail.

Now let a unit level have \(m\ge n^{1+\delta}\) records and put
\[
H=m/(M^\varepsilon n).
\]
After the existing annulus deletions,
\[
h,Q<-H.
\]
Using the pointwise fixed-\(h\) and fixed-\(Q\) row bounds, all but
\(o(m^2)\) ordered pairs may also be required to satisfy
\[
|h-h'|>H,\qquad |Q-Q'|>H.
\]

For A03's pair code this gives
\[
\boxed{|V|=9|Q^2-Q'^2|>18H^2,}
\]
and, with
\[
C_\tau(x)=3x^4+12\kappa x^2-12\tau x,
\]
\[
\boxed{|U|=|C_\tau(h)-C_\tau(h')|\gg H^4.}
\]

So the near-\(m^2\) A03 code support forced by a bad unit level lies
polynomially far from both coordinate axes.

Proof:
notes/a07-unit-signed-pair-code.md.
