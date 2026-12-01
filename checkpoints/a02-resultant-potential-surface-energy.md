# A02 checkpoint — near-diagonal resultant/potential surface energy

## CLAIM — PROVED

For fixed generic outer pairs \(U_0,U_1\) with \(s_0\ne s_1\), map an inner
pair \(V=(y,z)\) to
\[
(S,\Phi,D)
=
\bigl(
y+z,\,
3a(y^2+z^2)+2b(y+z),\,
R(U_0,V)-R(U_1,V)
\bigr).
\]

These points lie on the cubic graph
\[
6aD-A(S)C(S)+A(S)\Phi-6aB(S)=0.
\]

The graph has:

* trivial translation stabilizer;
* only fixed-\(S\) affine rulings;
* hereditary near-diagonal energy on each physical ruling, by reduction to
  equality of two sums of two squares.

Therefore the A09/Jing--Wu partition recurrence applies verbatim.  For every
physical subset \(X\),
\[
\boxed{
E_+(X)\ll M^\eta |X|^{2+\varepsilon}.
}
\]

On a generic rich inner fan of size \(n^{2-o(1)}\),
\[
\boxed{
\#\{(\Delta S,\Delta\Phi,\Delta D)\}
=
n^{4-o(1)}.
}
\]

Appending \(T(V)=P(y)+P(z)\) only decreases collision energy, so also
\[
\boxed{
\#\{(\Delta T,\Delta S,\Delta\Phi,\Delta D)\}
=
n^{4-o(1)}.
}
\]

For fixed nonresonant outer potential increment \(\xi\),
\[
W_\square=-\xi\,\Delta\Phi,
\]
hence equivalently
\[
\boxed{
\#\{(\Delta T,\Delta S,\Delta D,W_\square)\}
=
n^{4-o(1)}.
}
\]

After trimming, surviving exact shift quadruples have only subpower
multiplicity.

## IMPACT

A generic rich fan is almost maximally dispersed simultaneously in:

1. exact cubic switching frequency;
2. exact ordinary pair-sum switching frequency;
3. achieved resultant difference;
4. actual centered oscillatory phase.

Thus the remaining signed loss cannot be blamed on repeated physical
switching data.  It is genuinely in reciprocal row weights / cross-prime
aggregation.

## FILES

- \`notes/a02-resultant-potential-surface-energy.md\`
- \`experiments/a02_resultant_potential_surface.py\`

## NEXT

Feed this four-coordinate near-injective difference code into the rich-fan
signed expansion.  In particular, combine it with A01's almost-injective
prime-triple code; a coherent contribution must now align broad exact
switching data with broad genuine prime colors simultaneously.
