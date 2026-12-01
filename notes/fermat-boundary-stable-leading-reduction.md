# Stable boundary rigidity when the leading degree-nine term drops

Let an integral degree-nine one-place genus-one curve on a pure
score surface be the true complete intersection
\[
 S_L:\ X^3+Y^3+Z^3=LT^3,\qquad
 \Phi=\alpha s^3+T Q_2+T^2 L_1+dT^3=0,\quad s=X+Y.
\]
Here \(Q_2,L_1\) are homogeneous in the three signed roots
of degrees two and one. The sole geometric place over
\(D_\infty=\{T=0\}\cap S_L\) is denoted \(O\).
Work over a DVR of residue characteristic zero or greater
than three, with \(L\) a unit. Normalize \(\Phi\) to be
primitive. If its leading coefficient \(\alpha\) is
not a unit, let \(r\in\{1,2,3\}\) be the exact power of
\(T\) in the reduction of \(\Phi\).

Then on the geometric special image:

* each irreducible component other than \(D_\infty\)
  has **one geometric boundary place**, not just one
  projective boundary point, and its normalization is rational;
* if such a component has hyperplane degree \(d_i\), its
  boundary point belongs to \(D_\infty[3d_i]\) with the
  Fermat flex origin;
* the source normalization has potential good reduction.
  Its geometric reduction maps to \(D_\infty\) by an
  isogeny of exact degree \(r\), after translation. Thus
  its reduced \(j\) is in the table
  \[
     \begin{array}{c|c}
       r& \text{geometric reduction of }j(E)\\\hline
       1&0\\
       2&54000\\
       3&0\text{ or }-12288000 .
     \end{array}
  \]
  In positive characteristic the entries mean their reductions,
  not equality of the generic rational \(j\).

In particular, if the residual conic \(\bar Q_2\) is
nonzero, its restriction to the Fermat boundary lies,
projectively, in a fixed finite torsion-supported menu:
its zero divisor of degree six is supported on
\(\bigcup_{1\le i\le6}D_\infty[3i]\). This is a local
boundary degeneration theorem, not a uniform bound on
coefficient heights or on free good-prime matches.

## 1. Genus and cycle degree at the boundary

The target is smooth over the DVR, and the special
\(D_\infty\) is a smooth elliptic curve. The primitive
section has flat zero scheme on this model, since on
the integral special surface its reduction is a
nonzero divisor. Its special cycle contains \(rD_\infty\)
exactly: no residual degree at most two form in
\(X,Y,Z\) vanishes identically on the Fermat plane cubic.
Consequently this multiplicity can be read at the
generic boundary point directly from \(\bar\Phi\).

Take a stable pointed limit of the normalization map
using [Abramovich–Oort, Theorem 2.8 and §2.5](https://arxiv.org/abs/math/9808074).
The generic map is birational onto the image and stable;
after finite extension a regular semistable model of the
source can be obtained by resolving the nodes, preserving
the reduced special fibre and adding only contracted
rational chains. The pushforward of its total fundamental
cycle is the image closure cycle, because the generic map
has degree one. Intersecting with the special fibre
(Cartier divisor of the uniformizer) commutes with proper
pushforward, so the special source pushes to the special
image **with its cycle multiplicities**.

Some noncontracted special component therefore dominates
\(D_\infty\). By Lüroth its normalization has genus at least
one, even without a separability assumption. Arithmetic
genus one of the nodal source forces it to be the unique
genus-one component and the whole dual graph to be a tree.
Its map degree to \(D_\infty\) is exactly \(r\) by the
cycle multiplicity. This is a separable map in the stated
characteristics. Translating the origin makes it an
isogeny. Stabilization of the one-pointed curve contracts
the rational tree branches: no rational leaf with at most
one node and the sole marked point is stable. Thus the
pointed normalization has a smooth elliptic geometric
limit after finite base extension. Each other
noncontracted source component has rational normalization;
Lüroth gives rational normalization of its image.

## 2. A sign in the intersection sum enforces one boundary place

Write the divisor of the pullback of the target section
\(T\) on the regular semistable source as
\[
                         9\overline O+\sum_i a_i E_i .
\]
All \(a_i\ge0\), and \(a_i=0\) exactly on components
not mapping into \(D_\infty\). Fix a nonconstant
component \(E_B\) not in the boundary. The occurrence
of a boundary preimage on \(E_B\) must be either a
point of the horizontal marking or a node adjacent
to a component with positive \(a_i\). In fact
intersection with the divisor at a smooth point
away from the marking is zero. A node with
\(a_i>0\) gives precisely order \(a_i\) on \(E_B\).
The marking cannot lie on \(E_B\): its order nine
would exceed the degree on \(E_B\), since the
elliptic boundary component already carries at
least three of the total hyperplane degree nine.

Delete \(E_B\) from the dual tree. For a boundary
node next to component \(E_i\) with \(a_i>0\),
let \(\mathcal T_i\) be the subtree on its other
side. Sum the intersections of the displayed
divisor with the components of \(\mathcal T_i\).
Every summand is the degree of the pullback of an
ample target line bundle on that component and
hence is nonnegative, not necessarily zero.
The special fibre is reduced and principal.
Thus all internal vertical edges cancel, and the
one outside edge at \(E_B\) contributes
\(a_B-a_i=-a_i\). The sum is
\[
                   9\,\mathbf 1_{\overline O\in\mathcal T_i}-a_i .
\]
Since it is nonnegative and \(a_i>0\), this
subtree contains the one marked point. Distinct
boundary nodes on \(E_B\) have disjoint subtrees,
so there is at most one. There is at least one
because the hyperplane pullback has positive
degree on \(E_B\). Its map to the normalization
of its nonboundary image is nonconstant and
surjective, so that normalization also has exactly
one boundary place. This argument does not require
the nonboundary special image to be irreducible.

## 3. Fermat torsion and the small-isogeny menu

Geometrically scale \(L\) to one. The 27 lines of
the diagonal cubic arise by pairing the four
coordinates into two pairs and taking a cube-root
ratio in each pair. On \(T=0\) the line meets the
boundary at one of the nine Fermat flexes. These
lines generate the integral geometric Picard group:
in the blowup description their classes include
the six exceptional lines and the proper transform
of a line through a pair of centres, which generate
the line class of the plane as well. It follows
that for any curve class \(C\) of hyperplane
degree \(d_C\), its restriction to \(D_\infty\)
minus \(d_C\) times the flex origin belongs to
\(D_\infty[3]\). The boundary divisor of a
component from §2 is \(d_i[R_i]\), hence
\([d_i](R_i-O_D)\in D_\infty[3]\).
The residual form of degree \(3-r\) restricts
to a divisor supported on these torsion points,
with total degree \(3(3-r)\) and
\(d_i\le3(3-r)\). For the conic case this gives
the finite menu in the statement: a nonzero
section on a complete integral curve with a
specified zero divisor is unique up to scale.
This also works geometrically in positive
characteristic; the used 27-line and marked
Fermat flex configuration is unchanged away
from 3. For identifying the torsion menu with
a single characteristic-zero list one can
further exclude the primes dividing its
fixed torsion orders.

The dual isogeny gives the source reduction as a
quotient of the Fermat elliptic curve, which has
geometric model \(y^2=x^3+1\), by a subgroup of
order \(r\). For order two the nonzero subgroup
point has \(x^3=-1\). The order-three subgroups
have nonzero pair \(\pm P\) with \(x(P)=0\)
or \(x(P)^3=-4\), from the 3-division
polynomial \(3x(x^3+4)\).
[Vélu's quotient formulas](https://aghitza.github.io/publications/translation-velu.pdf)
give the table: respectively use quotient models
\((A',B')=(-15,22),(0,-27),(-30x(P)^2,253)\).
Their discriminants are units away from \(2,3\),
and the invariant computations are exact.

As a numerical-prime consequence in a rational
primitive model, any \(p>3\) outside the score
support with a leading-coefficient drop has
\(v_p(j)\ge0\); on the stratum where the conic
survives it has \(j\equiv0\pmod p\).
These already attached primes can be charged by
the leading coefficient itself. The result instead
restricts which high-denominator degenerations
are possible; it does not count the unattached
primes where the leading section remains regular.

## 4. Finite full reduced sections

The finite menu can be stated for the whole reduced section.
After geometric score scaling to \(S_1\), consider rational
image curves of degree at most nine whose boundary images lie
in a fixed finite set. Their characteristic-zero geometric
inventory is finite, even if there are several places over
one prescribed point.

Parametrize homogeneous coordinate polynomials of maps from
\(\mathbb P^1\), and mark each distinct zero of the fourth
coordinate with its contact order and its prescribed image.
Use the kernel-to-Grassmannian construction of the
[one- and two-place incidence lemma](two-place-triple-incidence-exceptional-locus.md).
Near a marked, possibly moving pole, choose a domain
coordinate \(u\) vanishing along its section and target
coordinates \((x,y)\) with boundary \(x=0\) and fixed point
\(y=0\). Then \(x=u^mU,\ y=uV,\ U(0)\ne0\).
Contract the pulled-back log-area form against a lift of a
parameter tangent fixing \(u\) locally, then restrict it to
the source. The only possible \(u^{-1}\) in the vertical
logarithmic derivative is multiplied by a horizontal
derivative of \(y\) divisible by \(u\). The contraction
is holomorphic there, and independent of the lift when
paired with the vertical tangent. It is a global
holomorphic one-form on \(\mathbb P^1\), hence zero.
Thus on smooth strata the differential of the image-ideal
map is zero, as in the linked calculation. Characteristic
zero and finite type give a finite image inventory.

The parametrization equations, marked points and image-ideal
maps spread out over the integers of a fixed number field
with a fixed integer inverted. The constructible image has
a finite geometric generic fibre. Its closure has finitely
many horizontal point closures and possibly vertical
components over finitely many primes. Outside a fixed
finite set, all such rational images consequently reduce
from the same finite geometric list. This does not invoke
a characteristic-\(p\) implication from zero differential
to zero dimension.

For a leading-coefficient drop, §§1–3 put all nonboundary
components in this inventory with the fixed torsion support.
Multiplicities have total degree nine, so only finitely many
special cycles occur. A cycle determines the section line:
sections with the same divisor on a complete smooth surface
differ by a scalar, and among the displayed forms there
is no ambiguity by a multiple of the score cubic, whose
restriction to the ambient \(T=0\) plane is not proportional
to \(s^3\). Thus there is a fixed finite menu of full reduced
projective sections after scaling the score to one.

A separate fixed menu holds where \(v(j(E))<0\). A genus-one
component of the stable source would force the one-pointed
stabilization to be smooth and make \(j\) integral. Hence
all source normalizations are rational; no component can
dominate \(D_\infty\), so \(\alpha\) is a unit by §1.
The boundary images are the single Fermat flex cut out by
\(s=0\) from the reduced boundary restriction
\(\bar\alpha s^3\). Use the same finite rational inventory with
that one prescribed point, with no restriction on the number
of its places. In characteristic zero this applies to a pole of
the moduli function \(j\); the
[descent theorem](elliptic-normalization-good-reduction-descent.md)
extends it to every bad normalization reduction prime on the
original good score model. Neither menu gives a generic chart
height bound or yet counts the freely varying good primes.

## 5. A bounded torsion specialization for all integral affine points

In the leading-drop case the positive-\(a_i\) components of
the regular semistable source form one connected subtree
containing the mark. Indeed for an edge exiting this set,
take the side containing its positive endpoint \(E_i\).
The same intersection sum as in §2 is
\(9\mathbf1_{\overline O\ {\rm on\ that\ side}}-a_i\ge0\).
Thus the positive endpoint and the mark lie on the same
side of every such edge. In a tree the path from any
positive component to the mark therefore stays positive.

An actual integral affine point of the image lifts to a
point of the smooth generic normalization when its
normalization preimage is rational (or after finite extension).
It specializes to a zero-\(a_i\) component: its target
special point is affine, whereas positive components are
mapped into the boundary. Its complementary tree branch
attaches to the positive subtree along exactly one edge.
The zero endpoint of that edge is nonconstant, because
its node maps into the boundary while the component does
not. Its one boundary point \(R\) is therefore in \(D_\infty[3d]\)
for some \(d\le6\) by §§2–3. Along the positive subtree
all components except the unique elliptic \(E_D\) are
contracted to boundary points. Consequently stabilization
onto \(E_D\) sends this actual point to a point mapping to
\(R\) on \(D_\infty\). The stabilized marking maps to the
original fixed flex, by the same connected-subtree argument.
Use these as origins in the degree-\(r\) isogeny of §1.
Then the reduced normalization point is killed by \(3dr\).
There is a fixed common torsion multiple for all choices
\(1\le d\le6,\ 1\le r\le3\). If \(r=3\) no integral affine
point is possible, since the whole reduced image is the boundary.

With the good reduction from the
[descent theorem](elliptic-normalization-good-reduction-descent.md),
this is a true reduction condition on the original elliptic curve.
For example, if the common multiple \([N]P\) is not the generic
origin, then its \(x\)-coordinate in a minimal good model has
a denominator at this prime. It is not asserted that the depth
of that denominator is proportional to \(v_p(\alpha)\).

[Exact quotient constants and subtree sign regression](../experiments/fermat_boundary_stable_leading_checks.py).
