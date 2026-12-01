# A08 checkpoint: nonlinear quadratic family beats exact gap-pair cleaning but concentrates \(h_-\)

**Status: PROVED stronger sharpness obstruction.**

Using Choudhry's quadratic four-cube identity with \(Q=1,P=b\), choose
\(p\equiv1\pmod6\) and \(b\) of order six modulo \(p\).

This gives a genuinely nonlinear fixed-level family
\[
x^3-y^3-z^3+w^3=t_0=b^3+1,
\qquad p\mid t_0,
\]
with exact gaps
\[
j=(b+1)(r+1),\qquad
j'=r(b+1).
\]
Thus every parameter has a distinct exact \((t_0,j,j')\) code.

After deleting only \(O(1)\) locally bad parameters and taking a
bounded-degree independent set, one gets \(cp\) parameters with:
- globally injective root cube residues modulo \(p\);
- distinct score rows;
- generic first-prime secants;
- \(qR\Delta\Omega\not\equiv0\pmod p\);
- distinct exact gap pairs.

For \(k\) selected parameters,
\[
n=4k,\qquad R_p(t_0)\ge n/4.
\]
So exact \((t,j,j')\) near-injectivity by itself still does not improve the
active-row count below linear scale.

The remaining concentration is exact:
\[
\boxed{j-j'=b+1}
\]
for every record.

**Strongest surviving replacement:** any sublinear active-row theorem must
use the already-proved broad ordinary-defect / \(h_-\) support (or equivalent
global signed coupling), not just exact gap-pair injectivity.

At \(p=103,b=47\), seven certified rows give 28 globally score-injective
roots and seven different exact gap pairs, all at \(t_0=103824\).

Proof:
[notes/a08-quadratic-active-row-gap-injective-obstruction.md](../notes/a08-quadratic-active-row-gap-injective-obstruction.md)

Regression:
[experiments/a08_quadratic_active_row_obstruction.py](../experiments/a08_quadratic_active_row_obstruction.py)

**NEXT:** force \(h_-\) to vary as well; try multiple quadratic identities at
one exact level or a higher-degree polynomial identity with varying signed
ordinary sum.
