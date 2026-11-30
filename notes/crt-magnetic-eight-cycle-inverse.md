# A near-maximal cubic moment forces genuine eight-edge CRT relations

This strengthens the long-walk inverse to an exact **eight-root** stratum. The proof uses a finite weighted nonbacktracking matrix, so cyclic tails cannot contaminate the extracted count. No arithmetic upper bound for the full extracted stratum is claimed.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\asymp\sqrt M\), and assume \(\int_{\mathbb T}|\sum_{x\in A}e(\alpha x^3)|^8\ge n^{6-\delta}\). Fix \(1/3<\kappa<1/2\), \(P\asymp n^{1-\kappa}\), and \(\delta>0\) sufficiently small in terms of \(\kappa\), with \(2\kappa+2\delta<1\) and \(30\delta<3\kappa-1\). For \(\gg P^2/(\log n)^2\) pairs of distinct inert primes \(p,q\asymp P\), form the same true simple CRT root graph after the deletions in [the alternating trace note](crt-alternating-trace-inverse.md). Then there are
\[
 \gg n^{6\kappa-14\delta}
\tag{1}
\]
ordered configurations of **eight pairwise distinct actual roots** in that graph of either of these forms:

1. A simple alternating eight-cycle, with zero signed cubic score.
2. Two four-cycles meeting at exactly one vertex, with the sum of their two oriented signed cubic scores zero.

The first and second forms may both contribute. In both cases the entire signed ordinary defect is a multiple of \(pq\). For the second, each of the two square defects is separately a multiple of \(pq\). Every fixed actual marked configuration has only \(O(1)\) prime labels, because one nonzero root difference in each orientation is divisible by the corresponding prime. Thus the total over the pair range gives \(\gg n^{2+4\kappa-14\delta}/(\log n)^2\) genuinely labelled configurations, with bounded multiplicity even after forgetting the prime labels.

Neither the figure-eight nor the possible ordinary defect zero is absent by definition. The conclusion is a more constrained necessary structure for a near-maximal scalar moment, not an upper bound.

## 1. Finite magnetic Ihara–Bass determinant, including complex eigenvalues

For a simple undirected graph, orient each edge in both directions; denote an oriented edge by \(e\), its reversal by \(\bar e\), and its origin and terminus by \(o(e),t(e)\). Put unit complex weight \(w(e)\) on each oriented edge with \(w(\bar e)=\overline{w(e)}\). In the CRT bipartite graph choose \(w(e)=e(\alpha x^3)\) on edges oriented from a \(p\) row to a \(q\) column and the conjugate in the other direction. The weighted vertex adjacency \(\mathcal H\) is Hermitian. The matrix on oriented edges
\[
 \mathcal B_{ef}=w(f)\boldsymbol1_{t(e)=o(f),\,f\ne\bar e}
\]
gives **cyclically** nonbacktracking walks in \(\operatorname{tr}\mathcal B^\ell\), including the seam condition at last/first edge. There are no tails to remove.

Here is a finite determinant proof of the needed spectrum control. Let \(N\) be the number of vertices and \(m\) the number of unoriented edges, and \(\mathcal D\) the diagonal degree matrix. Define \(L_{e,v}=\boldsymbol1_{t(e)=v}\), \(R_{v,f}=w(f)\boldsymbol1_{o(f)=v}\), \(J_{e,f}=w(f)\boldsymbol1_{f=\bar e}\). Then \(\mathcal B=LR-J\), \(J^2=I\), \(RL=\mathcal H\), and \(RJL=\mathcal D\). Use \((I+zJ)^{-1}=(I-zJ)/(1-z^2)\), \(\det(I+zJ)=(1-z^2)^m\), and the determinant identity \(\det(I+UV)=\det(I+VU)\) to obtain
\[
 \det(I-z\mathcal B)=(1-z^2)^{m-N}
    \det\bigl(I-z\mathcal H+z^2(\mathcal D-I)\bigr).
\tag{2}
\]
This argument is initially for \(z^2\ne1\), and then holds as a rational-function identity. In the retained CRT graphs \(m>N\) for sufficiently large \(n\), because the retained root count is \(n-o(n)\) while \(N=O(P)\).

Let \(\Delta\) be the maximal vertex degree. A nonreal eigenvalue \(\lambda\) of \(\mathcal B\) comes from the quadratic pencil
\(\lambda^2 I-\lambda\mathcal H+\mathcal D-I\). For a unit complex vector \(v\) in its kernel, the scalar equation is \(\lambda^2-a\lambda+d=0\), with \(a=\langle\mathcal H v,v\rangle\in\mathbb R\) and \(d=\langle(\mathcal D-I)v,v\rangle\le\Delta-1\) real. Its nonreal roots are conjugate, so \(|\lambda|\le\sqrt{\Delta-1}\). There are at most \(2N\) nonreal eigenvalues with multiplicity, since the other possible factors of (2) have real roots \(\pm1\).

If the largest eigenvalue \(s\) of \(\mathcal H\) satisfies \(s\gg\sqrt\Delta\), the Hermitian pencil \(\lambda^2 I-\lambda\mathcal H+\mathcal D-I\) has a negative eigenvalue at \(\lambda=s/2\) (test a unit \(s\)-eigenvector) and is positive definite for sufficiently large real \(\lambda\). Continuity gives a real eigenvalue \(\lambda\ge s/2>1\) of \(\mathcal B\). The real eigenvalues all have nonnegative eighth powers; the possible negative or complex contributions in the trace have total absolute value \(O(N\Delta^4)\). Consequently
\[
 \operatorname{tr}(\mathcal B^8)\ge (s/2)^8-O(N\Delta^4)
 \quad(s\gg\sqrt\Delta),\qquad
 \operatorname{tr}(\mathcal B^8)\ge-O(N\Delta^4)\quad\text{always}.
\tag{3}
\]
The trace is real (reverse every walk). The strict pointwise positivity of the long-walk trace is not silently assumed here.

## 2. Use the same high phase set and count exact walks

In the CRT graph \(\mathcal H\) is the magnetic block adjacency, so its largest eigenvalue equals the largest singular value of the rectangular edge matrix. On the common \(\mathcal E\) of the preceding note, this is \(\gg n^{1-\delta}/P\gg n^{\kappa-\delta}\), while \(\sqrt\Delta\ll n^{\kappa/2+2\delta}\). The trace weights are invariant under shifting \(\alpha\) by \(1/(pq)\), by the CRT row/column gauge for \(x^3\); equivalently, every such walk's signed cube total is divisible by \(pq\). Here a modular **fourth** moment improves on the Parseval amplification. Write \(R=pq\) and \(E_{4,R}(A)\) for the number of quadruples in \(A^4\) whose signed sum of cubes vanishes modulo \(R\). On all but \(O(P^2n^{-\delta})\) pairs one has
\[
 E_{4,R}(A)\ll n^{4+\delta}/P^2.
\tag{4}
\]
Indeed, the exact part is \(O_\eta(M^\eta n^2)\) by binary cubic factorization; the right side has size \(n^{2+2\kappa+\delta}\). Every nonzero integer four-cube score is \(O(M^3)\), has only \(O(1)\) primes of size \(P\) as divisors, and contributes to only \(O(1)\) pairs. Summing those \(O(n^4)\) aliases first and then using Markov proves (4). Intersect these good pairs with all the root-deletion good pairs before selecting any actual configurations.

For the actual retained root set \(A'\) and every real \(\alpha\), finite orthogonality and the triangle inequality imply
\[
 \sum_{j\bmod R}\big|F_{A'}(\alpha+j/R)\big|^4\le R E_{4,R}(A)
       \ll n^{4+\delta}.
\]
Thus at most \(O(n^{5\delta})\) points in one \(R\)-translate orbit can lie in the original \(\mathcal E\), because all the deletions together cost \(o(n^{1-\delta})\). Replicating by the CRT gauge, the large singular-value set has measure at least
\[
 \left|\mathcal E+\tfrac1R\mathbb Z\right|\gg R n^{-5\delta}|\mathcal E|
      \gg n^{-2\kappa-6\delta}.
\tag{5}
\]
This uniform bound on one orbit follows by averaging over prime pairs for the **same** \(A\); it is not an equidistribution assumption within a residue graph.

Integrating (3) over the whole torus gives
\[
 \int_{\mathbb T}\operatorname{tr}(\mathcal B^8)\,d\alpha
 \gg n^{6\kappa-14\delta}-O(n^{1+3\kappa+16\delta}).
\]
Exact orthogonality selects genuine cubic-zero cyclically nonbacktracking walks; no modular cube equality is substituted. The error is lower order by \(30\delta<3\kappa-1\). This improves the Parseval-only range \(2/5<\kappa<1/2\) to \(1/3<\kappa<1/2\).

## 3. Prune all repeated-root and extra-intersection shapes

A cyclically nonbacktracking eight-walk in a simple bipartite graph is either a simple eight-cycle or a concatenation of two simple four-cycles at a common vertex. Indeed a repeated vertex splits the walk into two even closed walks, neither of length two (which would contain an immediate reversal). Both segments therefore have length four. A nonbacktracking closed walk of length four is a square.

If the two squares are identical and oppositely oriented, the concatenation immediately backtracks at the join, forbidden. If they are identical and similarly oriented, zero total forces that square's score itself to be zero. Fix two consecutive actual root edges in \(O(n\Delta)\) ways. The remaining two edges must give a specified nonzero difference of cubes, hence have \(O_\eta(M^\eta)\) possible root pairs. The specified difference is nonzero because the first two consecutive edges are distinct and have opposite signs. This class is negligible against (1).

If the two squares are not identical but share at least two graph vertices, their union has \(v\le6\) vertices. Choose a vertex exclusive to one square, necessarily of degree two in the union. Removing it and its two incident edges leaves a connected graph (the remainder of the same square is a path meeting the other square). The remaining \(v-1\) graph vertices can be chosen by a spanning tree in \(O(P\Delta^{v-2})\le O(P\Delta^4)\) ways. Their actual edges are determined uniquely by the simple CRT graph, even when an edge occurs twice in the walk. The two unknown actual root labels incident to the removed vertex have opposite signs along the square. Their stipulated cubic difference is nonzero, or else the two different edges would have the same root. Thus they have divisor-many lifts, uniformly. This gives \(O_\eta(M^\eta n^{1+3\kappa+16\delta})\) for every such shape, which is negligible when \(\delta,\eta\) are sufficiently small compared with \(3\kappa-1\). There are only boundedly many shapes and ordering conventions.

The remaining square pairs meet in exactly one vertex and therefore have eight distinct edges, as do the simple eight-cycles. This proves (1) in exactly the stated forms.

## Missing arithmetic step

Both remaining classes are true original eight-root scalar equalities with two independent residue matchings. In the square-pair class one needs control of the **exact score energy of squares at a common vertex**, not merely the number of squares. A direct count of the first square and then two incident edges at the common vertex of its partner gives \(O_\eta(M^\eta n^{1+4\kappa+O(\delta)})\), one small power above (1) even as \(\kappa\to1/2\) from below. For the simple-cycle class, the two opposite length-four paths share an exact scalar score; bounding that same-endpoints score multiplicity below \(n^{3\kappa-1-O(\delta)}\) would yield the required saving. The ordinary defect is constrained modulo \(pq\), not fixed, and we do not have such a path bound. A cyclic tail budget, deterministic emptiness argument, or independent mod-prime geometry cannot substitute for it.


For a square with ordinary defect \(H\) and cubic score \(t\), both are multiples of \(pq\). Write its two oriented \(p\)-vertical chords as \(x\to x+h_1\) and \(y\to y+h_2\), with the two chord scores subtracted. Because the chords have the same ordered column residues, \(h_1\equiv h_2\not\equiv0\pmod q\). Therefore their ternary norm factors \(Q_i=a_i^2+a_i b_i+b_i^2\) are congruent modulo \(q\), and the symmetric assertion holds horizontally. A square with prescribed nonzero \(t\) and equal **exact** norms is divisor-bounded: \(t=Q(h_1-h_2)\), \(Q\mid t\) and each binary norm fibre is divisor-bounded in the Eisenstein integers. Equal exact chord lengths are likewise divisor-bounded by the difference-of-squares factorization of the chord centers at a fixed length dividing \(t\). At a prescribed common vertex and prescribed \((H,t)\), a square has \(O_\eta(M^\eta\Delta)\) lifts: choose its root incident at that vertex, and the three remaining signed roots have fixed ordinary and cubic sums. Their three pairwise sums have fixed product. The degenerate case of a vanishing pairwise sum cannot repeat opposite signs because the roots are distinct, or cancel two positive roots. These checks control such *fixed* labelled branches of the figure-eight, not the varying \(H\).

The finite checks [crt_magnetic_trace_checks.py](../experiments/crt_magnetic_trace_checks.py) verify the polynomial determinant at finite-field points, the walk expansion and all five intersection types, and the modular fourth orthogonality by exact integer counts. They are not evidence of an asymptotic upper bound.
