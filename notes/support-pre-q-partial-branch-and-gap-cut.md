# Pre-q partial branch catalogues and one true gap-ratio cut

This extends the [pre-q source catalogue](support-pre-q-arc-source-catalogue.md)
and uses the existing [two-branch nonpure decoder](support-two-finite-branch-value-decoder.md)
without replacing its local \(q\)-dependent occupancy result.
It is also distinct from the [menu-free nonpure genus-one score cut](support-nonpure-score-genus-one-cut.md):
no genus bound on an auxiliary curve in the product of score fibres is assumed here.
All congruences use the original \(p\mid t\), original independently tied
\(q\mid a_e-a_f\) with \(a_e-a_f\ne0\), original \(q\)-colours
\(a_e\) and \(a_e-t\), and the same four reciprocal row pads.

Use the normalized cubic \(P(X)=X^3+\kappa X\) and the literal physical
coordinate \(W\) of the first edge in stored sign. At each good \(q\),
the four root directions \((0,1,L,L+\alpha)\) are distinct, and
\(\alpha,\sigma=\alpha-1,A_2,t\) are units, with \(\kappa\) a unit when
nonzero. Use the same polynomial height and whole-\(q\) physical
root-uniqueness hypotheses as the pre-q catalogue. Put
\(C=A_1/\sigma^2,\ D=A_2/\sigma^3,\ u=\sigma h\). The source equation is
\[
                         D u^3+3CWu^2+(3W^2+\kappa)u-t=0.
\]
An allowable geometric branch value \(W=z\) gives a discriminant zero.
The normalized shape pair \((C,D)\) allows at most two genuine
physical \((\alpha,L)\), by the existing quadratic test. The exceptional
\(C=-1,D=1\) gives a literal role collision and is excluded.

**The two new pre-q masks.** For each first true four-root block, supply
at most \(J\) menus, independent of the actual tied \(q\). A menu
consists of a nonzero bounded-degree polynomial with rational
coefficients of polynomial height, naming possible geometric finite
branch values by its roots. It can also supply one nontrivial rational
affine line in the physical shape \((\alpha,L)\), of polynomial height.
One can likewise allow algebraic coefficients of bounded degree and
polynomial height for the branch polynomial, by taking its field norm
to obtain a rational support polynomial. A branch-only menu
captures a partner whose own marked edge has two named distinct
branch values if nonpure, or two named branch values with distinct
cubes if pure. A branch-plus-line menu captures a partner whose marked
edge has **one** named branch value and whose two true shape coordinates
lie on that line modulo the same \(q\). Each mask costs
\(J n^{5+o(1)}\) original atoms, up to the already paid bounded levels
specified below, or \(J(PQ)^2 n^{-3+o(1)}\) under the original four
pads before the outside \(n^{-4}\). A rational line includes equality
of one nonconstant ratio of two true ordinary gaps with a forecast
from the first exact contour: each gap divided by \(h\) is affine
linear in \((\alpha,L)\). Only a genuine line is allowed; an identically
zero ratio relation says nothing. The branch value need not be
rational and is not given as an independently chosen modular label.

## 1. The pure physical branch comparison and pre-q specialization

For \(z\ne0\), set \(B_z=3z^2+\kappa\). Solving the cubic and its
derivative at a repeated root \(u\ne0\) gives the plane branch curve
\[
 \Gamma_z(v):\qquad C=(t v^2-2B_z v/3)/z,\qquad
                    D=B_z v^2-2t v^3,\qquad v=1/u.
\]
Its normalization is the affine \(v\)-line: the extension degrees of
\(C\) and \(D\) in \(v\) are 2 and 3, and \(v\) is integral over
the ring containing \(C\). The curve is irreducible of degree three
(equivalently, use the existing discriminant formula). The only
preimage of \((0,0)\) is \(v=0\), as the two nonzero candidate roots
\(2B_z/(3t)\), \(B_z/(2t)\) disagree unless both vanish.
If \(\Gamma_z=\Gamma_{z'}\), a change of normalization parameter is
therefore \(v'=av\), not an arbitrary fractional linear change.
Comparing the leading coefficients gives \(a^3=1,\ z'=a^2z\).
Comparing the quadratic coefficient in \(D\) gives
\(\kappa(a^2-1)=0\). Thus in the **pure physical \(W\) coordinate**
one whole root-of-unity orbit names just one branch constraint,
and any two different cube-orbits give different irreducible plane
curves. Conversely the parameter change shows equality within a
pure orbit. The normalized cubic has no \(z=0\) branch in the pure
case with \(D,t\ne0\). In the nonpure case use the existing two-value
Bézout decoder (which also handles \(z=0\)). In both cases at most
nine normalized shape pairs are possible.

For the pre-q version, introduce two root variables from the
supplied polynomial, impose the two discriminant equations, and
invert their difference (or difference of cubes in the pure case).
In addition invert the existing leading and physical gates.
The characteristic-zero system has finitely many geometric
solutions by the preceding decoder. Equations have bounded degree
and polynomial height after clearing only admitted denominators.
In particular the effective specialization and the two original
row resultants from the pre-q catalogue apply here as well. This
needs no identity of full source covers, no full discriminant support
containment, and no \(q\)-independent selections of literal partner
roots.

## 2. A single branch plus an ordinary-gap line, including virtual branches

For each named \(z\), intersect the branch equation in
\((\alpha,L)\) with the given affine line. If \(\alpha\) is fixed
to an admissible constant, \(C\) is linear and \(D\) quadratic in
\(L\). This image cannot contain the irreducible cubic \(\Gamma_z\)
when \(z\ne0\); at \(z=0\) the admissible branch condition
\(D=-4\kappa^3/(27t^2)\) is incompatible with a constant value of
that nonconstant quadratic.

Otherwise express \(L=m(\alpha-1)+b\). At \(\alpha=0\), for the
purpose of a polynomial evaluation only, the normalized coordinates
are \((-1,1)\) for every \(L\). Their branch discriminant is
\[
                 g_z=-4\kappa^3-27(P(z)-t)^2,
\]
because the cubic at \((-1,1)\) is \(P(z)-P(z-u)-t\).
Unless \(g_z=0\) this evaluation proves the affine line is not a
component. This is not reliance on a forbidden physical \(\alpha=0\)
solution; it tests nonidentity on the entire rational line.

**Nonpure virtual values, \(z\ne0\).** If \(g_z=0\), write
\(P(z)-t=P(c)\) with \(3c^2+\kappa=0\).
The permissive characteristic-zero test scales \(z\) to 1;
put \(r=c/z\), so the scaled values are
\(\kappa'=-3r^2,\ t'=(1-r)^2(1+2r)\).
The inverse physical shape equation on \(\Gamma_1(v)\) is
\[
 (4D-3C^2-1)\sigma^2+4(D-1)\sigma-6(C+1)=0 .
\]
Its discriminant is
\[
 \Delta=16(D-1)^2+24(C+1)(4D-3C^2-1)
       =-8((1-r)v-1)^2 Q_r(v),
\]
where \(Q_r\) has degree at most four and constant term \(1\).
If this polynomial were a square in the algebraically closed
constant field's rational function field in \(v\), then
\(Q_r=(1+av+b_0v^2)^2\), even if its leading coefficient vanished.
The linear and quadratic coefficients force
\[
 a=(r-1)(3r+2),\qquad
 b_0=(r-1)(27r^3+27r^2-4r-2)/2 .
\]
The cubic coefficient instead gives
\([v^3]Q_r-2ab_0=-9r^3(r-1)^3\ne0\), using
\(\kappa'\ne0,t'\ne0\).
Consequently the inverse quadratic has no rational solution on
\(\Gamma_1\). If a nonvertical shape line dominated \(\Gamma_1\),
the polynomials \(C,D\) in \(1/\sigma\) would have degrees at most
two and three. The induced normalization parameter \(v\) is an
integral rational function of \(1/\sigma\), hence a polynomial, by
the quadratic expression for \(C\). Since \(C\) on \(\Gamma_1\)
has degree two in \(v\), this polynomial must have degree one.
The domination would supply a rational \(\sigma\) on \(\Gamma_1\),
a contradiction. This excludes every such line even over the
algebraic closure.

**Nonpure zero value.** With \(v=1/\sigma\) and
\(L=m\sigma+b\), the coefficients of \(v^3,v^2,v\)
in \(D(v)\) are
\[
       3b(b+1),\quad 3b^2+6bm+6b+3m+3,\quad
       6bm+3b+3m^2+6m+3.
\]
All vanish only for \(L=1-\alpha\) (a collision) or \(L=-1\).
In either case the constant is \(D=1\). Thus \(z=0\)
can obstruct the genuine rational line only at the bounded exact
levels \(4\kappa^3+27t^2=0\).
At a fixed nonzero \(t\), each block costs \(n^{2+o(1)}\)
by choosing its first actual chord and completing the other by
divisors. The pair costs \(n^{4+o(1)}\); the native and tied
indices attach to \(t\) and the genuine nonzero score
difference by divisibility. These levels are paid outright.

**Pure virtual values.** Now \(z\ne0,t=z^3\). Scale to \(z=t=1\).
Before normalizing, the raw cubic discriminant in \(h\) factors as
\[
 -27\alpha^2(L+\alpha-1)^2
       [\,9(L-1)^2+4\alpha(L-1)+4\alpha^2\,].
\]
The first two lines are disallowed repeated roles. The two other
geometric lines have the form \(L-1=m\alpha\) with
\(9m^2+4m+4=0\). Neither is rational, so the supplied
**rational** ordinary-gap line is not a component. If arbitrary
algebraic lines were admitted, the assertion would be false there.
A rational line becoming one of those lines mod the actual \(q\)
is accounted for by the finite pre-q certificate denominators,
not ignored.

Thus for the branch-plus-line menu outside the already paid exact
levels, adding one branch-root variable, the branch discriminant
and the linear equation to the inverted genuine gates again
gives a finite characteristic-zero parameter system. This establishes
the exact bounded list needed by the original tied-\(q\) cut.

## 3. Original pad bookkeeping and limits

Apply the [pre-q finite-system specialization and q-row budget](support-pre-q-arc-source-catalogue.md#2-effective-specialization-with-primes-attached-to-the-reference-arc):
a good actual modular solution to the bounded finite scheme
reduces from an algebraic forecast of polynomial height in a
field of bounded degree, except that its two coordinates may be
taken from separate pre-q lists. The finite attached algebraic
exceptional primes use the fixed-\(q\) fallback. For the good
primes the genuine q-row plus nonalias shape gives the nonzero
resultant in the unknown partner's actual first root. Its cleared
field norm attaches the original q; at a zero resultant value
use the bounded actual-root list and attach q from \(a_e-a_f\).
The independent root-uniqueness masks of the source catalogue
are still required. Both original p pads and both original q pads
are used, not recomputed.

This proves an upper on the named mask only. There is no claim
that the common absolute q-row supplies a branch value, that
one branch alone gives a finite catalogue, or that the additional
gap ratio must agree on dense traces. One finite branch alone
leaves the entire \(\Gamma_z\), generically a one-dimensional
physical shape locus even after all open gates. A pure orbit
of several physical branch values still acts as one condition.
The separate low-genus score-fibre cut remains menu-free on its
own hypotheses; neither of the cuts implies the other.

[Exact polynomial and genuine finite-field regression](../experiments/check_support_pre_q_partial_branch_gap.js).
