# A02 checkpoint — six-to-one resultant / centered-phase star code

## CLAIM — PROVED

Fix a generic outer pair \(U_0,U_1\) with unequal ordinary pair sums.  For an
inner pair \(V=(y,z)\), define
\[
D(V)=R(U_0,V)-R(U_1,V)
\]
and A03's quadratic pair potential
\[
\Phi(V)=3a(y^2+z^2)+2b(y+z).
\]

Writing \(S=y+z,\ R=yz\),
\[
D=A(S)R+B(S),
\qquad
\Phi=3aS^2+2bS-6aR.
\]
Fixing \((D,\Phi)\) eliminates \(R\) and leaves a genuine cubic in \(S\)
whose leading coefficient is
\[
-3a(s_0-s_1)\ne0.
\]
Hence
\[
\boxed{\#\{V:(D,\Phi)=(d,\varphi)\}\le6.}
\]

If the outer A03 increment
\[
\xi=\Phi(U_1)-\Phi(U_0)
\]
is nonzero and one base inner pair \(V_0\) is fixed, then
\[
W_\square(V_0,V)
=
-\xi(\Phi(V)-\Phi(V_0)).
\]
Therefore
\[
\boxed{
\#\{V:(D(V),W_\square(V_0,V))=(d,w)\}\le6.
}
\]

A generic rich double fan of size \(n^{2-o(1)}\) consequently has
\(n^{2-o(1)}\) exact support in the **resultant + centered-phase** code
\[
V\mapsto(D(V),W_\square(V_0,V))
\]
for every fixed surviving base \(V_0\).

Also
\[
\Delta_\square R=D(V_0)-D(V_1)
\]
on the corresponding rectangle.

## IMPACT

This is the phase-coupled replacement for the failed selected-numerator
idea.  The achieved resultant is no longer merely a passive Hilbert label:
together with the actual centered phase it is an absolute six-to-one star
code.

## NEXT

Preserve the joint \((D,W_\square)\) code through the signed rich-fan
expansion.  If a centered character remains coherent, either it must traverse
many exact \(D\)-values or it falls into a constant-fibre branch.  Use the
first alternative with A04/A09's two-resultant rich-triple code.
