# A02 checkpoint — two-prime numerator-density obstruction

## CLAIM — PROVED

For distinct genuine first primes \(p_0,p_1\), put \(q=p_0p_1\).  If the
common inner pair score \(N=T(V)\) obeys
\[
N\equiv T(U_i)\pmod{p_i},
\]
then the two congruence indicators have Fourier expansion
\[
1_{N\equiv C_\ast\,(q)}
=
\frac1q\sum_{A\bmod q}e_q(A(N-C_\ast)).
\]

The local mode pair
\[
(a_0,a_1)\in\mathbf F_{p_0}\times\mathbf F_{p_1}
\]
maps bijectively to
\[
A=a_0p_1+a_1p_0\pmod q.
\]
Restricting to \(a_0a_1\ne0\) gives a bijection onto the full reduced residue
system
\[
A\in(\mathbf Z/q\mathbf Z)^\times.
\]

Therefore the near-injective physical code
\[
(p_0,p_1,D_{01})
\]
does **not** automatically select or sparsify CRT numerators.  Even after
fixing \(D_{01}\), the Fourier index set is still all numerators (or all
reduced numerators).

Moreover on the actual physical congruence locus,
\[
N-C_\ast\in q\mathbf Z,
\]
so
\[
e_q(A(N-C_\ast))=1
\]
for every \(A\): the bare two-prime congruence phase has no residual
oscillation on solutions.

## IMPACT

The latest BMS successor must be corrected.  A selected-numerator gain cannot
come merely from the near-injective \((q,D_{01})\) provenance.

Any successful two-prime estimate must make \(D_{01}\), \(W_\square\), the
root weights, or shared-root data enter the **phase itself**.  A
vector-valued \(D_{01}\) label alone does not remove the all-numerator BMS
loss.

## FILES

- \`notes/a02-two-prime-numerator-density-obstruction.md\`
- \`experiments/a02_two_prime_numerator_density.py\`

## NEXT

Do not retry scalar/all-numerator BMS or assume numerator sparsity from the
fan code.  Continue with a signed shared-root twist:
either couple \(D_{01}\) to the centered character, or use the rich triple
fan where the same \(V\) carries three genuine primes and a six-to-one
two-resultant code.
