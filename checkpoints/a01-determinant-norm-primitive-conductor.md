# A01 checkpoint — exact determinant norm and primitive conductor

**CLAIM — PROVED; main theorem OPEN.**

For the Type-II coordinates
\[
t=jq-j'q',qquad \Delta=jq'-j'q,
\]
one has the exact norm identity
\[
\boxed{
t^2-\Delta^2
=
(j-j')(j+j')(q-q')(q+q').
}
\]

After the determinant-zero trimming, a real first prime satisfies
\[
p\mid t,qquad p\nmid\Delta.
\]
Therefore it divides none of the four right-hand factors, and
\(\Delta\ne\pm t\).

For every exact pair \((t,\Delta)\) with \(t^2\ne\Delta^2\), divisor factorization on both
\[
j^2-j'^2,qquad q^2-q'^2
\]
followed by the quadratic cofactor lift gives
\[
m_{t,\Delta}\ll M^\eta.
\]
Hence the retained \(n^{4-o(1)}\) family occupies \(n^{4-o(1)}\) distinct exact determinant cells.

If
\[
d=\gcd(t,\Delta),quad t=dT,quad \Delta=dD,quad (T,D)=1,
\]
then every actual first prime obeys
\[
p\mid T,qquad p\nmid D.
\]
Thus the correct primitive-conductor coordinate for A01 is
\[
T=t/\gcd(t,\Delta),
\]
not the raw scalar level.

**IMPACT.** No surviving fixed-ratio excess can hide in a high-multiplicity exact determinant fibre or put the marked large prime into the common content of \((t,\Delta)\).

**NEXT.** Group the near-injective determinant cells by primitive conductor and exploit the conditional-walk row normalization.  Test whether a uniform bound on the number of active score-residue rows per exact translation is true; if false, extract the strongest arithmetic replacement rather than reverting to absolute-value estimates.
