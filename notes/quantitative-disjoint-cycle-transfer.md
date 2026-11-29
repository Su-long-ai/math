# A restricted simple-cycle transfer without the four-cycle floor

This is a new **conditional transfer**, not an estimate of its arithmetic input. It strengthens the [six-chord rectangle route](source-5737-audit.md) by retaining genuine root membership and removing all repeated-root cycles at the graph step. The cost of underpopulated levels can be made $n^{5+1/k}$ for any fixed $k$. The corresponding arithmetic input is more restrictive than an alternating cube identity.

## Restricted input and assertion

Let $A\subset[1,M]\cap\mathbb Z$ and $n=|A|\ge1$. Fix any family $\mathcal S$ of admissible ordered four-distinct blocks $(x,y,c,d)$; one may impose any restrictions, independently per block. Write $r_t$ for the number of these blocks with $t=x^3-y^3+c^3-d^3$. For $k\ge2$ let $Z_k(\mathcal S)$ count ordered arrays
\[
 (x_1,\ldots,x_k,y_1,\ldots,y_k,c_1,d_1,\ldots,c_{2k},d_{2k})
\]
of $6k$ pairwise distinct roots in $A$ such that all blocks
\[
 (x_i,y_i,c_{2i-1},d_{2i-1}),\qquad
 (x_{i+1},y_i,c_{2i},d_{2i}),\qquad x_{k+1}=x_1
\]
belong to $\mathcal S$ and have one and the same value $t$. The level is determined by any one block. Then for every $\eta>0$,
\[
 \boxed{\displaystyle
 \sum_t r_t^2\ll_{k,\eta}
 M^\eta\left(n^{5+1/k}+n^{5-3/(2k-1)}Z_k(\mathcal S)^{1/(2k-1)}\right).}
 \tag{1}
\]
For the full pure-cubic moment, take all four-distinct blocks: removing repeated endpoints within either block costs $O(M^\eta n^4)$ in the squared norm before applying (1). A cross-sign repeat cancels, reducing its norm to $n^2\sum_v r(v)^2$ including the zero difference. A same-sign repeat, say $x=c$, yields $2x^3-y^3-d^3$; fixing $x$ and the score bounds the remaining positive cube-sum witnesses by $M^\eta$ via factorization. Its sup norm is $O(M^\eta n)$ and its total mass is $n^3$. There are only finitely many repeated-slot patterns.

## A density-preserving count of disjoint cycles

At each level color the roots into four disjoint endpoint roles, retaining at least $4^{-4}r_t$ blocks. Make a simple bipartite graph on the first two roles with one complementary label $(c,d)$ chosen per edge. Each edge has at most $M^{o(1)}$ labels by the nonzero difference-of-cubes divisor bound; at each graph vertex any one label component has at most $M^{o(1)}$ edge incidences. For the latter, after fixing one graph root and one label root the remaining pair is either a positive cube sum or a nonzero cube difference (zero is impossible for a difference between disjoint roles). Greedy thinning of the conflicts on incident edges makes both components proper edge colors. Consequently we retain $e\gg_\nu M^{-\nu}r_t$ edges for any $\nu>0$ after reassigning divisor exponents.

These graphs need not be regular. Put $D=e/n$. Delete vertices of degree less than $D/2$ until there are none; at most $n(D/2)$ edges disappear, and at least $e/2$ remain. For $D\ge4$, split each remaining vertex into clones and partition its incident edge set into groups of size between $\lfloor D/2\rfloor/2$ and $\lfloor D/2\rfloor$ (integer rounding only changes absolute constants). Do this on each part in turn. Edges survive bijectively to the corresponding original edges. The split graph has $O(n)$ vertices, maximum degree $O(D)$, and average degree $\gg D$. Mark two vertices as conflicting if they descend from the same original vertex, allowing equality. This conflict has local multiplicity one: any clone has at most one neighbor above any given original, since the original graph was simple. Two edges conflict if either label component agrees; this conflict has local multiplicity at most two by thinning, also after splitting.

Let $H$ be the homomorphism count of the labelled $2k$-cycle in the split graph. The adjacency spectral radius, bounded below by the average degree, gives $H\gg_k D^{2k}$. By [Janzer, arXiv:2006.01062, Lemmas 2.1–2.2](https://arxiv.org/pdf/2006.01062), the total number of bad walks, with a vertex or edge conflict, is at most
\[
 O_k(\sqrt D\, n^{1/(2k)} H^{1-1/(2k)}).
\]
This is at most $H/2$ once $D\ge C_k n^{1/k}$ with a sufficiently large constant. Every good walk projects to a simple cycle of original vertices, with all labels mutually disjoint by conflicts and by the initial colors. Projection is injective for ordered good walks, since each original edge has a unique split lift. By cyclic rotation, half have the first vertex on the $x$ side. We therefore count $\gg_k (M^{-\nu}r_t/n)^{2k}$ valid arrays at every level $r_t\ge C_{k,\nu}M^\nu n^{1+1/k}$.

The light levels cost at most the light threshold times $\sum r_t\le n^4$. For the heavy levels, the preceding result sums to $\sum_{\rm heavy} r_t^{2k}\ll M^{2k\nu}n^{2k}Z_k(\mathcal S)$, where arrays at different levels are disjoint. Interpolating $\sum r_t^2\le(\sum r_t)^{(2k-2)/(2k-1)}(\sum r_t^{2k})^{1/(2k-1)}$ and adjusting $\nu$ proves (1).

## Why the restriction matters

Set $b_j=c_j^3-d_j^3$. A valid cycle has alternating sum $\sum_{i=1}^k(b_{2i-1}-b_{2i})=0$. But to lift a label array, also retain the two seed legs
\[
 x_2^3-x_1^3=b_1-b_2,\qquad y_2^3-y_1^3=b_3-b_2.
\]
Both are nonzero on a genuine cycle. Exact difference-of-cubes factorization gives divisor-many lifts for the two seeds jointly. The equations
\[
 x_{i+1}^3-x_i^3=b_{2i-1}-b_{2i},\qquad
 y_{i+1}^3-y_i^3=b_{2i+1}-b_{2i}
\]
then reconstruct the two parity strings, with subscripts cyclic on both roots and labels. Check that all reconstructed cubes lie in $A$, all roots are distinct, and all blocks are in $\mathcal S$. The alternating identity alone does not make these checks redundant. Dropping them gives only the much larger unrestricted moment bound and does not resolve (1).

To transfer at the target exponent, sufficient arithmetic input is $Z_k(\mathcal S)\ll_{k,\eta} M^\eta n^3$ for fixed $k$ arbitrarily large (it can depend on the requested final epsilon). This bound is **not established**. For an incremental critical-line saving, any fixed $k$ and $Z_k(\mathcal S)\ll M^\eta n^{2k+2-\rho}$ suffice with gain $\min(1-1/k,\rho/(2k-1))$ below $n^6$. Those exponent requirements distinguish this from using all closed walks or the unfiltered support rectangle count.

A genuine mixed-sign $k=2$ witness occurs at $t=442$: take $(x_1,x_2)=(1,9)$, $(y_1,y_2)=(14,7)$ and labels $(17,12),(18,15),(4,2),(10,6)$ in the displayed cycle order. All twelve roots are distinct. [Finite verification](../experiments/disjoint_cycle_checks.py) also checks its lift from label seeds and the forced rectangle count on small examples. It proves nonemptiness, not a lower bound of the needed density.
