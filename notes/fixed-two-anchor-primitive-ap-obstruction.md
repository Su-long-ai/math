# Primitive cubic levels avoid short AP lists after two fixed actual anchors

A single sparse critical-size input contains \(\Theta(n)\) exact pure-cube eight-tuples with the **same prescribed positive and negative anchors**. Each tuple satisfies the [public arithmetic predicate](exact-cubic-cut-and-complement.md), all ordinary gaps are macroscopic, all crossing scalar scores have bounded pairwise gcd, and the natural signed chord subtotals and separations are macroscopic. Nevertheless a subpower list of short arithmetic progressions cannot cover the displayed exact common levels even when the list is selected after those two anchors and the entire input are known. This is a pointwise list obstruction, not an \(n^5\) counterexample or a generic extremal-energy reduction.

## 1. Fix two roots without a large shared divisor

Let \(S=(243,1600,484,1587)\), \(\epsilon=(1,1,-1,-1)\), \(D=460\). Then \(\sum\epsilon_i S_i^3=0\), and the rational plane
\[
             w_2=\frac{11}{20}w_3,\qquad w_4=-\frac9{23}w_1
\]
lies on \(\sum\epsilon_i S_i w_i^2=0\). Indeed \(1600(11/20)^2=484\) and \(1587(9/23)^2=243\). Thus the eight actual roots \(D(S_i u\pm w_i)\), with each within-group pair carrying sign \(\epsilon_i\), satisfy the cubic equality by expanding \((S_i u+w_i)^3+(S_i u-w_i)^3\).

Choose \(w_1=251T-243u,\ w_3=505T-484u\), with \(T\) a large prime \(1\bmod 7\), and let \(u\) vary in a fixed small real interval just above \(T\). Such primes exist by the elementary cyclotomic argument: for a declared finite list take \(a\) a multiple of 7 and of the listed primes; any prime divisor of \(1+a+\cdots+a^6\) is new and not 7, and the order of \(a\) at that prime is 7. At \(z=u/T\) the roots divided by \(T\) are the following affine polynomials, in displayed order:
\[
\begin{split}
  &115460,\quad 223560z-115460,\quad
      613548z+127765,\quad 858452z-127765;\\
  &232300,\quad 445280z-232300,\quad
      773760z-45180,\quad 686280z+45180 .
\end{split}
\]
In particular the first root on each sign side is fixed for every \(u\) at this \(T\). All six other slopes are distinct and nonzero.

The [deterministic exact check](../experiments/fixed_two_anchor_primitive_ap_family.py) certifies one compact interval \(1+10^{-6}\le z\le1+2\cdot10^{-6}\) on which the eight roots are positive and separated; no opposite-side comparison of two or three same-power sums for powers \(1,2,3\) vanishes; and all four oriented chord scores in every crossing matching have nonzero proper subtotals and distinct scalar values. The whole ordinary defect is \(-209760u\), and the whole square defect is nonzero on the interval. At \(T\equiv1\bmod7,\ u\equiv2\bmod7\), the first three positive roots' cubic sum is \(2\bmod7\), not a cube. This rules out even an external integer \(P\)-value and verifies all public arithmetic conditions. The checks are finite polynomial calculations: at \(z=1\) the tested values are nonzero, and \(2\cdot10^{-6}\sum_{j\ge1}j|a_j|2^{j-1}\le|f(1)|/2\) certifies that an audited polynomial \(f(z)=\sum a_jz^j\) cannot vanish on that compact interval.

The same checker verifies the \(120\) nonzero pairwise resultants of the \(16\) *normalized crossing score polynomials*, and the \(120\) analogous ordinary length resultants. For any two such polynomials \(f,g\), Bézout over \(\mathbb Z[z]\) gives \(A(z)f(z)+B(z)g(z)=C\ne0\) with fixed polynomials and constant. Substituting \(z=u/T\) and clearing powers of \(T\) shows that the gcd of their two actual integer evaluations in the homogeneous model divides \(|C|T^b\) for some fixed \(b\). This is not merely an assertion that a scaled witness is primitive: modulo the **prime** \(T\), an actual scalar chord reduces to \((s_i^3-s_j^3)u^3\), where \(s_i,s_j\) are the displayed integer slopes. The only equal-slope crossing pair is the two fixed anchors. Since \(T<u<2T\), for all large \(T\) no other crossing score is divisible by \(T\). The same reasoning works for ordinary lengths. Thus each crossing pair gcd is genuinely bounded by its fixed \(C\), uniformly in the prime and parameter. In particular the resultants of the two complementary \(2+2\) blocks have bounded gcd and \(\asymp M^4\) reduced cofactors.

## 2. A list of progressions cannot cover all completions of these anchors

Take \(M=10^6T\), \(\delta=10^{-6}\), \(B=\lfloor\sqrt T\rfloor\), and choose \(u_0\) the first integer \(\ge(1+\delta)T\) with \(u_0\equiv2\bmod7\). Put \(u_j=u_0+7(Bj+j^2)\), \(1\le j\le N=\lfloor\delta\sqrt T/100\rfloor\). For large \(T\) these are distinct parameters in the certified compact interval and have gaps \(\gg\sqrt M\). Let \(A\) be the union of their actual displayed roots. One moving coordinate is injective, so \(N\le n\le8N\) and \(n\asymp\sqrt M\); the public density gate holds for each fixed \(\varepsilon<3/2\) at sufficiently large \(M\).

Choose as the first \(2+2\) block the first positive and negative roots (the exposed anchors) and the \(+\) root of each of groups 2 and 4. The remaining four-root block gives the same score after its reversal. The marked common score is \(T^3L(u/T)\), where
\[
 L(z)=-232288909353753408 z^3+225436422965485680 z^2+
                   25308207857052900 z-8818628314409875 .
\]
The checker also verifies that for **every** \(2+2\) re-split the corresponding normalized subtotal has degree three and nonzero derivative throughout the certified compact interval. Thus the same result works for any specified re-split, including one where the two fixed anchors belong to different four-root blocks; a bounded menu of these patterns costs only a constant. At the chosen parameters successive displayed levels are separated by \(\gg M^{5/2}\).

Fix any arithmetic progression of at most \(CM^2\) integer terms, of initial residue \(b\bmod q\), step \(q>0\), and arbitrary location, even after the actual anchors and \(A\) are known. Its physical span yields at most \(O_C(1+q/\sqrt M)\) displayed levels. On the other hand, the congruence \(T^3L(u_j/T)\equiv b\bmod q\) is a sextic condition in \(j\) whose leading coefficient \(7^3\operatorname{lc}(L)\) is a fixed nonzero integer, independent of \(T\), \(b\), and \(q\).

* For squarefree \(q\), after dropping the primes dividing that fixed coefficient, reduction mod each remaining prime gives at most six root residues and CRT gives at most \(6^{\omega(q)}\) lanes of pitch \(\gg q\). For \(q\ge\sqrt M\) this yields \(O_\eta(M^\eta)\) hits. For smaller \(q\) the physical spacing gives \(O_C(1)\). Thus a squarefree-step list covering all displayed levels needs \(\gg_\eta nM^{-\eta}\) progressions.
* For arbitrary \(q\), factor the degree-six polynomial over each \(p\)-adic algebraic closure as in the [modular lane argument](fixed-score-progression-square-mean.md#1-congruence-lanes-of-a-pinned-cubic). At \(p^e\) each admissible \(j\) lies in one of at most six residue classes of pitch \(p^{\max(0,\lceil(e-v_p(\operatorname{lc}))/6\rceil)}\), giving combined pitch \(\gg q^{1/6}\). Therefore the count is \(O_\eta(M^\eta(1+\sqrt M/q^{1/6}))\). Balancing with the physical bound at \(q=M^{6/7}\) gives \(O_\eta(M^{5/14+\eta})\) hits and requires \(\gg_\eta M^{1/7-\eta}\asymp n^{2/7-O(\eta)}\) progressions. For steps exceeding the entire level diameter \(O(M^3)\) there is at most one hit directly; in the other cases the divisor factor \(6^{\omega(q)}\) is subpower.

These are records for the same two exposed actual roots, not just for two changing affine directions. On this isolated line, however, any **moving** root fixes \(u\), so a selector free to choose a different exposed pair can defeat it. It also has exact optional marks: the proportional within-group ordinary sums and, for the fixed two anchors, a nonconstant linear relation between their two actual cubic scores. These optional relations can be pruned independently and are not among the public exclusions. The contribution of the displayed line is only \(\Theta(n)\) ordered tuples (up to bounded slot permutations): one moving coordinate is injective in the parameter, including unsampled parameters that might appear in \(A\). This does not obstruct a weighted \(M^\eta n^5\) estimate or force a failure of a bulk adaptive selector that is allowed to discard sparse fibres.
