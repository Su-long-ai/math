# A01 checkpoint — determinant-zero first-prime marks eliminated

**CLAIM — PROVED; unrestricted eighth moment remains OPEN.**

In addition to the ordinary defect
\[
h_-=x-y-z+w=j-j',
\]
introduce the cross-sign defect
\[
h_+=x-y+z-w=j+j'.
\]
Its joint scalar collision energy satisfies
\[
\sum_{t,h_+}m_{t,h_+}^2\ll M^\eta n^5.
\]
The proof is the exact factorization
\[
\mathcal R_+(\alpha,\beta)
=
|F(\alpha,\beta)|^2|F(\alpha,-\beta)|^2
\]
followed by Cauchy and the existing two-phase eighth bound.

Therefore every trimmed heavy scalar level has effective support
\[
\mathsf K(t)\ge n^{\delta/2-o(1)}
\]
in \(h_+\), matching the already-proved broadness in \(h_-\).

From the Type-II determinant identity
\[
\Delta\equiv0\pmod p
\iff
p\mid h_-h_+,
\]
while for each heavy level the possible first primes form a bounded set and each prime has only \(M/p=n^{o(1)}\) multiples in the defect range.  Cauchy with the two effective-support lower bounds shows that the entire determinant-zero marked mass is
\[
n^{-\delta/4+o(1)}
\]
of the retained heavy mass.  It is negligible.

Thus after harmless trimming every surviving first-prime record has
\[
\Delta\ne0\pmod p.
\]
Combining with the previous bounded-fibre theorem, the retained
\(n^{4-o(1)}\) marked family occupies
\[
n^{4-o(1)}
\]
distinct cells \((p,t,h_-,g,\Delta\bmod p)\).

For \(\lambda\ge n^{-\sigma}\), the determinant-zero relative mass is
\[
n^{2\sigma-\delta/4+o(1)},
\]
so it is still negligible for \(\sigma<\delta/8\), including the sample \(\sigma\le\delta/16\) band.

**IMPACT.** There is no remaining slope-degenerate reservoir on the genuine fixed-ratio high branch.  A01 may restrict completely to nonzero-determinant Type-II cells with subpower local multiplicity.

**FILES.**
- `notes/a01-first-prime-typeii-dictionary.md`
- `notes/a01-cross-sign-defect-dispersion.md`
- `experiments/a01_typeii_dictionary_checks.py`
- `experiments/a01_cross_sign_defect_checks.py`

**NEXT.** Prove an aggregate signed/large-sieve saving over the nonzero cells, retaining the common pair-score residue \(g\) and exploiting the near-injective \((h,g,\Delta)\) refinement before absolute values.
