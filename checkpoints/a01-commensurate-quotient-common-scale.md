# A01 × A04 checkpoint — quotient commensurability = common scale × subpower ratio

**CLAIM — PROVED arithmetic reduction; main theorem OPEN.**

If a quotient triple satisfies
\[
\frac{\operatorname{lcm}(|k_0|,|k_1|,|k_2|)}
{\min_i|k_i|}
\le Q=n^{o(1)},
\]
and
\[
D=\gcd(|k_0|,|k_1|,|k_2|),\qquad k_i=D\ell_i,
\]
then A04's common-divisor lower
\[
D\ge \min|k_i|/Q^2
\]
implies
\[
\min|\ell_i|\le Q^2.
\]
Hence
\[
\operatorname{lcm}(|\ell_0|,|\ell_1|,|\ell_2|)
\le Q^3,
\]
so
\[
\boxed{|\ell_i|\le Q^3=n^{o(1)}}.
\]

On a near-full commensurate rich fan, after fixing the common \(D\), there
are only \(n^{o(1)}\) possible signed primitive ratio triples.  Pigeonhole
one exact
\[
(\ell_0,\ell_1,\ell_2)
\]
on \(n^{2-o(1)}\) common neighbors.  Then
\[
\boxed{k_i(V)=D\ell_i}
\]
are fixed exact quotients and
\[
\boxed{
\ell_i p_i(V)-\ell_j p_j(V)
=
(T(U_i)-T(U_j))/D.
}
\]

**IMPACT.** The commensurate branch has only one large moving arithmetic
scale \(D\); all quotient ratios are subpower and can be frozen.  The next
ramification analysis no longer has to control three independent large
quotients.

**NEXT.** Split solely by the common scale \(D\): attach fixed-prime
ramification machinery for the \(D_{\rm bad}\) sector, and separately attack
the generic moderate range \(n^{1-o(1)}\le D\le n^{2+o(1)}\).

**FILES.**
- \`notes/a01-commensurate-quotient-common-scale.md\`
