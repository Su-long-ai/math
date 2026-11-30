# Long actual CRT walks at a near-maximal cubic moment

This is an independent exact correlation extracted from the same input. It does not assume a modular bin model or nonvertical norm-slope selection. It also does not assert an upper bound for the extracted configurations. In particular the cycles below are generally longer than an eighth-moment tuple.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\asymp\sqrt M\), \(F(\alpha)=\sum_{x\in A}e(\alpha x^3)\). Suppose
\[
 \int_{\mathbb T}|F|^8\ge n^{6-\delta}.
\]
Fix \(0<\kappa<1/4\), \(P\asymp n^{1-\kappa}\), and choose a fixed integer \(k\ge 10/\kappa\). Take \(\delta>0\) sufficiently small in terms of \(k,\kappa\), for example \(\delta<1/(1000k)\) and \(20\delta<\kappa\). Put \(J=\lceil4/\kappa\rceil\). For \(\gg P^2/(\log n)^2\) distinct prime pairs \(p,q\asymp P\) (both may be inert), a common actual subset of \(A\) for that pair contains at least
\[
 \gg \frac{n^{2k-2-(2k+1)\delta}}{P^{2k}}
\tag{1}
\]
ordered alternating closed walks of length \(2k\) in its \(p\)- and \(q\)-residue incidence graph, with **exact zero signed cube total**. After deleting lower-order mass, each walk simultaneously:
* has more than \(2k-J\) distinct graph vertices and more than \(2k-J\) distinct root edges;
* has more than \(2k-2J\) distinct root edges with nonzero net signed multiplicity;
* is not edge-neutral: its signed cube equation is a genuine relation on the latter distinct actual roots, not a cancellation of each root with itself.

The latter active coefficient array \((m_x)\) is balanced at every \(p\) row and every \(q\) column:
\[
 \sum_{x\equiv r\bmod p}m_x=0,\qquad
 \sum_{x\equiv s\bmod q}m_x=0 .
\]
In particular \(\sum_x m_xQ(x)\) is divisible by \(pq\) for **every integral polynomial** \(Q\). Its actual ordinary sum is a multiple of \(pq\) in \([-2kM,2kM]\), hence lies in a list of \(O_k(1+n^{2\kappa})\) exact possibilities. The prime pairs are selected before any walks and the argument never compares arbitrary locally chosen walk witnesses across two primes.

## 1. Trim one true CRT graph, not two independent root multisets

For any positive integer \(m\) let \(W_m\) count ordered actual distinct pairs from \(A\) having equal residue modulo \(m\). For primes near \(P\), \(\sum_p W_p\ll n^2\) and \(\sum_{p\ne q}W_{pq}\ll n^2\), since each nonzero integer root difference of size \(O(n^2)\) has only \(O(1)\) prime factors at that scale. Except for \(O(P n^{-\delta})\) primes, \(W_p\le n^{2+\delta}/P\); except for \(O(P^2n^{-\delta})\) pairs, \(W_{pq}\le n^{2+\delta}/P^2\). There are many admissible distinct prime pairs by the prime number theorem in a fixed progression.

For one admissible \((p,q)\), delete all roots in \(p\)- or \(q\)-classes whose original size exceeds \(\lceil n^{1+4\delta}/P\rceil\), and remove every root in a CRT class modulo \(pq\) of size at least two. The first two deletions cost \(O(n^{1-3\delta})\); the last costs \(W_{pq}\), since a class of size \(a\ge2\) has \(a\le a(a-1)\). Thus the losses are \(o(n^{1-\delta})\), using \(2\kappa+\delta<1-\delta\). The graph whose sides are \(r\bmod p,s\bmod q\), with one edge per retained root \(x\) from its two residues, is now simple, has at most \(O(P)\) vertices on each side and maximum degree \(\Delta\ll n^{\kappa+4\delta}\). The actual value \(x\) itself labels the edge. Different edges have different actual roots.

## 2. The weighted trace gives an exact signed relation

Let \(U_\alpha\) be the rectangular matrix whose edge entries are \(e(\alpha x^3)\) and other entries zero. Pairing with the normalized all-ones vectors in its row and column spaces gives
\[
 \|U_\alpha\|_{\rm op}\ge
 \frac{\left|\sum_{x\ {\rm retained}}e(\alpha x^3)\right|}{\sqrt{pq}} .
\]
The common large set \(\mathcal E=\{|F|\ge n^{1-\delta}\}\) has measure \(\gg n^{-2-\delta}\), by the unweighted fourth-moment divisor bound. On \(\mathcal E\) the edge sum is still \(\gg n^{1-\delta}\). Pointwise the trace \(\operatorname{tr}((U_\alpha U_\alpha^*)^k)\) is nonnegative and at least \(\|U_\alpha\|_{\rm op}^{2k}\). Its expansion is exactly the signed exponential sum over ordered alternating closed walks in this specific graph. Integrating over the whole torus therefore counts only walks whose actual signed cube total is zero. Integrating its lower bound over \(\mathcal E\) proves (1). Here the common \(\alpha\) is used before the integral; local congruence equality is not substituted for exact scalar equality.

## 3. What cancellation and repetition can actually be removed

For each bounded length, there are only \(O_k(1)\) unlabeled equality types of vertices and edges of a walk. Its image graph is connected. If the image has \(v\) vertices, choose a starting vertex in \(O(P)\) ways and each new vertex along a spanning tree in at most \(\Delta\) ways, giving \(O_k(P\Delta^{v-1})\) possibilities. Structural inequalities may now be compared against the lower bound (1), regardless of whether the counted upper-bound walks obey the cube equation.

If \(v\le 2k-J\), this budget is \(o((1))\): at main powers of \(n\) its exponent minus that of (1) is at most
\[
 3-(J+2)\kappa+(10k+1)\delta<0.
\]
A walk with at most \(2k-J\) edges has at most \(2k-J+1\) vertices, since it is connected, and its bound still saves at least a fixed small power by the choice \(J\ge4/\kappa\). If \(a'\) edges have nonzero net signed multiplicity, all other distinct edges are visited at least twice. Thus the total number of distinct edges is at most \(k+a'/2\). For \(a'\le 2k-2J\) this reduces to the already negligible small-edge class. The completely neutral case in particular has at most \(k\) distinct edges, all hidden trivial cancellations, and is removed. These estimates count actual labeled root edges, not free residue pairs after an artificial completion.

Every row or column vertex of a closed walk has the same number of alternating incoming and outgoing signed root occurrences, which proves the asserted coefficient balances. This extends immediately to any integral polynomial label modulo \(p\) or \(q\), without requiring roots have any particular cube-map property at those primes. If one fixes an entire nonneutral actual ordered tuple, the possible prime labels of its balances are bounded in terms of \(k\): any nonzero coefficient root must have a distinct partner of opposite sign in the same row, so \(p\) divides at least one nonzero ordinary difference from a bounded list; the same holds for \(q\). The labels cannot be counted at all primes merely because the cubic sum is zero.

## Remaining estimate

For \(\kappa\) small and \(k\) fixed but large relative to \(1/\kappa\), the extracted walk has nearly all its edges active. It need not be a simple cycle or have \(2k\) distinct roots; the deletion above does not provide that. The active signed flow decomposes into simple alternating cycles, but individual cycle scores need not vanish if more than one cycle participates. An upper bound for this genuinely exact, same-input walk family below (1), or a trace variant giving multiple independent scalar equations on overlapping actual paths, would be useful. The two ordinary residue balances only constrain one scalar total modulo \(pq\); their thin ordinary range alone does not prove such an upper bound.

## 4. CRT gauge amplification and true joint moments

For inert \(p,q\), the cube map is a permutation modulo \(pq\). The retained CRT root set \(A_{p,q}\) is injective modulo \(pq\), so for any \(\alpha\)
\[
 \sum_{j\bmod pq}|F_{A_{p,q}}(\alpha+j/(pq))|^2=pq\,|A_{p,q}|\le pq\,n.
\tag{2}
\]
Moreover the trace and operator norm of \(U_\alpha\) are **periodic** with period \(1/(pq)\): for every integral polynomial \(Q\), adding the phase \(e(Q(x)/(pq))\) on each CRT edge factors as a unit-modulus multiplier depending only on the row and one depending only on the column, by the Chinese remainder theorem. Those two diagonal unitary multiplications preserve singular values.

For a lift of a fixed quotient point \(\alpha\bmod (1/(pq))\), at most \(O(pq\,n^{-1+2\delta})\) of its \(pq\) shifts can lie in the original \(\mathcal E\), since deletion costs \(o(n^{1-\delta})\) and (2) bounds their squared amplitudes. Therefore
\[
 \left|\mathcal E+\tfrac1{pq}\mathbb Z\right| \gg n^{1-2\delta}|\mathcal E|\gg n^{-1-3\delta}.
\tag{3}
\]
The cubic-only count (1) is consequently improved by \(n^{1-2\delta}\). This is a gain from the **same** retained CRT-injective vertices, not an estimate resulting from comparing large frequencies on unrelated roots.

There is also a true joint-moment version. Give an edge phase \(e(\alpha x^3+\beta x+\gamma x^2)\). On \(\alpha\in\mathcal E\), \(|\beta|\le c n^{-\delta}/M\) and \(|\gamma|\le c n^{-\delta}/M^2\), with \(c\) small, the sum on all retained edges remains \(\gg n^{1-\delta}\) by the elementary Lipschitz bound. Translate these \(\beta,\gamma\) intervals independently using unitary phases of period \(1/(pq)\), and use (3) in \(\alpha\). The total measure of the three-dimensional translated set is
\[
 \gg n^{-1-3\delta}\cdot\frac{(pq)^2 n^{-2\delta}}{M^3}
 \asymp n^{-3-4\kappa-5\delta}.
\]
The \(\beta,\gamma\) translates of the short intervals are disjoint up to boundary null sets, as \(pq\ll M\) and the widths are smaller than \(1/(pq)\). Joint integration now forces **all three actual signed totals of degrees \(1,2,3\) to vanish**, giving the lower bound
\[
 \gg n^{\,2k\kappa-3-4\kappa-(2k+5)\delta}.
\tag{4}
\]
The same spanning-tree subtractions show that first, second and third moment equality in (4) can be attained simultaneously by nonneutral walks with more than \(2k-J'\) graph vertices and distinct edges and more than \(2k-2J'\) active edges, for \(J'=\lceil 7/\kappa\rceil\) and sufficiently large fixed \(k\) relative to \(J'\). Terms with all zero net edge coefficients are still negligible. The trace is genuinely nonnegative before integration, so the periodic replication does not require the unweighted scalar \(F\) itself to be large on every copied arc.

## 5. Cheap exact flags on small CRT quotient coordinates

Let \(i(r)\) and \(j(s)\) be the fixed representatives in \([0,p)\), \([0,q)\) such that \(x=q\,i(r)+p\,j(s)\pmod{pq}\) on edge \((r,s)\). Write
\[
 x=q i(r)+p j(s)+pq\,d(x),\qquad |d(x)|\ll 1+M/(pq).
\]
The signed circulation always annihilates arbitrary functions of \(r\) or \(s\) alone. Thus exact zero first moment is equivalent to \(\sum m_x d(x)=0\). One may put independent phase coordinates for each \(d(x)^j\), \(1\le j\le d_0\) fixed, keeping their amplitudes small via intervals of lengths \(\asymp n^{-\delta}(1+M/(pq))^{-j}\). Integrating the trace forces these quotient moments **exactly** at cost the product of those lengths, with no change to the actual graph. This can be combined with the gauge lower bounds but does not force a Newton diagonal: when the number of moments is comparable to the walk length, its quadratic measure cost dominates. These small-height exact constraints offer another projection of the still-open walk count rather than an upper estimate.

## 6. A finite nonneutral joint-moment example and a cube-model limitation

Joint cancellation does not make each individual simple-cycle score zero. For example, take \(p=11,\ q=17\) and the 16 roots
\[
 x_{\boldsymbol\epsilon}=100+11\epsilon_1+17\epsilon_2+22\epsilon_3+44\epsilon_4
 \qquad(\boldsymbol\epsilon\in\{0,1\}^4)
\]
with signed multiplicities \((-1)^{\sum\epsilon_i}\). They are injective modulo \(pq\) and form the full \(K_{2,8}\) on two \(p\)-rows and eight \(q\)-columns. Each column joins the two rows in one of the two possible directed orientations, with four columns in each direction. Alternating these directions gives one connected actual Eulerian walk using all 16 edges once. The signed sums of the first three powers vanish by the four finite differences, and no four-cycle in this graph has zero signed cube score: each is a mixed second finite difference of \(x^3\) with nonzero horizontal increments and positive symmetric center. Thus the exact zero of the long closed walk really can be a relation between several nonzero simple-cycle scores.

Conversely, suppose a full distinct signed additive cube \(x_\epsilon=x_0+\sum_{j=1}^d a_j\epsilon_j\) is balanced modulo \(p\) and modulo \(q\), and its CRT graph is injective and **two-regular**. Its signed character sum at \(1/p\) is \(e(x_0/p)\prod_j(1-e(a_j/p))=0\), so some generating step \(a_i\) is divisible by \(p\); similarly some \(a_j\) is divisible by \(q\). The indices are different since a common \(pq\)-divisible step would violate injectivity. Two-regularity means that flipping these respective coordinates gives the unique two neighbors in the row/column classes. The flips commute, so the graph consists exactly of disjoint \(K_{2,2}\)'s, one for each choice of the other \(d-2\) bits. Thus this simple additive-cube mechanism cannot alone account for any one connected long simple CRT cycle. Neutral connecting edges or higher graph degree can change that conclusion, as the concrete \(K_{2,8}\) example demonstrates. None of these examples meets the asymptotic near-maximal forcing lower bound.

## 7. A bounded cycle-rank relation with some genuinely long simple cycle

The near-injectivity pruning also bounds the complexity of the **active circulation**, independently of \(k\). After Section 3 use \(J\), or after the joint variant use \(J'\); denote the relevant constant by \(J_0\). There are at most \(J_0\) distinct neutral edges, since more than \(2k-2J_0\) active edges already require that many traversals and each neutral edge consumes at least two. Removing neutral edges loses at most \(2J_0\) graph vertices and can create at most \(J_0+1\) nonempty components. Thus its active support has cycle rank
\[
 e_{\rm act}-v_{\rm act}+c_{\rm act}\le 4J_0+1.
\]
Orient its edges by the sign of their nonzero net coefficients. The remaining positive integral flow decomposes into directed simple cycles with positive integer multiplicities, by repeatedly subtracting the minimum coefficient along one simple cycle. At each step at least one active edge dies and is absent from all subsequent cycles; hence the chosen cycle vectors are linearly independent (verify coefficients in order on such disappearing edges). Their number is at most the cycle rank above, because all are flows in that active graph. Their sum, with their multiplicities, is the original coefficient vector.

In particular every retained relation in the joint version is a nontrivial relation of the signed first three power sums of at most \(4J'+1=O_\kappa(1)\) actual simple CRT cycles. Since their union contains all \(>2k-2J'\) active edges, at least one simple cycle has length \(>(2k-2J')/(4J'+1)\). The number of cycles in the relation is bounded independently of how large the fixed walk length is taken. There is no cancellation of an edge with its own opposite orientation in this decomposition. The individual simple-cycle power-sum vectors need not vanish, as the preceding finite example shows. An upper bound must address this genuine, bounded-rank coupling rather than only simple cycles with zero score.
