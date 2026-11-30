# All polynomial twisted cubics at a nonzero pure-cube score

**Proved (a chart stratum, not the unrestricted fibre).** Let
\(X_d:\sum_{i=1}^4 z_i^3=dT^3\) with \(0<|d|\ll M^C\), for a fixed
height exponent \(C\). At \(T=1\), restrict the four signed coordinates
to prescribed signs of sets of at most \(n\) integers of magnitude
\(O(M^C)\). The union of all **rational smooth twisted cubics** \(C_0\)
on \(X_d\) whose intersection with \(T=0\) has just one geometric
point has \(O_{\eta,C}(M^\eta n)\) actual points. The curve and span
are not supplied. This includes singular spans and the high-height
one-point case previously left open in
[the fixed-span and height cuts](polynomial-curve-charts-in-cubic-levels.md).
It does not cover plane cubics, higher-degree curves or arbitrary
points outside this chart stratum.

The main input is a height recovery for the **surface swept by a
one-dimensional family**, not a height bound for every curve through
one actual point.

## 1. Geometry of the fixed theta locus

Set \(K_0=\mathbb Q(\zeta_3)\) and transport \(X_d\) to the fixed Fermat
threefold \(X\) by \(Z_i=z_i\) for \(i\le4\) and
\(Z_5=-\sqrt[3]d\,T\). Write \(S\) for its Fano surface embedded in
\(J=\operatorname{Alb}S\) using a Fermat line, and \(\Theta=S-S\).
Use the [Fano Albanese embedding and difference theorem](https://mathweb.ucsd.edu/~eizadi/207A-2016/ClemensGriffiths.pdf),
including Lemma 9.13: the cup product from \(\bigwedge^2H^1(S)\)
is injective, hence the wedge of two independent holomorphic
one-forms is nonzero. Consequently the image of \(S\) in every
abelian quotient of \(J\) of dimension at least two is a surface.
Indeed independent invariant forms on that quotient pull back to
independent forms on \(S\) by the Albanese isomorphism on one-forms.
A curve image would make their wedge zero. The projection of \(S\)
to such a surface image is generically finite; the locus of
positive-dimensional fibres in the image is finite. If that locus
contained a curve, its inverse image would have dimension two and
would be an entire component of \(S\), contradicting dominance onto
a surface. These uses are over an algebraically closed field of
characteristic zero.

Suppose a coset of an abelian subvariety \(B\) of dimension \(b\) lies
in \(\Theta\). In the quotient \(J/B\) let \(u\) be this coset's
image and \(V\) the image of \(S\). The fibre at \(u\) of
\((s,t)\mapsto \pi_B(s)-\pi_B(t)\) on \(S\times S\) must have
dimension at least \(b\): its differences map **onto** the coset.
For \(b=3\), its dimension is at most two. Over the intersection
\(V\cap(V+u)\) the generic fibre is finite, and only finitely many
points have a positive-dimensional fibre of either factor; at
those points the product fibre has dimension at most two. For
\(b=4\), the map from \(S\) to the elliptic quotient is nonconstant
(\(S\) generates \(J\)); the quotient point of the first factor
varies in dimension one and each factor fibre has dimension one.
Thus the product dimension is at most three. The case \(b=5\) is
impossible in a divisor. So **no such coset has dimension above
two**.

If \(b=2\), the quotient dimension is three. The surface \(V\) has
finite translation stabilizer. A stabilizer of dimension one would
give a curve image in a further two-dimensional quotient of \(J\),
which was excluded by the wedge. A stabilizer of dimension two
would make the image in the further elliptic quotient a point,
contrary to generation. For a two-dimensional coset one therefore
has either \(V=V+u\), or both factors are over their finite
positive-fibre loci and those loci match after translation by
\(u\). If neither holds the product dimension is at most one.
There are only finitely many possible \(u\) for this fixed \(B\).

Use the [Ueno–Kawamata structure theorem](https://www.math.unm.edu/~buium/Mazurmordelllang.pdf)
(as stated in §8.2 and applied over number fields in §9.1 there)
for a subvariety of an abelian variety: the union of its
positive-dimensional abelian cosets is closed, with irreducible
components each stabilized by a positive-dimensional abelian
subvariety (take its connected stabilizer). For \(\Theta\) it is
proper: the irreducible ample theta divisor has finite stabilizer.
Thus the components have dimension at most three. Those with
connected stabilizer of dimension two are themselves cosets by
the preceding finiteness for the fixed direction. Those with
connected stabilizer \(B_i\) of dimension one are of the form
\(\pi_i^{-1}(Y_i)\), \(\pi_i:J\to J/B_i\), with \(\dim Y_i\le2\)
and \(Y_i\) of finite stabilizer. If \(Y_i\) has a coset at all,
it is an elliptic translate: its inverse image would otherwise
be a coset of dimension at least three. There are only finitely
many such elliptic translates in each \(Y_i\) by the same structure
theorem, as its special locus is proper of dimension at most one.
In particular there is a **fixed finite collection** of
two-dimensional cosets to handle. This also accounts for
two-dimensional cosets lying in an elliptic-stabilized component:
the direction of such a coset must contain \(B_i\), since otherwise
adding \(B_i\) within the component gives a three-dimensional coset
in \(\Theta\). The remaining special theta points are in elliptic
cosets over the nonspecial points of the fixed \(Y_i\)'s. All this
fixed algebraic data may be defined over a single fixed number
field \(L_0\supset K_0\).

## 2. The number of moving elliptic cosets needed at level \(d\)

The rational cycles of the twisted cubics give points in
\(J(K_0(\sqrt[3]d))\) via the
[Galois-equivariant Abel–Jacobi difference](https://arxiv.org/abs/1611.07471),
as in [the singular-span arithmetic argument](polynomial-curve-charts-in-cubic-levels.md#6-singular-spans-also-admit-the-fixed-section-bound).
Work over \(L=L_0(\sqrt[3]d)\). The fixed CM isogeny \(E^5\to J\)
from [the Fano rank computation](all-parabolic-fibres-via-fano-and-quartic-height.md#1-at-most-subpower-many-rational-lines-outside-the-eckardt-families)
still gives rank \(O_{L_0}(1+\omega(d))\). Here is the needed
fixed-field enlargement check. The extension \(L/L_0\) is
trivial or cyclic cubic, with ramification above \(3d\) only.
The ambiguous class number bound is at most
\(|\mathrm{Cl}(L_0)|\,3^{O_{L_0}(1+\omega(d))}\).
On \(\mathrm{Cl}(L)[3]\) the Galois generator has Jordan blocks
of length at most three, so its invariant bound gives the same
\(O_{L_0}(1+\omega(d))\) bound on the full dimension. The Fermat
elliptic curve \(E\) has full three-torsion over \(K_0\); the
same unramified Kummer calculation now applies over \(L\), of
bounded degree. Every fixed abelian quotient of \(J\) also has
rank at most this: Poincaré complete reducibility gives a
complement up to isogeny over \(L_0\) using a polarization over
that field (or enlarge the fixed \(L_0\) once). In particular
one is bounding the **whole** quotient rational-point group,
not assuming that every quotient point has an \(L\)-rational
lift in \(J\).

The uniform Mordell–Lang theorem of
[Gao–Ge–Kühne, Theorem 1.1](https://arxiv.org/pdf/2105.15085)
bounds the isolated \(L\)-points outside positive-dimensional
cosets of each fixed \(Y_i\) by \(C_1^{1+\operatorname{rank}}\).
For \(|d|\ll M^C\) this is \(O_{\eta,C}(M^\eta)\). This bounds
the count of required elliptic cosets by a subpower, **without**
a height restriction on their base points \(u\in Y_i(L)\).
Off the entire theta special locus the earlier uniform
Mordell–Lang cut already applies.

## 3. The fixed algebraic chart family and two useful principles

Over \(\overline{\mathbb Q}\), use the fixed constructible set
\(\mathcal C\) of smooth twisted cubics in \(X\) with triple
contact on \(Z_5=0\), whose unique infinity point has support
two or four among the four other coordinates. It contains
every transported rational polynomial twisted cubic of
interest: the original unique point is rational and exponent
three Fermat excludes support three. Omit all spans whose
infinity plane section consists of three concurrent lines.
For an actual rational span of this omitted type, the vertex
is rational in the original coordinates and the plane has
equation \(z_i+z_j=0\), up to permutation and scalar. The
span equation has \(z_i+z_j=cT\); one actual point bounds the
height of \(c\). All these omitted spans therefore contribute
under [the polynomial-height span count](polynomial-curve-charts-in-cubic-levels.md#5-all-theta-strata-if-the-smooth-span-has-polynomial-height).

For every remaining geometric span the fibre of \(\mathcal C\)
is finite of bounded size. The same argument as in
[the smooth](polynomial-curve-charts-in-cubic-levels.md#2-polynomial-twisted-cubics-in-one-smooth-hyperplane-section)
and [singular](polynomial-curve-charts-in-cubic-levels.md#6-singular-spans-also-admit-the-fixed-section-bound)
fixed-span cuts proves this over the algebraic closure:
there are boundedly many blowdown classes; their reduced
plane cubic boundaries admit only boundedly many test lines
except for the concurrent case. At a support-two geometric
infinity vertex of a singular section the cube ratio can be
a nonreal root of unity, but the corresponding two cubes
still cancel identically on the tangent hyperplane, so the
section is a cone over the remaining smooth plane Fermat
cubic and contains no twisted cubic. At a support-four
vertex the same rank-two quadratic form and local
\(uv=T^3\) resolution apply over the algebraic closure.
In particular its normal-crossing boundary cannot yield a
new concurrence away from contracted points. No assertion
about curves with a geometric support-three vertex is needed.

The smooth twisted-cubic Hilbert locus, the universal curve,
the span map and the algebraic AJ map are fixed algebraic
data; triple intersection with the fixed hyperplane and the
other exclusions above are constructible conditions. The
nonzero theta point of a curve determines its span by the
theta Gauss map ([Bayer et al., Lemmas 2.5 and 7.4](https://www.maths.ed.ac.uk/~abayer/cubic-theta.pdf)).
Thus the AJ map restricted to \(\mathcal C\) has finite fibres
as well. In particular imposing a given coset of dimension
\(b\) gives a curve-parameter set of dimension at most \(b\).
Everything in this paragraph is on the fixed \(X\); the
transported actual points themselves have \(O_C(\log M)\)
absolute logarithmic height.

Two principles will be used with these fixed constructible
families.

* A one-dimensional family of **distinct** curves in
  \(\mathcal C\) that sweeps an integral surface cannot make
  that surface rational. If the surface were rational, resolve
  it to a smooth rational projective surface. In an irreducible
  algebraic family the general strict transforms are
  algebraically equivalent divisors (take the proper transforms
  over a dense open parameter stratum and the flat family
  there). Their classes are linearly equivalent since
  \(\operatorname{Pic}^0=0\). Pushing to \(X\) makes
  their AJ point constant, which is impossible by the finite
  fibres. The same argument applies to any positive-dimensional
  irreducible parameter set sweeping that rational surface.
  A characteristic-zero uniruled nonrational surface is
  birational to a ruled surface over a positive-genus curve.
  On the ruled model each rational curve meeting the open
  birational locus is vertical by Riemann–Hurwitz. Thus at a
  general point of the original surface there is only **one**
  possible rational curve sweeping the surface there: the
  closure of its ruling fibre.
* In a **fixed constructible** incidence between fixed
  projective coordinate spaces, if a given base point has
  finite fibre, the coordinates of every point in that fibre
  have absolute logarithmic height \(O(1+h(\text{base}))\).
  One can see this in finitely many affine charts: separate
  locally closed pieces, restrict to the constructible
  finite-fibre base locus, then stratify. On a dense open
  of each irreducible base the relevant coordinate algebras
  with finite generic fibre become finite after localization.
  Each coordinate satisfies a monic equation with coefficients
  fixed regular functions on a further open. Evaluating there
  gives the claimed root height bound. Remove that open and
  repeat on the lower-dimensional complement. This finite
  Noetherian induction also gives a uniform fibre-degree bound.
  It does not assert such a height bound in a positive-dimensional
  fibre.

## 4. A supplied elliptic coset needs no supplied height

Fix an elliptic direction \(B_i\) from §1, and one of the
needed base points \(u\). The curves with \(\pi_i(\mathrm{AJ})=u\)
form a parameter set of dimension at most one. Its evaluation
image \(V_u\) in \(X\) is constructible, of dimension at most two.
The family \(\{(u,P):P\in V_u\}\) is fixed constructible by
projection of the universal curve. The components of the
closures \(\overline V_u\) have uniformly bounded number and
degree: express the fixed constructible set as a finite union
of differences of closed sets in projective or affine charts,
then apply fibrewise degree bounds to the fixed equations.
The curve and point components meet the actual Cartesian
input in \(O(n)\) points by slicing in a coordinate
nonconstant on each curve. Work on each integral surface
component \(W\) separately.

**The surface determines \(u\) uniquely for this direction.**
An irreducible one-dimensional family of the selected
curves has to sweep \(W\); finitely many isolated curves
cannot give a surface. By §3 it is a nonrational ruled
surface, and a general point lies on the unique possible
ruling curve. If \(W\) also occurs for \(u'\), choose a
general point in the evaluation images of two irreducible
sweeping families for \(u,u'\). Those dense constructible
images contain nonempty opens of \(W\). The two curves at
that point coincide, so their single AJ point gives \(u'=u\).

**Interpolating the surface.** Choose a fixed degree \(D\)
at least the uniform degree bound, large enough to cut every
such \(W\) set-theoretically by its degree \(D\) forms. For
example any point outside an integral surface in \(\mathbf P^4\)
can be separated from it by projecting to \(\mathbf P^3\) from
a centre off the join of the surface and that point; the image
of the surface is a hypersurface of degree at most its degree.
Pull back its equation and, if necessary, multiply by a
form nonzero at the point. Compute the linear space of degree
\(D\) forms vanishing on all actual points of \(V_u\) on \(W\).
It has a basis of polynomial height by bounded minors of
the evaluation matrix, which has a fixed number of columns
and entries of height \(O_C(\log M)\). If there is a form
not identically zero on \(W\), all these actual points lie
on a bounded-degree curve cut of \(W\). They number \(O(n)\)
by slicing. Otherwise the kernel is exactly \(I(W)_D\), so
its Grassmannian point has polynomial height and its common
projective zero locus is \(W\).

For clarity, recovery of \(u\) in the latter case uses a **fixed**
incidence in this Grassmannian. For a candidate subspace \(I\),
the common zero variety of its forms is an algebraic family.
On the constructible stratum where the geometric reduced
zero locus is integral of dimension two, impose
\(\dim(V(I)\cap V_{u'})=2\). Dimension and geometric-component
conditions here are constructible by the usual finite-type
stratification of projective families, and \(V_{u'}\) is the
fixed constructible evaluation image above. The condition says
that \(V(I)\) is a surface component of \(\overline V_{u'}\).
It pins **one** \(u'\) for \(I=I(W)_D\) by uniqueness.
Hence §3's finite-incidence height bound applies: \(h(u)=O_C(\log M)\).
This does not use a prior height bound for \(W\) or \(u\).

**Evaluating at a point once \(u\) has low height.** At each
actual \(P\in V_u\), the associated curves form a constructible
fibre of the fixed incidence over \((u,P)\). Only \(O(1)\)
points \(P\) for this \(u\) can have an infinite fibre: in
a one-dimensional parameter component, the closed condition
that a curve contains \(P\), if infinite, holds on the entire
component. In that case \(P\) is on two distinct curves in
that component, whose intersection contains only boundedly
many points. There are uniformly boundedly many parameter
components. At any other point the finite-incidence height
bound recovers all its spans at polynomial height (apply
it directly to the projected incidence of spans). The
\(O(1)\) points, the lower-dimensional images and the
interpolation curve cuts total \(O(n)\) per supplied coset.
The low-height spans are counted **globally** by the prior
rank-height cut, not once per \(P\).

## 5. The fixed two-dimensional cosets

For each of the finite fixed two-dimensional cosets, the
selected curve-parameter set has dimension at most two.
A zero-dimensional component contributes \(O(n)\). For
a positive-dimensional irreducible component, let \(E\)
be the closure of its universal curve in the product of
a projective parameter compactification with \(X\), and
consider its proper evaluation on \(X\). This is irreducible:
the generic curve is integral. A one-dimensional parameter
component has a surface image and is generically finite
onto it by dimension (an image curve would be the same
curve at every general parameter). For a two-dimensional
parameter component, the image must be a threefold: if it
were a rational surface the AJ point would be constant as
in §3, and if a nonrational surface, through a general point
there is only its one ruling curve, incompatible with a
two-dimensional family having positive-dimensional
evaluation fibre. So evaluation is again generically finite.

For a proper generically finite map from a \(j\)-dimensional
irreducible variety the image of its positive-dimensional
fibre locus has dimension at most \(j-2\): a divisor in the
image with positive-dimensional fibres above it would give
a proper closed inverse image of dimension at least \(j\).
Thus the exceptional images here have dimension at most one
and bounded degree, as the cosets and data are fixed. They
cost \(O(n)\) actual points. Outside them the actual point
pins finitely many spans in this fixed constructible
incidence, all of polynomial height by §3. Again use the
global height count.

Combining §§2–5, the fixed-degree curve cuts cost
\(O_{\eta,C}(M^\eta n)\); the realised polynomial-height
rational spans cost the same by the prior rank-height and
fixed-span counts. One may divide \(\eta\) among those bounds.
The rank-height count is unchanged if the proofs used \(L\)
for auxiliary geometry: it already applies to the original
\(K_0(\sqrt[3]d)\)-valued twist AJ points. This proves the
uniform statement, including low-multiplicity, high-span
cases, for pure cubes.

As for [the parabolic fixed-level cut](all-parabolic-fibres-via-fano-and-quartic-height.md#3-transfer-to-the-stronger-both-open-inverse),
by choosing the other block freely this removes the whole
stratum on either side of the small-own-prime mixed inverse
at absolute cost \(O_\eta(M^\eta n^5)\) after the actual
prime-label divisor losses. It also transports to an affine
cube after the signed coordinate change. None of the argument
supplies a cover of unstructured actual points by these curves
or controls the genuine remaining coupled eighth moment.
