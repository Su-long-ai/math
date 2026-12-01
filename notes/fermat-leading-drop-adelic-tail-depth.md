# Quantified elliptic tail discs at a leading-coefficient drop

This refines the
[stable Fermat boundary theorem](fermat-boundary-stable-leading-reduction.md)
for one-place genus-one complete intersections of degree nine.
Use the original good pure-score model at a finite prime \(p>3\),
with \(L\) a unit. Write the primitive section as
\[
   \Phi=\alpha s^3+TQ_2+T^2L_1+dT^3,\qquad A=v_p(\alpha)>0,
\]
and let \(r\) be the exact reduced \(T\)-multiplicity. The
normalization elliptic curve has good reduction over the
original field by [pointed descent](elliptic-normalization-good-reduction-descent.md).

For \(r=1,2\), after a finite extension all actual integral
affine points of this chart belong to at most \(9-3r\)
closed elliptic discs, each of actual depth at least \(A/6\)
for a minimal invariant local scale. In particular two actual
points lying in the **same** such disc have formal-group
difference of depth at least \(A/6\). The depth concerns
two true points in the same disc. It is not asserted that a
prescribed torsion lift lies inside that disc. For \(r=3\)
there is no integral affine point.

## 1. The exact leading coefficient on the elliptic component

Take the stable pointed map after extension and resolve to a
regular semistable source, with normalized extension valuation
\(v_\pi(\pi)=1\) and ramification index \(e\) over the original
normalization \(v_p(p)=1\). Allow a further unramified extension
when describing geometric residue centers. Let \(E_D\) denote
the unique smooth genus-one component mapping to \(D_\infty\)
with degree exactly \(r\). Denote the pullback divisor of the
target hyperplane section by
\[
                     9\overline O+\sum_i a_i E_i .
\]
Only \(E_D\) among the special components dominates
\(D_\infty\). The projection formula for cycles under the
proper birational-to-image map gives the exact coefficient
\[
                           r a_{E_D}= e A.                  \tag{1}
\]
Indeed intersect the integral flat image closure with \(T=0\).
At the generic point of the special \(D_\infty\), \(s\) is
a unit and the restricted section is precisely \(\alpha s^3\).
Its vertical intersection has length \(eA\) at that point.
On the source the horizontal marking pushes to a horizontal
curve; all other boundary components are contracted, so
the \(D_\infty\) coefficient is exactly \(r a_{E_D}\).
This uses the actual primitive section, not its degree count
alone or a chosen analytic lift of a mod-\(p\) root.

## 2. A tail distance using only its genuine degree

The dual graph is a tree; its positive-\(a_i\) subtree is
connected and contains the mark, as in §5 of the boundary
theorem. Root the tree at \(E_D\). For an edge with components
\(i\) toward that root and \(j\) outward, let \(\mathcal T\)
be the subtree on the \(j\) side. Intersect the displayed
divisor with the sum of all components in \(\mathcal T\).
Since the reduced whole special fibre is principal, all its
internal edges cancel, as in the boundary argument. Thus
\[
   \sum_{k\in\mathcal T}\deg \varphi_k^*\mathcal O(1)
          =9\mathbf 1_{\overline O\in\mathcal T}+a_i-a_j .    \tag{2}
\]
The left side is between \(0\) and \(9-3r\), since
\(E_D\notin\mathcal T\) alone carries hyperplane degree \(3r\).
In particular, along an outward path every **decreasing**
edge has \(a_i-a_j\le9-3r\); an increasing edge cannot
shorten the number of edges needed for a fixed net drop.

Every affine zero-\(a\) tail attaches to the connected
positive subtree through a first component \(E_B\) with
\(a_B=0\). This first zero component is nonconstant: its
parent node maps to the boundary and it does not map into
the boundary. Hence there are at most \(9-3r\) such first
components in the whole source. Every actual integral point
specializes to one of these subtrees, since its image is
affine. The path from \(E_D\) to its \(E_B\) has length
\[
     \ell_B\ \ge\ \frac{a_{E_D}}{9-3r}
              =\frac{eA}{r(9-3r)}
              =\frac{eA}{6}\qquad (r=1,2).                 \tag{3}
\]
The stronger denominator \(9-3r\), rather than the total
\(9\), arises from retaining the entire outward subtree
and not charging the elliptic degree a second time.

## 3. Stabilization turns the tree depth into an actual disc

Stabilizing the one-pointed source gives the smooth
elliptic model over the extended DVR. The proper birational
morphism of regular surfaces factors into blowups of
closed points in the special fibre. In this factorization
every center is smooth on the reduced fibre: blowing
up a node, or a point of a component with multiplicity
at least two, creates a component of multiplicity at
least two, whose strict transform would persist to the
final regular model, contrary to its reduced fibre.

Thus the consecutive components on an outward branch
are obtained by successive blowups at smooth residue
points. In an integral parameter \(u\) on the smooth
model near the first attachment, each such blowup
fixes one further uniformizer digit of every section
in that branch. More explicitly, after choosing a lift
of the successive geometric centers, the affine chart
of a depth-\(\ell\) component away from its parent
node has \(u=u_*+\pi^\ell U\), with \(U\) integral;
the parent node is at \(U=\infty\). Any subsequent
blowups outward preserve this closed disc.
This identifies the whole subtree starting from
\(E_B\) with a disc of depth \(\ell_B/e\) on the
generic smooth model. An actual integral point is
in that disc. All its geometric analytic points
map to the affine integral part: the outer subtree
contains no positive-\(a\) component, no marked
pole and no parent boundary node in the finite
\(U\)-chart. A node between two zero components
is also affine, since the pullback section has
no divisor through that node.

On an elliptic curve of good reduction the group-law
difference of two points in one such disc lies in the
formal group with the same lower depth in a minimal
parameter (translation is smooth with unit linear term).
This proves the claimed \(A/6\) bound.

There is also a local jet formulation: around an actual
point in this closed disc the three physical coordinate
functions have integral coefficients after rescaling the
parameter by \(\pi^\ell\). Indeed they are bounded by
one on the entire closed geometric disc and have no
pole there; the nonarchimedean Gauss norm applies.
Changing to invariant-time jets of a fixed order adds
only the fixed small factorial denominators, hence no
loss for primes exceeding that order. This says there
is a **single true local scale** controlling both
projection width in a smooth parameter and physical
jet denominators at such a place. It does not give
the necessary global archimedean comparison.

For a polynomial-height fixed chart, the choices among
these local discs over all score-unit leading-drop
primes have subpower cardinality: there are at most six
choices per prime, and those primes divide the one
primitive leading coefficient. The result does not
identify profiles of two arbitrary endpoints or bound
jet height at all other places. In particular it does
not yet pay the freely varying native good-prime sum.

## 4. Two different tails have a coupled mismatch gain

Let \(c=A/6\). For two distinct first-zero tails, denote their
depths by \(d_1,d_2\), and the depth of their last common ancestor
by \(w\), with depth measured in the original \(p\)-valuation
(\(E_D\) has depth zero). Their analytic discs split at different
smooth residue points of that common ancestor. Thus for two
actual points in these distinct discs, \(w\) is their separation
depth in a smooth parameter on the common base disc, with zero
depth if their stabilized residues differ.

Write \(a_*\) for the boundary coefficient at this ancestor, and
\(D_i\) for the sum of true hyperplane degrees in its \(i\)-th
outward branch toward the two discs. These branches are disjoint
and \(D_1+D_2\le9-3r\). Each \(D_i>0\) because it contains a
first-zero nonconstant component. By (2) before and after the
split,
\[
 a_*/e\ \ge\ A/r-(9-3r)w,\qquad
 d_i-w\ \ge\ \frac{a_*/e}{D_i}.
\]
Hence if \(w<c\), the inequality
\(1/D_1+1/D_2\ge4/(9-3r)\) gives
\[
                       d_1+d_2\ge4c-2w .
\]
Each \(d_i\ge c\) regardless of the split, so in all cases the
sum of the two radius shrinkages beyond the baseline is at
least \(2(c-w)_+\). If the two points are in the same first-zero
disc, their separation already has depth at least \(c\).
Thus the moduli profiles at these bad primes have the same
two-endpoint mismatch structure as in the
[polynomial spacing argument](adelic-two-endpoint-polynomial-spacing.md),
but measured in the actual formal elliptic metric. This
is not yet a global product formula for that metric.

[Exact subtree budget checks](../experiments/fermat_leading_drop_depth_checks.py).
