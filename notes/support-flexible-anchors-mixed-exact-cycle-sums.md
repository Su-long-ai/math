# Support — flexible true anchor menus and a sharp mixed integer-sum cut for physical CRT cycles

**Exact alternative, not a scalar proof.** On any one of the actual
[singleton CRT arrays](support-crt-anchored-dual-rainbow-carry-cycles.md)
with \(R\gg n^{3+\delta-o(1)}\) retained strict exact rectangles, one can
choose many true double-rainbow root cycles each edge of which has
polynomially many genuine reference columns and, for every such column,
polynomially many genuine anchor rows. If the mixed integer sum of the
chosen reference-arm menus is not injective on reduction modulo \(q\), the
cycle supplies a **nonzero** common integer divisible by \(pq\), on wholly
private physically realized arms. The complementary condition is an
exact mixed-sum rectification on these actual menus, not merely a condition
on separately recovered or translated residues.

## 1. Two lists from the same actual positive rectangles

Fix \(p,q\asymp n\), the actual doubly clean roots and one singleton array.
Every occupied cell \((i,j)\) has one true unordered pair of distinct
roots of literal score \(s_{ij}\). Each row and each column is a matching
of true physical pairs, by the retained score injectivity at its prime.
Count only the original retained strict exact zero-carry rectangles; any
other inherited masks can be kept unchanged.

For a potential true interior pair \(E\) at \((i,j)\), and a reference
column \(j_0\ne j\), let \(\mathcal H(E,j_0)\) be the list of different
anchor rows \(\eta\ne i\) for which the four displayed cells of this
rectangle are present and genuinely retained. Set \(L(E,j_0)=|\mathcal
H(E,j_0)|\). For all choices in that list, the equality is
\[
 s_{ij}-s_{ij_0}=s_{\eta j}-s_{\eta j_0}.                       \tag{1}
\]
Counting four corners per rectangle only changes constants. Hence
\(\sum_{E,j_0}L(E,j_0)\gg n^{3+\delta-o(1)}\). There are \(O(n^3)\)
possible \((E,j_0)\) and each list length is \(O(n)\).
Remove the terms with \(L(E,j_0)<n^{\delta/2}\): their weight is
\(O(n^{3+\delta/2})\). The number of remaining \((E,j_0)\) incidences is
\(\gg n^{2+\delta-o(1)}\). Now remove all \(E\)'s with fewer than
\(n^{\delta/2}\) remaining reference columns, costing \(O(n^{2+\delta/2})\)
incidences. What remains is a family in which every used \(E\) has a true
reference-column menu \(J(E)\), with \(|J(E)|\ge n^{\delta/2}\) and
\(L(E,j_0)\ge n^{\delta/2}\) for every \(j_0\in J(E)\).

Some one reference column belongs to the menus of
\(\gg n^{1+\delta-o(1)}\) different \(E\)'s. Before using this column, first
separate its reference arms from all selected interior pairs by a true
two-role random colouring of the roots. On each edge its common-column
arm and its interior pair are disjoint, since an eligible strict rectangle
exists. Both pairs receive the required separate roles with probability
\(2^{-4}\), so one restriction keeps a constant fraction of the edges.
This restriction concerns only the arm at the chosen reference column;
it does not impose a new filter on the other menu options.
The graph on the actual roots formed by the retained \(E\)'s is simple
(a pair has only one cell). It admits
true simultaneous row/column-rainbow \(2k\)-cycles for a fixed
\(k>1/\delta\), counted edge-disjointly as in §2 of the cited anchored
cycle theorem, using the conflict relation "same row or same column."
No single anchor row is frozen here. The common reference column
guarantees honest cycles in the same graph; the larger \(J(E)\)'s are
retained as actual choices, not taken from a different mask or from a
field model.

## 2. Independent completion, despite reusing the common geometry

Let the true interior edges be \(E_\ell=(i_\ell,j_\ell)\),
\(\ell=1,\ldots,2k\), along one such cycle. The \(2k\) physically different
interior roots are now frozen. The true reference arm for \(j_0\in
J(E_\ell)\) is the cell \((i_\ell,j_0)\); its literal score is denoted
\(a_\ell(j_0)\). Different \(j_0\)'s within this same row have different
score residues mod \(q\), thus different literal values, and all these
pairs in a row are physically disjoint. Delete the \(O_k(1)\) arms
meeting the fixed interior vertices. The specific arms in the common
reference column are fully private (that column is a matching and
its arms have the first frozen role), so preassign the roots of each
of these arms the role of its edge, and discard any *other* option
meeting one of these reserved arms, costing only \(O_k(1)\) options
per row. Colour every nonreserved actual root independently in \(2k\)
roles. For menu \(\ell\) retain also the other pairs whose two roots
both have role \(\ell\). Within each menu these pair events
are independent by its row matching. Chernoff and a union bound over
the fixed \(2k\) roles show there is one colouring retaining
\(\gg_k n^{\delta/2}\) choices in **each** menu. Pairs in different retained
menus are now physically disjoint for all future choices.

For any choice of one or two retained references per edge, freeze
all selected arms, merging an identical selection on the same edge.
The two remaining cells needed for \((E_\ell,j_0)\) are
\((\eta,j_\ell),(\eta,j_0)\) for \(\eta\in\mathcal H(E_\ell,j_0)\).
As \(\eta\) varies these candidates lie in two fixed \(q\)-column
matchings. Any single already reserved root rules out at most two
values of \(\eta\), even when its residues were not themselves in these
two matchings. These two pairs are already disjoint from each other
within a true retained rectangle. Greedily making all the completions
therefore has at least \(L(E_\ell,j_0)-O_k(1)\) choices at each step.
It simultaneously avoids all frozen roots and all roots of other
completion pairs. This argument is unaffected by repeated reference
columns across choices. It uses an actual clean pair array and all
the choices are from the original exact positive rectangles.

Using the fixed common reference column now retained in all the menus,
its old exact voltage has
\(\gg_k n^{k\delta-o(1)}\) genuinely disjoint-in-each-diagram completions:
its \(2k\) anchor rows may be independently chosen with
\(\gg n^{\delta/2}\) possibilities each. Varying only the anchor rows
does **not** change that exact voltage. Indeed the literal modular
\(p\) carry on one edge is
\[
 t_\ell(j_0)=s_{i_\ell j_\ell}-a_\ell(j_0)
            =s_{\eta j_\ell}-s_{\eta j_0}                     \tag{2}
\]
for every allowable \(\eta\). The other native carry is
\(s_{i_\ell j_\ell}-s_{\eta j_\ell}=a_\ell(j_0)-s_{\eta j_0}\),
divisible by \(q\), and both complementary nondivisibilities are
the strict row and column conditions. The phrase "many completions"
does not assert these diagrams are mutually disjoint across choices.

## 3. A sufficient and necessary exact collision on the mixed menus

For the independently thinned menus of §2 let
\[
 \mathcal S_{\rm exact}=
 \left\{\sum_{\ell=1}^{2k}(-1)^\ell a_\ell(j_{0,\ell}):
           j_{0,\ell}\in J(E_\ell)\text{ retained}\right\}\subset\mathbb Z.
\]
Every element of this set is a multiple of \(p\): each \(a_\ell\)
has the residue of its interior pair score at \(p\), and those
interior scores alternate to zero **over the integers**. If two
different integers \(S,S'\) from this set have the same \(q\)
residue, choose one actual assignment for each and delete identical
reference selections on the same edge. Then \(L=S-S'\) is a nonzero
multiple of \(pq\) on one literal difference of private reference-arm
words. The second exact realization is the negative difference of
the two \(t_\ell\) alternating words, since in either assignment the
alternating interior score is literally zero. Use (2) and the greedy
procedure above to realize that complementary word on private pairs
\((\eta,j_\ell),(\eta,j_0)\), disjoint also from all reference arms.
Both words now use the same **nonzero exact integer**. The two
original assignments need not each be a multiple of \(q\).

Thus \( |\mathcal S_{\rm exact}|>q\) is one simple sufficient criterion,
but the precise no-collision alternative is stronger than
\(|\mathcal S_{\rm exact}|\le q\): reduction mod \(q\) is **injective on the
whole exact mixed sumset**. Equivalently *every* congruence between two
full choices is an exact identity (different assignments can still
have the same exact integer). This imposes exact carry-free lifting
of all mixed sums of the \(2k\) true cubic pair-score menus. It is not
enough that each single menu separately has distinct \(q\) residues,
as it always does. One further sufficient test is that the residues
of the sum of all menus except one already fill \(\mathbb F_q\).
Under supposed injectivity, adding either of two different values in
the remaining menu gives two exact finite translates with the same
complete residue set; these translates would have to be equal, which
is impossible. This test is optional and does not follow just from
the polynomial menu sizes.

The notes on the [genuinely flat](support-anchored-flat-exact-crt-cycle.md)
and [genuinely nonflat](support-anchored-nonzero-exact-crt-voltage.md)
single-anchor cycles show why a local signed-label identity is not a
replacement for testing this bulk exact mixed-sum alternative. No
contradiction is currently known when the whole mixed sumset is
rectified; one cannot infer sumset growth beyond \(q\) merely by comparing
the product of the menu sizes to \(q\), since most assignments may
produce the same exact integer. Nor would existence of a nonzero word
alone bound the full positive scalar moment without a global count.


## 4. A second graph makes the exactly flat alternative a real code-matrix potential

There is also a direct projection that does not require one particular
interior root-cycle. From §1 we have \(\gg n^{2+\delta-o(1)}\) surviving
\((E,j_0)\) incidences. Map each to the actual reference cell
\((i,j_0)\) with \(i=\operatorname{row}(E)\). Each cell has \(O(n)\)
incidences, since all its possible \(E\)'s lie in row \(i\). Remove
cells with fewer than \(n^{\delta/2}\) different \(E\) witnesses,
losing at most \(O(n^{2+\delta/2})\) incidences. This yields
\(\gg n^{1+\delta-o(1)}\) **different true reference cells**, each with
polynomially many actual \(E\) choices, then polynomially many actual
\(\eta\)'s for each choice.

Use the bipartite graph with the \(p\) rows and \(q\) columns as
vertices and these cells as edges. Declare edges conflicting if their
true reference pairs share a physical root. At any fixed code vertex,
its incident pairs are a physical matching, so at most two neighbours
conflict with any fixed edge. The same conflict form of Janzer
gives bounded length \(2k\) simple cycles with pairwise private true
reference pairs, for \(k>1/\delta\); iterative removal still gives
\(\gg n^{1+\delta-o(1)}\) edge-disjoint cycles. The alternating sum
of their literal scores \(a_{ij_0}=s_{ij_0}\) is divisible by \(p\)
and by \(q\), because each code vertex cancels in its own field.
This is a different graph from the physical-interior-root graph.

For each chosen reference cell, choose one \(E\) in its row from the
polynomially many true witnesses, excluding all reference roots and every
other chosen witness root. This costs \(O_k(1)\) candidates because
that row is a physical matching. Then choose \(\eta\) as in §2,
avoiding all previous roots by the two column matchings. The exact
identity \(a_{ij_0}=T(E)-s_{\eta j}+s_{\eta j_0}\) now realizes the
entire alternating sum a second way by true completed rectangles,
with all the displayed pairs fully private both within and across
the two words. In particular a nonflat *short private* cycle in this
projected graph is another sufficient test for a nonzero common
integer \(pq\)-multiple, even without a mixed-menu collision in an
individual physical-interior cycle.

If a full connected component of this marked code graph has zero
literal alternating sum on **all** its cycles (not only the short,
private ones), spanning-tree extension gives integer row and column
potentials \(u_i,v_{j_0}\) with
\(s_{ij_0}=u_i+v_{j_0}\) on that component. Connectivity and the score
congruences allow a common shift of the potentials so that simultaneously
\[
 u_i\equiv i\bmod p,\quad u_i\equiv0\bmod q,\qquad
 v_{j_0}\equiv0\bmod p,\quad v_{j_0}\equiv j_0\bmod q .
\]
Indeed mod \(p\) all \(v\)'s in the connected component are equal, and
mod \(q\) all \(u\)'s are equal; choose the shift by CRT. The vertex
potentials here are *actual row and column lifts*, not potentials on
the physical interior roots. Ruling out a large such exactly
separable true score matrix, or promoting short-private flatness to
this full flatness at a payable loss, remains open.


### Peeling all four original corners together

The projected carrier can be chosen self-consistently, not just by
a one-sided mark. Keep a dynamic collection of the original true
strict rectangles, and encode any removed rectangle as removed in
all four orientations. Set \(\tau=n^{\delta/4}\). Repeatedly delete
an entire rectangle incident to any failing live key of these
types, until every live key passes:

- An oriented \((E,j_0)\) has fewer than \(\tau\) possible
  actual anchor rows \(\eta\); delete all its remaining rectangles.
  There are \(O(n^3)\) such keys, each deleting \(O(\tau)\) rectangles
  when processed.
- An actual \(E\) has fewer than \(\tau\) active \(j_0\)'s
  or a reference cell has fewer than \(\tau\) actual \(E\)'s;
  delete all its remaining corresponding orientations. There
  are \(O(n^2)\) keys of either type. For each already failing key
  there are fewer than \(\tau\) surviving options at that stage,
  each lying in at most \(O(n)\) rectangles.

Degrees can only decrease, so each failed key is charged only at
its first removal, even though one physical deletion updates
several other orientations. The total cost is \(O(n^3\tau)\).
This can be done simultaneously with the transposed versions
exchanging rows and columns, since only a constant number of key
types has been added. At the end every corner of a surviving
rectangle is in the same marked reference graph (and all four
are in one of its connected components). All counts here are
unweighted true orientations; if initial positive weighted mass
is used to obtain the quoted raw rectangle lower, do not
reapply that normalization to the peeling inequalities.

In the full exactly flat case on a component, its two actual
primitive integer labels on every rectangle with columns \(j,j_0\)
and rows \(i,\eta\) now satisfy
\[
 t=v_j-v_{j_0},\qquad h=u_i-u_\eta.
\]
So the entire *same* peeled genuine witness family has collapsed
\(t\) to the column pair, and \(h\) to the row pair; no mixed
outer endpoint, new modulus, or independent weight was substituted.
This statement conditions on flatness of the actual component;
it does not deduce it from a supply of some zero-voltage cycles.


### A limited genuinely cross-prime obstruction, not available from sparse codegrees

Fix \(p\), two different actual \(p\)-score rows, and the same two
literal row inventories \(S,T\subset\mathbb Z\) of equal size \(N_0\)
for an entire bank of \(q\)'s. These inventories must not be changed
with \(q\), though a particular \(q\) may use a subset of either
inventory. Suppose at one \(q\) an exactly flat component contains
at least \(m\) different columns with one entry from each of these
two inventories. Then the row-potential difference \(h_q\) is a
fixed nonzero integer in that \(q\) component, the two literal
entries in every such column differ by \(h_q\), and \(q\mid h_q\).
It follows that
\[
 r_{S-T}(h_q)\ge m.
\]
This conclusion is not true for arbitrary different flat components
sharing only one of the two rows in question; both rows must
participate together in the component for these matches.

For \(1\le b<m\le N_0\), an elementary truncated-difference bound
gives
\[
 \#\{h:r_{S-T}(h)\ge m\}
            \le \frac{(N_0-b)^2}{m-b}.                       \tag{3}
\]
Indeed write the addition table of increasingly ordered \(S\) and
\(-T\). In it take \(b\) disjoint strictly increasing chains: for
\(\ell=1,\ldots,b\), use row \(\ell\) from column \(1\) to
\(N_0-\ell+1\), then continue down that last column to row \(N_0\).
Their combined size is \(b(2N_0-b)\) with each value occurring at
most \(b\) times. Hence \(\sum_h\min(r(h),b)\ge b(2N_0-b)\), and
subtracting from the total \(N_0^2\) proves (3). In the near-full
case \(m\ge(1-\epsilon)N_0\), \(0<\epsilon<1/2\), choose \(b\)
near \((1-2\epsilon)N_0\) (or use \(b=N_0-1\) if \(m=N_0\)).
The number of plausible integer shifts is \(O(1+\epsilon N_0)\).
For exact full matches this is even immediate: the single shift
is determined by the difference of the two literal row means.

Let \(K_0=\max_h\#\{q \text{ in the bank}:q\mid h\}\) over the
nonzero polynomial-height differences in question. This is \(O(1)\)
at actual root-count-scale banks in the nontrivial polynomial-height
regime; it may also be kept explicit. The number of compatible
\(q\)'s above is at most
\[
                   O\bigl(K_0(1+\epsilon N_0)\bigr).
\]
This is a cross-prime restriction on an actual recurring dense
pair of rows, unlike the single-array obstruction. The present
super-fifth supply does not furnish these near-complete common
row inventories and may allow different useful rows/masks at
different \(q\)'s. In particular replacing \(m\) by only a
polynomially growing sparse codegree in (3) supplies no such
cross-prime contradiction.


### Extra independent small divisor labels on an already-flat matrix

On a whole exactly flat actual component, write
\(s_{ij}=u_i+v_j\) as above. Let \(A\) denote its 0--1 occupied-cell
matrix (or a nonnegative matrix with a genuine factorized per-cell
weight). Every compatible score rectangle on this component is
an exact integer collision. For positive integers \(r,s\), partition
its columns by \(v_j\bmod r\) and its rows by \(u_i\bmod s\).
Writing \(A_{bc}\) for the block matrices gives the purely
positive inequality
\[
             \sum_{b,c}\|A_{bc}\|_{S_4}^{\,4}
                 \ge \frac1{rs}\|A\|_{S_4}^{\,4}.              \tag{4}
\]
For a proof, split columns first, \(AA^*=\sum_c A_cA_c^*\).
The squared Hilbert--Schmidt norm of the sum is at most \(r\)
times the sum of the squared norms. In each \(A_c\) do the same
for its row blocks using \(A_c^* A_c\). Each retained four-cycle is
in its one block, and now its **same two literal carries** satisfy
\(r\mid t,\ s\mid h\), besides their original independent
\(p\mid t,\ q\mid h\). There is no use of a newly substituted real phase.

On an unweighted array, the row/column diagonals contribute
\(O(n^3)\) to the aggregate across all blocks, not \(O(rs\,n^3)\).
The same is true of four-cell diagrams with an unwanted shared
physical root: each row and column is a physical matching, so
only opposite-cell pairs can collide; the two actual pairs sharing
one root determine the four cells in at most one way and there
are \(O(n^3)\) such choices. Ordinary strict rectangles here
mean distinct rows and columns and all eight roots distinct;
different additional masks must be accounted for separately.
In particular if the flat component supplied
\(\gg n^{3+\delta}\) genuine original rectangles, choosing
\(rs\ll n^\delta\) with power slack pays the above degeneracies
while still producing the expected positive marked yield.

Over a bank of such genuinely flat components with total
\(\gg n^{5+\delta}\), summing (4) over *independent* additional
prime banks \(r\asymp n^\rho,s\asymp n^\sigma\),
\(\rho+\sigma<\delta\), restores this scale up to subpower losses.
One may use independent bounded-size products instead if they
give the corresponding number of distinct comparable moduli.
Each physical atom has only subpower multiplicity in these
additional attachments, since \(t,h\) are actual nonzero
polynomial-height integers. Other global paid positive sectors
can be removed after attachment using the same divisor bound.
This observation does not prove (4) for arbitrary hole-punched
rectangle families or nonfactorable original signed coefficients:
the PSD proof uses the whole selected cell matrix. An unweighted
application can compare to uniformly comparable original padded
positive coefficients, but may not claim an exact signed identity.

Taking \(r=s\) to aim at a large *common* divisor is **not** an
immediate contradiction. The two partitions still cost \(r^2\);
summing one additional bank only returns one \(r\) factor.
For \(r\asymp n^\rho\) it guarantees just a relative
\(n^{-\rho-o(1)}\) mass with this shared factor. The older
[primitive-axes sieve](support-primitive-rectangle-axes.md)
does not give a relative exponent proved to beat \(\rho\)
at this threshold. Independent small divisibility marks are
therefore a legitimate further supply, not a payment for the
whole exactly flat case.
