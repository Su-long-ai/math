# A01 checkpoint — rich triple fans have near-injective genuine prime triples

**CLAIM — PROVED.**

Fix a rich outer triple
\[
(U_0,U_1,U_2)
\]
with \(n^{2-o(1)}\) common marked inner neighbors and with pairwise distinct exact pair scores \(T(U_i)\).

Assign one genuine first prime \(p_i(V)\) to each edge \((U_i,V)\).

1. If \(p_i(V)=p_j(V)=p\), then
   \[
   p\mid T(U_i)-T(U_j).
   \]
   The fixed nonzero outer score difference has only \(O(1)\) first-range prime divisors, and one such prime supports only \(n^{1+o(1)}\) inner pairs.  Hence only \(n^{1+o(1)}\) common neighbors have any repeated prime color.

2. For three pairwise distinct fixed primes \((p_0,p_1,p_2)\),
   \[
   T(V)\equiv T(U_i)\pmod{p_i}
   \]
   fixes \(T(V)\) modulo
   \[
   p_0p_1p_2=M^{3-o(1)}.
   \]
   Since \(T(V)=O(M^3)\), only \(M^{o(1)}\) exact pair-score values remain, each with \(M^{o(1)}\) physical pair lifts.

Therefore
\[
\boxed{
V\mapsto(p_0(V),p_1(V),p_2(V))
}
\]
has subpower fibre on almost all of the rich fan, and its support is
\[
\boxed{n^{2-o(1)}}.
\]

**IMPACT.** This is a genuinely cross-prime bounded-height theorem absent from A08's finite CRT obstruction.  The same physical inner pair is simultaneously exposed to three distinct large first-prime denominators, and the resulting prime triple is almost injective.

**NEXT.** Combine the prime-triple code with the shared complex root weights / A04 resultant-difference code.  The remaining signed alignment can no longer be treated as independent prime-row phenomena.
