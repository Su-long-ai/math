# A08: explicit critical-height affine obstruction from a square-product taxicab direction

Status: **PROVED critical-height sharpness obstruction.**

This closes the Diophantine subproblem isolated in
`a08-affine-taxicab-square-product-reduction.md`.

## 1. A square-product taxicab direction

There is a nontrivial positive identity
\[
\boxed{289^3+2808^3=78^3+2809^3}
\]
equivalently
\[
289^3-78^3=2809^3-2808^3=23663017.
\]
Moreover
\[
2808=36\cdot 78,
\]
so
\[
289\cdot78\cdot2809\cdot2808
=(17\cdot53\cdot6\cdot78)^2
=421668^2.
\]

Thus
\[
v=(a,b,c,d)=(289,78,2809,2808)
\]
is exactly the positive square-product taxicab direction required by the
previous reduction.

## 2. An explicit integer base point

For
\[
F(x,y,z,w)=x^3-y^3-z^3+w^3,
\]
take
\[
A_0=(5661696,10893168,54336,2808).
\]
Direct calculation gives
\[
a x_0^2-b y_0^2-c z_0^2+d w_0^2=0,
\]
\[
a^2x_0-b^2y_0-c^2z_0+d^2w_0=0,
\]
and
\[
C_0:=F(A_0)
=-1111111014653925143040\ne0.
\]
Hence every affine point
\[
A_0+r v
\]
lies on the same nonzero cubic level (C_0).

Consequently, for every prime (p),
\[
X_r=pA_0+r v
\]
has exact level
\[
\boxed{F(X_r)=p^3C_0.}
\]

## 3. The direction is already generic for the current first-prime interface

For the direction itself,
\[
j=a-b=211,\qquad j'=c-d=1,
\]
\[
h=j-j'=210,
\]
\[
q=a^2-b^2-c^2+d^2=71820,
\]
\[
R=(a-b)(a-c)(d-b)(d-c)=1451595600.
\]
The main secant determinant and A01 cofactor determinant are
\[
\Delta=1107750,\qquad \Omega=4992784440.
\]
The same-sign sum displacement is
\[
(a+b)-(c+d)=-5250,
\]
so the secant slope is exactly
\[
m=-5250/210=-25,
\]
and therefore
\[
1+3m^2=1876\ne0.
\]
The common chord-score residue constant is
\[
G_0=a^3-b^3=23663017\ne0.
\]

Thus, outside the finite set of primes dividing these constants or pairwise
direction differences, every nonzero parameter (r\bmod p) automatically
has
\[
p\nmid jj'hqR\Delta\Omega G_0
\]
and avoids the deleted exceptional secant slopes.

## 4. Critical-height extraction

Take a sufficiently large prime
\[
p\equiv2\pmod3
\]
outside that finite exceptional set, and put
\[
L=\lfloor\sqrt p\rfloor.
\]

For (1\le r\le L), the four root residues of (X_r) are
\[
r\{a,b,c,d\}\pmod p.
\]
Make a conflict graph on these parameters: connect (r,s) if
\[
r v_i\equiv s v_j\pmod p
\]
for some (i,j\in\{1,2,3,4\}).
For fixed (r,i,j), there is at most one (s), so the maximum degree is at
most (16). A greedy independent set therefore gives
\[
K\ge L/17\gg\sqrt p
\]
parameters whose four root-residue sets are pairwise disjoint.

Because (p\equiv2\pmod3), the cube map is bijective on
\(\mathbf F_p\). Hence all (4K) physical cube-score residues are globally
distinct. Also
\[
g_r\equiv r^3G_0\pmod p
\]
are pairwise distinct active score rows.

Every selected record has the common nonzero exact level (p^3C_0), while
its exact ordinary defect is
\[
h_r=p\,h(A_0)+210r,
\]
so the selected (h_r)'s are pairwise distinct. The exact gap pair is also
injective in (r):
\[
j_r=p(x_0-y_0)+211r,
\qquad
j'_r=p(z_0-w_0)+r.
\]

Put
\[
n=4K.
\]
All roots are positive for large (p), and
\[
M\le p\max_i(A_{0,i})+O(\sqrt p)
\ll p.
\]
Since (K\asymp\sqrt p),
\[
\boxed{M\asymp p\asymp n^2.}
\]
At the same time
\[
\boxed{R_p(p^3C_0)\ge K=n/4.}
\]

Therefore the A08 linear active-row obstruction exists at the **actual
critical ambient height**, while simultaneously retaining generic
first-prime secants, globally injective physical cube scores, distinct exact
gap pairs, and polynomially broad ordinary-defect support.

## 5. Consequence

The previous height loophole is closed.

A sublinear active-row theorem is false even at (M\asymp n^2) under the
current local generic package and broad (h_-) dispersion. The strongest
surviving statement can only be linear-scale:
\[
R_p(t)\ll n^{1+o(1)},
\]
which is exactly the scale A01 needs and is now shown to be sharp.

Thus any improvement beyond the sharp linear row count must use the genuine
row-normalized cross-carry / signed zero-mode coupling, not another local
genericity, gap-injectivity, broad-defect, or height hypothesis.

Finite certificate:
`experiments/a08_critical_height_affine_taxicab.py`.
