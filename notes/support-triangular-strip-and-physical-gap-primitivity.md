# Closing the third face of the true strip: another native prime, transferable cuts, and nonhomogeneous physical gaps

This strengthens [the target-level three-column strip](support-rooted-private-score-strip.md) on the *same* simultaneous affine-height/hereditary power-counterexample source. Orientation: each moving row of three chord scores \(v_0=c,\ v_1=c+b_1-a,\ v_2=c+b_2-a\) is an exact translate of the fixed top row \((a,b_1,b_2)\). We prove:

* The third face \((b_1,b_2,v_1,v_2)\) can inherit any previously available genuine \(Tn^{-c_0}\)-cost exclusion on unmarked ordered eight-root records. This includes the public frozen exceptions, long ordinary gaps, and pairwise primitive-score cuts. The other two faces were in the original supplier.
* A third genuine native prime \(r\asymp n^{1+\mu}\), from a new disjoint bank, can be fixed along the whole growing strip: \(r\mid b_1-b_2=v_1-v_2\), \(r\nmid a-b_i,\ r\nmid a-c\). The two original \(p_i\) mark \(a-b_i=v_0-v_i\) up to sign, and on each row one switched \(q(c)\mid a-c\) is transverse to all three native shifts. All rows may be fully \(r\)-injective on their original source. Thus the three distinct native primes mark the three actual horizontal column pairs, not disjoint subsets constructed on incompatible tuples.
* All three nonzero physical gaps in a moving row are macroscopic and pairwise have subpower-bounded gcd in the fixed-threshold sense. One cannot explain a growing true fan by homogeneous square-matched fixed-length columns: after pruning a power-small number of rows relative to a rich fan, **two distinct column pairs simultaneously have nonzero integral norm level, and their rational physical-gap ratios each vary in a power-sized list**. These statements do not prove that fully varying physical shapes give small total energy.

## 1. Transfer through a dyadic true level, not by dropping its multiplier

Use the notation/consistent actual representatives of the preceding note. For the true pool *before* selecting one representative, put
\[
 V_u=\sum_v r(v)\,r(v-u),\qquad \sum V_u^2\le T,\quad \sum V_u\le n^4 .
\]
Keep a dyadic range \(U\le V_u<2U\) preserving \(\gg T n^{-o(1)}\) original coherently marked edges. The raw number of edges is at most \(T\) up to harmless bounded labels even before selection. This choice has \(U\ge n^{1+\delta-o(1)}\). There are at most \(T/U\) possible anchored pairs \(a,c\) in this slice: the number of actual representatives is at most \(\sum_{u\ {\rm in\ slice}}V_u\le T/U\). Thus if \(D_{ac}\) is the degree on the conditional link,
\[
                   \sum D_{ac}^2\ \gg U T n^{-o(1)} .
\]
This is stronger than recording just \(T^2/n^4\) when this dyadic \(U\) is larger than its minimum.

For any two edges at \(a,c\), the cross face \(b_1-v_1=b_2-v_2=a-c=u\) is a genuine rectangle of binary scores on eight actual roots. If this cross face is in a globally paid class of \(B\le T n^{-c_0}\) eight-root records, each such actual face allows at most \(2U\) rooted \(a,c\) on this slice. Its *path* cost is at most \(2UB\), a genuine power saving compared with \(UTn^{-o(1)}\). All \(p_i,q(c)\) were chosen consistently by their original shifts, and any additional witness dividing \(b_1-b_2\ne0\) below has bounded multiplicity. This argument cannot be applied to an arbitrary restriction with no proved single-rectangle budget.

It follows in particular that all three faces simultaneously pass the [affine long and primitive cuts](extremal-affine-long-primitive-reduction.md), and the [large gcd of either pair of four-root shifts](support-primitive-rectangle-axes.md). Relabel the eight endpoints and the four chords finitely often for the intended tests. Thus all six chords' gap pairs in any two columns meeting the same row have only small common divisors. Since \(q(c)\mid u\) is large, the third-face primitive-axis cut ensures \(q(c)\nmid b_1-b_2\): this useful transversality was *not* implied just by the first two cells. In contrast neither the raw \(q\) nor the old \(p_i\) by itself is a new congruence on a third independent free variable.

## 2. Native prime on the third horizontal pair

Take a further disjoint bank of primes \(r\asymp R=n^{1+\mu+o(1)}\), where \(\mu<\delta\) with slack. Before selecting pairs, for each \(a,c,r\) omit edges with \(r\mid a-c\) or \(r\mid a-b\). Also omit each edge if any of its eight actual roots has a duplicate \(P\)-value or \(P'\)-value at \(r\) anywhere on the original source. Each fixed edge is permissible at all but \(O(n)\) primes by the nonzero true polynomial differences on the injective source and the bounded number of near-\(n\) prime factors of each. Let \(D_{ac,r}\) be the remaining degree. Cauchy first in the residue of \(b\) mod \(r\), then across primes, supplies ordered pairs with \(b_1\equiv b_2\bmod r\), in total at least
\[
       \sum_{a,c}\sum_{r\ {\rm in\ bank}} D_{ac,r}^2/r
                    \gg U T n^{-o(1)}.
\]
Repeated \(b_1=b_2\) cost \(O(R\sum D_{ac})=o(UTn^{-o(1)})\) with a fixed power margin. For distinct \(b_1,b_2\), possible \(r\)'s are among the boundedly many large prime factors of their true difference; thus unmarked cross-face upper costs transfer with bounded loss. The old repeated-\(p_i\) or twelve-root-collision exclusions cost \(O(n\sum D_{ac})\) before this bounded multiplicity and are paid as before. All remaining \(r\)-marked roots of both constituent edges are simultaneously globally injective for \(P,P'\) at this same prime.

Choose a single divisor index per \(b_1-b_2\) at constant expected loss so the \(r\) is consistent down an entire strip. There are \(\le n^6\) choices of \(a,b_1,b_2\); deleting all such anchor triples of codegree \(<n^{2\delta-\eta}\) costs \(o(UTn^{-o(1)})\). Apply the seven-label star/matching argument of the preceding note within each high-codegree triple. We again have a strip of length at least \(n^{\delta-O(\eta)-o(1)}\) with the same three genuine privacy alternatives. Prime \(r\), levels, and the third face now survive down every row in it. There are no external observations or fixed prime labels injected between independent existential outputs.

## 3. Why the three-column homogeneous norm mechanism fails on these genuine rows

Use \(P(x)=A x^3+B x^2+C x+\mathrm{const}\) primitive, \(A\ne0\), \(K=9AC-3B^2\). For a true chord with gap \(g=x-y\) and center sum \(S=x+y\) put \(Z=3AS+2B\). By integral depression,
\[
       36A v=g(3 Z^2+9A^2g^2+4K),\qquad v=P(x)-P(y).
\]
Each of the physical \(g_i\)'s (in original root units, **not** multiplied by \(3A\)) divides its true integer score. Each is long: \(|g_i|\gg M^{1-\epsilon_1}\). For all three pairs \(\gcd(|g_i|,|g_j|)<n^\theta\) by the newly transferable original pair-score cut. The exponents \(\epsilon_1,\theta>0\) can be chosen arbitrarily small *fixed* before discarding records; their associated small power savings at the eighth level suffice at §1. All \(Z_i\)'s are nonzero and of a common sign on the selected sector. The horizontal levels \(t_{ij}=v_i-v_j\ne0\) are fixed along the strip.

For **prescribed** \(g_i,g_j\), the quantity \(N_{ij}=g_i Z_i^2-g_j Z_j^2\) is fixed by that level. If \(N_{ij}\ne0\), there are \(n^{o(1)}\) possibilities for the two \(Z\)'s, uniformly in their polynomial-height integer coefficients. Indeed
\[
 (g_iZ_i)^2-g_i g_j Z_j^2=g_i N_{ij}\ne0 .
\]
For square \(g_i g_j\) use ordinary factorization. Otherwise pass to the quadratic field of the signed squarefree part of \(g_i g_j\); the corresponding integral element has fixed nonzero norm, and its principal ideal divides the ideal of that norm, giving at most divisor-many integral ideal choices. Each imaginary quadratic field has at most six units. In a real quadratic field consecutive absolute unit logarithms have an absolute positive separation (use the integral trace, norm \(\pm1\)); every permitted embedding and its conjugate have modulus between \(n^{-O(1)}\) and \(n^{O(1)}\). Thus each ideal gives only \(O(\log n)\) admissible generators up to sign. This is not an unwarranted coefficient-dependent Pell constant. One known \(g_i,Z_i\) determines the exact moving score \(c\); the strip contains only one row per distinct \(c\).

At zero norm one has the different factorization
\[
     36A t_{ij}=(g_i-g_j)\{9A^2(g_i^2+g_ig_j+g_j^2)+4K\}\ne0 .
\]
Hence each fixed \(t_{ij}\) allows only divisor-many **ordered actual gap pairs** of zero norm: choose the signed nonzero divisor \(g_i-g_j\), then solve a nonconstant quadratic. This imposes no smallness on the polynomial scale or on the known level.

Two zero-norm pairs imply all three pair norms vanish. In that case the three gaps share a sign and square class: \(g_i=e s_i^2\), \(e\ne0\) signed squarefree, \(s_i>0\). The levels \(t_{01},t_{02}\) already limit the possible triples to \(n^{o(1)}\) by the zero-norm divisor count. For any such fixed triple \(\lvert e\rvert\le n^\theta\), each pair \(\gcd(s_i,s_j)\le n^{\theta/2}\), and \(s_i\gg M^{(1-\epsilon_1)/2}n^{-\theta/2}\). The common sign of the centers gives \(s_i Z_i=s_j Z_j\). Between two rows with the fixed gaps cancel the fixed translation \(2B\) by subtraction, then divide by \(3A\): \(s_i\Delta S_i=s_j\Delta S_j\) is divisible by \(\operatorname{lcm}(s_0,s_1,s_2)\). Its range has width \(O(M\min s_i)\). Therefore the number of different values of \(c\) in such rows is
\[
 \ll 1+\frac{M\min s_i}{\operatorname{lcm}(s_0,s_1,s_2)}
 \ll 1+M^{\epsilon_1}n^{5\theta/2}
\]
per fixed gap triple. Here \(\operatorname{lcm}(s_i)\ge s_0s_1s_2/\prod_{i<j}\gcd(s_i,s_j)\). This spacing uses three *simultaneously long, pairwise primitive actual gaps*, not merely a fixed pair of near-square lengths. The potentially large \(A,B\) do not widen the root count after subtraction. With \(\epsilon_1,\theta\) sufficiently small relative to any desired fixed slack, all simultaneously homogeneous rows together cost an arbitrarily small power of \(n\), below the forced power-sized fan.

Among the remaining rows, at most one column pair has zero norm. Choose two nonzero-norm pairs by finite pigeonhole. For one given rational signed ratio \(g_i/g_j\) in lowest terms, pairwise primitivity limits the common multiplier to \(n^\theta\) possibilities (up to sign). The nonzero norm estimate then bounds the multiplicity of that ratio by \(n^{\theta+o(1)}\) rows. Greedily retain rows on which the ratios at **both** selected pairs are individually distinct, losing only \(n^{\theta+o(1)}\). Each ratio has height \(\gg M^{1-\epsilon_1}n^{-\theta}\). Thus for any desired fixed slack the polynomial-sized private fan may require two independently varying lists of macroscopic-height physical ratios. This does *not* assert algebraic independence of the two lists or pay their unrestricted correlations.

[Regression on true integer cube scores](../experiments/support_triangular_strip.js): fixed physical top row \((3,10),(33,1),(51,16)\); locked native primes \(1367,257,251\), four switched primes \(641,1931,1613,173\). The regression also verifies the gap identity at three integer cubics of both leading signs. This finite example illustrates the simultaneous transverse labels, not the power-surplus or all asymptotic pruning hypotheses. The main eighth-moment bound remains **OPEN**.
