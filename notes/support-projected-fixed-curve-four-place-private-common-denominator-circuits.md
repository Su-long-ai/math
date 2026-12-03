# Genuine private fixed-curve circuits at four native places, with nonzero characteristic-zero boundaries

**Proved forced circuit / common-divisor reduction, not an upper.** A pure-cubic critical-scale counterexample produces \(n^{4+\tau-o(1)}\) distinct original near-zero-defect octuples occurring in bounded-size private circuits, for \(\tau=\tau(\delta)>0\). On a single integer scale and the *same* absolute marked curve \(E_7\), each such circuit has one common signed cancellation pattern in **all sixteen** (four chord columns \(\times\) four designated native primes) reductions. For every column the characteristic-zero sum is provably nonzero. Consequently a single product of four independent root-scale primes divides the denominator norms of four separate nonzero algebraic points computed from disjoint physical root slots. This is prime divisibility of actual bounded-degree algebraic circuit outputs, not a fourth moment of separately completed kernels.

Take the pure-cube, inert-bank case in [the fixed marked curve note](support-four-projected-cubic-chords-on-universal-marked-twists.md) and [the exact powerclass deletion](support-absolute-score-chord-powerclass-erasure.md). The original source has size \(W\ge n^{4+\delta-o(1)}\). In each record the four designated opposing chord scores \(g_j\) have independent cubeclasses relative to \(7\), and the canonical points \(V_j=(X_j/\theta_j^2,Y_j/\theta_j^3)\), \(\theta_j=\sqrt[3]{g_j/7}\) real, are nontorsion on \(E_7\). Under all bank primes \(p\equiv2\bmod3\) in use they have well-defined reductions at the unique choices of cubic roots in \(\mathbb F_p\), not just for the single column assigned to that prime. The different-root and nontorsion cuts come before any arbitrary prime-dependent thinning. Keep the optional one-root-per-raw-residue mask at each designated root-scale prime. Pending records always keep their original eight roots and real \(|d|\le J\).

## 1. Many records at a common native tuple have no overlapping root or cubeclass

Take \(\eta=\min(\delta,1)/8\) for the earlier light-chord-marginal cut. Call two records in conflict if any of their eight actual roots agree, or any cubeclass \(g_i/7\) of one agrees with any of the four classes of the other. This includes self-pairs. Uniformly for a fixed record there are \(O(n^{2+o(1)}\sqrt W)\) conflicting original records. For a specified root, use the true two-slot relation consisting of this root times \(A\), of size \(n\). For a specified cubeclass of an opposing score, use the \(n^{1+o(1)}\)-sized true two-root relation from the uniform Thue input: the rational cubeclass has a polynomial-height representative because it came from a true record. In both cases use the original near-imbalance relation estimate (2), with no prime or other hidden slot dependency. Sum a bounded number of slot choices. Hence the number of pairs in conflict is at most \(W^2 n^{-\delta/2+o(1)}\).

For one random global scale \(C\), let \(Z_{\mathbf p}\) count the accepted records at a four-prime tuple and \(D_{\mathbf p}\) its ordered record pairs in conflict. The earlier first/second moments remain in force. We also have
\[
 \mathbb E_C\sum_{\mathbf p} D_{\mathbf p}
 \ \ll\ W^2 n^{-4-\eta+o(1)} .
\]
For pairs of records with all four *corresponding coordinate values* \(g_i\ne g'_i\), each native \(p_i\) divides one nonzero difference and the common \(C\) residue has probability \(O(1/\prod p_i)\); their total costs \(n^{-4+o(1)}\) per pair. Apply the preceding conflict saving. If some exact coordinate agrees, we can forget the conflict test: one fixed-coordinate diagonal originally has \(\le W^2/n^{1+\eta}\) pairs, while two, three, four have \(\le Wn^{2+o(1)},Wn^{o(1)},Wn^{o(1)}\) respectively. Attach \(n^{-(4-k)+o(1)}\) for the \(4-k\) different coordinates; the weakest saving is \(\eta\). These bounds use the light axes and physical exact fibres, not independence of the four coordinates.

The first moment \(\gg W n^{-o(1)}\), the deterministic \(O(W)\) upper for all attachments per scale, and Markov on the preceding bound and old total \(\sum Z_{\mathbf p}^2\) permit a single \(C\) with large mass, \(\sum Z_{\mathbf p}^2\le W^2n^{-4+o(1)}\), and \(\sum D_{\mathbf p}\le W^2n^{-4-\eta+o(1)}\). Tuples with \(D_{\mathbf p}>W^2 n^{-8-\eta/2}\) number at most \(n^{4-\eta/2+o(1)}\) and carry \(o(Wn^{-o(1)})\) against the first-moment lower by Cauchy (indeed \(Wn^{-\eta/4+o(1)}\)). Delete these and the subpower-threshold tiny fibres as in the earlier proof. Still \(n^{4-o(1)}\) tuples satisfy
\[
 Z_{\mathbf p}\ge Wn^{-4-o(1)},\qquad
 D_{\mathbf p}\le Z_{\mathbf p}^2 n^{-\eta/2+o(1)} .
\]
The independent-set bound \(Z^2/D\) in this conflict graph (self-pairs included) gives a pool \(\mathcal M_{\mathbf p}\) of at least \(n^{\tau}\) records; take \(\tau=\min(\delta,1)/100\), for all sufficiently large \(n\).

All \(8|\mathcal M|\) roots in such a pool are pairwise distinct. All \(4|\mathcal M|\) cubeclasses are **distinct nontrivial** in \(\mathbb Q^\times/\mathbb Q^{\times3}\). Their full span need not have dimension \(4|\mathcal M|\). However all the \(4|\mathcal M|\) associated nontorsion elliptic points, together with \(B_7\), are genuinely \(\mathbb Z[\omega]\)-linearly independent: on the common finite Kummer extension, each distinct cubeclass has its own character, via perfect Kummer duality. Distinctness, not multiplicative linear independence, suffices for the eigenspace argument. No assertion that they lie in \(E_7(\mathbb Q)\).

## 2. One cancellation pattern, not sixteen different modular coincidences

At a good tuple \(p_1,\ldots,p_4\), for each \(r\in\mathcal M_{\mathbf p}\) form the single product-group vector
\[
 {\bf V}(r)=\big(\overline{V_j(r)}\bmod p_i\big)_{1\le i,j\le4}
 \in \prod_{i=1}^4 E_7(\mathbb F_{p_i})^4 .
\]
The finite group has size \(O(n^{16})\) by Hasse. For the entire pool the residue maps can be taken in one common Kummer field: choose a basis of its rational cubeclasses, send their real cube roots to their unique inert-bank \(\mathbb F_p\) values (or unique Hensel lifts), and recover the others multiplicatively with their rational factors. In a basis chosen among the true classes these are units at the chosen place; alternatively use the unique embedding of the real pure-radical subfield into \(\mathbb Q_p\) with those rational radicands. This is compatible across records and commutes with the group additions. On the \(j=i\) diagonal the scale is already the same global \(C\) because of the actual prime attachments; off that diagonal use the canonical local cube root for that chord, not \(C\).

Fix an integer \(k>17/\tau\). While at least half the original independent pool remains, there are more than \(|\prod E_7(\mathbb F_{p_i})^4|\) distinct \(k\)-element subsets. Two different subsets have the same vector sum. Cancel their common records, leaving disjoint nonempty sets \(I,J\) of equal cardinality \(\le k\). Their common signs are used at every one of the sixteen places. One-against-one is impossible: at a diagonal \(i\) equality of normalized points plus the same nonzero scale yields the two true root residues by the birational inverse, and the retained raw mask recovers the actual pair. That would contradict the pool's disjointness. Remove the \(\le2k\) used records and repeat. We obtain \(\gg_\delta n^\tau\) pairwise disjoint genuine circuits at each good prime tuple; every circuit consists of \(2j\) original records, \(2\le j\le k\). This count is a packing, not a claim that an arbitrary given atom is in such a circuit.

For each circuit and each column \(j\) define the characteristic-zero point
\[
 Z_j=\sum_{r\in I}V_j(r)-\sum_{r\in J}V_j(r)\in E_7(K_j),
 \quad K_j=\mathbb Q(\omega,\sqrt[3]{g_j(r)/7}:r\in I\cup J).
\]
It is nontorsion and in particular nonzero by distinct eigenspaces. Every one of \(p_1,p_2,p_3,p_4\) sends \(Z_j\) to the identity at the chosen compatible place. Put
\[
 D_j=N_{K_j/\mathbb Q}(\operatorname{den}_{K_j}(X(Z_j)))\in\mathbb N
\]
where the denominator ideal includes precisely negative finite valuations. Good reduction at a point reducing to the identity forces negative \(X\)-valuation in the fixed integral Weierstrass model. Therefore
\[
 \boxed{\,p_1p_2p_3p_4\mid\gcd(D_1,D_2,D_3,D_4)\,}.
\]
All \(D_j\) are nonzero, of size \(\le n^{O_k(1)}\): each \(K_j\) has bounded degree \(\le2\cdot3^{2k}\), and the fixed-curve height of a sum of boundedly many original polynomial-height points is \(O_k(\log n)\). Importantly the integer \(D_j\) uses **only** the physical root pairs of column \(j\) across the circuit and its common signs; it does not have the selected primes inserted into its definition. The four sets of root slots used by these denominator functions are physically disjoint in the entire circuit. They are *not probabilistically independent*: each eight-root record still satisfies its original exact scalar equation and short ordinary defect.

Each original selected octuple can attach to only \(O(1)\) native prime tuples for the fixed global \(C\), since the four nonzero, polynomial-height integers \(g_i-7C^3\) have boundedly many root-scale prime divisors apiece. Thus the collection contains at least \(n^{4+\tau-o(1)}\) different genuine original records participating in one of these circuits. An upper \(n^{4+o(1)}\) for this participating-record population, uniform for every fixed \(k\), would contradict the projected excess. An unweighted count over all unconstrained lists of \(2k\) records is an entirely different problem. The denominator norm may be large enough to contain the four primes; its nonvanishing alone does not rule out the displayed event.

[Reproducible four-place arithmetic fixture](../experiments/check_fixed_E7_four_place_true_chord_circuit.js) at bfde43586ca155ca5c8dd853834514f098c21851: four genuine integer cubic chords in four different classes, with one fixed curve, common scale 1, and their two-versus-two sum equal at \(17,23,29,41\), but unequal at control \(47\) (left \((17,30)\), right \((9,10)\)). The fixture is one physical *column* of a possible circuit, not a complete four-column/eight-root projected collision or a growing counterexample. It shows why one cannot hope for a deterministic contradiction merely from a nonzero column point being killed at four places.