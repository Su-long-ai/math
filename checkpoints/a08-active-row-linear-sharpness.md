# A08 checkpoint: A01's linear active-row scale is locally sharp

**Status: PROVED sharpness obstruction.**

For every prime \(p\equiv1\pmod6\), choose \(b\) of order \(6\) modulo \(p\).
The affine-line family
\[
x=r+b^2,\quad y=r-b^2,\quad z=br+1,\quad w=br-1
\]
has one fixed nonzero exact translation
\[
t_0=x^3-y^3-z^3+w^3=2(b^6-1),
\qquad p\mid t_0.
\]
Its two first-pair scores lie in the same row
\[
g(r)\equiv2+6b^2r^2\pmod p.
\]

After deleting only \(O(1)\) locally bad parameters and then taking a
bounded-degree independent set, one obtains \(cp\) parameters for which:
- all selected root cube residues are globally distinct;
- all \(g(r)\) are distinct;
- every block satisfies the current local generic first-prime conditions;
- the A01 cofactor determinant is nonzero.

Using \(k\) selected parameters gives
\[
n=4k,\qquad
R_p(t_0)\ge k=n/4.
\]
One may take \(k\asymp\sqrt p\), so \(p\asymp n^2\) while the integer lift
still has polynomial height \(M\ll p^3\).

Thus row normalization + local genericity alone cannot improve the active-row
bound below linear scale.

The construction deliberately has the same exact gap pair on every record:
\[
j=2b^2,\qquad j'=2.
\]
Therefore it does **not** contradict A01's cleaned high branch, whose exact
\((t,j,j')\) cells are subpower.

**Strongest surviving replacement:** any power saving below \(O(n)\) active
rows must genuinely exploit the already-proved gap-pair dispersion /
near-injective \((t,j,j')\) code (or an equally strong signed label).

Proof:
[notes/a08-active-row-linear-sharpness.md](../notes/a08-active-row-linear-sharpness.md)

Regression:
[experiments/a08_active_row_linear_sharpness.py](../experiments/a08_active_row_linear_sharpness.py)

**NEXT:** search for a linear-row countermodel with varying gap pairs.  If the
fixed-level arithmetic forces such direction variation to be divisor-sized,
promote that barrier instead.
