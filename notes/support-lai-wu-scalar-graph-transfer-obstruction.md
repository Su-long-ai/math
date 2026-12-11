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


## A degree-three form for the signed three-slot recut, even at the graph exponent constraints

The following separate form applies if one tries to use a fixed signed three-slot complementary score, as in many scalar recuts. The identity
\[
        (3z^3-1)^3+(2-3z^3)^3+(-3z^2)^3+(3z)^3=7
\]
is immediate by adding the first two cubics, giving \(27z^6-27z^3+7\). Take \(L\asymp100m\) prime with \(L\equiv2\bmod3\), \(z=j/L\), multiply the roots by \(L^3\), and keep the same two intervals \(J_\pm\). The signed raw roots are
\[
  A_j'=3j^3-L^3<0,\quad B_j'=2L^3-3j^3>0,\quad
  C_j'=-3Lj^2<0,\quad D_j'=3L^2j>0 .
\]
The **input alphabet is positive**, consisting of the absolute values in these four distinct magnitude bands. For \(s\ne t\), equality between the two fixed signed four-scores \(7L^9\) gives an ordinary true four-versus-four equality on these eight positive roots by moving the two negatives of each block to the other block. The complementary triple being used as a graph vertex is the fixed \((-,+,-)\) signed score
\[
       P_j=f(B'_j)-f(|A'_j|)-f(|C'_j|)=7L^9-f(D'_j).
\]
The full signed raw sum \(L^3+3L^2j-3Lj^2\) strictly changes with \(j\). As before, each nonempty proper subset cube sum is a nonconstant polynomial: with both degree-nine terms present it has degree six unless the degree-two raw term is included, and then degree three unless the whole quartet is included. The remaining selections are immediate from those degrees. Omit finitely many individual \(j\)'s where a proper cube subset has exactly 0 or 7 (before scaling), then only \(O(1)\) source indices per true terminal can give any improper equality.

Use \(q_0=3L^2\) and the constant residue \(\xi=7L^9\bmod q_0\). The complementary absolute raw roots are all in \(A_{q_0}\). Indeed \(|A'|\) and \(B'\) are units at \(L\), their distinct residue classes modulo 3 separate these two types, and within each type \(L\nmid j^3-i^3\) for distinct \(j,i<L\). The \(C'\) group has exact \(L\)-valuation one and \(L\mid j^2-i^2\) would imply \(j=i\) (or \(j+i=L\), outside these ranges). The distinguished group has residue zero modulo \(q_0\). If signed raw representatives are used instead, the only additional potential \(A'/B'\) collision would require \(j^3+i^3=0\bmod L\), hence \(j+i=L\), also impossible. Thus allowing signs does not manufacture clean quotient positions.

Now \(x_j=(P_j-\xi)/q_0\), and exactly
\[
       x_t-x_s=(s-t)\big((D_s')^2+D_s'D_t'+(D_t')^2\big),\qquad
       D_s'-D_t'=q_0(s-t).
\]
The exact same actual prime-gap counting gives \(|V|\asymp M^{1/3}\), \(D\asymp M^{1/3}/\log M\), and five true terminals with \(M^{1/3}/(\log M)^{O(1)}\) high-degree common sources, where \(M\asymp L^3\). One may again pad to \(n\asymp M^{1/2}\) without disturbing the clean complementary residues, distinct physical words, or old endpoint moment upper/lower. This realizes the *numeric graph exponent inequalities* of the attempted scalar import (up to fixed dyadic constants and subpower factors): take the formal parameters \(m_{\mathrm{exp}}=1/2,\ s_{\mathrm{exp}}=12/25,\ \kappa=1/3,\ \beta=1/8\). Then \(m_{\mathrm{exp}}/2<s_{\mathrm{exp}}\), \(0<\kappa<s_{\mathrm{exp}}\), \(2m_{\mathrm{exp}}>1-\kappa\), both inequalities in (2.1) hold (the second upper is \(19/150>1/8\)), \(\alpha_5(\kappa)^{-1/2}=1/\sqrt{80}<1/8\), \(m_{\mathrm{exp}}+s_{\mathrm{exp}}<1\), and
\[
     M^{m_{\mathrm{exp}}+s_{\mathrm{exp}}+\kappa-1}\ll D,\qquad
     |V|\ll M^{m_{\mathrm{exp}}-s_{\mathrm{exp}}}D,\qquad D\ll K\asymp M^\kappa.
\]
Every univariate low-degree escape assumption is automatic as before, but the scalar conclusion \(|\mathcal U|\ll |V|M^\beta/D\) is false. Here \(s_{\mathrm{exp}}\) is only a label verifying the displayed graph inequalities, **not** a true planar moment exponent claimed for this alphabet. This version assumes the physically legal signed complementary recut, whereas the earlier degree-six version has genuinely all-positive complementary triples. Neither affects the actual two-coordinate Lai–Wu theorem.


There is an algebraic reason not to seek the corresponding all-positive fixture by merely making this degree-three polynomial identity positive. Suppose four rational raw polynomials of degree at most three have constant sum of cubes, with one of them a nonconstant linear polynomial. If the maximum degree is three, the rational leading coefficients in the other three slots cannot give a nontrivial sum of three cubes zero (the exponent-three Fermat theorem). Thus exactly two slots \(A,B\) attain degree three with opposite leading coefficients. The factorization \(A^3+B^3=(A+B)(A^2-AB+B^2)\) then forces \(A+B\) constant, since all remaining cubes have degree at most six while the second factor here has degree six. If \(A,B\) ever are both positive, normalize their constant sum to 1 by a positive scaling. The third raw polynomial must have negative quadratic leading coefficient. After a real affine reparametrization write it \(C=-3t^2+d\) and let the remaining linear raw polynomial be \(D=e t+g\), \(e\ne0\). The cubic sum is then \((1+3U^2)/4+C^3+D^3\) for \(U=A-B\). After exchanging \(A,B\) if needed, coefficient comparison at degrees six through three forces \(U=6t^3-3dt-e^3/9\). The coefficient of \(t\) then gives \(e^2d/2+3g^2=0\), so \(C(t)\le0\) for every real \(t\). At maximum degree two, the same leading coefficient argument leaves two quadratic raw terms of opposite leading coefficient, but then \(A+B\) must vanish identically, since the other cubes have degree at most three. In the entirely affine-linear case positivity of all slots at a parameter gives positive second derivative of the summed cubes there, incompatible with constancy. Thus among such polynomial constant-sum constructions of degree at most three with one linear slot, none has all four positive at even one real parameter. This is a limited algebraic obstruction to upgrading the signed barrier, not an obstruction to arbitrary real positive families of scalar graph vertices.


The degree-three signed test also [passed on GitHub, run 48867903198/job 150276125475](https://github.com/Su-long-ai/math/actions/runs/48867903198/job/150276125475). It checked the same 582/1,086 genuinely positive clean complementary raw labels at real quotients \(3L^2=277806387,976433043\), 1,514/4,658 prime-labelled true proper **positive-input** octets under the prescribed signed readout, and five terminals with four/seven high-degree common sources. The raw first-sum equality was absent from every checked prime edge. The sign recut and clean quotient are part of the exact checks, not inferred from the higher-degree all-positive example.
