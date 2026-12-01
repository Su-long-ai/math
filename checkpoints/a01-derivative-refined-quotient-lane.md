# A01 × A04 checkpoint — derivative-refined lane forces good part \(D_{\rm good}\le n^2\)

**CLAIM — PROVED physical inverse; main theorem OPEN.**

A04's quotient-commensurate branch fixes
\[
D\ge n^{1-o(1)}
\]
and a cubic score residue modulo \(D\) containing \(n^{1-o(1)}\) true roots.

For every good prime
\[
\ell\nmid6a(b^2-3ac),
\]
a cubic score fibre with fixed derivative valuation
\(d=v_\ell(P'(x))\) occupies only \(O(1)\) classes modulo
\[
\boxed{
\ell^{\max(\lceil e/2\rceil,e-d)}
}
\]
when the modulus contains \(\ell^e\).

After CRT and pigeonholing
\[
g_{\rm good}=\gcd(D_{\rm good},P'(x)),
\]
the dense root lane forces
\[
D_{\rm good}/g_{\rm good}\le n^{1+o(1)}.
\]
But the same roots satisfy
\[
P'(x)\equiv0\pmod{g_{\rm good}}.
\]
Since \(P'\) is a quadratic with simple roots at every good prime, this
congruence occupies \(M^{o(1)}\) classes modulo \(g_{\rm good}\).  Near-linear
root occupancy at \(M=n^{2+o(1)}\) therefore forces
\[
g_{\rm good}\le n^{1+o(1)}.
\]

Hence
\[
\boxed{
D_{\rm good}\le n^{2+o(1)}.
}
\]

Consequently, if
\[
D\ge n^{2+\varepsilon},
\]
then a polynomial factor
\[
D_{\rm bad}\ge n^{\varepsilon-o(1)}
\]
is supported on the fixed finite set
\[
\ell\mid6a(b^2-3ac).
\]
So every truly large commensurate quotient modulus is forced into genuine
fixed-prime high-power ramification.

**NEXT.** Attach the existing prime-power root-progression cuts to this
finite bad-prime sector.  The only generic commensurate range still open is
\(n^{1-o(1)}\le D\le n^{2+o(1)}\).

**FILES.**
- \`notes/a01-derivative-refined-quotient-lane.md\`
