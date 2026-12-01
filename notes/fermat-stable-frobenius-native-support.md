# Inert score units forbid certain stable drops with a true affine point

Fix the genuine degree-nine pure cube one-place genus-one
complete-intersection family, with a rational boundary flex.
There is a fixed finite Galois field \(K_{\rm inv}\)
containing a cube root of unity and a fixed finite set of
primes with the following property. Suppose a chart has an
actual integral affine point with a rational normalization
lift (in particular a smooth rational affine integral point).
At a prime \(p>3\) outside that fixed finite set, assume
\(p\nmid L\), that \(p\) splits completely in \(K_{\rm inv}\),
and that \(L\) is not a cube modulo \(p\).
Then on the original good score model:

* the primitive leading section coefficient does not drop;
* the elliptic normalization has good reduction.

This is an exact restriction on the support of chart bad
places. It does not bound depths at the allowed primes,
control coefficient heights, or count partners at the
freely varying good score-unit native primes.

## 1. Fixed geometric inventories and no short invariant image

Use the notation of the
[stable Fermat boundary theorem](fermat-boundary-stable-leading-reduction.md).
If the leading coefficient drops, its nonboundary special
components are rational with one place, all at boundary
points in a fixed torsion menu. If the elliptic normalization
has bad reduction, the
[descent theorem](elliptic-normalization-good-reduction-descent.md)
shows all geometric special image components are rational
and that the leading coefficient is a unit. Their boundary
images are then all the one prescribed Fermat flex.

For each of the fixed possible boundary point sets, \S4
of the stable boundary theorem gives a finite normalized
\(S_1\) inventory of geometric rational images of degree
at most nine with those prescribed boundary images. Outside
a fixed finite prime set the finite-characteristic versions
are reductions of this same list. Choose \(K_{\rm inv}\)
Galois to include that inventory, its fixed torsion supports
and \(\zeta_3\). At completely split primes every entry is
therefore defined over \(\mathbb F_p\).

Let \(\tau\) act by multiplying all affine roots on \(S_1\)
by \(\zeta_3\). A geometric rational one-place image cannot
be \(\tau\)-invariant: its normalization automorphism of
order dividing three fixes the only pole, and any such
automorphism on the affine line has a fixed point. The
only affine fixed coordinates on the ambient score are
the origin, which is not on \(S_1\).

The same conclusion holds for a geometric rational image
of degree at most nine having at most two places, both
over the same Fermat flex. For the remaining two-place
case, a nontrivial order-three normalization automorphism
preserving the two places fixes each one. Its quotient
identifies the plane image under \(S_1\to\mathbb P^2\)
(forget \(T\)): if the curve is \(\tau\)-invariant this is
a degree-three map onto the plane image. Thus that image
has degree at most three, since the plane hyperplane bundle
pulls back to the score hyperplane bundle. Its normalization
still has two distinct places above the given flex, since
the two places are separate fixed orbits. A line or
irreducible conic is smooth and impossible. A plane cubic
whose entire intersection with the smooth Fermat cubic is
that flex has restriction proportional to \(s^3\), since
the flex tangent \(s=0\) cuts out three times the flex.
Its defining form is therefore a linear combination of
\(s^3\) and the Fermat cubic. A nonzero coefficient of the
latter makes the plane image smooth at the flex; a zero
one gives a nonintegral triple tangent. Both contradict
the proposed image. This argument works over the geometric
residue field for \(p>3\).

## 2. Galois equivariance and a source component chosen by a true point

After a finite Galois extension admitting stable reduction
and splitting all special components, take the regular
semistable model of the pointed stable map. The canonical
generic isomorphisms under Galois extend uniquely by the
proper Isom argument of the descent theorem; the minimal
resolution of the total-space nodal singularities is
equivariant. The pullback boundary divisor is
\[
                     9\overline O+\sum_i a_i E_i .
\]
Write \(E_i\) as positive if \(a_i>0\), equivalently
its entire image is in \(D_\infty\), and as zero otherwise.
The edge contributions to a sum of intersection degrees
are the signed differences of adjacent \(a_i\)'s, since
the total reduced special fibre is principal.

The dual connected graph has first Betti number at most
one, by the genus formula. In particular the graph is a
tree in the leading-drop case. If the positive set is
nonempty, it is connected and contains the mark. To see
this, intersect the displayed divisor with one connected
component of the positive set. If it is not the whole
graph, its nonnegative degree equals 9 times the
indicator of the mark minus the sum of the strictly
positive \(a_i\) along all edges leaving the component.
Therefore every such positive component contains the mark.
The whole-graph case would leave no actual affine point.

If the positive set is empty, every nonconstant component
has positive hyperplane degree and must meet the mark,
so the marked component is uniquely nonconstant and its
special image is Frobenius invariant. In the bad-reduction
case this image is rational and has one place in the
boundary: the only section zero on the marked component
is at the smooth mark. The leading-drop case cannot have
empty positive set.

Otherwise the actual rational normalization point extends
uniquely to a section by properness and is fixed by
the semilinear Galois action. On a regular semistable
model a section cannot meet a node \(uv=\pi\), as two
positive integral valuations cannot sum to one.
Its special image is affine, so it lies on a zero
component. The connected component of the zero set
containing it is invariant under arithmetic Frobenius.
This component meets the positive subtree in one or
two edges: three edges between two connected subgraphs
would already create at least two independent cycles.
Thus Frobenius **squared** fixes each such edge. The
zero endpoint of each edge is a nonconstant component,
since the node maps into \(D_\infty\) and the component
does not. Its actual special image is therefore fixed
by Frobenius squared. In the leading-drop tree there is
only one entering edge and Frobenius itself suffices.

For use in the bad-reduction case, each nonconstant
source component has at most two places over the boundary.
If the mark lies on it there are no positive neighbouring
nodes: removing that component, any connected
remaining piece with a positive neighbour has degree
equal to a nonnegative number minus the sum of the
positive neighbour coefficients, and must contain the
mark. If the mark does not lie on it, all positive
neighbours occur in the *one* connected piece containing
the mark. At most two edges can attach there by the
same cycle budget. Nodes between two zero components
are not boundary points, because the pullback section
has no divisor through such a node. The map onto the
normalization of its image is surjective, so the
geometric image has at most those two places. They
both lie over the one prescribed flex when the leading
coefficient is a unit.

## 3. The score twist is incompatible with the fixed image

At the stipulated prime, the residue cube root \(\theta\)
of \(L\) gives an unramified cubic extension, and arithmetic
Frobenius satisfies \(\sigma\theta=\zeta_3^j\theta\) with
\(j\ne0\bmod3\). Scaling the original score-fourth coordinate
by \(\theta\) sends its special image \(B\) to a shape \(B_1\)
in the fixed \(S_1\) inventory. This inventory is split, so
geometric \(\mathbb F_p\)-Frobenius fixes \(B_1\) as a curve.
If \(\sigma^2 B=B\), this gives
\(\tau^{2j}B_1=B_1\) (the sign convention for \(\tau\) is
irrelevant). The same implication with \(j\) holds if
\(\sigma B=B\). The one-place obstruction, or its two-place
degree-nine version from \S1, forbids that stabilizer.
Apply this to the image selected in \S2 to exclude either
supposed bad case.

No density conclusion about the allowable primes follows
from their exclusion here. In particular a leading coefficient
supported on the complementary primes need not be small.
