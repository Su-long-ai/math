# One-place elliptic curves on the true triple-score surfaces

Fix \(D\). On exact smooth signed triple surfaces, the actual
image curves of geometric genus one and degree at most \(D\)
with one geometric place over infinity form a family of
dimension at most one per score, **even when their \(j\)-invariant
varies**. Outside a bounded-degree exceptional locus of signed
root triples, a given actual triple therefore determines only
boundedly many such geometric curves on its exact score surface.

With a fixed finite list of normalization \(j\)'s (with the
squareclass qualification below at \(j=0\)), the same-curve
six-root count is \(O(M^\eta n^3)\), with no supplied curve
equation or height. A separate argument gives that count for
**all degree-three** one-place genus-one curves, without a
restriction on \(j\). In pure cubes, a Galois/Hodge argument
extends this to all bounded-degree smooth genus-one images.
The corresponding normalized shared-curve
conditions on pure cubic eight-root collisions cost \(O(M^\eta
n^5)\). In fact that normalized **eighth** bound holds for
all bounded-degree one-place genus-one curves, including
singular images and varying \(j\), by §5.
No common-curve condition is inferred from a general collision.

## 1. The relative log contraction does not require a fixed domain

Write
\[
 S_{k,L}:\quad X^3+Y^3+Z^3+kT^2(X+Y+Z)=LT^3,
 \qquad D_\infty=S_{k,L}\cap\{T=0\}.
\]
A genus-one normalization with one place mapping to \(D_\infty\)
can be written in short Weierstrass form over \(\overline{\mathbb Q}\)
by choosing that place as the origin \(O\).
On \(E_{a,b}: y^2=x^3+ax+b\), with nonzero discriminant,
the three affine coordinate functions \(F_i\) of any such
normalization have poles only at \(O\), of order at most \(m\),
where \(m\le D\) is the degree of the image curve. Its projective
coordinate line bundle is \(\mathcal O_E(mO)\).
The fixed basis of \(H^0(E,\mathcal O_E(mO))\) consists of
\(1,x^j,x^j y\) with pole weights \(0,2j,2j+3\) at most \(m\)
(count \(1\) only once). Thus use boundedly many coefficient
variables for each \(m\), together with the moving \(a,b\).
Require at least one nonzero coefficient of exact pole weight
\(m\), so the projective map \([F_1:F_2:F_3:1]\) extends at \(O\)
without a base point. The surface identity is polynomial by
reduction using the Weierstrass equation. This finite-type family
includes the genuine normalization maps; any extra nonconstant
maps can be left in the parameter scheme for an upper bound.

Use the degree-\(D\) projective ideal slice \(I_C(D)\) to index
actual image curves, exactly as in the
[two-place rational incidence argument](two-place-triple-incidence-exceptional-locus.md).
Substitution into the three \(F_i\)'s and \(1\), with reduction in
the basis of \(H^0(E,\mathcal O_E(mD O))\), gives the kernel by
bounded minors on fixed-rank loci. The slice cuts out the true
image set-theoretically by a separating plane projection. In
particular this is a constructible map to a Grassmannian that
does not count parameter automorphisms as new image curves.

At fixed smooth \(k,L\), restrict to a smooth dense parameter
stratum \(B\). Let \(\pi:\mathcal E\to B\) be the smooth family
of source elliptic curves and \(\varphi:\mathcal E\to S_{k,L}\)
the universal map. Its inverse boundary divisor is \(mO\).
Pull back the nowhere-vanishing logarithmic two-form of
\((S_{k,L},D_\infty)\). For \(v\in T_bB\), lift \(v\) locally
along the fibre, choosing the lift tangent to the origin section
near \(O\), and pair its contraction with a vertical tangent.
The result is **independent** of the lift: the difference of
two lifts is vertical, and two vertical vectors on a relative
curve pair to zero under a two-form. In local log coordinates
near \(O\), the pulled-back form has at most a simple \(dt/t\)
factor since the boundary pulls back to a unit times \(t^m\).
It follows that the contractions glue to a section of
\[
                    H^0(E_b,\Omega^1_{E_b}(O)).
\]
On a genus-one curve this vector space has dimension one
(Riemann–Roch, or the residue theorem at its single possible
simple pole). This step does **not** trivialize a moving
elliptic modulus or treat its variation as a reparametrization.

If the contraction vanishes, the image derivative is tangent
to the genuine image curve at a general affine point, by the
nondegenerate two-form and the nonzero vertical derivative.
Differentiating a local kernel section of the ideal-slice
bundle now gives zero in
\(\operatorname{Hom}(I_C(D),V_D/I_C(D))\), as its derivative as a
polynomial vanishes along the general image point. Thus the
image-curve parameter map has rank at most one on each smooth
stratum and dimension at most one in characteristic zero.
Stratification handles singular parameter pieces. With the
score \(L\) and one incident point \(P\) added, the total
constructible incidence has dimension at most three at fixed
\(k\), and the positive-curve-fibre locus has dimension at most
two. Add the finitely many singular scores, each a two-dimensional
slice. The bounded-degree exceptional polynomial \(E_k(P)\),
uniform in \(k\) for fixed \(D\), and the bounded finite list off
it follow by the same constructible dimension/degree argument
as in the linked two-place proof. No restriction on \(j\) is
used in this geometric finite-list step.

## 2. Bounded-height integral points without supplied equations

Fix a \(j\) from a finite list, initially \(j\ne0\), and a
geometric one-place genus-one degree-\(\le D\) image \(C\).
If it has only boundedly many smooth bounded actual rational
points there is nothing to show. Otherwise \(D^2+1\) of them
determine its image uniquely by Bézout, so every Galois conjugate
of \(C\) equals \(C\) and it is defined over \(\mathbb Q\).
Its sole normalization place over infinity is then rational,
and makes the normalization a rational elliptic curve \(E_C\)
with this origin. Uniformly bounded singular loci of degree-\(D\)
curves can be set aside (project birationally to a plane and
use the degree/genus bound).

Choose once and for all a fixed short model \(E_0/\mathbb Q\) of
the given \(j\). Over the algebraic closure a genuine map
\(E_0\to C\) is represented by the previous three functions
of pole order at most \(m=\deg C\). Choose \(D^2+1\) distinct
smooth actual marks on \(C\), and write polynomial equations
that the affine parameters \(t_j\in E_0\setminus\{O\}\)
map to those marks. Add one inverse-variable equation to make
one top-pole coefficient nonzero. This system has bounded
degrees and size, with polynomial-height inputs, and every
solution has a nonconstant projective image of degree at
most \(m\) through the same marks. Hence every solution has
image \(C\) and is degree one onto \(C\). Two such maps
differ by an automorphism of \(E_0\) preserving \(O\) because
the pole place is unique. There are at most six. Every smooth
mark has just one preimage under each map. Thus the entire
polynomial system is zero-dimensional with boundedly many
solutions, not a noncanonical unrestricted parametrization.

The bounded-system elimination using effective degrees and
Cramer's rule from the
[height-free rational curve argument](height-free-multipole-rational-curve-count.md)
applies here to all algebraic coordinates of a finite system:
for one such coordinate add \(u-\mathfrak t=0\). Over
\(\mathbb Q(\mathfrak t)\) there is no solution. A bounded
Nullstellensatz and a determinant clear denominators to give
a nonzero polynomial of bounded degree and polynomial
coefficient height that vanishes at the actual \(u\). An
algebraic root of such a polynomial has logarithmic height
\(O(\log M)\) by the usual polynomial height bound (or
Mahler measure and factor bounds). In particular, choose any
remaining smooth bounded actual point as one of the marks to
obtain this bound on its preimage in the *same* genuine map;
the nonzero top-pole coefficient can be kept fixed throughout.
This argument establishes the height of the actual preimage,
not just the height of an image model unable to recover points.

The map \(E_0\to E_C\) preserves origins. Therefore all bounded
rational marks transport to points of \(E_0\) with canonical
height \(O(\log M)\). For ordinary \(j\), \(E_C\) is a
quadratic twist of the corresponding fixed \(E_0\); at \(1728\)
it is a quartic twist. The
[fixed-j rank and height packing argument](fixed-j-rational-points-and-pure-secant-forecasts.md)
now gives \(O_{D,E_0,\eta}(M^\eta)\) such marks. The twist
coefficient need not be supplied or assumed bounded: if its
logarithm exceeds a fixed constant times \(\log M\), the lower
canonical-height bound from that argument allows only torsion,
which is uniformly bounded. At \(j=0\), the same reasoning
works when the squareclass of the short \(E_C\) coefficient is
in a fixed finite list. Arbitrarily varying \(j=0\) squareclasses
are not included in this height-free subpower bound.

## 3. The exact budgets, and all degree-three one-place curves

For any fixed eligible \(j\) menu and bound \(D\), outside
\(E_k=0\) choose the first actual triple in at most \(n^3\)
ways, take its bounded list of true curves, and use §2 for
the second triple. On \(E_k=0\) choose its actual triple in
\(O_D(n^2)\) ways, and the second in \(M^\eta n\) at its exact
score by the binary divisor argument. This is the claimed
absolute sixth cut. The pure-cubic eighth analogue transports
the normalized common curve by the cube root of the two
actual subtotals' ratio as in the
[two-place argument](two-place-triple-incidence-exceptional-locus.md#5-unequal-actual-scores-and-the-pure-cube-eighth-moment).
At \(j=0\) require both rational normalizations to satisfy the
squareclass qualification where the uniform subpower bound
is applied. No equality of \(j\)'s alone supplies a common
geometric image curve.

For degree three, a genus-one curve in \(\mathbf P^3\) is
planar: a nondegenerate curve of degree three in \(\mathbf P^3\)
is a rational twisted cubic (alternatively the four independent
linear coordinates cannot lie in the three-dimensional degree-three
linear system on its elliptic normalization). Its plane cuts
out exactly the true plane section of the cubic surface. The
intersection line with \(T=0\) must meet the smooth Fermat
boundary cubic at a single geometric point, of multiplicity
three. It is therefore one of the nine flex tangents. The
Hessian of \(X^3+Y^3+Z^3\) is proportional to \(XYZ\), so these
planes, up to permutation of the coordinates, are precisely
\[
                X+\zeta Y=c T,\qquad \zeta^3=1 .
\]
When \(\zeta\ne1\), the fixed value \(c\) fixes both actual
rational coordinates \(x,y\), so the same-score count is already
\(O(n^3)\). When \(\zeta=1\), let \(n_c\) be the number of
actual pairs with \(x+y=c\), so \(n_c\le n\) and
\(\sum_c n_c\le n^2\) (use the two separate pair-role counts
and Cauchy if the two triples have different pools).
For \(c\ne0\), choose two such actual pairs, then the two
remaining roots give a prescribed binary difference. A
nonzero difference has divisor-type multiplicity. On the
zero difference \(f(x)+f(c-x)=f(x')+f(c-x')\), the identity
\[
          f(x)+f(c-x)=3c x^2-3c^2x+c^3+kc
\]
fixes at most two \(x'\) for each \(x\); the remaining equal
single scores contribute \(O(n)\). Summing gives \(M^\eta n^3\).
At \(c=0\) both actual pairs cancel, costing at most \(O(n^2)\),
and equal remaining scores cost \(O(n)\). This proof allows
arbitrary \(j\), and the equality budgets consider both real
matchings.

For pure cubes, if the normalized planes coincide at actual
scores \(L,L'\ne0\), their true constants satisfy
\(L(c')^3=L'c^3\), even for complex \(\zeta\). Designate the
fourth real signed root \(y\) in the second four-block;
\(L'=d-y^3\) where \(d\) is the whole collision score. At
nonzero \(c,d\), the exact fixed norm equation
\[
                   L(c')^3+c^3 y^3=c^3d
\]
after the first whole actual block is chosen has \(M^\eta\)
lifts of \(c',y\), by the uniform binary cubic norm over
the fixed field \(\mathbb Q(\zeta)\) (including rational
\(\zeta=1\)). Here \(c'\) is an actual bounded algebraic
integer and all its conjugate heights are polynomial.
For each lifted \(c'\) and \(y\), the true second triple
costs \(O(n)\): in the rational direction use the displayed
quadratic after choosing one actual root, while in the
nonrational direction \(x',y'\) in its flex pair are fixed.
This reaches \(M^\eta n^5\). If \(c=0\), the first flex pair
already loses one free actual root; after its whole block
with at most \(n^3\) choices, the second block at fixed \(d\)
costs at most \(M^\eta n^2\) by the opposite-sign binary
completion on the eight-distinct branch. If \(d=0\), both
blocks individually already have \(M^\eta n^2\) choices by
the same argument, so their pair count is harmless. Nonzero
pure triple subtotals on the injective common nonzero
magnitude piece follow by Fermat. This handles the entire
plane/flex family, not higher-degree genus-one images with
arbitrarily varying arithmetic modulus.

## 4. Pure cubes: all smooth genus-one images, without a j restriction

Here *smooth image* refers to the whole projective curve on its
score surface, not simply the smoothness of its normalization.
For pure cubes this stronger condition removes all arithmetic
\(j\)-restrictions for bounded-degree one-place curves, in both
the sixth and normalized eighth counts. The argument uses the
actual algebraic Galois action on the native 27 lines, not
a bound on rational points of every elliptic curve.

First, triples of actual integers at a score \(L=t^3\) cost
only \(O_\eta(M^\eta n^2)\), even without a curve condition.
Choose the first two actual roots \(x,y\) and use the nonzero
exact binary difference \(t^3-z^3=x^3+y^3\). If it is zero,
\(x=-y\) costs only \(n\) first pairs and \(t=z\) costs
\(n\) more. Consequently these first triples already cost
\(M^\eta n^3\) at fixed-equal-score six roots, or
\(M^\eta n^5\) in the pinned original eight-root count
(choose the fourth actual root and finish the second block
by the opposite-sign binary norm). This also takes care of
the zero score if present.

Now let \(L\ne0\) not be a rational cube. Over
\(\overline{\mathbb Q}\) every line of the smooth cubic surface
\(S_{0,L}\) comes by pairing the four cube terms in its equation:
the three pairings and the three cube-root choices for each pair
already give 27 distinct lines. In any pairing the line
equations are, up to a permutation of affine coordinates,
\[
               X+\zeta^i Y=0,\qquad Z=\zeta^j \lambda T,
               \quad \lambda^3=L,\quad 0\le i,j<3 .
\]
The polynomial \(T^3-L\) is still irreducible over the quadratic
\(\mathbb Q(\zeta)\), so a Galois automorphism fixing \(\zeta\)
sends \(\lambda\) to \(\zeta\lambda\). It cycles \(j\) at fixed
pairing and \(i\). Each orbit is three coplanar lines through
their actual common flex point. Therefore no nonempty
Galois-stable collection of lines can be pairwise disjoint.

If a **smooth** genus-one image \(C\) on this surface is defined
over \(\mathbb Q\), write \(m=C\cdot(-K_S)=\deg C>0\).
Adjunction gives \(C^2=m>0\). Distinct lines \(E,E'\) both
orthogonal to \(C\) must be disjoint, by the Hodge index theorem:
their self-intersections are \(-1\), and \(E\cdot E'\ge1\)
would give \((E+E')^2\ge0\) for a nonzero numerical class in
\(C^\perp\). Lines orthogonal to the rational \(C\) form a
Galois-stable set, so there are none. Every genuine line then
has \(C\cdot E\ge1\). The cone of curves on a smooth cubic
surface over the algebraic closure is generated by those
exceptional lines; since \(K_S\cdot E=-1\), \(C+K_S\) is nef.
Adjunction gives \(C\cdot(C+K_S)=0\), so Hodge index and its
nonnegative nef square force \(C+K_S\) numerically zero.
In particular \(m=(-K_S)^2=3\), and \(C\) is a plane section.
The exact flex budgets of §3 now apply with no \(j\)-restriction.

Away from \(E_0=0\) there are only boundedly many true curves
through the first actual triple. A geometric curve not
defined over \(\mathbb Q\) has at most \(D^2\) rational points
by intersecting with a distinct Galois conjugate. Thus at
equal \(L\) the previous argument handles all possibilities.
For the pure unequal-score variant, first exclude either
actual subtotal being a cube using the symmetric absolute
eighth budget above. If \(C\) has degree three, use §3
whether or not \(C\) is rational. If \(C\) has degree greater
than three, for each actual second corner and each of the at
most three homotheties, the actual scaled curve on the second
noncube-score surface is smooth of the same degree, so
cannot be \(\mathbb Q\)-defined and has at most \(D^2\)
rational points. This avoids the invalid assumption that a
nonrational curve necessarily remains nonrational after a
cubic homothety. The exceptional first triples still cost
\(O_{D,\eta}(M^\eta n^3)\) or \(O_{D,\eta}(M^\eta n^5)\)
respectively by §3 without any curves.

For singular **images** of geometric genus one,
\(C\cdot(C+K_S)\) is twice the positive genus defect and
the last Hodge argument does not apply. For a general nonzero
linear coefficient \(k\), the simple coplanar orbit argument
above for all 27 lines is not asserted. Neither case is
silently absorbed into smooth pure genus one.

## 5. Pure normalized eighth moment: all one-place genus-one images

There is a stronger purely geometric result at the **eighth**
scale, not requiring smoothness of the image, a fixed \(j\)
or a Mordell-Weil bound for the exact curve. At a nonzero pure
score \(L\), no geometric genus-one curve with one pole can be
invariant under the order-three homothety
\(\tau:(X,Y,Z,T)\mapsto(\zeta X,\zeta Y,\zeta Z,T)\) for
\(\zeta\ne1\). The homothety has no affine fixed point on
\(S_{0,L}\): the only possible affine fixed point would be the
origin, of score zero. If the curve were invariant, the
automorphism lifts uniquely to its geometric normalization.
There it has order three (it is nonidentity at the general
affine point) and fixes the sole point over infinity. With
that point as origin, it is an elliptic endomorphism
automorphism of order three. It has exactly **three** fixed
points in characteristic zero. For example, complex
uniformization identifies it with multiplication by a
primitive cube root of unity on an invariant lattice, and
the kernel of \(1-\zeta\) on that lattice torus has size
\(|1-\zeta|^2=3\). The two other fixed points on the
normalization must be affine, so their images would be affine
fixed points on the surface, impossible. Singularity of
either image point would not alter this contradiction.

Now suppose both genuine geometric image curves \(C\) on
\(S_{0,L}\) and \(C'=\theta C\) on \(S_{0,L'}\) are defined
over \(\mathbb Q\), where \(\theta^3=L'/L\ne0\).
If that ratio is not a rational cube, choose a Galois
automorphism of the splitting field fixing \(\zeta\) and
sending \(\theta\) to \(\zeta\theta\) (the binomial stays
irreducible over \(\mathbb Q(\zeta)\)). The two actual
rational curves are Galois fixed, so \(\theta C=\zeta\theta C\),
which is the just-excluded invariance of \(C\). Thus two
rational curves of the same normalized one-place genus-one
shape must be at scores of the same rational cubeclass.

In any eight-distinct four-plus-four equality marked by this
geometric common-curve condition, pay that last case by the
[exact paired triple-score powerclass cut](paired-triple-score-powerclass-cuts.md),
which is even \(O(M^\eta n^4)\) on a fixed pure input.
This uses the actual independent two outer roots with
nonzero score difference, not a bound on integer points of
\(C\) at its fixed score. If at least one of the two curves
is not defined over \(\mathbb Q\), orient the comparison
with that one as **target**. Choose the first whole block
(\(\le n^4\)), and by §1 its generic first actual triple
determines a bounded inventory of true curves even with
moving \(j\). Choose the second actual corner (\(\le n\));
the scores leave at most three scaling choices. For each
genuine nonrational target curve, distinct conjugates
give at most \(D^2\) actual rational points. Should the
oriented first triple instead be exceptional, it already
costs \(M^\eta n^5\) by the usual exceptional-locus binary
completion, with no curve restriction. Hence the full
normalized **eighth** cut is valid for all bounded-degree
one-place geometric genus-one images, including singular
images and all twists. The analogous **sixth** count on
two arbitrary rational curves at the same exact score does
not follow, because their score cubeclass equality is then
tautological and gives no outer-root saving.
