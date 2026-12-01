# A02 — natural record coordinates and mixed-resultant finite differences

**Status: PROVED.**

For the pure cubic, the cross-switched resultant identity becomes substantially
cleaner after replacing the four roots of one record by its signed and
unsigned first two moments.  This note gives that coordinate system, an exact
mixed-resultant identity in those coordinates, and a fourth-scale joint
collision budget.

Throughout a record is
\[
r=(x,y,z,w)\in A^4
\]
with signs \(+--+\).  Put
\[
h=x-y-z+w,\qquad
q=x^2-y^2-z^2+w^2,
\]
\[
t=x^3-y^3-z^3+w^3,
\]
and introduce the unsigned moments
\[
\Sigma=x+y+z+w,\qquad
\Tau=x^2+y^2+z^2+w^2,\qquad
\Omega=x^3+y^3+z^3+w^3.
\]

## 1. The four labels \((\Sigma,h,\Tau,q)\) determine the pair cells

For the positive-side pair \(U=(x,w)\) and negative-side pair \(V=(y,z)\),
write
\[
s=x+w,\quad r_1=y+z,
\]
\[
Q_U=x^2+w^2,\quad Q_V=y^2+z^2.
\]
Then
\[
s=\frac{\Sigma+h}{2},\qquad
r_1=\frac{\Sigma-h}{2},
\tag{1}
\]
and
\[
Q_U=\frac{\Tau+q}{2},\qquad
Q_V=\frac{\Tau-q}{2}.
\tag{2}
\]

The products are therefore
\[
xw=\frac{s^2-Q_U}{2},\qquad
yz=\frac{r_1^2-Q_V}{2}.
\tag{3}
\]
Hence \((\Sigma,h,\Tau,q)\) determines the unordered pairs
\(\{x,w\}\) and \(\{y,z\}\), and therefore at most four ordered records.

So the map
\[
(x,y,z,w)\longmapsto(\Sigma,h,\Tau,q)
\tag{4}
\]
has absolute multiplicity at most four.

## 2. Scalar and unsigned cubic scores are polynomial functions

For a two-root pair with first power sum \(S\) and square sum \(Q\),
\[
u^3+v^3=\frac{3SQ-S^3}{2}.
\]
Using (1)--(2) gives
\[
\boxed{
8t=-h^3-3h\Sigma^2+6h\Tau+6q\Sigma,
}
\tag{5}
\]
and
\[
\boxed{
8\Omega=-3h^2\Sigma+6hq-\Sigma^3+6\Sigma\Tau.
}
\tag{6}
\]

Since the physical roots are positive, \(\Sigma>0\).  Thus on a fixed scalar
level \(t\), any three of
\[
\Sigma,\ h,\ \Tau,\ q
\]
with \(\Sigma,h,\Tau\) specified determine \(q\) uniquely through (5), if an
integer solution exists.  Combined with (4), a fixed
\[
(t,\Sigma,h,\Tau)
\]
cell has absolute multiplicity at most four.

This is an exact record-coordinate version of the cubic hypersurface:
\[
6q\Sigma
=
8t+h^3+3h\Sigma^2-6h\Tau.
\tag{7}
\]

## 3. Cross-switched mixed resultant in natural coordinates

Take two records \(r_0,r_1\) on the same exact scalar level \(t\).  Cross
their outer and inner pair vertices as in
\`a02-colored-switching-prime-bridge.md\`, and write
\[
\Delta_\square R
=
R_{00}-R_{01}-R_{10}+R_{11}.
\]

Let the natural-coordinate differences from record 0 to record 1 be
\[
u=\Delta\Sigma,\qquad
v=\Delta h,\qquad
z=\Delta\Tau,\qquad
y=\Delta q,\qquad
\omega=\Delta\Omega.
\tag{8}
\]
The row/column increments used in the earlier switching note are
\[
a=\frac{u+v}{2},\qquad
b=\frac{v-u}{2},
\tag{9}
\]
\[
c=\frac{z+y}{2},\qquad
d=\frac{y-z}{2}.
\tag{10}
\]
Because the signed cubic level is unchanged, the outer-pair cubic increment is
\[
\Delta_{\rm out}=\frac{\omega}{2}.
\tag{11}
\]

Substituting (9)--(11) into the exact colored-switching identity yields
\[
\boxed{
\begin{aligned}
96\Delta_\square R
={}&
(v^2-u^2)
\bigl(24h^2+24hv+u^2+7v^2\bigr)\\
&+16u\omega+12(y^2-z^2).
\end{aligned}
}
\tag{12}
\]

Equation (6) makes \(\omega\) itself an explicit polynomial difference in
the endpoint coordinates
\[
(\Sigma,h,\Tau,q).
\]
Thus (12) contains no hidden root variable.

In particular, whenever a modulus \(p\nmid 2u\),
\[
\boxed{
\omega\equiv
\frac{
96\Delta_\square R
-(v^2-u^2)(24h^2+24hv+u^2+7v^2)
-12(y^2-z^2)
}{
16u
}
\pmod p.
}
\tag{13}
\]
This is the natural-coordinate form of the first-prime numerator bridge.

## 4. A fourth-scale joint collision budget

Let \(\mu_{t,\sigma,\tau}\) count full ordered records with
\[
(t,\Sigma,\Tau)=(t,\sigma,\tau).
\]
For
\[
F(\alpha,\beta,\gamma)
=
\sum_{x\in A}
e\!\left(\alpha x^3+\beta x+\gamma x^2\right),
\]
the generating function for these three labels is
\[
F(\alpha,\beta,\gamma)^2
F(-\alpha,\beta,\gamma)^2.
\]
Parseval gives
\[
\sum_{t,\sigma,\tau}\mu_{t,\sigma,\tau}^2
=
\int_{\mathbb T^3}
|F(\alpha,\beta,\gamma)|^4
|F(-\alpha,\beta,\gamma)|^4.
\tag{14}
\]
Cauchy and \(\alpha\mapsto-\alpha\) bound (14) by the full three-monomial
eighth moment
\[
\int_{\mathbb T^3}|F|^8.
\]
The weighted Vinogradov mean estimate for degrees \(1,2,3\), already used
for the point bound in \`notes/uniform-moment-defect-plane.md\`, gives
\[
\boxed{
\sum_{t,\sigma,\tau}\mu_{t,\sigma,\tau}^2
\ll_\eta M^\eta n^4.
}
\tag{15}
\]

The same bound holds for every marked subfamily by pointwise domination.

Adding the finer label \(\Omega\) can only decrease the collision sum, so
also
\[
\sum_{t,\sigma,\tau,\omega_0}
\mu_{t,\sigma,\tau,\omega_0}^2
\ll_\eta M^\eta n^4.
\tag{16}
\]

## 5. Every prescribed \((\Delta\Sigma,\Delta\Tau)\) shift is fourth scale

Fix integers \(u,z\).  The number of same-level ordered record pairs with
\[
\Sigma_1-\Sigma_0=u,\qquad
\Tau_1-\Tau_0=z
\]
is
\[
\sum_{t,\sigma,\tau}
\mu_{t,\sigma,\tau}
\mu_{t,\sigma+u,\tau+z}.
\]
By Cauchy and translation invariance of the \(\ell^2\) norm, (15) gives
\[
\boxed{
N(u,z)\ll_\eta M^\eta n^4.
}
\tag{17}
\]

Consequently any set \(\mathcal S\) of \(J\) exact shifts in the
\((\Delta\Sigma,\Delta\Tau)\)-plane costs
\[
\boxed{
\sum_{(u,z)\in\mathcal S}N(u,z)
\ll_\eta J M^\eta n^4.
}
\tag{18}
\]
Thus a menu of at most \(n\) such shifts is already at the desired fifth
scale, even when the menu is not algebraic.

## 6. Interaction with the real first prime

The previous switching note proves that the branch
\[
p\mid u=\Delta\Sigma
\]
costs only \(M^\eta n^5\) on the real first-prime family.  Hence the high
branch may assume \(u\ne0\pmod p\), and (13) is legitimate.

The new fourth-scale budget (15)--(18) is stronger than the earlier
\((t,\Sigma)\) budget, but it does **not** by itself bound one prescribed
mixed-resultant residue modulo \(p\): after (13), the variables
\[
v,\ y,\ z
\]
can still range broadly, and only the exact pair \((u,z)\) has the direct
fourth-scale shift estimate (17).

This is the precise remaining modular-incidence obstruction.  Any next
argument must either:

1. force \((u,z)\) into an \(O(n)\)-size menu;
2. obtain cancellation across the broad \(v,y,z\) fibres before absolute
   values; or
3. produce a counterexample showing that one mixed-resultant residue can
   support the broad shift geometry.

The natural-coordinate reduction makes that choice explicit without
returning to the four individual roots.
