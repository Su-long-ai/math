# A01 checkpoint — joint cofactor/secant determinant fibre ≤ 24

**CLAIM — PROVED.**

Distinguish the two determinants:

- A01 cofactor determinant
  \[
  \Omega=jq'-j'q;
  \]
- main smooth-secant determinant
  \[
  D_{\rm sec}=jj'(s'-s).
  \]

Inside one nonzero first-prime score row
\[
g\equiv jq\equiv j'q'\pmod p,
\]
fixed \(\Omega\ne0\) determines the gap ratio
\(r=j'/j\) up to two roots of
\[
r^2+(\Omega/g)r-1=0.
\]
Then fixed \(D_{\rm sec}\ne0\) gives
\[
s'-s=D_{\rm sec}/(rj^2).
\]
Subtracting the two common-score cubic equations solves \(s\) linearly in
\(j\).  Substitution back gives a degree-12 polynomial in \(j\), with
leading coefficient
\[
a^2r^4(r-1)^2(r+1)^2\ne0.
\]
Hence
\[
m_{p,g,\Omega,D_{\rm sec}}\le24
\]
for actual retained first chords.

With the exact conditional-walk row normalization, every joint cell has
positive mass at most
\[
24/(n^2N_g),
\]
and the total squared positive mass over all
\((g,\Omega,D_{\rm sec})\) cells is at most
\[
24p/n^4.
\]

**IMPACT.** The latest main smooth-secant cleanup and A01 now form a
single constant-fibre two-determinant code.  Local concentration inside a
first-prime score row is fully eliminated at this two-dimensional label
level.

**LIMITATION.** Summing the determinant cells without a signed transform
can still align phases, so the scalar conditional polynomial is not yet
bounded.

**NEXT.** Seek a signed character/twist in the joint determinant code, or
combine it with the A02/A04 mixed-resultant code before taking absolute
values.
