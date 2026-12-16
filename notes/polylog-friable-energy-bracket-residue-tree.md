# A full residue-tree bound for balanced bracket coefficients

16 December 2026 UTC. **A necessary condition, not the global smooth
energy bound.** The [ordered profile](polylog-friable-energy-bracket-profile-path.md)
uses the gaps along a single projective path. Here *all branches* of
a residue tree contribute at the same prime, and there is a stronger
version before passing from a noncrossing matching basis to individual
monomials. The proof uses integral straightening rather than division by
factorials or reduction of characteristic-zero orthogonal projectors.

## 1. Precise assertion

Let \(k=2m\) and let \(P\ne0\) be an integral linear combination of
products of brackets \([ij]=U_iV_j-V_iU_j\) over perfect matchings.
Write \(c_S\) for its ordinary coefficient taking \(U\) on \(S\)
and \(V\) elsewhere (\(|S|=m\)). Let \(1\le D\le m\). Suppose at
the tuple \((1,z_i)\) the polynomial vanishes even after arbitrary
substitutions in **fewer than** \(m-D\) slots. Equivalently the
projective multiplicity is at least \(m-D\). The equivalence follows
by expanding in local coordinates and using multilinearity. This
condition is unchanged by any common projective transformation:
every bracket scales by the determinant and independent nonzero
slot scalings are harmless. For distinct points one may always use
a finite chart. A zero defect at distinct points is impossible for
a nonzero polynomial by the same argument below at a singleton
direction; we do not need that case.

At a prime \(p\) take any such chart with distinct \(p\)-integral
values \(z_i\). For each \(a\ge1\) form the nonempty residue classes
of slots modulo \(p^a\), keeping those of size between \(2\) and
\(k-1\). Call this list \(\mathcal T\); **repetitions at different
levels count separately**. Write \(v=v_p\) and
\(v_0=\min_S v(c_S)\). Then
\[
 \boxed{\displaystyle
 v(c_S)\ge v_0+\frac12\sum_{A\in\mathcal T}
                   \big(|2|S\cap A|-|A||-D\big)_+.}          \tag{1}
\]
For a literal primitive row \(x_i+y_i=h\), the chart \(z_i=x_i/h\)
at \(p\nmid h\) includes both the \(p^a\mid x_i\) and \(p^a\mid y_i\)
branches. It also includes **every other** residue class, even if
neither root vanishes there.

Make the leaves cyclically ordered so each residue subtree is an
interval, for example by depth-first search. Expand in the integral
noncrossing matching basis for this order:
\[
       P=\sum_M d_M B_M,\qquad B_M=\prod_{(i,j)\in M}[ij].
\]
Give each arc either fixed orientation. For a cut \(A\) let
\(s_A(M)\) be the number of arcs with exactly one endpoint in \(A\).
The stronger assertion is
\[
 \boxed{\displaystyle
 v(d_M)\ge v_0+\chi(M),\qquad
 \chi(M)=\tfrac12\sum_{A\in\mathcal T}(s_A(M)-D)_+.}           \tag{2}
\]
A contributing monomial chooses one \(U\) per arc, so
\(|2|S\cap A|-|A||\le s_A(M)\); (1) follows from (2). A different
cyclic order can be used at each prime for (1), **not** for a
single fixed \(d_M\) in (2).

## 2. Elementary integral matching calculus

Noncrossing perfect matchings span by the Plücker relation: resolve
a crossing into its two noncrossing pairings. Each resolution reduces
the crossing count. Indeed, relative to a third chord the number of
crossings with the two old chords does not increase: when that chord
separates two of the four endpoints from the other two, the original
crossing pair necessarily has two crossings with the third chord;
the other separations are immediate. In any linear cut of the cyclic
order orient arcs from left to right. In the lexicographic order
preferring \(U\) at the earliest possible position, the leading word
has \(U\) at the left endpoints and \(V\) at the right endpoints.
Stack matching recovers the arcs from the word. Thus the leading
monomials are distinct with coefficients \(1\); the basis and its
coefficient extraction are integral and remain independent in every
residue characteristic. In particular \(\min_M v(d_M)=v_0\).

Also allow partial noncrossing matchings with an unpaired \(U_i\)
at each free slot and no arc covering a free slot. The same leading
word proof gives independence: stack matching pairs every \(V\)
with its most recent unmatched \(U\), and the leftover \(U\)'s
are precisely the free ends. We only need the following special
straightening operation. Map \(V_i\mapsto V_i+t b_i U_i\), fixing
\(U_i\), and take a coefficient of \(t^s\). Each affected bracket
becomes
\[
             [ij]+t(b_j-b_i)U_iU_j.
\]
In each resulting term \(s\) arcs are removed. While some free
slot is covered, take an innermost arc \((i,j)\) covering a free
slot \(l\) and expand
\[
                    [ij]U_l=[il]U_j+[lj]U_i .
\]
No remaining inner arc covers \(l\), so neither replacement
creates crossings. The sum of the arc lengths strictly decreases.
If an arc was internal to any **linear interval**, its replacement
is still internal. Thus straightening never decreases the number
of internal arcs in any interval, all at once.

For a partial matching \(N\), put
\[
 s_A(N)=|A|-2\#\{\text{arcs contained in }A\}.
\]
On perfect matchings this agrees with the old definition. For a
uniform substitution on a subtree \(B\) (take \(b_i=1_{i\in B}\)),
only arcs crossing \(B\) can be removed. Consequently \(s_A\)
cannot increase for \(A\subseteq B\) or \(A\cap B=\varnothing\),
and can increase by at most \(2s\) for an ancestor \(A\) of \(B\).
A substitution uniform on every top child cannot increase *any*
of the descendant labels. These statements use the linear order
with all rooted subtrees intervals.

## 3. Rerooting and the valuation budget

The residue tree has a vertex for each nonsingleton class, with
unit edges between levels. Drop the common initial trunk, if any,
by translating and scaling; give singleton leaves an external edge
of no relevance to \(\chi\). Each retained edge gives a split of
the leaves. One may root at either endpoint of any edge, orient
the cuts away from this root and use a new integral chart realizing
the rerooted tree. In particular the chosen edge can be made a
top-child cut. The cyclic order still works: both sides of each
split are cyclic intervals, and cutting between top children gives
a suitable linear order. Domain web coefficients change at most
by signs. Domain labels are independent of the chosen side since
the matching is perfect.

Here is a direct chart check. For a root corresponding to a class
of depth \(b\) and representative \(a\), use
\[
              u_i=(z_i-a)/p^b,\qquad z'_i=1/(u_i-\tau)
\]
with \(\tau\) a unit of unused residue. One may simply use an
indeterminate with the Gauss valuation (minimum coefficient
valuation on polynomials, extended to fractions), whose residue
is transcendental. For points in the root class the new pair
valuation is \(v(z_i-z_j)-b\). For two outside it is
\(v(z_i-z_j)+b-t_i-t_j\), where \(t_i=v(z_i-a)<b\),
and for one inside and one outside it is zero. These are exactly
the shared initial lengths from the new root: outside points
walk back toward the old root for \(b-t_i\) edges before branching.
Thus the splits and their unit multiplicities are retained, with
possible singleton ends costing zero. All arguments over the
enlarged field use only integral coefficients and reduction.

In this chart write the point coordinates, now called \(z_i\),
as a top-child constant \(a_g\) plus successive corrections.
Choose a representative point in every subtree including the
singletons. Let \(a_g\) be the representative in root child \(g\)
and for lower children \(B\) put \(\lambda_B\) equal to the
representative there minus the parent's. Then
\[
  z_i=a_{g(i)}+\sum_{B\ni i}\lambda_B,\qquad
  v(\lambda_B)\ge\operatorname{depth}(\operatorname{parent} B).
\]
The \(a_g\)'s have distinct residues. Let \(U_z(t)\) denote the
above substitution with \(b_i=z_i\); additivity factors it as
\[
               U_z(t)=U_a(t)\prod_B U_{1_B}(\lambda_B t).
\]
A degree-\(s\) correction at \(B\) costs at least \(s\) times
the parent depth in valuation. By Section 2 this pays every
possible increase of \(\chi\), since the number of ancestor
edges is the parent depth and the increase per ancestor is at
most \(s\). Use the same formula for \(\chi\) on partial
matchings with the newly rooted labels. The top action \(U_a\)
costs no valuation but can only decrease labels.

## 4. Extract a leading tuple of cut labels

The jet hypothesis says exactly
\[
                          \deg_t U_z(t)P\le D .                \tag{3}
\]
Indeed after putting all \(U_i=1\), which is injective on the
multilinear monomials, we have \(P(1,V+t z)\). Homogeneity of
total \(V\)-degree \(m\) identifies the coefficient of
\(V^I t^{m-|I|}\) with the Taylor coefficient at \(z\).

Divide out content at \(p\) and suppose (2) fails. Minimize
\(v(d_M)-\chi(M)=\rho<0\). Break ties by the smallest \(\chi\),
then the largest sum of edge labels. Fix the resulting **tuple**
of labels \(s^*\), with \(\chi^*=\chi(M)>0\), and reroot at an
endpoint of a contributing edge. Let \(v^*=\rho+\chi^*\),
an integer. Consider any coefficient above \(D\) in (3),
straightened in the partial matching basis, and any target with
labels exactly \(s^*\).

Each contributing term from an input \(M'\) has valuation at
least
\[
            v(d_{M'})+\text{correction cost}
                       \ \ge\ \rho+\chi^*=v^* .
\]
A term using a nonzero correction of positive degree can reach
this value only if \(M'\) also minimizes and has strictly smaller
\(\chi\), which is excluded. A term using no corrections can
reach it only from a minimizer with the same \(\chi\) and labels
componentwise at least \(s^*\); any strict increase contradicts
the last tie break. Hence after extracting this target, dividing
by \(p^{v^*}\) and reducing, only the top action on the chosen
label tuple survives. In the residue field the nonzero input
\[
               C=\sum_{M:\ s(M)=s^*}
                           \overline{p^{-v^*}d_M}\, B_M
\]
has every coefficient above \(D\) of \(U_a(t)C\) zero **at
the exact target labels**. We must still show this is impossible;
a nonzero vector in a larger space by itself would not suffice.

## 5. Why the leading symbols inject in every characteristic

Group the input diagrams by the internal arc patterns in the
top children. In each pattern keep these internal arcs fixed
and replace all remaining (free-to-the-outside) coordinates in
each child \(g\) by one common vector \((U_g,V_g)\). This
records the polynomial of the external arcs, not the value
of the internal brackets on coincident inputs. It is a product
of brackets between children, of degree \(n_g=s_g^*\) in
child \(g\), or a linear combination of these products.

This recording is injective on the given input pattern: among the
external ends in a child, right endpoints of incoming arcs must
precede left endpoints of outgoing arcs. Otherwise the stack
rule forces an internal arc among those external ends. Hence
the number of outgoing arcs at each child determines the entire
external parenthesis word and the matching. These counts are
exactly the \(U_g\) exponents in the leading monomial of the
recorded polynomial, with a unit coefficient. At least one
pattern therefore records a nonzero invariant polynomial \(Q\).

The projected top action on this symbol really is the usual
substitution \(V_g\mapsto V_g+t a_g U_g\). Indeed \(U_a\)
never removes an internal arc, and initially no internal arc
covers an external end. External removals and straightening
preserve each original internal arc: no free end can enter
such an arc since only external endpoints are used. A term
creating a new internal arc has strictly lower top label and
cannot return. In the recording this term is zero since its
new bracket has equal inputs. The other straightening terms
satisfy the ordinary bracket identities on the recorded
variables. At the same top labels the internal pattern is
unchanged, so **all deeper labels** are unchanged as well:
their internal arcs are read off that pattern. Thus Section 4
implies that the center action on \(Q\) has degree at most
\(D\), with no unidentified projection remaining.

Finally let \(m'=\tfrac12\sum_g n_g\). The center action gives
multiplicity at least \(m'-D\) at the distinct points
\((1,\bar a_g)\), by the same Taylor argument as (3) with
multihomogeneous variables. Some \(n_g>D\) by the choice of
root. Send its center to \((0,1)\), keeping all other centers
finite. The extreme restriction \(Q((0,1);(1,V_h)_{h\ne g})\)
has total degree at most \(m'-n_g\) and order at least
\(m'-D\). It vanishes identically. By homogeneity and common
linear covariance the same is true for every value in that
slot (work over an algebraic closure to have infinitely many
directions). Thus \(Q=0\), a contradiction. This proves (2)
and (1) without any restriction on \(p\).

## 6. What remains

The monomial estimate is simultaneous across primes, but can
be zero when individual residue imbalances are at most \(D\).
The stronger crossing count in (2) depends on the planar basis.
A high crossing count for one prime need not correspond to a
high crossing count for another in the same expansion, and
arbitrary changes of basis can mix the coefficients. In
particular no global coefficient-height contradiction or
additive energy upper bound is claimed.

[Finite replay](../experiments/polylog_friable_bracket_residue_tree.py)
diagonalizes the whole jet map modulo prime powers with tracked
column operations. It checks every coefficient in the resulting
modular kernel on small trees, not only a few example vectors.
