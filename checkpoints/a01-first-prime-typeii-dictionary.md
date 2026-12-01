# A01 checkpoint — first-prime Type-II dictionary and slope determinant

**CLAIM — PROVED local structural reduction; main theorem remains OPEN.**

For every genuine first-prime-marked four-root record, write each oriented pair score as
\[
P(x)-P(y)=j q,\qquad P(z)-P(w)=j'q'
\]
with the exact cubic cofactor \(q=(P(x)-P(y))/(x-y)\).  Then
\[
t=jq-j'q',\qquad h=j-j',
\]
and the first-prime condition is the true Type-II congruence \(jq\equiv j'q'\pmod p\) with all four factors units.

For the slope determinant \(\Delta=jq'-j'q\),
\[
jj'\Delta=h(j+j')jq-j^2t,
\]
hence at a marked prime
\[
\Delta\equiv0\pmod p
\iff
h(j+j')\equiv0\pmod p.
\]
Away from zero determinant, fixed \((p,t,h,g,\Delta)\) has only
\[
O_P((1+2M/p)^2)
\]
actual records.  The normalized determinant determines the gap ratio through a quadratic equation.

The determinant-zero subbranch \(p\mid h\) lies on the unique exceptional sum row
\[
3a(x+w)+2b\equiv0\pmod p.
\]
More importantly, the already-proved effective ordinary-defect support on every trimmed heavy level makes all records with a marked first prime dividing \(h\) negligible: at fixed ratio the relative mass is
\[
n^{-\delta/4+o(1)}.
\]
For \(\lambda\ge n^{-\sigma}\) it is
\[
n^{2\sigma-\delta/4+o(1)},
\]
so the sample upper-band range \(\sigma\le\delta/16\) is safe.

**IMPACT.** A01 no longer has an undifferentiated determinant-zero problem.  Up to negligible heavy-level mass, the only slope-degenerate branch is
\[
j+j'\equiv0\pmod p
\]
(the anti-parallel gap branch).  The complementary nonzero-determinant cells have bounded local Type-II fibres.

**OBSTRUCTION.** Broadness alone does not eliminate the anti-parallel branch; it must be treated separately.

**FILES.**
- `notes/a01-first-prime-typeii-dictionary.md`
- `experiments/a01_typeii_dictionary_checks.py`

**NEXT.** Attack the anti-parallel branch with the exact first-prime/all-crossing-unit constraints, while testing an aggregate signed estimate on the nonzero-determinant fibres without absolute values over the common pair-score residue.
