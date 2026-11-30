# Exact score transport and the limitation of a CRT-only redistribution

This note isolates a precise obstruction to moving heavy levels into
one exact fibre by a positive kernel that edits only one endpoint
on each crossed edge. It also gives a **noncubic model** reproducing
the two-axis implications of the
[both-open inverse](forced-both-open-supercritical-crossed-product.md)
and the [cross-level extraction](both-open-crossed-displacement-norm.md).
It is not a counterexample for a fixed cubic, nor a claim about
four mutually exclusive crossed prime labels.

## 1. No small-edit transport inside one true residue class

Let \(f\) be a fixed integral cubic on its injective tail.
Let \(Z\) be the common retained input for one exact label
\((p,q,s)\), with \(x\mapsto f(x)\bmod qs\) injective.
For an actual block \((x,y';y,x')\), use
\[
 U=f(x)-f(x'),\quad V=f(y')-f(y),\quad d=U+V,
 \qquad q\mid x-x',\quad s\mid y'-y .
\]
Fix also \(D=d\bmod qs\). All genuine top crossed edges, across
all exact lifts of \(D\), are edges of one partial directed
permutation of the retained score cells:
\[
 f(x')\equiv f(x)\pmod q,\qquad
 f(x')\equiv f(x)-D\pmod s.
\]
The bottom edges likewise use the partial translation \(-D\) in
the \(q\)-coordinate and identity in the \(s\)-coordinate, with
the source orientation chosen as \(y'\to y\). This follows
from the exact score equation and the two actual contacts.
Actual length and \(p\)-mate conditions can delete edges from
these partial permutations; they cannot add edges or change
the unique crossed mate of any actual endpoint.

Consequently two blocks with different exact scores in the same
\(D\)-class and the same labels cannot retain one actual root in
each crossed edge, in their respective roles. In particular
a transport between those levels cannot just change one root,
or change one root on each edge while leaving the other two.
A positive weighting on the same residue cylinder does not
alter this exact zero-entry constraint.

There is also an unconditional one-slot limitation on an outer
four-root profile, without residue marks. If distinct exact
levels \(d,d_0\) are specified, all actual outer blocks at \(d\)
that can reach \(d_0\) by changing just one actual root have
size \(O_\eta(M^\eta n)\). The changed ordered roots necessarily
have given nonzero cubic-score difference, with only \(M^{o(1)}\)
actual choices by factorization. For each actual fixed departing
root, choose one remaining root in at most \(n\) ways, then
complete two roots by a fixed nonzero binary difference or by
a same-sign sum on the monotone positive tail. If a chosen
opposite-sign completion has difference zero, the two remaining
roots coincide, and the assertion here counts only internally
distinct blocks. Hence a level of multiplicity \(n^{1+\tau}\)
can transport at most an \(n^{-\tau+o(1)}\) fraction under such a map
to a single fixed \(d_0\ne d\). This does not rule out a method
changing both actual endpoints of a crossed edge, or a method
using genuinely new identities instead of replacing roots.

## 2. A CRT-compatible model with bounded binary score fibres

Fix small constants \(a,\epsilon>0\), take \(N\to\infty\),
\(M=N^2\), and choose distinct inert primes
\[
 p\asymp N^a,\qquad q,s\asymp N^{(1+\epsilon)/2},\qquad
 H_0=pqs .
\]
Assume \(a+(1+\epsilon)/2<1\). The model has \(n\asymp N\)
actual positive distinct roots \(x\le M\), and assigned integer
scores \(B(x)\) of polynomial height, such that
\[
                         B(x)\equiv x^3\pmod{pqs}.
 \tag{1}
\]
It is important that (1) is **only a congruence**; there is no
fixed cubic equal to the assigned scores. In this model:
* both score and squared-root \(qs\)-cells are injective;
* the ordinary \(p,q,s,pq,ps\) cells have their usual light
  bounds \(O(N/\operatorname{scale})\);
* every true nonzero difference of two assigned scores has
  \(O_\epsilon(1)\) actual representations;
* many both-open actual four-contact blocks genuinely share
  a level, and one fixed pair of bottom edges and one fixed
  \(\Delta\ne0\) yield \(\gg N/P\) different heavy exact levels,
  where \(P\asymp p\).
Here “exact” means exact for the integer assigned scores,
not that the scores are actual cubes.

### Explicit crossed edges and scores

Let \(k=\lfloor c N/p\rfloor\), with \(c>0\) a sufficiently
small fixed constant. Work in the rectangular grid of score
coordinates mod \(q,s\), with the zero rows and columns omitted.
Select \(k\) mutually disjoint bottom edges, horizontal increments
\((1,0)\), and \(k\) mutually disjoint top edges, vertical
increments \((0,1)\), disjoint also from all bottom vertices.
For example pair consecutive positions in the horizontal
direction to obtain a fixed matching of size \(\asymp qs\).
Discard any edge whose endpoints already share a squared
cell (at most one per row or column). Sample \(2k\)
horizontal edges uniformly; discard squared-cell collisions
among the sampled edges. A fixed edge has only \(O(1)\)
possible conflicts in the matching, so the expected number
of such collisions is \(O(k^2/(qs))=o(k)\).
Keep \(k\) nonconflicting bottom edges. Remove their used
squared-cell orbits from a fixed vertical matching, deleting
only \(O(k)=o(qs)\) edges. Sample \(2k\) surviving edges and
repeat the same deletion to retain \(k\) top edges. The probability
of selecting more than \(O(k/q+\log N)\) cells in a given
\(q\)-row, or \(O(k/s+\log N)\) in an \(s\)-column, is
arbitrarily power-small by the elementary hypergeometric
bound, since each row or column has at most \(O(s)\) or
\(O(q)\) incident candidates in either sampling. As
\(k/q,k/s\) grow by powers, one can ensure simultaneously
the bounds \(O(k/q),O(k/s)\). Fix such choices.

Compute by CRT positive representatives
\(\xi_0,V_0\in[1,H_0]\) with
\[
 \xi_0\equiv(1,0,1)\pmod{(p,q,s)},\qquad
 V_0\equiv(-1,1,0)\pmod{(p,q,s)}
\]
where the notation specifies the three simultaneous residues.
Set \(\xi_i=\xi_0+iH_0\), \(V_j=V_0+jH_0\),
\(1\le i,j\le k\). For top edge \(i\), assign low score to
its source, with score mod \(p\) equal to \(1\), and give
the other endpoint score exactly larger by \(\xi_i\)
(hence mod \(p\) equal to \(2\)). For bottom edge \(j\)
choose its source mod \(p\) equal to \(2\), then give its
other endpoint score larger by \(V_j\), with residue \(1\).
This matches the prescribed unit increments mod \(q,s\).

To choose the integer starting scores, index these \(2k\)
edges by \(e\), let \(K=2k+1\), and put
\(b_e=4K^2 e+e^2\). Then the ordered nonzero differences
\(b_e-b_{e'}\) are distinct, allowing \(b_0=0\):
rounding their quotient by \(4K^2\) gives \(e-e'\),
and the remaining square difference gives \(e+e'\).
Use a multiple \(H\) of \(H_0\) of size
\(H\asymp 100 Nqs\), and take each starting score to be
\(H b_e\) plus the least nonnegative residue mod \(H_0\)
required by its chosen cell and \(p\)-role. Its companion
is obtained by adding \(\xi_i\) or \(V_j\).
All within-edge low parts are \(<H/10\), and total score
height is \(O(N^{5+\epsilon})\) (indeed \(k\le N\)).
The assigned differences inside edges are all distinct
up to sign: the two progressions have different residues
mod \(q\), and each is strictly increasing.

Take the high endpoints of a top and bottom edge as
\(x,y'\) and the low endpoints as \(x',y\), respectively.
When actual roots are put in the requisite cubic residue
classes of (1), the original \(p\)-matchings are
\(x\equiv y\), \(y'\equiv x'\pmod p\); the upward
vertical top edge gives the true \(q\)-matching and the
horizontal bottom gives the true \(s\)-matching.
The exact score is \(d=\xi_i+V_j\), with
\(d\equiv0,1,1\pmod{p,q,s}\), so both axes open.
The levels for \(i+j=k+1\) give a single exact fibre of
\(k\) vertex-disjoint actual blocks in the model.
Taking the two fixed bottom edges \(j=1,2\) instead
gives \(d_i=\xi_i+V_1=\xi_{i-1}+V_2\) for \(i\ge2\),
at the common nonzero \(\Delta=H_0\).

### An independent reservoir of heavy exact levels

Adjoin assigned scores in the small interval \([1,L]\),
where \(L\asymp 10 Nqs\), much less than \(H\); take
\(L\) rounded to a multiple of \(H_0\) and the above
constant in \(H\) large enough. For each unused squared
\(qs\)-cell with no zero prime coordinate, independently
activate it with probability \(\asymp N/(qs)\), and on
activation select an ordinary sign class uniformly,
then a uniformly random integer in its
intersection with \([1,L]\). (One can require its
\(p\)-residue nonzero as well.) Thus \(O(N)\) distinct
scores are added with high probability; every eligible
individual integer is selected with probability
\(\asymp N/L\). Selecting two distinct integers in the
same squared \(qs\)-cell is impossible.

For every integer \(d\) with \(0<d<L/4\), there are
\(\gg L^3\) ordered four-distinct ambient solutions
\(c_1+c_2-c_3-c_4=d\) in \([1,L]\), by choosing three
integers in small fixed-fraction intervals about its
centre with the last still in range. The number involving
a forbidden \(qs\)-cell is \(O(L^3(N/(qs)+1/q+1/s))\):
given such a root there are \(O(L^2)\) completions and
the fraction of forbidden cell positions is of that size.
The number using repeated squared \(qs\)-cells is \(O(L^3/(qs))\):
choose the affected pair in \(O(L^2/(qs))\) ways (at most four sign choices) and
one further free coordinate. Excluding \(p\)-zero
positions costs \(O(L^3/p)\) similarly. Hence the expected
reservoir profile is \(\gg N^4/L\asymp N^{2-\epsilon}\).

For the variance, two terms from disjoint squared-cell orbits
are independent, and terms using the same orbit with
different actual scores are incompatible. In the remaining
off-diagonal contribution, if the two quadruples share
\(j=1,2,3\) actual scores, their two exact linear equations
are independent (they have different supports).
There are \(O(L^{6-j})\) choices, each with probability
\(O((N/L)^{8-j})\). This is \(O(N^{8-j}/L^2)\), smaller
than the squared mean by \(O(N^{-j})\). The \(j=4\)
terms cost \(O(N^4/L)\), since a fixed quadruple admits
only boundedly many orderings. Thus with probability
\(1-o(1)\) a specified \(d<L/4\) is heavy. By averaging
the finite set of \(d_i\)'s, some sample has the stated
heavy profile at \(1-o(1)\) of them, and also has
\(\asymp N\) reservoir roots.

The raw binary fibre bound holds uniformly for this same
sample. For a given nonzero integer difference \(t\),
its ambient pair graph is a union of paths of degree at
most two, so \(3j\) pairs would give \(j\) disjoint pairs.
The probability of that event is
\(O_j(L^j(N/L)^{2j})=O_j((N^2/L)^j)\), because incompatible
cells contribute zero and all other choices are independent.
Since \(N^2/L\ll N^{-\epsilon}\), one fixed sufficiently
large \(j=j(\epsilon)\) beats a union bound over all
\(O(L)\) possible \(t\)'s. With very high probability,
therefore, every nonzero internal reservoir difference
has \(O_\epsilon(1)\) representations. The high digit
\(b_e\) distinguishes score intervals so the same property
holds including the marked edges: a nonzero high-digit
difference fixes the two edge indices by the explicit
Sidon construction, with at most four endpoint choices
or a fixed single reservoir endpoint for each edge
endpoint. A zero high digit is either a reservoir pair
or two endpoints of the same marked edge, whose nonzero
integer differences were all distinct.

For the reservoir light caps, independence between activated
\(qs\)-cells gives the ordinary \(q,s\) bounds directly.
Conditional score choices within a cell have uniformly
\(O(1/p)\) probability of any specified mod-\(p\) residue,
since the cell has \(\asymp L/(qs)\asymp N\) representatives
and \(\gcd(p,qs)=1\). This gives the \(p,pq,ps\) light
caps by the same elementary exponential tails. Marked
edges lie in just two \(p\)-rows, but have total \(O(N/p)\)
points, and the degree bounds \(O(k/q),O(k/s)\) already
give their \(pq,ps\) caps. All corresponding expected
loads grow by powers, so all these conditions can be
simultaneous with the heavy profile.

Finally, pure cubing is bijective at the three inert primes
and commutes with sign. For each assigned score pick an
actual integer representative of its unique cube-root class
modulo \(pqs\) in \([1,M]\). There are \(\asymp M/(pqs)\)
choices per vertex, a growing power. Distinct squared
score cells give distinct actual roots and distinct
actual squared \(qs\)-cells. The actual root congruences
and light capacities follow
from the chosen score congruences. They do not depend
on how representatives in the permitted arithmetic
progressions are selected.

This system also has a large unweighted positive exact
eighth moment for the assigned scores. The reservoir
has \(\asymp N\) scores supported in \([1,L]\), so Cauchy
on its four-sum profile gives \(\gg N^8/L\asymp
N^{6-\epsilon}\) integer eighth collisions.

## Scope

The model satisfies the exact phase positivity identity for
its score assignment, true length marks, actual cubic
residues at all the displayed primes, injective \(qs\)-cells,
lightness, and a divisor-like binary fibre bound. It supports
both the fixed-level and the cross-level lower structures
with room to spare. Thus these ingredients alone cannot
force a universal coupled upper, independently of the
archimedean identity \(B(x)=x^3\). The construction does
not respect that identity, and only uses one common pair
\((q,s)\): it is not a counterexample to the genuine
two-axis or four-exclusive-label residual.

## 3. The same abstract assumptions cannot give a uniform single-colour square bound

The earlier explicit matched-edge construction forces a common displacement. A separate, simpler use of the random reservoir gives a stronger obstruction to a **per-colour \(L^2\) proof**. It is still not an obstruction for the genuine cubic or for a proof that crucially averages over simultaneous actual cubic labels.

Keep \(M=N^2,\ p\asymp N^a,\ q,s\asymp N^{(1+\epsilon)/2}\) distinct inert primes, and write \(D=qs\). Set \(L\asymp ND\) and round \(L\) to a multiple of \(pD\). Take \(a,\epsilon>0\) sufficiently small that \(a+(1+\epsilon)/2<1\) and \(3a+3\epsilon<1\). Use no special edges from §2: use just independent squared-cell activation with probability \(cN/D\) and one score chosen uniformly inside the selected signed class in \([1,L]\). Omit zero residues, and assign positive actual integer roots \(x\in[1,M]\) from the unique cube-root class of their scores modulo \(pD\) as in (1). Let \(K_{p,q,s}(d)\) count ordered distinct true four-contact blocks for these **assigned** scores, with own matchings at \(p\) and both crossed axes open. The same light caps, squared/score injection and uniform \(O_\epsilon(1)\) nonzero binary score bound hold, by the proof above.

There are \(\gg D^3\) possible ordered signed-cell patterns for a block. Choose \(u,u_1,u_2\) pairwise distinct up to sign and nonzero modulo \(q\), and \(v,v_1,v_2\) likewise modulo \(s\). In top/bottom notation use the four cells
\[
          x=(u,v_1),\quad x'=(u,v_2),\quad
          y'=(u_1,v),\quad y=(u_2,v).
\]
All four squared-cell orbits are different. Each has probability \(\gg N/D\) to be activated with that chosen signed cell. Conditional on this event, the score has uniform nonzero \(p\)-residue, since the interval length is a multiple of \(pD\) (or use bounded comparability if endpoints are trimmed). The two required equalities of the \(p\)-residues occur with probability \(\gg p^{-2}\), independently of the prescribed \(q,s\) pattern. Cubing is bijective in the three fields, so the score matches yield the stated true length contacts of the actual root representatives. The exact assigned score \(d\) is a unit at each of \(q,s\) because \(u_1\ne u_2\), \(v_1\ne v_2\), so is nonzero.

It follows that
\[
             \mathbb E\sum_d K_{p,q,s}(d)
                       \gg N^4/(p^2D).
\]
The good cell caps and \(\asymp N\) size fail with exponentially small probability, since their expected loads grow by powers. The uniform \(O_\epsilon(1)\) binary fibre bound fails with arbitrarily power-small probability by choosing a larger fixed matching threshold in the union bound of §2. The raw total is at most \(D^4\) on any outcome (even if every orbit is used), so these failures cost negligibly in this expectation. Thus a single good actual root set \(A\), \(n\asymp N\), realizes the stated raw lower.

All possible \(d\)'s satisfy \(p\mid d\) and \(|d|\le2L\), so Cauchy gives on that good set
\[
 \sum_{d\ne0}K_{p,q,s}(d)^2
       \gg \frac{(N^4/(p^2D))^2}{L/p}
       \asymp \frac{N^7}{p^3D^3}
       \asymp N^{4-3a-3\epsilon}.
\]
In particular this exceeds \(N^{3+\tau}\) for some fixed \(\tau>0\), with exactly the same elementary lightness and score-cell assumptions of the genuine single-colour inverse. The total arising from two blocks sharing an actual root is at most \(O_\epsilon(\sum_d K_{p,q,s}(d))\) by exact complementary score transport: a specified root fixes its crossed mate and leaves only \(O_\epsilon(1)\) fixed-score binary completions. This overlap is negligible compared to the last lower, because Cauchy gives a square/mass ratio at least \(N^4/(p^2D)/(L/p)\asymp N^{1-a-2\epsilon}\). Thus the large square profile represents distinct real endpoints in the artificial system.

The loss is real even with light caps, bounded binary fibres, and cubic residues **of the actual roots**, all at one label. The lifted scores here are confined to an artificial interval of length \(L\ll M^3\); there is no assertion that they are cubes, that all real record cuts transfer, or that simultaneous varying-prime cubic estimates are false. A uniform single-colour proof at the average target scale cannot use only these CRT and binary multiplicity properties.

Conversely a fake assignment cannot extend unchanged to full-order prime bands if it is required to agree locally on almost all actual roots for every label. Suppose \(B(x)\) and the fixed polynomial score \(f(x)\) both have polynomial height, and there are \(J\to\infty\) distinct primes \(\ell\ge M^\nu\) such that \(B(x)\equiv f(x)\bmod\ell\) for at least \((1-\zeta)n\) actual roots for each \(\ell\). A wrong score can agree at only \(O_\nu(1)\) of these primes by divisibility of its nonzero error. Counting disagreement pairs shows there are at most \(\zeta n/(1-O_\nu(1)/J)\) wrong scores. This elementary consistency observation explains why a true **simultaneous** prime average is a different question from a uniform single-colour theorem.
