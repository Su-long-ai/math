# A01 × A04 checkpoint — subpower quotient commensurability eliminated

**CLAIM — PROVED polynomial quotient dispersion; main theorem OPEN.**

For a fixed rich outer triple, let
\[
Q(V)
=
\frac{\operatorname{lcm}(|k_0(V)|,|k_1(V)|,|k_2(V)|)}
{\min_i|k_i(V)|}.
\]

If \(Q(V)\le Q_0\), put
\[
D=\gcd(|k_0|,|k_1|,|k_2|),\qquad k_i=D\ell_i.
\]
The common scale \(D\) divides two fixed nonzero outer score differences,
so it has only \(n^{o(1)}\) possibilities.

A04's gcd lemma gives
\[
\min|\ell_i|\le Q_0^2,
\]
hence
\[
\operatorname{lcm}(|\ell_i|)\le Q_0^3
\]
and therefore
\[
|\ell_i|\le Q_0^3.
\]
Thus there are only
\[
n^{o(1)}Q_0^9
\]
exact quotient triples in this branch.

But A04's physical fixed-quotient theorem gives at most
\[
n^{5/3+o(1)}
\]
neighbors for one fixed \(k_i\), hence for one exact quotient triple.
Therefore
\[
\boxed{
\#\{V:Q(V)\le Q_0\}
\le
n^{5/3+o(1)}Q_0^9.
}
\]

Taking \(Q_0=n^\rho\) for any fixed \(\rho<1/27\), this is power smaller than
the \(n^{2-o(1)}\) rich fan.

Consequently, after trimming,
\[
\boxed{
Q(V)>n^{1/27-o(1)}.
}
\]

**IMPACT.** The near-full quotient-commensurate branch is gone.  Every
surviving generic rich fan has polynomial LCM dispersion.  A04's CRT theorem
then gives fixed quotient-triple fibre
\[
\le n^{2-1/27+o(1)}
\]
and at least \(n^{1/27-o(1)}\) exact quotient triples.

**NEXT.** Feed this polynomial quotient dispersion into the signed
first-prime/rich-fan code rather than continuing the subpower-commensurate
root-lane branch.

**FILES.**
- \`notes/a01-quotient-commensurate-branch-eliminated.md\`
