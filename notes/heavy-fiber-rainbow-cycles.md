# A heavy cubic fibre forces a bounded, endpoint-disjoint labelled cycle

Let $A\subseteq[1,M]\cap\mathbf Z$, $n=|A|\ge1$. For an integer $\ell$, let $r_\ell$ count a specified class of ordered blocks $(a,b;c,d)$ with
$a^3+b^3-c^3-d^3=\ell$ and **four distinct** endpoints. The class may impose more conditions, e.g. a long-cross-chord restriction. The assertion below keeps those conditions on every block of the extracted cycle.

## Graph construction and exact extremal input

For every fixed $k\ge2$ and $\eta>0$, if
\[
              r_\ell > C_{k,\eta} M^\eta n^{1+1/k},
\]
then there is a cycle of $2k$ admissible blocks
\[
 x_i^3+x_{i+1}^3-c_i^3-d_i^3=\ell
 \qquad(1\le i\le2k,\ x_{2k+1}=x_1),
\]
with **all $6k$ roots** $x_1,\ldots,x_{2k},c_1,\ldots,c_{2k},d_1,\ldots,d_{2k}$ pairwise distinct. In interpreting the blocks as ordered, the first and second entries are the odd-position and even-position graph endpoints, respectively. In particular, if $n\ge M^\kappa$ for fixed $\kappa>0$ and $r_\ell\ge n^{1+\delta}$, choose a fixed $k$ with $1/k<\delta/2$ and fix $\eta<\kappa(\delta-1/k)$; the assertion applies for sufficiently large $M$. This is a length bound depending on $\delta$, not on $M$.

**Proof.** Color each root independently with one of four colors, used for the four slots $a,b,c,d$. Some partition retains at least $4^{-4}r_\ell$ blocks, since their endpoints are distinct. Make a simple bipartite graph on the first two color classes. An edge $ab$ is present if it has an admissible complementary label $(c,d)$ in the remaining two classes; choose one such label. A fixed edge has at most $O_\nu(M^\nu)$ possible labels for every $\nu>0$: the positive sum $c^3+d^3=a^3+b^3-\ell$ factors as $(c+d)(c^2-cd+d^2)$, and each choice of the divisor $c+d$ fixes $cd$.

At any graph vertex, an exact single value of $c$ (or $d$) belongs to at most $O_\nu(M^\nu)$ of the selected incident edge labels. For example at vertex $a$ with specified $c$, the unknowns satisfy $b^3-d^3=\ell-a^3+c^3$. If the right side is zero, the disjoint roles of $b,d$ make this impossible. Otherwise $b-d$ divides that integer and fixing the difference leaves a quadratic, giving the bound. The same argument works at vertex $b$ or for specified $d$. On edges of the simple graph make a new conflict graph, joining edges if they have a common graph vertex and a common label value. Its maximum degree is $O_\nu(M^\nu)$ (two vertices and two possible shared slots); a greedy independent set retains an $\gg_\nu M^{-\nu}$ fraction. In the resulting graph both label components are proper edge colorings. Including the initial multiplicity loss, there are $\gg_\nu M^{-2\nu}r_\ell$ edges.

Use [Oliver Janzer, *Rainbow Turán number of even cycles, repeated patterns and blow-ups of cycles*, Theorem 3.1, arXiv:2006.01062v3](https://arxiv.org/pdf/2006.01062). In the source, for integers $k\ge2,s\ge1$ the threshold is $C(k,s)N^{1+1/k}$ edges for an $N$-vertex graph. It requires that for each pair of vertices $u,v$ at most $s$ neighbors of $v$ be in the forbidden vertex relation with $u$; separately, for each edge $e$ and vertex $v$, at most $s$ edges incident to $v$ may be in the forbidden edge relation with $e$. The result is a simple cycle of length **exactly $2k$**, with no forbidden pair of different cycle vertices or cycle edges. Here use the empty vertex relation, and put $e\approx f$ when their two-component labels share at least one root. The properness just arranged gives $s=2$: at most one incident edge can realize each of the two possible label values. The graph has $N\le n$, and $2\nu$ can be taken equal to $\eta$. The simple cycle has $2k$ different vertices in the first two classes. Its $2k$ $c$-labels and $2k$ $d$-labels are distinct separately by the forbidden relation, and different classes are disjoint by construction. This proves the $6k$-distinct assertion.

## Exact arithmetic content, including the average over levels

Write $L_i=c_i^3+d_i^3$. Alternating the $2k$ edge equations forces
\[
 \sum_{i\text{ odd}} L_i=\sum_{i\text{ even}} L_i.
\]
But equality alone does **not** characterize the cycles. The graph vertices must obey the full recurrence
\[
             x_i^3-x_{i+2}^3=L_i-L_{i+1}
             \qquad (i\pmod{2k}).
\]
For example, subtract the first two adjacent edges to get
$x_1^3-x_3^3=L_1-L_2\ne0$; this difference is nonzero because a simple cycle has $x_1\ne x_3$. Similarly, subtract the second and third edges to get $x_2^3-x_4^3=L_2-L_3\ne0$. Since both fixed nonzero differences are of polynomial size in $M$, the divisor argument gives $O_\eta(M^\eta)$ joint choices of the two seed pairs, after rescaling the exponents. Equivalently one could fix only the first pair and a preassigned level $\ell$, using the first edge to recover $x_2$. With **both** seed pairs, the bound is already uniform when summing over all levels at once: the parity recurrences now determine all remaining integer $x_i$ if any, and the first edge fixes $\ell=x_1^3+x_2^3-L_1$. Every candidate lift must still be checked for membership in $A$, distinctness and the original admissibility constraints.

Conversely, for an ordered label array with the alternating identity, two seed pairs as above generate all odd and even cube values by the recurrences (the alternating identity gives consistency upon wrapping around). If the generated cubes belong to the correct roles, all roots are distinct, and the blocks are admissible, they give a cycle at the recovered level: all edges have that same level by the recurrence. To count actual graph cycles with one chosen label per edge, additionally check that choice at the lifted edges. Thus each label array has divisor-sized lifts even **across** levels, but a useful bound must use the parity propagations into $A$, not merely the single alternating cubic identity. For example, summing labelled simple cycles with all $6k$ endpoints distinct over all levels gives at most $O_{k,\eta}(M^\eta J_{2k}(A))$, where $J_{2k}$ is the count of equal sums of $2k$ cubes. This alone does not give the desired eighth-moment bound.

## A quantitative trace version

Let $G$ be any of the thinned graphs above, with $N$ vertices, average degree $d$, maximum degree $\Delta$, and adjacency matrix $B$. Write $H=\operatorname{tr}(B^{2k})$ for the closed-walk count. By [Janzer, Lemmas 2.1 and 2.2](https://arxiv.org/pdf/2006.01062), the number of bad walks (a repeated vertex or conflicting labels on two cyclic edge positions) is at most
\[
       C_k\sqrt{\Delta}\,N^{1/(2k)} H^{1-1/(2k)} .
\]
Here the vertex relation is equality, of local parameter 1, and the label relation has local parameter 2. This uses all closed walks, not a presumed count of simple cycles. Since $H\ge d^{2k}$ by the spectral radius or by [Janzer, Lemma 3.2](https://arxiv.org/pdf/2006.01062), if $\Delta\le Kd$ and $d\ge C_{k,K}N^{1/k}$ then a fixed positive fraction of $H$ is good. Consequently at least $d^{2k}/2$ ordered closed walks give $6k$ distinct roots, after choosing the degree constant large enough. This is useful on a regularized graph; there is no claim that each original level graph retains all its edges or its precise density when regularized.

The same forbidden-relation input extends to theta graphs: in the notation of [Janzer, Theorem 3.7](https://arxiv.org/pdf/2006.01062), at least $C(k,t,2)N^{1+1/k}$ edges give $t$ internally vertex-disjoint paths of length $k$ with common endpoints, and no two edges anywhere in their union share a label. Alternating along each such path telescopes its interior graph vertices; the alternating sums of the $L_i$ are identical across the paths once the endpoints and parity are fixed. No strong estimate on these simultaneous propagated paths is asserted.

## Two limits of the graph reduction

**Generic bounded-multiplicity models are insufficient.** For an odd prime $p$ let $X=\{2pi+(i^2\bmod p):0\le i<p\}$. This integer Sidon set has $n=p$ and diameter $O(n^2)$: equality of pair sums first equates the index sums by the lack of carry and then equates the index products modulo $p$, so the unordered pairs agree. Its nonzero differences have multiplicity one. Nevertheless the $n(n-1)(n-2)(n-3)$ ordered four-distinct tuples produce nonzero defects $x_1+x_2-x_3-x_4$ across only $O(n^2)$ levels. Some such level has $\Omega(n^2)$ blocks. All the combinatorial extraction and local uniqueness mechanisms above apply to it (indeed with constant instead of divisor bounds). A proof for the cubes must therefore use the cubic-specific structure of the propagated label differences or some further residual restriction. This is not a counterexample for cubes.

**A genuine cubic rainbow four-cycle exists.** At $\ell=6461$ the four graph edges and their labels are
\[
\begin{array}{c|c}
(2,20)&(6,11)\\
(15,20)&(1,17)\\
(15,21)&(7,18)\\
(2,21)&(4,14).
\end{array}
\]
All twelve roots are distinct. The ordinary defects in this order are $5,17,11,5$, the square defects are $247,335,293,233$, and every cross-side distance is at least 2. Multiplying the roots by an integer $v$, with $M=21v$, preserves the configuration and makes every cross-distance exceed $M^{1-\sigma}$ for any fixed $\sigma>0$ and all sufficiently large $v$. This shows that the displayed cyclic structure is not itself contradictory, even for long chords. It does not produce arbitrary-length examples or a lower bound at the target scale.
