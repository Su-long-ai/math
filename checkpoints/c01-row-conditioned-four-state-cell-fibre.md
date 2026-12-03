# C01 checkpoint — fixed source code + fixed opposite original row gives an absolute four-state \((\tau,c)\) fibre

**Status: PROVED native four-state row-conditioned fibre theorem. Scalar eighth remains OPEN.**

This checkpoint works on the exact C01 owner object after the latest routing:
the physical four-state difference code
\[
\tau=D-C,\qquad
c=(A'-A)(B'-B)\ne0,
\]
before coherence among different \((\tau,c)\)-cells is discarded.

No new Fourier coordinate, graph voltage, fifth output, or private projector is
introduced.

Fix one source three-code point
\[
z_0=(C,A_0,B_0)\in\mathbf F_p^3,
\]
one nonzero score-plane shift
\[
\tau\ne0,
\]
one nonzero product label
\[
c\ne0,
\]
and one genuine target original score row
\[
h\in\mathbf F_p.
\]

Then the number of target physical conditional states in row \(h\) satisfying
\[
C'=C+\tau,\qquad
(A'-A_0)(B'-B_0)=c
\]
is bounded by an absolute constant depending only on the cubic degree.

For the standard cubic three-code,
\[
\boxed{\#\{\text{target residue records}\}\le108.}
\]

The reverse statement, with source/target exchanged, is identical.

This is a genuine four-state statement: it keeps the original row on one
side **after** the matched \((\tau,c)\) relation is imposed.

## 1. Physical target equations

Let
\[
P(X)=aX^3+bX^2+dX+e,\qquad a\ne0,
\]
over a good prime field of characteristic different from \(2,3\), and use
the A01 potential
\[
\phi(X)=3aX^2+2bX.
\]

Write a target conditional state as
\[
q=(x,y,z,w)
\]
with the two original chords in the same score row \(h\):
\[
P(x)-P(y)=h,
\qquad
P(z)-P(w)=h.
\tag{1}
\]

Its outer/inner three-code is
\[
C'=P(x)+P(w)=P(y)+P(z),
\tag{2}
\]
\[
A'=\phi(x)+\phi(w),
\qquad
B'=\phi(y)+\phi(z).
\tag{3}
\]

Fix
\[
D:=C+\tau.
\]
The target conditions are exactly
\[
P(x)-P(y)-h=0,
\tag{4}
\]
\[
P(z)-P(w)-h=0,
\tag{5}
\]
\[
P(x)+P(w)-D=0,
\tag{6}
\]
\[
\bigl(\phi(x)+\phi(w)-A_0\bigr)
\bigl(\phi(y)+\phi(z)-B_0\bigr)-c=0.
\tag{7}
\]

Equation (2) on the inner pair follows automatically from (4)--(6).

Thus the desired fibre is the affine common zero set of three cubics and one
quartic in four variables.

## 2. There is no point at infinity

Homogenize (4)--(7) in
\[
[x:y:z:w:T]\in\mathbf P^4.
\]

On the hyperplane at infinity \(T=0\), the three cubic equations reduce,
after dividing by the nonzero leading coefficient \(a\), to
\[
x^3-y^3=0,
\tag{8}
\]
\[
z^3-w^3=0,
\tag{9}
\]
\[
x^3+w^3=0.
\tag{10}
\]

A projective solution cannot have \(x=0\), because then (8)--(10) force
\[
x=y=z=w=0.
\]
Hence \(x,w\ne0\).

Write
\[
y=\alpha x,\qquad
z=\beta w,\qquad
w=\gamma x,
\]
where
\[
\alpha^3=\beta^3=1,\qquad
\gamma^3=-1.
\tag{11}
\]

The degree-four homogeneous part of (7) is
\[
9a^2(x^2+w^2)(y^2+z^2).
\tag{12}
\]

The first factor cannot vanish. If
\[
1+\gamma^2=0,
\]
then \(\gamma^2=-1\) and \(\gamma^3=-1\) imply
\[
\gamma=\gamma^3/\gamma^2=1,
\]
contradicting \(\gamma^2=-1\).

For the second factor, suppose
\[
\alpha^2+\beta^2\gamma^2=0.
\]
Put
\[
\delta=\frac{\alpha}{\beta\gamma}.
\]
Then
\[
\delta^2=-1,
\]
while from (11)
\[
\delta^3
=
\frac{\alpha^3}{\beta^3\gamma^3}
=-1.
\]
Again
\[
\delta=\delta^3/\delta^2=1,
\]
contradicting \(\delta^2=-1\).

Therefore
\[
\boxed{
(x^2+w^2)(y^2+z^2)\ne0
}
\tag{13}
\]
at every projective solution of the three leading cubic equations.

So the homogenized system (4)--(7) has **no common point at infinity**.

## 3. Zero-dimensionality and the absolute fibre bound

If the affine common zero set of (4)--(7) contained a positive-dimensional
component, its projective closure would contain a positive-dimensional
projective curve. Such a curve must meet the hyperplane at infinity.

Section 2 proves that no such point exists.

Hence the affine fibre is zero-dimensional.

Bézout now gives the total geometric multiplicity bound
\[
3\cdot3\cdot3\cdot4=108.
\]
Therefore
\[
\boxed{
\#\{q:
g(q)=h,\ C(q)=D,\
(A(q)-A_0)(B(q)-B_0)=c\}
\le108.
}
\tag{14}
\]

Every physical-root restriction, endpoint-disjointness condition, exact
integer lift, A02/B09 code, or cleaned first-prime core only thins this
fibre.

No injectivity assumption for \(P\) is required for the residue theorem.

## 4. Reverse fibre

The equations are symmetric under exchanging the source and target records
and replacing
\[
(\tau,c)\mapsto(-\tau,c).
\]

Thus for one fixed target physical state and one fixed source original row
\(g\),
\[
\boxed{
\#\{\text{source states in row }g
\text{ with the same fixed }(\tau,c)\}
\le108.
}
\tag{15}
\]

So one matched-\((\tau,c)\) physical cell has constant degree **per opposite
original row on both sides**.

## 5. Dyadic consequence

Restrict source rows to
\[
N_g\asymp G
\]
and target rows to
\[
N_h\asymp G'.
\]

Since the complete chord partition has total population \(n^{2+o(1)}\),
the numbers of such rows are at most
\[
R_G\ll n^{2+o(1)}/G,
\qquad
R_{G'}\ll n^{2+o(1)}/G'.
\tag{16}
\]

Hence one physical source state has at most
\[
M^{o(1)}\,\frac{n^2}{G'}
\]
targets in one fixed \((\tau,c)\)-cell, and one target has at most
\[
M^{o(1)}\,\frac{n^2}{G}
\]
sources.

This does **not** close the thin-row four-state energy by positive Schur:
the many opposite row colours may still add coherently. That is exactly the
owner-routed residual.

What has changed is the form of every possible heavy cell:

> a large matched-\((\tau,c)\) coefficient cannot be generated by a thick
> fibre inside one original row. It must spread through genuinely many
> distinct original row colours on both sides.

## 6. Quantitative heavy-cell inverse

One physical state in a \(G\)-row has base mass
\[
\asymp \frac1{n^2G},
\]
and one state in a \(G'\)-row has base mass
\[
\asymp \frac1{n^2G'}.
\]
Thus one source-target atom in the four-state correlation has magnitude at
most
\[
M^{o(1)}\frac1{n^4GG'}.
\tag{17}
\]

Suppose a matched cell satisfies
\[
|\mathcal N_{\tau,c}^{G,G'}|
\ge n^{-2+\sigma}.
\tag{18}
\]
Even before using cancellation, it needs at least
\[
n^{2+\sigma-o(1)}GG'
\tag{19}
\]
physical source-target incidences.

There are at most \(n^{2+o(1)}G\) source states on the \(G\)-block.
By (14), one source contributes at most \(O(1)\) incidences to one fixed
target row. Therefore the cell must involve at least
\[
\boxed{
n^{\sigma-o(1)}G'
}
\tag{20}
\]
distinct target original rows.

By the reverse theorem it must also involve at least
\[
\boxed{
n^{\sigma-o(1)}G
}
\tag{21}
\]
distinct source original rows.

So every cell exceeding the target scale by a fixed power is automatically
a **two-sided row-rainbow carrier**.

This is the correct physical input for the paired cofactor-character route:
the missing saving cannot hide inside one or a bounded menu of original
rows.

## 7. Scope and successor

The theorem is a native four-state inverse, not a closure.

It does not allow the row labels to be direct-summed for free: the scalar
coefficient still coherently adds the many row colours forced by
(20)--(21).

The next signed target is now sharper:

> apply the already-present Mellin character
> \(\chi(c)\) to the two-sided row-rainbow matched cell, retaining the
> original row labels until the paired B09/cofactor-character normal form is
> reached. Prove an \(L^2\) decrease across the forced row menu, or exhibit
> an actual physical extremizer in which those row colours remain coherent.

Another positive fixed-cell fibre theorem cannot improve (20)--(21).

No global STATUS.md or HANDOFF.md edit is made.
