# Conditioning on one genuine root overcomes one reversed-edge dependence

**Two-way finite contact allocation on the original high mixed rectangles,
not a bound on all records.** Start with the
[high-rectangle complete one-direction privacy](high-mixed-rectangle-completely-private-odd-contacts.md)
at fixed \(p,d\) with both masses \(K,R\ge n^{1+\rho}\) for some
fixed \(\rho>0\). Both sides already had the exact finite root/score/
horizontal degeneracies removed. For a source endpoint role \(y\)
and target endpoint role \(x\), write \(I,O\) for the two complete real
records; \(A(h_I,x_O),B(h_I,x_O)\) are the forward channels, while
\(A(h_O,y_I),B(h_O,y_I)\) are reversed and initially **joint** tags.

## 1. The conditional row retains enough horizontal entropy

Disintegrate the source records according to the exact ordinary signed
root \(y_I\). There are at most \(O(n)\) such roots. Rows of (labelled)
size below \(n^{\rho/2}\) carry fraction \(O(n^{-\rho/2})\). A fixed
\(d,h_I,y_I\) determines the other three actual signed roots in
\(M^{o(1)}\) possibilities by the nonzero pair-sum product; recovered
true gap labels cost only divisor multiplicity. Thus in every other
row the projected point mass and squared \(L^2\) mass of \(h_I\)
are at most \(M^{o(1)}n^{-\rho/2}\). The independent target record
has not been conditioned at all and retains its \(M^{o(1)}n^{-\rho}\)
role projection bound. A fixed \(y_I\) row and the entire target
therefore meet the proof of the separated-twist square sieve, with
any \(0<\theta<\rho/2\).

Crucially *both* reversed tags \(A(h_O,y_I),B(h_O,y_I)\) for this
specific role \(y_I\) are now functions **only of \(O\)**. They are
legal additions to its mask for forward tests. Their exact zeros
have negligible total weight: for fixed \(y_I\) each is a nonzero
monic polynomial of degree three or six in \(h_O\), whose point mass
remains \(M^{o(1)}n^{-\rho}\). More generally either entire reversed
tag can be used as a multiplicative one-side twist; thus a nontrivial
forward \(A,B,AB\) squareclass compared with one reversed channel's
squareclass is tested at the same relative power saving. No conditioning
on \(h_O\) is necessary. Reassembling the weighted rows, then applying
the finite union over all role choices and both orientations, preserves
the original mixed lower. For every forward channel and every reversed
role, all its odd prime divisors outside the **complete tags of that
one reversed role** and the common masks have product \(>n^\tau\)
with \(0<\tau<\theta/4\). The analogous assertion holds backwards.
A mask containing the reverse tags of *all* four roles was never
inserted in this one-root argument: specifying two distinct exact source
roots and \(d\) already leaves divisor-many completions on the genuine
distinct-absolute-root piece.

## 2. Sixteen simultaneously allocated products

Use common masks independent of orientation: on each record put its
true labels, any fixed finite supplied nonzero polynomial-height tags,
the \(h\)-only separating/branch resultants, and the products of all
nonzero sums and differences of two of its four signed scores. Therefore
at a prime outside the common masks at most one of the **eight full
tags in each orientation** can vanish, by the true four-score-sum
argument in the high-rectangle note. Each eligible prime hence has
nonempty odd support of size at most two among all sixteen tested
channels, with any doubleton joining opposite orientations.

Partition eligible primes with nonempty odd support by that exact
support. Put a loop at a channel for its singleton group, and one
undirected edge for each nonempty doubleton group. There are at most
eight incident pair groups per channel. Weight each group by the sum
of \(\log\ell\) over its distinct primes. Call a group large if this
weight is at least \(\tau\log n/12\). A vertex without a large
singleton has at least two large incident pairs: if it has just one,
take the competitor to be its other endpoint's role, and if none take
any reversed role. The entire available odd support outside that
competitor would then have weight at most nine times the small-group
threshold, contrary to §1. This argument removes a competing role's
*two* channels when testing; it does not assume that a singleton
odd-support prime cannot also divide some other full tag to even order.

A connected component of the large-group graph has a loop or ordinary
cycle. Assign the loop to its vertex, or assign cycle edges cyclically
to cycle vertices, then assign a new vertex its edge to its parent
in a spanning forest. Therefore **all sixteen genuine channel vertices
receive distinct large groups**, giving sixteen pairwise coprime
products of odd-valuation primes, each at least \(n^{\tau/12}\).
Within its direction each such whole group is still private against
the other seven entire tags. In the reverse direction an allocated
singleton group might incidentally divide some full tag to even order;
because there can be at most one such full tag at each eligible prime,
one may further select one homogeneous type among at most nine (none,
or one of eight reversed channels), at fixed extra loss in the exponent.
The endpoint and three-root split conclusions at the owner's channel
remain intact. Neither the graph argument nor the disintegration proves
that a new prime is entirely absent from every reversed tag. A dense
abstract bipartite collection of doubleton groups already shows why
the finite allocation argument alone cannot do that.

## 3. Bounded graphs, including both orientations of the same edge

Fix any bounded number of independent records from the two high pools,
or from the same high pool with replacement. To study a particular
unordered edge, fix the other vertices first. All other unordered-edge
channel tags, whenever nonzero, now split into a source-only, a target-only,
and a scalar mask; there are only boundedly many numerical factors.
Their exact zeros can first be removed by the respective marginal bounds
and fixed-degree root tests, using true independent sampling before any
selection. Apply §§1--2 to the one problematic unordered edge with
**both** directions present. A union bound over boundedly many edges
then allocates the sixteen products on every edge, disjoint even from
all raw channel tags of the other unordered edges of this bounded graph.
Either exact source/target projection test uses only the one source root
whose reversed competitors it is screening.

Since every fixed failure probability is power-small, one may also first
take a sufficiently small power number of independent genuine samples and
enforce these conclusions for **every bounded-size subgraph**, by a union
bound at the fixed arity. In that statement the selected prime products
may depend on the chosen bounded subgraph. No single selection globally
private across an entire polynomial-size complete graph, and no new
fourth-scale estimate for a direct row lock, are implied.
