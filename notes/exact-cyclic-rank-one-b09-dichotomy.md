# Exact cyclic rank-one B09 escape: uniform finite propagation and the sole integrable residual

**Branch:** research/global-secant-code-pricing  
**Date:** 2026-12-04  
**Status:** proved the characteristic-zero all-cell analogue of the modular
cyclic rank-one reduction, using the no-fibre-jump theorem.  There are no
exceptional fixed-score rows in the exact setting.

Fix a bounded even cycle length
\[
m=2\ell
\]
and a genuine exact increment word
\[
\mathbf D=(D_0,\ldots,D_{m-1}),
\qquad
D_j\ne0,
\qquad
\sum_jD_j=0.
\tag{1}
\]

Let
\[
c_0,\ldots,c_{m-1}
\]
be the physical oriented chord states of a candidate canonical chain, with
\[
d(c_{j+1})-d(c_j)=D_j.
\tag{2}
\]

At every position assume the two-reference principal inverse has entered
the **exact** characteristic-zero rank-one branch.  Thus there are fixed
distinct reference chords and bounded-degree nonconstant rational functions
\[
U_j,\qquad V_j
\]
such that
\[
\boxed{
U_j(c_j)V_j(c_{j+1})=\kappa_j
}
\tag{3}
\]
on the clean chart.  The literal B09 kernel also factorizes rank one there;
that extra equation only shrinks the candidate set and will not be needed
for the finite-propagation bound.

## 1. The common exact score translation is retained

Put
\[
p_0=0,\qquad
p_j=\sum_{r<j}D_r.
\]
Every chain has one exact initial score \(s=d(c_0)\) and
\[
\boxed{
d(c_j)=s+p_j.
}
\tag{4}
\]

All live chord scores are nonzero after the standard deleted score-zero
lanes.

## 2. Every local continuation is uniformly finite

Fix \(c_j\).  Then the next exact score
\[
h=d(c_j)+D_j
\]
is known and nonzero.  Equation (3) prescribes
\[
V_j(c_{j+1})
=
\kappa_j/U_j(c_j).
\tag{5}
\]

The fixed-score no-fibre-jump theorem on this branch proves, for two
distinct clean references,
\[
\left.
V_j
\right|_{\{d=h\}}
\]
is nonconstant for **every** \(h\ne0\), not merely for generic scores.

All degrees are absolute bounded.  Therefore Bézout gives
\[
\boxed{
c_j\text{ fixed}
\Longrightarrow
O_P(1)\text{ choices for }c_{j+1}.
}
\tag{6}
\]

There is no bounded exceptional score menu to remove.

The reverse statement is identical.

## 3. Open-chain propagation is uniformly finite over the first chord

Starting from one physical \(c_0\), iterate (6) through
\[
j=0,\ldots,m-2.
\]
Because \(m\) is fixed,
\[
\boxed{
c_0\text{ fixed}
\Longrightarrow
O_P(1)\text{ open chains }
(c_0,\ldots,c_{m-1}).
}
\tag{7}
\]

All original translated-roster, hole, root-privacy, outside-mask and hard
dyad conditions may be retained as filters; they only decrease this
number.

## 4. Exact cyclic closure is one bounded-degree condition on the first chord

The last local equation is
\[
U_{m-1}(c_{m-1})V_{m-1}(c_0)=\kappa_{m-1}.
\tag{8}
\]

Take the finite algebraic correspondence supplied by the first \(m-1\)
steps and eliminate
\[
c_1,\ldots,c_{m-1}.
\]
Because every defining equation has bounded degree and \(m\) is fixed, the
possible first chords form a bounded-degree algebraic subset
\[
\mathcal F\subset\mathbf A^2_{c_0}.
\tag{9}
\]

There are only two cases.

### Generic exact closure

If
\[
\dim\mathcal F\le1,
\]
then
\[
\boxed{
\#(\mathcal F\cap A^2)\ll_P n.
}
\tag{10}
\]

Indeed every irreducible curve component either has a nonconstant first
coordinate, giving \(O_P(1)\) second coordinates for each of the \(n\)
physical first roots, or is vertical, of which there are only \(O_P(1)\)
and each contains at most \(n\) physical second roots.  Zero-dimensional
components are smaller.

Combining (7) and the standard subpower canonical-chain attachment,
\[
\boxed{
\#\{\text{physical exact all-cell rank-one closed chains}\}
\le
M^{o(1)}n.
}
\tag{11}
\]

This is exactly the desired local one-power scale.

### Exact cyclic integrable escape

The only alternative is
\[
\boxed{\dim\mathcal F=2.}
\tag{12}
\]

Then a two-dimensional component of the first chord plane closes
identically through the finite sequence of exact rank-one correspondences.
Call this an

\[
\boxed{\text{exact cyclic integrable B09 carrier}.}
\tag{13}
\]

No pointwise fibre jump is involved: every local arrow still has uniformly
bounded degree by (6).  The obstruction is purely the global composition.

## 5. Exact cyclic product law and alternating holonomy survive

Multiplying (3) around the cycle gives
\[
\boxed{
\prod_{j=0}^{m-1}
W_j(c_j)
=
\prod_j\kappa_j,
\qquad
W_j(c):=U_j(c)V_{j-1}(c).
}
\tag{14}
\]

If the candidate chain is principal to one fixed reference chain in every
cell, the exact antisymmetric B09 factorization also gives one fixed
alternating holonomy class
\[
\boxed{
\mathfrak h(\mathcal C)
=
\mathfrak h(\mathcal C^{(1)})^{-1}.
}
\tag{15}
\]

Thus the integrable residual is simultaneously:

1. one exact common score-translation family (4);
2. a cycle of uniformly finite rank-one correspondences (3);
3. one exact vertex-local cyclic product law (14);
4. one fixed exact alternating B09 holonomy class (15);
5. all the inherited physical holes and outside-mask divisor separation.

This is strictly narrower than an arbitrary two-dimensional B09 surface.

## 6. Consequence for the principal population

On any exact all-cell branch for which the cyclic composition is not
integrable, the two-reference common-principal closed-chain count is already
\[
O(M^{o(1)}n).
\]

Therefore the characteristic-zero rank-one successor is now a single
classification problem:

> can an exact cyclic integrable B09 carrier of the form (13)--(15)
> coexist with the genuine induced-necklace holes, translated rosters and
> hard score word on a polynomial physical family?

There is no remaining local thick-fibre, exceptional-score, or generic
closure branch.

**Local exact rank-one propagation: CLOSED.**  
**Generic exact cyclic closure: CLOSED.**  
**Only residual: exact two-dimensional cyclic integrable B09 carrier.**  
**Scalar eighth: OPEN.**
