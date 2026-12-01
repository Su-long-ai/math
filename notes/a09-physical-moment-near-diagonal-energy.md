# A09 — removing the ruling-line loss in Jing–Wu for the physical pair-moment surface

Status: **PROVED adaptation of the Jing–Wu partition argument**.

This note strengthens checkpoint 6.  The general Jing--Wu theorem loses the
maximum occupancy of an affine ruling line.  On the cubic pair-moment
surface arising here, that loss is artificial: every ruling line is a
fixed-sum physical pair bank, and the actual points on that line have
near-diagonal additive energy by the sum-of-two-squares divisor bound.

Replacing only the wall-line estimate in the Jing--Wu proof yields a
near-diagonal energy theorem for **every physical subset** of the pair-moment
surface.  Consequently the active outer shifts are essentially maximally
dispersed.

## 1. Physical moment surface

For
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
define
\[
\Phi(x,w)
=
(s,u,T)
=
(x+w,\ x^2+w^2,\ P(x)+P(w)).
\]
Every physical moment point lies on
\[
\Sigma=Z(F),\qquad
F(s,u,T)
=
2T+a s^3-3asu-2bu-2cs-4d.
\tag{1}
\]

The surface is an irreducible cubic graph over \((s,u)\).

## 2. Its translation stabilizer is trivial

Jing--Wu define the exceptional translation subspace
\[
\mathcal T_F
=
\{v:F(x-v)=F(x)\text{ identically}\}.
\]

Let \(v=(\sigma,\upsilon,\theta)\).  Comparing the \(s^2\) coefficient in
\[
F(s-\sigma,u-\upsilon,T-\theta)-F(s,u,T)
\]
gives
\[
-3a\sigma=0,
\]
hence \(\sigma=0\).

With \(\sigma=0\), the difference is
\[
3a\upsilon\,s+2b\upsilon-2\theta.
\]
Therefore
\[
\upsilon=\theta=0.
\]
Thus
\[
\boxed{\mathcal T_F=\{0\}.}
\tag{2}
\]

This matters because in the two-crossing cell argument of Jing--Wu,
the line-concentration factor enters the cell recurrence only through
differences in \(\mathcal T_F\).  With (2), those exceptional contributions
are just the zero difference and cost \(N^2\).

## 3. Physical points on every surface line have near-diagonal energy

As in checkpoint 6, every affine line contained in \(\Sigma\) has
\[
s=s_0
\]
constant.

On this line a physical point is parametrized by
\[
u=x^2+(s_0-x)^2.
\]
Put
\[
z=2x-s_0.
\]
Then
\[
2u=z^2+s_0^2.
\tag{3}
\]

Let \(L\) be any finite subset of physical points on one such ruling line.
An additive quadruple in \(L\) is equivalent, by (3), to
\[
z_1^2+z_2^2=z_3^2+z_4^2.
\tag{4}
\]
For a fixed first ordered pair \((z_1,z_2)\), the number of integral ordered
pairs \((z_3,z_4)\) solving (4) is
\[
r_2(z_1^2+z_2^2)\ll_\eta M^\eta
\]
by the classical divisor bound for sums of two squares.  The zero value is
trivial.

Therefore, **hereditarily on every ruling line**,
\[
\boxed{
E_+(L)\ll_\eta M^\eta |L|^2.
}
\tag{5}
\]

This is the physical input absent from the general Jing--Wu theorem.

## 4. Nonlinear wall curves are also near-diagonal

In the planar polynomial partitioning step of Jing--Wu, the wall
\[
W
\]
lies on the intersection of \(\Sigma\) with the lift of a degree-\(D\)
partition polynomial.  By Bézout it decomposes into
\[
k=O_D(1)
\]
irreducible real algebraic curves \(C_j\) of total degree \(O_D(1)\).

Assign the physical wall points to disjoint subsets
\[
W_j\subset C_j.
\]

If \(C_j\) is not a line, then for every nonzero translation \(t\),
\[
C_j\ne C_j+t.
\]
Indeed a nonzero translation invariance would iterate to an entire affine
line inside the irreducible curve, forcing the curve itself to be a line;
this is exactly the translation argument used in Jing--Wu's wall lemma.

Hence Bézout gives
\[
r_{W_j-W_j}(t)=O_D(1)
\qquad(t\ne0).
\]
Therefore
\[
E_+(W_j)
=
|W_j|^2+\sum_{t\ne0}r_{W_j-W_j}(t)^2
\ll_D |W_j|^2.
\tag{6}
\]

If \(C_j\) is a line, use (5):
\[
E_+(W_j)\ll_\eta M^\eta |W_j|^2.
\tag{7}
\]

By the fourth-root union inequality,
\[
E_+(W)^{1/4}
\le
\sum_j E_+(W_j)^{1/4}
\ll_{D,\eta}
M^{\eta/4}\sum_j |W_j|^{1/2}.
\]
Cauchy and \(k=O_D(1)\) give
\[
\boxed{
E_+(W)\ll_{D,\eta}M^\eta |W|^2.
}
\tag{8}
\]

Thus the partition wall itself has near-diagonal energy despite containing
large affine ruling pieces.

## 5. Modify the Jing–Wu cell recurrence

Let \(X\) be **any** finite subset of the physical moment set
\[
\Phi(A^2)
\]
and put \(N=|X|\).

Use the same degree-\(D\) planar partition as Jing--Wu:
\[
X=Y\sqcup W,
\]
with cells \(X_i\subset Y\) satisfying
\[
|X_i|\ll ND^{-2},
\qquad
\#\{i\}\ll D^2.
\tag{9}
\]

Their first and second crossing estimates are unchanged.  Since
\(\mathcal T_F=\{0\}\), equations (3.6)--(3.10) of their proof give, with
the exceptional term replaced by the exact zero-difference contribution,
\[
E_+(Y)
\ll
D^2N^2
+
D^2\sum_i E_+(X_i).
\tag{10}
\]

The general proof next invokes a mixed wall lemma and pays the maximum
line occupancy.  We do **not** use that step.  Instead use the self-energy
bound (8) and the Fourier \(L^4\) triangle inequality
\[
E_+(X)^{1/4}
\le
E_+(Y)^{1/4}
+
E_+(W)^{1/4}.
\tag{11}
\]

## 6. Strong induction

Fix \(\varepsilon,\eta>0\).  We prove
\[
E_+(X)
\le
C_{\varepsilon,\eta,P}
M^\eta N^{2+\varepsilon}
\tag{12}
\]
for every physical subset \(X\).

Assume (12) for smaller subsets.  From (9),
\[
\sum_i |X_i|^{2+\varepsilon}
\le
\bigl(CND^{-2}\bigr)^{1+\varepsilon}
\sum_i|X_i|
\ll
N^{2+\varepsilon}D^{-2-2\varepsilon}.
\]
Insert induction into (10):
\[
E_+(Y)
\ll
D^2N^2
+
C_{\varepsilon,\eta,P}
M^\eta
D^{-2\varepsilon}
N^{2+\varepsilon}.
\tag{13}
\]

Also, by (8),
\[
E_+(W)
\ll_{D,\eta}
M^\eta N^2.
\tag{14}
\]

Using
\[
(A+B)^4\le 8(A^4+B^4)
\]
in (11), equations (13)--(14) give
\[
E_+(X)
\le
C_D M^\eta N^2
+
C_0D^{-2\varepsilon}
C_{\varepsilon,\eta,P}
M^\eta N^{2+\varepsilon}.
\tag{15}
\]

Choose the fixed partition degree \(D=D(\varepsilon,P)\) so large that
\[
C_0D^{-2\varepsilon}<\frac12.
\]
Then choose the induction constant large enough to absorb the first term
(and the finite small-\(N\) range).  This closes (12).

Hence:

### Physical pair-moment energy theorem

For every finite
\[
X\subseteq
\{\Phi(x,w):x,w\in A\},
\]
\[
\boxed{
E_+(X)
\ll_{P,\varepsilon,\eta}
M^\eta |X|^{2+\varepsilon}.
}
\tag{16}
\]

This is a hereditary near-diagonal estimate with **no ruling occupancy
loss**.

## 7. Maximal outer-shift dispersion

Let \(\mathcal U\) be the active outer vertices of A04's marked graph and
\[
X=\Phi(\mathcal U).
\]
As before,
\[
|X|=n^{2-o(1)}.
\]
At critical height \(M=n^{2+o(1)}\), choose the harmless
\(\eta,\varepsilon\) tending to zero.  Equation (16) gives
\[
\boxed{
E_+(X)\le n^{4+o(1)}.
}
\tag{17}
\]

Cauchy then forces the maximal-scale difference support
\[
\boxed{
|X-X|\ge n^{4-o(1)}.
}
\tag{18}
\]

Since
\[
\Phi(U_0)-\Phi(U_1)
=
(\Delta h,\Delta q,\Delta t)
\]
up to coordinate order, (18) says:
\[
\boxed{
\text{the active outer pair-pairs realize }
n^{4-o(1)}
\text{ distinct shift triples.}
}
\tag{19}
\]

## 8. Popular marked pairs inherit the maximal dispersion

Write
\[
r_X(\sigma)
=
\#\{(x_0,x_1)\in X^2:x_0-x_1=\sigma\}.
\]
By (17),
\[
\sum_\sigma r_X(\sigma)^2
\le n^{4+o(1)}.
\tag{20}
\]

For any fixed \(\rho>0\), the total pair mass on shifts with
\[
r_X(\sigma)>n^\rho
\]
is at most
\[
n^{4-\rho+o(1)}.
\]
Checkpoint 4 has \(n^{4-o(1)}\) popular ordered outer pair-pairs.
Thus after deleting the high-multiplicity differences, still
\(n^{4-o(1)}\) popular pairs remain, now on shifts of multiplicity
\(n^{o(1)}\).

Consequently:
\[
\boxed{
\text{popular colored two-path families occupy }
n^{4-o(1)}
\text{ distinct }(\Delta t,\Delta h,\Delta q).
}
\tag{21}
\]

Checkpoint 5's resonance contains only \(n^{2+o(1)}\) outer pair-pairs, so
all but a negligible fraction of (21) are nonresonant.

## 9. Add the resultant-difference expansion

Checkpoint 4 gives, on every popular outer pair-pair,
\[
n^{3/2-o(1)}
\]
distinct exact values of
\[
D=R(U_0,V)-R(U_1,V)
\]
over the actual marked common neighborhood.

Choose one surviving popular outer pair for each of the
\(n^{4-o(1)}\) distinct nonresonant shift triples.  Since different shifts
give different \((\sigma,D)\) tuples,
\[
\boxed{
\#\{(\Delta t,\Delta h,\Delta q,D)
\text{ attained on actual marked two-paths}\}
\ge
n^{11/2-o(1)}.
}
\tag{22}
\]

This is the current strongest colored arithmetic expansion extracted from
the high root-pair branch.

## 10. External inputs actually used

The proof is an adaptation, not a black-box invocation, of:

- Jing--Wu, *Near diagonal additive energy bound for points on algebraic
  surfaces*, arXiv:2608.14467 (2026):
  the two-crossing planar partition recurrence and the algebraic wall
  decomposition;
- their translation argument showing that a nonline irreducible wall curve
  cannot equal a nontrivial translate of itself.

The only replacement is the affine-line wall estimate: their general proof
uses maximum line occupancy, whereas the physical ruling sets here satisfy
the sharper sum-of-two-squares energy bound (5).
