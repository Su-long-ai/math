# A01 checkpoint — rich-star (first prime, cofactor determinant) code

**CLAIM — PROVED.**

Fix one outer root pair
\[
U=(x,w)
\]
and a nonexceptional good first prime \(p\).  Inner pairs \(V=(y,z)\)
on marked edges satisfy the irreducible pair-sum cubic
\[
P(y)+P(z)\equiv P(x)+P(w)\pmod p.
\]

For the A01 cofactor determinant
\[
\Omega=(x-y)Q_P(z,w)-(z-w)Q_P(x,y),
\]
a prescribed value \(\Omega=\omega\) gives a second cubic in \((y,z)\).
Its top homogeneous part is
\[
-a\,yz(y+z),
\]
while the pair-sum cubic has top part
\[
a(y^3+z^3).
\]
They are not proportional, so Bézout gives at most nine residue pairs.
The injective first-prime root core gives the same bound for actual inner
pairs:
\[
\#\{V:(U,V)\text{ carries }p,\ \Omega(U,V)=\omega\}\le9.
\]

Hence every rich outer star of degree \(n^{2-o(1)}\), after the
\(O(n^{1+o(1)})\) exceptional-prime neighbors are deleted, has an
almost-injective code
\[
V\mapsto(p(V),\Omega(U,V))
\]
with
\[
n^{2-o(1)}
\]
distinct code values and prime support \(n^{1-o(1)}\).

**IMPACT.** A08's private-row gluing obstruction disappears once the
actual heavy branch reuses one outer pair at the forced \(n^2\) scale.
This is a shared-root, cross-prime structural theorem intrinsic to A01.

**NEXT.** Work on a signed rich-star bound.  Fixing \(U\) factors the
arbitrary edge weight into a common outer factor times the inner-pair
weight, so the complete finite-field/chirp kernels can now be revisited
without the earlier nonseparability obstruction.
