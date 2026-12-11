# A positive, quotient-clean obstruction to the scalar version of Lai–Wu's last graph lemma

Lai–Wu [arXiv:2611.32210v2](https://arxiv.org/html/2611.32210v2), Propositions 2.2–2.4 and §§4–5, give a strong **two-coordinate** sparse restriction estimate. The final small-common-neighbour step is not a scalar lemma obtainable merely from prime-labelled genuine chords, clean quotients, or escape from low-degree polynomial menus. This note gives a growing actual positive-cube counterexample to that export. It does **not** refute their actual planar theorem, assert their initial numerical supply conditions on a scalar graph, or give an unrestricted eighth-moment counterexample.

## 1. Actual positive integer vertices with one score and nonconstant true horizontal sums

The source identity is [Choudhry, *Integers* 24 A26 (2024), equation (6)](https://math.colgate.edu/~integers/y26/y26.pdf),
\[
 (3z^6+3z^3+1)^3+(-3z^6-3z^3)^3+(-3z^4-2z)^3+(-z)^3=1.
\]
Take a growing integer \(m\) and choose a prime \(L\equiv11\bmod12\) in \([100m,110m]\), available by the prime number theorem in this fixed progression. At true integer \(j\in J_-=[10m,11m]\) or \(J_+=[12m,13m]\), substitute \(z=-j/L\) and multiply the four raw roots by \(L^6\). The resulting **positive integer** roots are
\[
 A_j=L^6-B_j,\quad B_j=3L^3j^3-3j^6,\quad
 C_j=2L^5j-3L^2j^4,\quad D_j=L^5j .
\]
They lie in four separated magnitude bands, since \(0.09<j/L<0.14\), and each sequence is strictly monotone there. Thus every two different parameters give eight distinct roots in this fixed raw alphabet. Their exact summed cube score is \(L^{18}\), but their true summed raw value
\[
                         L^6+3L^5j-3L^2j^4
\]
increases strictly with \(j\). In particular none of the edges between these two parameter sets comes from the planar equal-raw-sum slice.

There is no generic hidden proper cancellation. Before changing the parameter, any nonempty proper subset of the four cube polynomials is nonconstant. Indeed one of the first two terms but not the other has uncancelled degree 18; both cancel their leading terms but give degree 12 unless the third is also present. With the first three present their sum is \(1+z^3\); only the fourth makes it constant. Subsets using neither of the first two are likewise nonconstant. This property survives the actual substitution and scaling. At fixed terminal parameter one may delete the \(O(1)\) possible source parameters satisfying any proper subset equality; if one side's subset is empty or the whole vertex and the other proper, positivity already excludes the equality. Thus globally only \(O(m)\) candidate edges are lost to properness. The statement concerns actual integer cube words, not just abstract scores.

## 2. One true quotient and genuinely prime edges, with clean complementary triples

Use the common exact quotient \(q_0=L^5\). The raw labels \(D_j\) coincide modulo \(q_0\), but are natural distinguished roots and are not in the complementary triples below. Every other raw label belongs to the clean set \(A_{q_0}\) in the sense of [Lai–Wu §4](https://arxiv.org/html/2611.32210v2): it is the unique original raw label in its residue modulo \(q_0\).

Indeed \(A_j,B_j\) are units modulo \(L\); \(C_j\) has exact \(L\)-adic valuation two, and \(D_j\) is zero modulo \(q_0\). For different \(i,j<L\),
\[
 B_j-B_i=3(j^3-i^3)(L^3-j^3-i^3).
\]
The first factor is a unit modulo \(L\) because \(L\equiv2\bmod3\) and \(i\ne j\bmod L\), and the second is a nonzero integer of absolute value \(<L^3\). Thus there is no \(B\)-collision modulo \(L^5\), nor \(A\)-collision since \(A=L^6-B\). A cross \(A/B\) collision modulo even \(L\) forces \((i^3/j^3)^2=-1\bmod L\), impossible since \(L\equiv3\bmod4\). Finally a \(C\)-collision modulo \(L^5\) would require \(L^3\mid j^4-i^4\), whereas \(j-i\), \(j+i\) and \(j^2+i^2\) are all nonzero modulo \(L\) in the drawn parameter windows. The two triples on every graph edge are therefore genuinely quotient-clean, even though the marked chord endpoints are not.

Set the actual complementary positive triple score \(P_j=A_j^3+B_j^3+C_j^3=L^{18}-L^{15}j^3\), and use the scalar rescaled vertex \(x_j=P_j/q_0=L^{13}-L^{10}j^3\) (the common residue is zero). A directed edge from \(s\in J_+\) to \(t\in J_-\) with \(h=s-t\) prime corresponds to the true full score equality
\(P_s+D_s^3=P_t+D_t^3\), with the real scaled chord
\[
           x_t-x_s
             =h(D_s^2+D_sD_t+D_t^2),\qquad
             D_s-D_t=q_0 h .
\]
Keep primes \(h\) in a fixed dyad \([K,2K]\) with \(K\asymp m\) meeting the interior of \([m,3m]\), and remove the \(O(m)\) improper edges. Every graph edge has an actual prime dividing its scalar difference; primes of distinct in-neighbours or out-neighbours at one vertex are distinct. Raw height is \(M\asymp L^6\), and \(\max|x_j|\ll M^3,\ K\asymp M^{1/6},\ q_0\asymp M/K\). These are authentic cubic chords in a single fixed quotient, not arbitrary integer multiples.

The motif can be padded to the actual critical \(M\asymp n^2\) by adding \(\asymp L^3\) positive low roots in an interval beginning at 1, different modulo \(q_0\) and omitting the \(O(m)\) reserved motif residues. Then the clean complementary residues remain clean. The resulting full positive scalar eighth moment is still at the old endpoint \(n^{5+o(1)}\), not an excess example: the low interval has that upper by Hua and lower by Cauchy on its \(O(n^3)\) four-score range; the separate motif has only \(O(n^{1/3})\) roots and negligible eighth moment by its trivial count. Combine their norms by Minkowski. This optional padding does not change the labelled graph.

## 3. Exact failure of the proposed scalar algebraic step

There are \(\asymp m^2/\log m\) retained edges: in a positive-length interior part of this prime dyad the standard prime count applies, and each such gap has \(\gg m\) parameter pairs; the upper is immediate. Thus \(|V|\asymp m\) and the average outdegree \(D\asymp m/\log m\). Removing sources below \(D/2\) still leaves \(\gg m^2/\log m\) edges. Convexity of ordered five-neighbour tuples then yields five actual distinct terminal vertices with
\[
                               |\mathcal U|\gg m/(\log m)^5
\]
common incoming sources of that degree. Their whole edge stock is genuine as above.

Take \(H=M^{1/8}\asymp m^{3/4}\). A nonzero *univariate* polynomial of degree \(\le C_*H\) contains at most \(C_*H\) distinct scalar chord values, automatically \(o(D)\). Thus removing a low degree polynomial's zero set is not the missing step; by the proved example no nonzero scalar polynomial of degree \(O(H)\) can even vanish on all the actual common incoming vertices for the five chosen terminals. In particular the desired bound \(|\mathcal U|\ll |V|H/D\) would here be \(O(m^{3/4}\log m)\), false. At this real \(\kappa=1/6\), \(1/8>[16(\kappa^{-1}+2)]^{-1/2}\) as in the final planar determinant threshold. This observation does **not** assert the initial inequalities involving the planar full-moment exponents \(m,s\), or their scalar counterparts; it falsifies the isolated geometry implication from these natural scalar conditions.

In the original planar proof, each of five independent integer raw gaps is \(h_i=t+d_i\), where \(t\) is one shared **vertex coordinate** and the \(d_i\) are fixed terminal differences. This feeds all five midpoint square roots into a multiquadratic extension of one two-variable rational function field. In the scalar graph above the actual prime \(h_i\) remains a valid edge divisor, but \((P_j,D_j)\) has total raw sum genuinely varying with its source. Dropping the shared vertex coordinate leaves separate unknown gaps \(h_i\): even the same quotient, positivity, clean triple residues, distinct primes and strong polynomial escape do not supply a scalar annihilator. A valid unconstrained application would need additional original scalar-excess structure that this proof does not manufacture.


## Exact finite control

[GitHub Actions #48867319158/job 150274051088](https://github.com/Su-long-ai/math/actions/runs/48867319158/job/150274051088) passed the [BigInt graph regression](../experiments/support-lai-wu-scalar-graph-transfer-obstruction.mjs). For \(m=96,L=9623\) it checked 776 positive actual roots, all 582 complementary roots uniquely represented modulo \(L^5\), and 1,514 genuine proper prime edges. One actual five-terminal list had four high-degree common sources. For \(m=180,L=18047\) it checked 1,448 raw roots, 1,086 clean complementary roots and 4,658 genuine proper prime edges; one five-terminal list had seven high-degree common sources. In both cases **zero** such edges satisfied the old exact planar horizontal equation. These are finite checks of positivity, true privacy, clean quotient and actual labels, not finite claims of the asymptotic violation at \(H=M^{1/8}\).
