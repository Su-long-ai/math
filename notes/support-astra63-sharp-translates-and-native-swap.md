# Sharp translate incidence, and the original swap at native excess above one third

**Proved tool; main eighth-moment problem still open.** The translate-only
case of bounded-degree curves admits an incidence bound with the same
characteristic term as the line theorem. It gives power cancellation
for the **full** two-root swap difference on the same old native
prime when the excess exponent is \(\delta>1/3\), for a common nonzero
frequency within each genuine cell. No positive nonzero test or
source-only small menu follows.

## 1. An extension of the multiplicity argument to translates

Let \(C\) be an absolutely irreducible nonlinear affine plane curve
of degree \(D\) over a field \(k\) of characteristic \(p>D\), or of
characteristic zero (write \(p=\infty\)). For a set of \(m\) points
and \(N\) distinct translates of \(C\), one has
\[
                I\ll_D (mN)^{2/3}+m+N+mN/p.                     \tag{1}
\]
This uses the construction of [Lewko, *A Szemerédi–Trotter theorem
in arbitrary fields*, §§3–4](https://arxiv.org/html/2609.27023v2);
only the translation family, not all bounded-degree curves, is
asserted here.

We may enlarge \(k\) to its algebraic closure. There is no nonzero
translation preserving \(C\): invariance would imply that for every
point of \(C\), its line parallel to the translation vector meets \(C\)
in at least \(p>D\) points (or infinitely many in characteristic zero).
It would be a line component. Hence two distinct translates meet in
at most \(D^2\) points, and any prescribed two different points lie
on at most \(D^2\) translates, by applying the same fact to the
two possible translated-back points on \(C\).

Write the affine coordinates of \(C\) as \(u,v\), its equation as
\(G(u,v)=0\), and let \(X\) be its normalized smooth projective curve.
The projection \(u:X\to\mathbb P^1\) is separable of degree
\(\le D\) (the curve is nonlinear and \(D<p\)). Affine singularities,
exceptional preimages of the boundary and the ramification of \(u\)
give a set of size \(O_D(1)\) on \(X\). Here the usual genus bound
\((D-1)(D-2)/2\) and tame Riemann–Hurwitz give uniform bounds.
The rational derivation \(D_u=d/du\) is defined off a fixed
divisor, and on a regular affine chart is
\(\partial_u-(G_u/G_v)\partial_v\).

Choose \(1\le d\le c_D p\) with \(c_D>0\) sufficiently small.
Use a nonzero polynomial \(S(x,y,a)\) with \(x,y\)-degree
\(\le d\) and \(a\)-degree \(\le e=O_D(N/d)\) such that
\[
                  S(x,y,a_0)|_{\,C+(a_0,b_0)}=0
                                      \text{ identically}
\]
for all the input translates \((a_0,b_0)\).
The polynomial identity on one curve costs only \(O_D(d+1)\)
linear constraints: modulo \(G(x-a_0,y-b_0)\), polynomials
of degree \(\le d\) have dimension
\(\binom{d+2}{2}-\binom{d-D+2}{2}\), with the second term
zero if \(d<D\). There are \((e+1)\binom{d+2}{2}\) unknowns.
For \(d\ge1\) the stated choice is sufficient. Make \(S\) squarefree
by discarding repeated factors; specialization still vanishes
identically on each irreducible input translate, including when
a factor specializes to zero.

### Local coefficients and an identical order of vanishing on every branch

Fix an input point \(q=(q_1,q_2)\), and write \(r(q)\) for its
number of incident translates. At a varying regular point
\(P=(u_0,v_0)\in X\), consider the series
\[
 S\big(q_1+s,\ q_2+v(u_0+s)-v_0,\ q_1-u_0\big).
\]
The local branch \(v(u_0+s)\) is based at \(P\). For each
\(0\le j<p\) the coefficient of \(s^j\) is a rational
function of \(P\) with pole divisor of degree \(O_D(e+j+1)\).
Indeed the \(j\)-th Taylor coefficient of \(v\) is
\(D_u^j v/j!\); at all poles or poles of the derivation its
pole order grows at most linearly in \(j\). All new poles lie
in a fixed \(O_D(1)\) divisor. Each factor of the increment
\(v(u_0+s)-v_0\) consumes at least one power of \(s\), so
within the coefficient of \(s^j\) the resulting pole orders
sum to \(O_D(j)\), not \(O_D(dj)\). The last argument in \(S\)
adds at most \(e(u)_\infty\). A sum of such terms has the
same fixed support of poles and no greater order at each.

Each input translate through \(q\) contributes the distinct
point \(P=q-(a_0,b_0)\) of \(C\) where every such coefficient
vanishes, except \(O_D(1)\) discarded bad points.
Consequently the coefficient of \(s^j\) vanishes identically
on \(X\) whenever \(r(q)>C_D(e+j+1)\) for a fixed \(C_D\).

Set \(K=k(a)\) with \(a\) transcendental and extend to
\(\overline K\). For every \(q\) choose a point \(P_q\) of
\(X\) with \(u(P_q)=q_1-a\), and set \(w_q=q_2-v(P_q)\).
This is an unramified affine point, since its \(u\)-coordinate
is not a constant exceptional value. Pull back to the surface
\(X_{\overline K}\times\mathbb P^1_w\) by putting
\[
                        T=S(a+u,v+w,a).
\]
The fibre \(w=w_q\) is a lift of the auxiliary translate
\(C+(a,w_q)\) through \(q\). The \(w_q\)'s are geometrically
distinct for distinct \(q\), regardless of branch choices:
a common \(w\) would put \(P_q\) in the intersection with a
fixed nonzero translate of \(C\), whose points are constant
over \(k\), contrary to \(u(P_q)=q_1-a\).
The same argument says that this auxiliary translate contains
no other original point \(q'\).

Let \(E\) consist of points where \(T|_{w=w_q}\) vanishes
identically. Otherwise this restriction has pole degree
\(O_D(d)<p\) on \(X\), and its zero multiplicity \(\mu(q)\)
at \(P_q\) satisfies
\[
                        r(q)\le C_D(e+\mu(q)+1).                 \tag{2}
\]
Indeed the first nonzero Taylor coefficient has index
\(\mu(q)<p\), so it cannot vanish identically in the preceding
argument. No Taylor formula modulo \(p\) at order \(\ge p\)
has been used.

### Total excess multiplicity on the product surface

The effective zero divisors of \(T\) and \(D_uT\) (when
the latter is nonzero) have numerical bidegrees \(O_D(d+1)\)
in both directions. This follows from the pole bounds:
in the \(X\) direction the fixed poles of \(u,v\) contribute
\(O_D(d)\) and differentiating adds a fixed divisor; in the
\(w\) direction the degree is \(\le d\).
On \(X\times\mathbb P^1\), a divisor of bidegree \((A,B)\)
has \(A\) intersections with a generic fibre \(w=w_0\)
and \(B\) intersections with a generic fibre \(P=P_0\);
two such divisor classes have intersection number
\(A B'+B A'\). This is the projective-bundle formula in
dimension two (the two fibre classes have self-intersection
zero and mutual intersection one, and the pullbacks from
\(X\) contribute only their degrees).

There are no common components through the selected
\((P_q,w_q)\) for \(q\notin E\). To see this, pullback to
\(X\times\mathbb A^1\) is étale over the regular \(u\) locus
and preserves the reduced divisor of \(S\) there. Reducedness
over \(\overline K\) follows from squarefreeness over \(K\)
and \(\deg_{x,y}S<p\): an irreducible factor has a nonzero
partial derivative of smaller degree, and coprimality with
that derivative persists on base change. If a component
of the reduced divisor dominates \(\mathbb P^1_w\), its
projection to \(w\) has degree at most the first bidegree
\(O_D(d)<p\). It is therefore generically separable. At a
generic regular point of this component \(D_u\) is a nonzero
vector with \(dw(D_u)=0\), so cannot be tangent to it.
Thus \(D_uT\) is nonzero on the component. Components in the
excluded ramification/pole locus do not contain the selected
points, and an entire component \(w=w_q\) would mean \(q\in E\).
This also deals with \(D_uT\equiv0\): away from exceptional
fixed vertical divisors the only zero components in that case
are entire horizontal fibres, so \(\mu(q)=0\) for \(q\notin E\).

Discard common components elsewhere, which can only decrease
the intersection bidegrees. At \((P_q,w_q)\) the intersection
multiplicity of the two residual divisors is at least
\((\mu(q)-1)_+\): quotienting their local defining equations
further by \(w-w_q\) leaves two series in a uniformizer on
the fibre with orders \(\mu(q)\) and at least \(\mu(q)-1\).
The length of this further quotient is a lower bound on the
original local intersection length. We obtain
\[
                       \sum_{q\notin E}(\mu(q)-1)_+
                                            \ll_D d^2 .
\]

### Identically zero restrictions

For \(q\in E\), the irreducible geometric translate
\(C+(a,w_q)\) is a component of the plane polynomial \(S\)
over \(\overline K\). Its irreducible \(K[x,y]\)-factor differs
for different \(q\)'s: all conjugate translates containing one
original \(q\) also contain that same \(q\), and none contains
a different original point. Equivalently apply this argument
over a finite separable splitting extension for \(u(P_q)=q_1-a\).
Its factor, made primitive over \(k[a]\), has positive degree
in \(a\); a factor independent of \(a\) would be a constant
curve, equal to \(C+(a,w_q)\). Taking two independent copies
of the variable \(a\) in a common algebraic closure would
then give a nonzero translation stabilizing \(C\).
Hence \(|E|\le\deg_a S=e\).

As any two original points lie on at most \(D^2\)
translates, counting pairs on each input curve gives
\(I(E)\le N+D^2\binom{|E|}{2}\ll_D N+e|E|\).
Combine with (2) and the total multiplicity bound to obtain
\(I\ll_D m(e+1)+d^2+N\). Taking \(d\) of size
\((mN)^{1/3}\), capped at \(c_D p\), proves (1). Bounded
characteristic depending only on \(D\) can use the trivial
\(I\le mN\) in the \(mN/p\) term with a larger uniform constant.

## 2. Moments and bilinear cancellation for two plane curves

For \(B\subset C(\mathbb F_p)\) with \(b=|B|\), let
\(r_j=1_B^{*j}\) in the additive plane and \(J_j=\|r_j\|_2^2\).
All two-sum fibres have size \(O_D(1)\) except possibly
one reflection centre \(c\) with \(C=c-C\); two such centres
would give a nonzero translation stabilizer. Its fibre is
at most \(b\), so \(J_2\ll_D b^2\).
Fixing all but two entries yields \(\|r_j\|_\infty
\ll_D b^{j-2}\) for \(j\ge3\): the one exceptional two-sum
allows at most \(b\,\|r_{j-2}\|_\infty\le b^{j-2}\).

The weighted form of (1) follows by layer cake exactly
as [Lewko equation (18)](https://arxiv.org/html/2609.27023v2#S6.SS3).
Apply it to points with weights \(r_j(u)\) and translates
\(C+v\) with weights \(r_{j-1}(v)\) in
\(J_j=\sum_{u,v}r_j(u)r_{j-1}(v)1_B(u-v)\).
When \(j=3\), remove the one exceptional translate with
\(r_2(v)\le b\), contributing at most
\(b^2\|r_3\|_\infty\ll_D b^3\).
The same recurrence as in Lewko's Lemma 6 gives
\[
                  J_j\ll_{D,j} b^{2j-3+2^{2-j}}+b^{2j-1}/p.
\]
Indeed the mixed main term is
\(b^{(2j-1)/3}(J_jJ_{j-1})^{1/3}\); after absorption
it is \(b^{j-1/2}J_{j-1}^{1/2}\), and the term propagated
from \(1/p\) is bounded by
\(\tfrac12(b^{2j-3}+b^{2j-1}/p)\).

By the two applications of Jensen and plane Plancherel in
[Lewko equation (20)](https://arxiv.org/html/2609.27023v2#S6.SS3),
two sources on such curves, with point cap \(p^{-\rho}\)
for any fixed \(\rho>1/3\), have a power-small bilinear
Fourier pairing for any fixed invertible linear matrix.
For details, flatten each capped distribution as a convex
combination of uniform sets of size \(b=\lfloor p^\tau\rfloor\)
for any \(1/3<\tau<\min(\rho,1/2)\); bounded complex weights
can be removed by absolute convolution norms. Choose fixed
\(j\) with \(\tau(3-2^{2-j})>1\), so the \(j^2\)-th
power is \(\ll p\,b^{-(3-2^{2-j})}\).
Degenerate scalings or source-dependent matrices are not
part of this assertion.

## 3. The full original single-block swap at the old prime

In a genuine old cell of the pure or nonpure normalized
scalar cubic \(g(x)=x^3+\kappa x\), write \(t\) for the
common marked binary score modulo \(p\). On a marked
positive block \((x,x')\) put \(u=x+x'\), \(r=x-x'\).
The genuine target block similarly gives \(v=y+y'\),
\(s=y-y'\). These points obey
\[
                    u^3+3ur^2+4\kappa u=4t .
\]
Assume this binary curve is smooth and remove \(r=0,s=0\bmod p\)
as in the earlier native geometry gates. The map
\((u,r)\mapsto (ur,r)\) is birational off \(r=0\);
its closure is absolutely irreducible of degree at most five,
with an equation \(A^3+3A B^4+4\kappa A B^2-4tB^3=0\).
It is nonlinear, since the original smooth plane cubic has
genus one. The target feature \((s,-sv)\) is a fixed linear
change of the same curve. The full physical swap phase is
\[
                       3(ur,r)\cdot(s,-sv),
\]
not one scalar-coefficient term. Both feature atoms in a real
cell of \(m_i\) owners have mass at most \(L B_0^2/m_i\)
under the raw residue-lift cap \(B_0\): a feature fixes
the two ordered raw residues, their possible true lifts cost
\(B_0^2\), and the exact complementary noncentral binary score
has at most \(L\) representations.

For \(T\ge n^{5+\delta}\) at \(p\asymp n\) with \(\delta>1/3\),
discard cells of size \(m_i<n^{\delta-\varepsilon}\).
They cost at most \(n^{4+\delta-\varepsilon}\), since there
are \(n^4\) real owners. With a subpower raw lift cap, or a
sufficiently small fixed power cap and a corresponding margin
in \(\delta\), the retained atom cap is \(p^{-\rho}\) for
some \(\rho>1/3\).
Apply §2 separately in every cell with the original bounded
separable phases and any fixed nonzero frequency common
within that cell. This preserves the same native comparison
and the same real displacement. It is a power-small signed
test on the **raw-capped proper stock**; promotion to an
original weighted ledger uses its existing absolute cap and
native geometry deletion budget. It is not a result for
arbitrary rescaling after seeing an entire source, for the
simultaneous two-block swap, or for \(\delta\le1/3\).



### Full native ledger without a global cap of raw lifts

An independent audit by adversarial_endpoint supplies the following
upgrade. No cap on individual raw residue fibres, and no deletion of
small cells by size, is required in the final native assertion.
For typical \(p\asymp n\), put
\[
         E_p(A)=\sum_{a\bmod p}|A\cap(a+p\mathbb Z)|^2\le Ln.
\]
This follows by summing divisors of the nonzero true root differences
over the balanced prime bank, adding diagonals, and applying Markov
with a slowly increasing loss. Write \(W_p=\sum_i m_i^2\le LT/p\)
for the full native stock and let \(c_{i,a,b}\) count its individual
owners with a given ordered raw residue pair in the marked head.
The real equal-score condition gives
\[
                  \sum_{i,a,b}c_{i,a,b}^2
                      \le E_p(A)^2\,L n^2\le Ln^4 .
\]
Indeed the head residues agree across two owners, so there
are at most \(E_p(A)^2\) choices for all four true head roots.
Their true head-score difference prescribes the difference
of the two remaining true pair scores. The number of such
tail pairs is at most \(T_4\le Ln^2\) by Cauchy--Schwarz
for two translates of the same actual binary representation
function. This does not assume any distribution of the individual
lift counts.

For \(1/3<\rho<\delta\), remove each side owner whose feature
atom has more than \(m_i p^{-\rho}\) copies, using the same
raw pair count because the feature is injective when \(r\ne0\).
The absolute deleted number of octets is
\(\ll p^\rho\sum c_{i,a,b}^2\le Lp^\rho n^4\). Also the
number of true head pairs with \(r=0\bmod p\) is at most \(E_p(A)\).
If \(d_h\) counts those pairs by their exact head score \(h\),
the bad owner count in cell \((z,t)\) is
\(\sum_{h\equiv t}d_h b_{z-h}\), where \(b\) is the true binary
score distribution of the tail. Its squared sum over all cells
is at most
\(\|d*b\|_2^2\le\|d\|_1^2\|b\|_2^2\le Ln^4\).
The absolute cost when paired with all other owners is thus
at most \(Ln^2\sqrt{W_p}\).
For each of the bounded number of singular binary levels
modulo \(p\), there are at most \(3E_p(A)\) actual head pairs:
the adjacency matrix \(g(a)+g(b)=t\) has row and column degree
at most three, and \(2u_av_b\le u_a^2+v_b^2\) with the same
raw residue counts \(u=v\). The same convolution estimate,
using the corresponding head pairs, gives squared bad stock
at most \(Ln^4\). These are all absolute deletions.

Use the kept measures divided by their original \(m_i\).
They have mass at most one and point cap \(p^{-\rho}\).
They may be completed to probability measures with the same
cap on the smooth feature curves (there are \(\asymp p\)
regular points by Weil, enough since \(\rho<1\)), assigning
zero signed weight to the added mass. Section 2 then bounds
the signed sum on each cell by \(m_i^2p^{-c_\rho}\).
All the deletions above are power-small against \(T/p\).
Thus the fixed cell-frequency cancellation is on the full
true native signed ledger, up to absolute power-small error.
The original real displacement may be arbitrary throughout. This
upgrade remains a cancellation receiver, not a lower bound for
a nonzero frequency.

## 4. Finite checks and the limit of the fixed-frequency theorem

Arbitrary source-adaptive scaling is not covered. Multiplying the
swap phase by \(1/r\) turns it into \(us-sv\); remove \(sv\) by a
target-only weight. Smoothness and bounded projection fibres give a
positive fraction of \(u\) and \(s\) values in some intervals of length
\(H=\lfloor p^\rho\rfloor\) for any fixed \(\rho<1/2\): average over
translates of the intervals, using the curve's \(\asymp p\) points.
Centre the intervals by separate source and target phases; then
the remaining bilinear phase is represented by integers of size
\(O(H^2)=o(p)\), so no cancellation is forced at this entropy.
This is a field-level counterexample for variable scaling, not an
integer example contradicting the scalar eighth-moment conjecture.

The [finite regression](../experiments/check_astra63_curve_translates.py)
checks the actual elliptic feature equations, shifted intersections,
the exact convolution-incidence identity, formal local branches and
the field-only variable-scale obstruction. It is not the asymptotic proof.
