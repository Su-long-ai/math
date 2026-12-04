# Private C4 successor: source-mu inversion pays every non-dominating crossed-principal component at the top dyad

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** PROVED only for the explicitly non-dominating projection sector. **Not a closure of the generic double-principal branch.** The later genuine fixture in `successor-c4-double-principal-source-mu-dominance.md` shows that the double-principal locus can project with full tangent rank two to \((M_1,M_2)\); the dominating sector is real and may be generic.

This is a successor of the general-necklace project because the long branch is
conditional on the paid private-\(C_4\) branch.

The new main theorem
\`integrator-c4-crossed-source-mu-inversion.md\` proves that, on one matching,
the two crossed **source-horizontal** B09 factors
\[
M_1=\mu(c_{02},c_{13}),\qquad
M_2=\mu(c_{03},c_{12})
\]
are physical coordinates:

\[
\boxed{
(t_0,h,M_1,M_2)
\Longrightarrow
M^{o(1)}
\text{ complete twelve-root hollow }C_4\text{ states},
}
\tag{1}
\]
where
\[
h=P(a_1)-P(a_0)\ne0
\]
is one exact connector score.

This turns any nontrivial principal equation into an immediate \(O(p)\)
count in the source-\(\mu\) plane.

## 1. Finite algebraic cover over the source-mu plane

Fix:

- one exact nonzero level \(t_0\);
- one exact nonzero connector score \(h\);
- one bank-first good root-scale prime
  \[
  p\asymp n,\qquad p\mid t_0;
  \]
- all fixed role / clean-chart conventions.

Let
\[
\mathscr X_{t_0,h}
\]
be the bounded-degree algebraic family of clean twelve-root matching-0
\(C_4\) states satisfying the exact score-incidence equations.

The source-\(\mu\) map
\[
\pi:
\mathscr X_{t_0,h}
\longrightarrow
\mathbb A^2_{M_1,M_2}
\tag{2}
\]
must be interpreted in two different senses.

On the **actual integer-root physical carrier**, (1) gives a subpower fibre
for every realized pair \((M_1,M_2)\): global root injectivity recovers the
source roots from their residues, then the resulting exact nonzero target
scores have only \(M^{o(1)}\) integer chord lifts.

Over the algebraic closure, however, a fixed cubic score row is still a
curve.  Thus no generically-finite algebraic-map assertion is made or needed
below.  We use algebraic projection only to bound the set of possible
\((M_1,M_2)\)-values, and then use (1) separately for the physical fibre.

## 2. One crossed-principal equation

Take either one of the two root-disjoint crossed B09 pairings and let
\[
\mathcal H_1(x)
\in\mathbf F_p^\times
\]
be its literal holonomy on a clean physical state
\[
x\in\mathscr X_{t_0,h}.
\]

The principal condition is
\[
\boxed{
\mathcal H_1(x)=1.
}
\tag{3}
\]

After clearing the fixed B09 denominators, (3) is one bounded-degree
polynomial equation
\[
F_1(x)=0
\tag{4}
\]
on \(\mathscr X_{t_0,h}\).

Let
\[
\mathscr P_1
=
\{x\in\mathscr X_{t_0,h}:F_1(x)=0\}.
\]

## 3. Image dichotomy under a finite map

For every irreducible component \(Y\) of the algebraic principal locus
\(\mathscr P_1\), consider only the Zariski closure of its image under
\(\pi\).  There are two behaviours.

### Non-dominating principal component

If
\[
\dim \overline{\pi(Y)}\le1,
\]
then the image is contained in a bounded-degree plane curve (or finite set).

Hence
\[
\boxed{
\#\overline{\pi(Y)}(\mathbf F_p)
=
O_P(p).
}
\tag{5}
\]

Global root/score injectivity and (1) give
\[
\boxed{
\#Y_{\rm physical}
\le
M^{o(1)}p.
}
\tag{6}
\]

### Dominating principal component

If
\[
\dim\overline{\pi(Y)}=2,
\tag{7}
\]
then the principal locus projects dominantly to the two-dimensional
source-\(\mu\) coordinate plane.  We make no claim about the dimension of
\(Y\) itself; target score-curve directions may still be present
algebraically.

For the physical count this is exactly the exceptional branch: the single
principal equation has supplied no algebraic restriction on the realized
\((M_1,M_2)\)-support.

Thus, for fixed \((t_0,h)\),
\[
\boxed{
\#\{\text{principal states outside dominating components}\}
\le
M^{o(1)}p.
}
\tag{8}
\]

No second principal equation is needed for this generic count.

## 4. The top-dyad global exponent is exactly fifth scale

At the top hard scale
\[
U\asymp n^2,
\]
the number of hard scalar levels is bounded by the original mass ledger:
\[
\#\mathcal T_U
\le
\frac{\sum_tR_t}{U}
\le
M^{o(1)}\frac{n^4}{n^2}
=
M^{o(1)}n^2.
\tag{9}
\]

The number of exact nonzero connector scores \(h\) realized by actual ordered
root pairs is at most
\[
n^2.
\tag{10}
\]

For each \((t_0,h)\), (8) costs
\[
M^{o(1)}p
=
M^{o(1)}n.
\]

Therefore all non-dominating principal components together contribute at
most
\[
\boxed{
M^{o(1)}
n^2\cdot n^2\cdot n
=
M^{o(1)}n^5.
}
\tag{11}
\]

This is exactly the private-\(C_4\) top-dyad target
\[
nU^2\asymp n^5.
\]

Since every normalized private \(C_4\) code has at least one physical lift,
the same upper applies to the corresponding code count.

## 5. A known genuine fixture proves the principal equation is not a universal identity

The exact twelve-root hollow fixture from
\`integrator-c4-horizontal-mu-joint-rank.md\`
has
\[
P(X)=X^3-X,\qquad p=79,
\]
and common exact transition level
\[
t_0=-2370.
\]

For the first root-disjoint crossed pairing, direct evaluation of the literal
B09 holonomy gives
\[
\boxed{
\mathcal H_1=22\ne1\pmod{79}.
}
\tag{12}
\]

The second crossed pairing happens to be principal on that fixture:
\[
\mathcal H_2=1.
\]

Thus at least one crossed-principal equation is genuinely nontrivial on the
live hollow incidence geometry.  The principal condition is not a universal
identity forced by hollowness/common-level incidence.

Equation (12) does **not** rule out separate irreducible components on which
\(\mathcal H_1\equiv1\).  Those are exactly the dominating components
isolated above.

## 6. The two-principal survivor is even narrower

The actual crossed-principal residual requires both pairings to be
principal:
\[
\mathcal H_1=1,\qquad
\mathcal H_2=1.
\tag{13}
\]

Every such state lies in the first-principal locus.  Therefore (11) already
pays every two-principal state whose component is non-dominating for
\(\mathcal H_1\).

The only remaining top-dyad principal sector is
\[
\boxed{
\text{a two-dimensional live component of }\mathscr X_{t_0,h}
\text{ on which }\mathcal H_1\equiv1,
}
\tag{14}
\]
intersected with the second principal equation.

If the second equation is nonconstant on that component, it cuts to a curve
and is again paid by the same \(O(p)\) argument.

Hence the genuinely unresolved principal geometry is only a component on
which **both** crossed principal equations fail to cut dimension.

## 7. Algebraic meaning of the exceptional branch

Using the source inversion coordinates, a dominating component (14) is not
an arbitrary twelve-root family.

The pair
\[
(M_1,M_2)
\]
varies over a two-dimensional Zariski-dense support and determines the
opposite source connector up to \(O_P(1)\) on the physical root-injective
carrier.  Therefore the surviving principal relation ties the
target-horizontal B09 factor to the Kummer/lambda data throughout a
two-dimensional source-\(\mu\) projection.

If both equations dominate, both target-horizontal factors are algebraically
slaved in this way.

This is precisely the bounded-degree **principal rank-drop carrier** called
for by the latest main handoff.

## 8. Successor

The next task is no longer a global \(C_4\) count.

It is the classification/payment of the dominating component:

> show that a two-dimensional live component on which both crossed B09
> principal equations hold identically is either impossible, one of the
> already-paid crossed-\(\lambda\)/unit-\(\mu\) terminals, or is defined by a
> polynomial-height characteristic-zero selector.

Any proof of that statement closes the top-dyad private-\(C_4\) principal
branch.  The generic principal population is already fifth-scale by (11).


## 9. Later correction: the dominating sector is genuinely live

Commit \`19d888c55a12263ed8b4a635248f11cbec245222\` gives a genuine
twelve-root hollow fixture at \(p=41\) on which both crossed B09 holonomies
are principal and
\[
\rank d(F,H_1,H_2)=5,
\qquad
\rank d(F,H_1,H_2,M_1,M_2)=7.
\]
Therefore the source-\(\mu\) map restricted to the double-principal tangent
has rank two.

So Sections 3--4 of this note remain a valid **conditional count for
non-dominating source-\(\mu\) projection components**, but one must not infer
that most or all principal states lie in that sector.

The current live successor is target-horizontal connector coupling, not a
source-\(\mu\) curve bound.
