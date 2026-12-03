# The same true CRT octuples have a weighted four-boundary core and closed perpendicular theta continuations

**Proved, fixed genuine \(p,q\) and the same frozen array.** At fixed power excess, one may retain a constant fraction of the original marked rectangle weight such that each genuine rectangle can switch either unpointed row or column while preserving either original opposite-side physical edge and its exact increment. After a power-smaller deletion, each original corner also lies on a rooted, physically private two-axis theta whose edges are genuine rectangles in that same final core. This is a supplier, not the final scalar eighth upper.

Use the [one-real-pair CRT array](support-native-crt-single-pair-matrix.md) at the actual two distinct native primes \(p,q\). Occupied cell \((i,j)\) contains one unordered distinct physical root pair \(U_{ij}\), with exact binary score \(s_{ij}\), reducing to row \(i\bmod p\) and column \(j\bmod q\). All rows and columns are genuine **root matchings**. At fixed \(p,q\), let \(\mathscr R\) be any subinventory of the original live ordered zero-integer-curl rectangles. In particular the eight roots of every individual rectangle are distinct. To avoid irrelevant roles count each geometric rectangle once and use its original nonnegative weight \(\omega(e)\). Equivalently, aggregate its original atom weights by their sum; any bounded multiplicity from fixed physical orientations has only bounded effect.

Write \(W=\sum_{e\in\mathscr R}\omega(e)\) and \(\Omega=\max_e\omega(e)\). The weighted result below does **not** change any \(\omega(e)\). It applies on any dyadic block of the original weights where the corresponding lower \(W/\Omega\) is known; there is no inference from a mere unweighted excess to an unrelated reciprocal-row weighting. In the positive CRT supplier, take the original counting weights \(\omega(e)=1\).

## 1. Pointed bins and their total number

A vertical pointed bin is
\[
 (i,i',h;j),\qquad h=s_{ij}-s_{i'j},
\]
with the ordered row convention fixed and with an actual pointed column \(j\) occupied on both rows. Its rectangles keep the entire pointed vertical edge \(U_{ij},U_{i'j}\) and have their other column on the same exact signed level \(h\). Define the horizontal pointed bins \((j,j',D;i)\) analogously. The two native marks survive literally:
\[
 q\mid h,\quad p\nmid h,\qquad p\mid D,\quad q\nmid D .
\]
Indeed the rows differ and the columns differ; this also ensures the two exact increments are nonzero. No second digit, independent character, or new divisor is inferred.

Each rectangle has four incidences, one bin for each side to be kept. If \(d_j\) is the occupied degree of column \(j\), then
\[
 B_{\rm vert}\le \sum_j d_j(d_j-1)\le (n/2)E,
\]
where \(E\le\binom n2\) is the number of occupied cells (a fixed physical pair determines its CRT cell), and \(d_j\le n/2\) by the actual matching. The same bound holds horizontally. Write \(B_*=B_{\rm vert}+B_{\rm horiz}\ll n^3\), with fixed orientation constants allowed. This counts **pointed** bins, not all combinations of bin parameters.

Set \(T=W/(4B_*)\) when \(W>0\). Repeatedly choose any nonempty bin whose current total rectangle weight is \(<T\) and delete its incident rectangles. The total weight removed in these operations is \(<TB_*\le W/4\), since once treated a bin stays empty. Thus the remaining positive edges retain at least \(3W/4\), every one of their four pointed bins has current mass at least \(T\), and each such bin has at least \(T/\Omega\) distinct geometric options. When \(W/\Omega\ge n^{3+\delta-o(1)}\), this is \(n^{\delta-o(1)}\). In the unweighted CRT bank the same statement holds at each typical fixed pair with \(Z\ge n^{3+\delta-o(1)}\); smaller banks can also be pruned with an absolute common threshold if a global rather than pointwise lower is used.

The next extension proof and the theta deletion can be interleaved with this peeling. The bound \(W/4\) on pointed-bin loss is unchanged, since no operation adds back an edge.

## 2. Each unpointed move, with all local exclusions charged

From a live rectangle on \((i,i';j,j')\), keep the pointed column \(j\) and choose a new column \(k\) in its vertical pointed bin. The new two cells are \(U_{ik},U_{i'k}\), both **literal whole pairs** in the same two original rows. The older kept pair cells remain where they were; the original plane primes \(p,q\) and the original exact \(h\) are unchanged; the exact horizontal increment normally changes and is read from the new rectangle, not inherited from the old one. The horizontal move is exactly symmetric, retaining original exact \(D\) and reading a possibly new \(h\).

For each given old actual root, at most one candidate column in row \(i\) and at most one in row \(i'\) can place that root in the two new cells. Thus any finite set of \(L\) forbidden roots removes at most \(2L\) geometric candidates from the entire bin. This counts the free arm **and** the opposite corner, not just one of the two. For a forbidden new column tag there is at most one geometric candidate. The old unpointed column itself is explicitly forbidden if a new move is intended. Already-kept two cells are exempt from the old-root prohibition: they are supposed to persist; a new rectangle already has no root alias with either kept cell. The same argument with rows and columns reversed holds for a horizontal switch. If comparing weights, deleting these candidates costs at most their number times \(\Omega\), and does not reweight the remaining alternatives.

Consequently from any edge one can iterate a prescribed bounded-depth sequence of either pointed row or column moves, preserving a specified original common corner if desired. At every step the new pair cells can be made disjoint from all physically used pairs not deliberately kept, and all newly chosen row/column tags can avoid a prescribed bounded list. The required old-root list is bounded in terms of the depth, so retains \(T-O(\Omega)\) local mass when \(T/\Omega\) grows. This is a statement about the **original one-edge weights** at each branch. If one deliberately assigns a sequence the product of its original-edge weights, successive branch sums multiply their own lower bounds; this is not a derivation that the existing two-port word weights have that product form.

## 3. Rooted opposite-corner graph, exact scores, and legal colors

Fix one actual occupied anchor \(U_{i_0j_0}\), score \(s_0\). Its link graph is bipartite on other rows \(i\) and other columns \(j\):
\[
 (i,j)\text{ is an edge }\iff
 \{(i_0,j_0),(i,j_0),(i_0,j),(i,j)\}\text{ is a retained original rectangle}.
\]
Put \(a_i=s_{ij_0}-s_0\) and \(b_j=s_{i_0j}-s_0\). An edge has opposite pair \(U_{ij}\) with **exact** score
\[
 s_{ij}=s_0+a_i+b_j,\qquad a_i\in q\mathbf Z,\quad b_j\in p\mathbf Z.
\tag{1}
\]
The row arms are the actual pairs \(U_{ij_0}\), the column arms \(U_{i_0j}\). The degree of a link vertex is exactly one pointed-bin degree for this anchor, also in inherited weight units. In particular the final pointed core gives both directions locally on the identical graph, not in two independently selected banks. Distinct row arms have distinct \(a_i\bmod p\); distinct column arms have distinct \(b_j\bmod q\).

Useful local color tests are now explicit. At any fixed row vertex, the new column label and \(b_j\bmod q\) are injective; the literal horizontal increment from a fixed pointed column is also injective (its \(q\)-residue already separates). Symmetrically, \(a_i\bmod p\) separates alternatives at a fixed column. Any fixed nonconstant affine transform of an injective tag over its working field remains injective there. A bounded list of characteristic-zero edge colors \(\alpha a_i+\beta b_j+\gamma\) with \(\alpha\beta\ne0\) has at most one incident occurrence of each specified color for each function. A fixed-degree polynomial in these two offsets works with bounded cost provided its restriction in **each live row and column** is nonconstant. A tag based on one actual root slot has bounded local multiplicity from the original root matching (over a residue field this uses the original appropriate root-injective pool, if available). Do not apply this to arbitrary paired-root potentials, a polynomial constant on a row, a color using the increment which the move keeps fixed, or a single prime reduction that erases the varying coordinate. In particular reducing the edge affine form modulo \(p\) erases \(b_j\), and reducing modulo \(q\) erases \(a_i\). Existence of these colors does not establish independence of the original characters/holonomies.

## 4. Closed private thetas in the same final weighted core

Let \(k,t\ge2\) be fixed. At a fixed anchor, every link edge has six non-anchor physical roots in its two arms and opposite cell, all distinct. Independently give non-anchor roots three roles \(L,R,T\), and retain an edge only when its left arm, right arm, and opposite roots lie in their own roles. Each original edge is retained with probability \(3^{-6}\). In a retained graph different left-arm pairs are root-disjoint by the fixed column matching, different right-arm pairs by the fixed row matching, and different types are disjoint by the roles. It remains only to require distinct opposite-cell roots across theta edges. For any fixed edge and **any** specified link vertex, at most two incident edges can share either of its two opposite-cell roots: rows and columns are matchings. The symmetric edge relation therefore has \(s=2\) at every vertex. [Janzer, Theorem 3.7](https://arxiv.org/pdf/2006.01062#page=11) gives a theta of \(t\) internally disjoint length-\(k\) paths when there are more than \(O_{k,t}(n^{1+1/k})\) such edges, with no conflicting edge pair. A bounded list of the legal affine colors from §3 can be added to this symmetric conflict relation, enlarging \(s\) only by a bounded amount. If using vertex color avoidance too, impose only color relations with bounded local multiplicity as above. This produces a genuine same-\(p,q\) closed array witness: no other prime pair or reconstructed physical cell is used.

One can demand these thetas through **each** retained rectangle at **each** of its four original corners, still within the final pointed core. Interleave two operations until both stop:
1. the small-bin peeling of §1;
2. if a rectangle has no required rooted private theta through one of its four corners in the current inventory, delete it and charge it to one such corner.

For any fixed anchor, the edges charged to that anchor by operation 2 contain no root-private theta in any three-role realization, *even when considered after all deletions*. Otherwise the earliest deleted edge of such a theta had the other edges of that theta still present, contradicting its deletion rule at this anchor. Since some role realization retains \(3^{-6}\) of the charged edges and the quoted extremal bound applies there, at most \(O_{k,t}(n^{1+1/k})\) edges were charged to each anchor. There are at most \(\binom n2\) occupied anchor cells. In original weight units operation 2 therefore costs at most
\[
 O_{k,t}(\Omega n^{3+1/k}).
\]
This is power-smaller than \(W\) if \(W/\Omega\ge n^{3+\delta-o(1)}\) and \(1/k<\delta\). Pointed-bin peeling still costs at most \(W/4\) even when interleaved. The claimed simultaneous core follows. Arms shared by theta paths at the same endpoint are intentionally the same actual arm; all other cells of the theta are mutually root-disjoint in the stated roles.

## 5. The exact closing score, and a discriminating successor

Choose odd \(k\ge3\) in the preceding assertion, so theta endpoints are an actual row \(i_*\) and an actual column \(j_*\). Along any branch let \(T_\ell\) be the **actual cubic pair score of its opposite cell**. Equation (1) gives
\[
 \sum_{\ell=1}^k(-1)^{\ell-1}T_\ell
     =s_0+a_{i_*}+b_{j_*},
\tag{2}
\]
by literal cancellation of internal row/column offsets. The right side is the *integer score predicted for the closing endpoint cell* and is the same on every fully private physical branch. Endpoint orientation is immaterial for odd \(k\). For even \(k\) the same alternating identity yields the difference of the endpoint offsets on their common side; distinct side residues make that difference nonzero.

The odd endpoint pair \((i_*,j_*)\) need not itself be an edge, and its predicted score (2) need not be the score of the selected actual pair in that CRT cell. No \(3\times3\) filling or affine rank assertion has been assumed. A deterministic demand that a single isolated fan force completion is not valid by graph closure alone: the endpoint cell is used by none of the length-\(k\ge3\) branches and may be omitted without changing their equations or root labels. The discriminating successor is therefore a **quantitative physical closing test**: retain the same native \(p,q\), anchor, original edge weights and nonzero exact orthogonal increments, and bound the mass of root-private theta continuations for which the repeated predicted score is missing or off-score in the original singleton array; alternatively show that many predicted closures produce a genuinely additional exact direction equation at the already frozen shore. Merely asserting mod-\(pq\) equality of the prediction and the cell coordinate is tautological and pays no exponent.

The [exact same-native regression](../experiments/true_pointed_two_axis_theta_missing_closure.py) goes beyond omitting an existing cell. It uses pure cubes, (p=251,q=257), 26 actual roots with both signed raw and signed cube injectivity at both primes, one fixed anchor, and six genuine zero-curl rectangles forming two root-private length-three paths. Both paths give the exact closing score (1,803,879,441), which is **not represented by any pair of these actual roots**, even permitting a repeated root. Thus an individual real arithmetic fan does not force the closing cell to be available at all. This is a bounded fixture, not an asymptotic obstruction to the quantitative same-weight test.

## 6. A genuine signed B04 theta on exactly these physical edges

For this refinement use the actual original root and cubic-score injective signed mask at the chosen native prime \(q\). Work in the fixed normalized odd polynomial \(P(X)=X^3+\kappa X\), retaining the original slots and weights. Fix once for each anchored link one anchor root \(a\). Choose one role \(x_i\) on each physical row arm, one role \(y_j\) on each physical column arm, and, when admissible, one root \(z_{ij}\) in its actual opposite pair. For one true edge put
\[
 c=(x_i,z_{ij}),\qquad d=(-y_j,-a),\qquad
 t_e=P(x_i)+P(y_j)-P(a)-P(z_{ij}),\qquad
 H_e=x_i+y_j-a-z_{ij}.
\]
This gives the actual B04 graph edge \(x_i\longleftrightarrow -y_j\) with common companion \(-a\) and physically private second companion \(z_{ij}\). In the notation \(j_c=x_i-z_{ij}\), \(r_d=a-y_j\), this is \(t_e=G(c)-G(d)\), \(H_e=j_c-r_d\). The crossed complementary four-root term from the original genuine rectangle has **exact** score \(-t_e\), by zero integer curl, not merely a residue equality.

The signed role refinement costs a fixed factor before the extremal argument. For a fixed edge and fixed \(x_i,y_j\), each of \(t_e,H_e\) can vanish modulo \(q\) for at most one of the two possible actual \(z_{ij}\), by the signed raw/cube injectivity. If all four arm role pairs had no usable \(z_{ij}\), each of their values \(x_i+y_j-a\) would belong to the at most two distinct opposite root residues, because a separate \(H_e=0\) witness would be required for each arm-role pair. But the sum of two distinct-residue two-element sets in this odd prime field has at least three elements. This is impossible. Thus random choices of one role on each arm preserve every original edge with probability at least \(1/4\) before deterministic selection of an admissible opposite slot. Both \(j_c\) and \(r_d\) are also units by the same root mask. This refinement is independent of the three root-role separation above. Consequently the same earliest-deletion proof, with a different absolute constant, yields a theta on these admissible B04 edges through every relevant corner in the final weighted core. The graph equalities are unchanged, because the selected physical arm root at a vertex is fixed across its edges. No return voltage is asserted to vanish.

The actual voltage of one such oriented graph edge is
\[
 \zeta_e=t_e\frac{a-y_j}{H_e}.
\]
Along an odd branch from a row vertex to a column vertex, the true B04 voltage is \(\sum_\ell (-1)^{\ell-1}\zeta_{e_\ell}\) and the path endpoints are exactly the two selected arm roots \(x_{i_*},-y_{j_*}\). The anchor companion is physical and common, not an extra root-private slot. These B04 expressions use signed arms; an outside estimate requiring a one-sign input cannot inherit this auxiliary chart without respecting that sign convention. The general refinement has only one prescribed native prime \(q\); simultaneous p/q phase units and nonzero B09 quotient factors are not supplied by its proof. In the finite missing-endpoint fixture, all six edges happen to be live even at both native primes and have B09 quotient units. The two branch voltage residues are \((69,11)\) and \((36,187)\) under \((p,q)\), respectively, which also shows that equal exact closing-score prediction in (2) does not force equal return voltage, even on this signed graph.

A sharpened quantified arithmetic test is to compare the two actual B04 returns after freezing one anchor root and the original weights, while charging all variable opposite physical companions. The exact score formula (2) alone cannot be substituted for this return condition.

No proof of the unrestricted eighth moment is claimed.
