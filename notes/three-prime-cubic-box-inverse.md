# Three prime cuts on the same genuine eight-root cube

This is a second exact necessary structure for a near-maximal scalar cubic moment. It uses a positive box average on a **multivalued** CRT tensor, not the simple graph or a mixture of independently chosen witnesses. Its residue boxes need not be proper (every modulus need not attain two different values). The actual eight roots, however, are pairwise distinct.

Let \(A\subset [1,M]\cap\mathbb Z\), \(n=|A|\asymp\sqrt M\), and assume
\[
 \int_{\mathbb T}\left|\sum_{x\in A} e(\alpha x^3)\right|^8\,d\alpha
       \ge n^{6-\delta}.
\]
Fix \(0<a<1/15\), choose all three distinct primes \(p_1,p_2,p_3\asymp P=n^a\) (they may all be inert), and put \(R=p_1p_2p_3\). For \(\delta>0\) sufficiently small in terms of \(a\), there are \(\gg P^3/(\log n)^3\) triples of primes, each admitting
\[
 \gg n^{6-14\delta}/R^5
\tag{1}
\]
ordered exact families \(\{x_\epsilon:\epsilon\in\{0,1\}^3\}\) of eight **distinct** roots from \(A\), with
\[
 \sum_\epsilon (-1)^{|\epsilon|}x_\epsilon^3=0,\qquad
 x_\epsilon\bmod p_j\text{ depending only on }\epsilon_j\quad(j=1,2,3).
\tag{2}
\]
The same ordered actual tuple has only \(O_a(1)\) prime labels, even for an improper residue box. Thus across the prime range there are \(\gg n^{6-12a-14\delta}/(\log n)^3\) distinct marked actual tuples. No claim is made that the three residue values have to be independently uniform, or that any ordinary face sum vanishes.

For every selected prime, each of its two four-root faces is balanced with respect to every integral polynomial *modulo \(R\)*: each of the two other coordinates attains each bit once with each sign on that face. This adds three linked partitions of the same eight actual roots into \(2+2\) equal-residue groups. In a single simple octagon one instead has two partitions into four pairs.

## 1. The positive box integral preserves actual roots

Use the complex tensor on three residue sets
\[
 U_\alpha(i_1,i_2,i_3)
   =\sum_{\substack{x\in A\\ x\equiv i_j\; (p_j),\,1\le j\le3}}
                   e(\alpha x^3).
\]
Define \(W(\alpha)\) as its unnormalized box moment, the sum over \(i_j^0,i_j^1\in\mathbb F_{p_j}\) of the eight factors \(U_\alpha(i_1^{\epsilon_1},i_2^{\epsilon_2},i_3^{\epsilon_3})\), conjugated at odd \(|\epsilon|\). It is nonnegative: with the first two coordinate pairs fixed, the summation over the last pair is an absolute square. The repeated Cauchy–Schwarz inequality on the probability spaces \(\mathbb F_{p_j}\) (equivalently, generalized Cauchy–Schwarz for the box norm, pairing one input with seven constants) gives
\[
 W(\alpha)\ge R^2\left|R^{-1}\sum_x e(\alpha x^3)\right|^8
              = R^{-6}|F(\alpha)|^8.
\tag{3}
\]
Each term in the tensor expansion chooses one actual root independently at each occupied corner. A tensor entry is neither treated as one root nor approximated by a complete residue average.

For any integral polynomial \(Q\), multiplying each root phase by \(e(Q(x)/R)\) is a product of three factors in the individual residue coordinates by CRT. They cancel in every box. In particular \(W\) is periodic with period \(1/R\) in \(\alpha\). Moreover
\[
 \int_{\mathbb T} W(\alpha)\,d\alpha
 = \#\{\text{ordered actual root families satisfying (2), before repeating-root deletion}\}.
\]
This uses ordinary orthogonality on the actual *integer* cube score.

## 2. Full orbit saturation and deletion of shared roots

The nonzero discriminants here are simply nonzero signed four-cube scores. A fixed such score, of height \(O(M^3)\), has only \(O_a(1)\) prime divisors in the specified range. Summing nonexact modular four-cube aliases first over the root tuples, then applying Markov, gives
\[
 E_{4,R}(A)\ll n^{4+\delta}/R
\]
outside \(O(P^3n^{-\delta})\) prime triples. The contribution from exact four-cube equality is \(O_\eta(M^\eta n^2)\) by binary factorization, safely below the right side. On these triples the finite fourth-moment orbit sum is \(O(n^{4+\delta})\) uniformly in its base point, by the same triangle inequality as in the [magnetic inverse](crt-magnetic-eight-cycle-inverse.md#2-use-the-same-high-phase-set-and-count-exact-walks). Thus each order-\(R\) orbit has at most \(O(n^{5\delta})\) points in \(\mathcal E=\{|F|\ge n^{1-\delta}\}\). The scalar fourth bound and the eighth-moment hypothesis give \(|\mathcal E|\gg n^{-2-\delta}\). The box weight is at least \(R^{-6}n^{8-8\delta}\) throughout the enlarged set \(\mathcal E+\frac1R\mathbb Z\), of measure \(\gg Rn^{-2-6\delta}\), proving the raw (1).

Repeated **actual** roots in the scalar equation cost \(O_\eta(M^\eta n^5)\), independently of all three primes. A crossing repetition cancels, leaving the sixth moment \(O_\eta(M^\eta n^4)\) and one choice in \(A\). Otherwise impose a specified same-sign repetition, fix five of the seven remaining slots with that repetition already identified, and leave two opposite signs out. Their nonzero cube difference admits only divisor-many possibilities. This counts repeated choices even if their residues would have admitted many lifts: for a fixed ordered actual tuple and fixed prime triple all residue coordinates are determined. Since \(15a<1\), the repeated families are lower order for sufficiently small \(\delta,\eta\). Finally, for each \(p_j\), two distinct roots in one fixed face give a fixed nonzero difference that \(p_j\) must divide, so forgetting the prime labels costs only \(O_a(1)\).

## 3. First carry equations before any lifting count

Choose representatives \(a^{(j)}_u\) of the coordinate residues modulo \(p_j\) with \(a^{(j)}_u\equiv0\bmod R/p_j\), and write the actual corner as
\[
 x_\epsilon=L_\epsilon+R\,d_\epsilon,\qquad
 L_\epsilon=a^{(1)}_{\epsilon_1}+a^{(2)}_{\epsilon_2}+a^{(3)}_{\epsilon_3}.
\]
The uncarried signed score is \(-6\Delta a^{(1)}\Delta a^{(2)}\Delta a^{(3)}\); each increment is divisible by \(R/p_j\), so this whole term is divisible by \(R^2\). The exact equality gives
\[
 \sum_\epsilon (-1)^{|\epsilon|} L_\epsilon^2 d_\epsilon\equiv0\pmod R
 \qquad ((R,6)=1).
\tag{4}
\]
Equivalently, for each modulus \(p_j\),
\[
 (r_j^0)^2\!\sum_{\epsilon_j=0}(-1)^{|\epsilon|}d_\epsilon+
 (r_j^1)^2\!\sum_{\epsilon_j=1}(-1)^{|\epsilon|}d_\epsilon\equiv0\pmod {p_j},
\]
where \(r_j^\nu=a^{(j)}_\nu\bmod p_j\). The actual signed ordinary sums of the two corresponding faces are \(R\) times those two linear forms in \(d\). Thus these are true first-order congruences on ordinary face sums before any complete-residue model. If the roots form an *actual* additively separated proper box, the signed cube score is the product of its three nonzero increments times \(-6\); it is not zero. But congruence-separated boxes can carry, and (4) does not kill all carries.

In fact take \(p_1,p_2,p_3=11,17,23\), \(R=4301\) and
\[
 x_{ijk}=3225+93058 i+104742 j+211871 k-25806\,ijk.
\]
All eight residues modulo \(R\) are different. The signed first moment is \(25806=6R\ne0\), and the signed cubic score is exactly zero. To see the construction, put \(W=X+A+B+C=96R\) and perturb only \(x_{111}\) by \(-6R\). The score vanishes precisely when
\[
 W^3-(W-6R)^3=6ABC.
\]
Here \(A=qr\cdot17\cdot14\), \(B=pr\cdot23\cdot18\), \(C=pq\cdot11\cdot103\), and \(14\cdot18\cdot103=3(96^2-6\cdot96+12)\), which gives the identity after dividing by \(6R^3\). The exact-check script verifies every modular face restriction, the combined equality, and the nonzero defect. This finite witness is not claimed to give the asymptotic count.

## Remaining task

A direct upper bound for (2) by choosing the six residue coordinates, then exposing six corners and completing a signed binary difference is \(O_\eta(M^\eta n^6/R^4)\) on typical triples after cells are capped at \(n^{1+O(\delta)}/R\). One chooses two residues per modulus (six scalar labels), not eight independent ones. There is still a factor \(R\) missing. The balanced face relations are stronger input, not already this saving. In particular the two-point face-label case cannot just be imposed by definition, and (4) alone only sees first-order carries. A uniform arithmetic bound on the summed lifts, or a positive spectral statistic separating proper boxes from all residue-collapse classes, would be new input.
