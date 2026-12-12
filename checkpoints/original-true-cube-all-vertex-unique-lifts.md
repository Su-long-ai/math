# Two true alternating four-cycles; unique physical lifts at all eight vertices

**Status: lower/transfer theorem on an unrestricted excess, not a proof of the eighth-moment upper.** In each of two alternating four-cycles the four incident prime marks can now be placed so that **each vertex is uniquely determined in the original alphabet by its two neighbours and the two primes**. The two actual cycles have the same integer lag and the same native binary reading at the original prime. A bounded reweighting made before the real shift retains a signed signal on their common integer lag, a *crossed* binary reading of the marked octet. No new integer score or new physical root is put into the equation. The eight short prime labels have not been supplied from the four source roots alone.

## Statement

Work at polynomial height in \(n=|A|\), with \(L=n^{o(1)}\) allowed to change from line to line. Write \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(T=\int|F|^8\ge n^{5+\delta}\) and \(H(d)=\int |F(\theta)|^4|F(\theta+d)|^4\). Here \(f\) is any fixed integral cubic and \(\delta>0\) is fixed. The polynomial-height regime is sufficient in a proof by contradiction using the elementary sixth-power bound with subpower losses. One may use the integral odd normalization at the inflection as in the [earlier proper-stock argument](original-common-bank-exact-singleton-native-extremizer.md), changing the frequency units consistently. The construction itself only needs the ordinary divisor bound \(T_4\le Ln^2\).

Take a fixed \(0<\eta<\delta/2\), \(Q=n^{1/2+\eta}\); let \(\mathcal Q\) be any family of \(N\ge Q/L\) primes of size \(\asymp Q\). For each \(q\) put a label \(\ell_q(x)\in\mathbb Z/q\) on each *original* root, so that for distinct roots at most \(L\) of these primes give coincident labels. Examples are the true raw coordinate, the true cubic score on an injective monotone tail, or a polynomial-height injective integer reading, reduced modulo the prime. No injectivity assumption is needed on the score itself if the raw labels are used.

At vertex \(x\) approve an unordered pair of distinct primes \(q,r\) only if the pair \((\ell_q(x),\ell_r(x))\) occurs **once in all of \(A\)**. This loses at most \(L n/Q^2\) of the ordered pairs *for each vertex*: use the union bound over other physical roots, then the collision bound twice; the equal-prime loss is \(1/N\). Any additional symmetric local tests rejecting a power-small fraction of ordered pairs per vertex are allowed. Write \(G_x(q,r)\in\{0,1\}\) for acceptance, \(b_x=N^{-2}\sum_{q,r}G_x(q,r)\), and \(\gamma=\max_x(1-b_x)\). The default \(\gamma\le L n^{-2\eta}\). These masks may be chosen for the actual native prime under study, and are fixed for the following estimates.

On a cycle \(X=(x_0,x_1,x_2,x_3)\) in cyclic order set
\[
 v(X)=f(x_0)-f(x_1)+f(x_2)-f(x_3),\qquad t(X)=f(x_0)-f(x_1).
\]
Let \(w(X)\) be the average over four independently uniform \(q_i\in\mathcal Q\) of
\[
 \prod_{i\bmod 4} q_i\,{\bf1}_{x_i\ne x_{i+1}}\,
 {\bf1}_{\ell_{q_i}(x_i)=\ell_{q_i}(x_{i+1})}\,
 G_{x_i}(q_{i-1},q_i).
 \tag{1}
\]
Thus \(0\le w\le L\) **per cycle**, by the off-diagonal collision bound, even though the prime product is large. The same bank is used on all edges. Adjacent primes are distinct; opposite edges may reuse a prime. For any given prime tuple supporting (1), knowing \(x_0,x_2\) determines \(x_1,x_3\) uniquely in \(A\), and conversely. In particular this is a partial bijection on actual ordered pairs. It is not a fixed-prime-tuple lower bound.

Let \(p\) be a native modulus, \(r_v=\#\{X:v(X)=v\}\), and
\[
 c_{v,t}=\sum_{\substack{v(X)=v\\t(X)\equiv t\bmod p}}w(X),\quad
 c_v=\sum_t c_{v,t},\qquad
 a_{v,t}=\min\{K,r_v/(p c_{v,t})\}
\]
with zero weight in empty cells and \(K\ge1\). Uniformly in **every** physical \(d\),
\[
 p\,\Re\sum_{v,t} a_{v,t}c_{v,t}^2 e(dv)
 \ \ge\ \tfrac12 H(d)-O\big(\gamma T+L Q^2 n^4+L Qn^2\sqrt T\big)-T/(4K).
 \tag{2}
\]
The left is an actual eight-root sum: \(v(X)=v(Y)\) **in the integers** and \(p\mid t(X)-t(Y)\), with weight \(a_{v,t}w(X)w(Y)\). The plus roots are \(x_0,x_2,y_1,y_3\) and the minus roots \(x_1,x_3,y_0,y_2\). Thus the native condition is on the two-plus/two-minus difference of \(x_0,y_1\) against \(x_1,y_0\). The phase is on \(x_0,x_2\) against \(x_1,x_3\). It is **not** a phase on a lag known to be divisible by \(p\).

For a family of winners \(H(d)\ge T/L_0\) with specified \(L_0=n^{o(1)}\), take e.g. \(K=4 L_0\) independently of \(d\). Then the real numerator before multiplication by \(p\) in (2) is \(\gg H(d)/p\). The total weight per unlabelled octet is at most \(L\). For ordinary native prime banks \(p\asymp n^{1+\sigma}\), \(0\le\sigma<\delta\), this survives pruning to proper words on a set of relative density \(1-o(1)\) of primes, uniformly over the same shifts. The alphabet and real displacements do not move. This is a quantitative crossed version of the [physical Gram transfer](original-extremal-shore-expansion-and-physical-deficit.md), with a different weight and a real decoding certificate at every vertex.

## A first guarded alternating trace (only for the shorter range)

Use coordinates \((x,q)\), and define matrices
\[
 P_{xq,yr}={\bf1}_{q=r}\,q\,{\bf1}_{\ell_q(x)=\ell_q(y)},\quad
 I_{xq,yr}=q\,{\bf1}_{(x,q)=(y,r)},\quad W=P-I,\quad
 U_{xq,yr}={\bf1}_{x=y}\,e(\theta f(x))\,G_x(q,r)/N.
\]
Here \(I\) denotes the **weighted** diagonal. Each \(q\)-block of \(P\) dominates the all-ones matrix by Cauchy over its \(q\) possible classes. Hence \(P\succeq \phi\phi^*\) where \(\phi_{xq}=1/\sqrt N\). Put \(C_R=\mathrm{tr}[(R U R U^*)^2]\). By expanding the cycle, \(C_W=\sum_v c_v e(\theta v)\), real by cyclic symmetry. Write \(M=P^{1/2} U P^{1/2}\). Since \(\phi=P^{1/2}u\) for \(\|u\|\le1\), we have
\[
 C_P=\|M\|_{S_4}^4\ge|\phi^*U\phi|^4=|F_b(\theta)|^4,\qquad
 F_b=\sum_x b_x e(\theta f(x)).
\]
The guard matrices need **not** be positive semidefinite.

Set \(\bar q=N^{-1}\sum_{q\in\mathcal Q}q\), \(D_{xy}=N^{-1}\sum_q q\,{\bf1}_{\ell_q(x)=\ell_q(y)}\) and \(E=\bar q^2\sum_{x,y}D_{xy}^2\le L(Q^2 n^2+Q^4 n)\). In the expansion of \(C_W\), a one-diagonal error is bounded in modulus by
\[
 \|P^{1/2}U^* I U P^{1/2}\|_{S_2}\,\|M^*M\|_{S_2}\le \sqrt E\,\sqrt{C_P},
\]
or its \(U,U^*\) interchange. Indeed each same-root entry of \(U^* I U\) has modulus at most \(\bar q/N\), other entries vanish, and expansion of the Hilbert-Schmidt square gives the claimed \(E\). Any two diagonal edges, adjacent or opposite, contract the cycle to at most two free physical roots with the other two edges connecting them. Dropping the guards in absolute value costs at most \(E\). Three or four force all roots equal and cost at most \(n\bar q^4\le E\). Thus (even including the positive all-diagonal term on the lower side)
\[
 C_W\ge C_P-4\sqrt{E C_P}-10 E
       \ge \tfrac12 |F_b|^4-18 E.
 \tag{3}
\]
There is no claim that \(C_W\) is pointwise nonnegative. The \(Q^4 n\) term restricts this first argument to \(\eta<\delta/4\).

Multiply by the **nonnegative** \(|F(\theta+d)|^4\) and integrate. The ordinary unsigned moment expansion gives \(\|F-F_b\|_8\le\gamma T^{1/8}\). Consequently Hölder and \(T_4\le L n^2\) give
\[
 \Re\sum_v c_v r_v e(dv)\ge \tfrac12 H(d)-O(\gamma T+L n^{5+4\eta}).
 \tag{4}
\]
One cannot simply replace the unweighted second cycle by another copy of \(C_W\) in this inequality.

## Removing the big diagonal before squaring: the full range

Here is a second proof of the needed integral comparison that reaches \(\eta<\delta/2\). Use the class features indexed by \((q,a\bmod q)\) instead of \((x,q)\). For each true \(x\) define the real symmetric matrix
\[
 B_x[(q,a),(r,b)]=\frac{\sqrt{qr}}{N}\,
 G_x(q,r){\bf1}_{a=\ell_q(x)}{\bf1}_{b=\ell_r(x)}.
\]
Its entrywise size is at most \(L\), with at most \(N\) active row indices. For the unit vector \(u_{q,a}=1/\sqrt{Nq}\) we have \(u^*B_xu=b_x\) and \(\|B_xu\|^2\le LQ\) directly. Write \(B=\sum_x e(\theta f(x)) B_x\), \(L_0=\sum_x B_x^2\), \(Z=BB^*-L_0\). Then
\[
 \|Z\|_{S_2}^2\ge (|F_b|^2-L Qn)_+^2
                 \ge \tfrac12 |F_b|^4-L Q^2 n^2 .
\]
Expanding this square already forces the first two consecutive labels and the last two consecutive labels in the cyclic root list to be different inside each pair. The two remaining adjacent equalities each have cost
\[
 E_1(\theta)=\sum_x\big\|\sum_{y\ne x} e(\theta f(y)) B_y B_x\big\|_{S_2}^2 .
\]
Their intersection has constant cost \(E_2=\sum_{x\ne y}\|B_y B_x\|_{S_2}^2\). The trace of \(B_{x_0}\cdots B_{x_3}\) is exactly the label weight *before* the adjacent nonidentity filters. Thus by inclusion-exclusion,
\[
 C_W=\|Z\|_{S_2}^2-2 E_1+E_2 .
 \tag{5}
\]
For \(y\ne x\), \(B_y B_x\) has entries \(\le L\) since its inner index must be one of the at most \(L\) common features, and at most \(N^2\) entries, so \(E_2\le L Q^2 n^2\). For \(y,z\ne x,\ y\ne z\), the two matrices \(B_y B_x,B_z B_x\) have only \(L\) common row indices and at most \(N\) common columns. Their Hilbert-Schmidt inner product is at most \(L Q\). Consequently the constant term of \(E_1\) is at most \(L Q^2n^2\), including any equal scores of distinct true roots. At each nonzero frequency \(f(y)-f(z)\) there are at most \(L\) ordered pairs by factoring the cubic difference and solving the remaining quadratic. Summing over the \(n\) choices of \(x\), and then applying Parseval over at most \(n^2\) frequencies, proves
\[
 \|E_1-\widehat E_1(0)\|_2\le L n^2Q.
\]
Multiply (5) by \(|F(\theta+d)|^4\), integrate, use Cauchy on this last fluctuation and the same \(\|F-F_b\|_8\) estimate. This proves the improved (4) with error \(O(\gamma T+L Q^2n^4+L Qn^2\sqrt T)\). Both extra terms are power-small against \(T\) in the full stated range. In particular it was essential not to absorb a fourfold diagonal \(Q^4 n\) into a pointwise bound here.

This proof allows two different comparable short banks on alternating edges. Use rectangular \(B_x\), the two unit vectors, \(B_xB_x^*\) in \(L_0\), and the two corresponding (left and right) versions of \(E_1\) instead of twice the same expression. The guard is between one index from each bank. The two collision bounds are used separately. Thus one may alternate raw and score labels on an injective score tail, requiring the *mixed* lift at each vertex to be unique. If the banks are disjoint the adjacent distinctness is automatic. No disjointness of the two opposite edge labels is claimed.

## Putting *both* cycles back on the native prime

At fixed \(v,t\) compare \(p a_{v,t}c_{v,t}^2\) with \(c_{v,t}r_v\). The loss is exactly \((c_{v,t}r_v-Kp c_{v,t}^2)_+\le r_v^2/(4Kp)\). Sum over the \(p\) bins then over the true integer \(v\): the total variation error is at most \(T/(4K)\) because \(\sum_v r_v^2=T\). This proves (2). This comparison does not assume that \(c_{v,t}\) is close to its average or that each bin is occupied.

For pruning, the native self \(t(X)=t(Y)\) as integers costs at most \(L n^4\) even after the weights, by two ordinary zero quartets. The ordinary repeated-root and strict signed zero-subsum stocks together are power-small versus \(T\): for example an identified pair costs at most \(n I_6\le L n^2\sqrt T\) where \(I_j=\int |F|^j\); strict subsums of size one, three, four cost at most \(O(I_7)\), \(O(I_3 I_5)\), \(O(I_4^2)\) respectively by orthogonality and Hölder, and size two costs \(O(n I_6)\). On every remaining nonzero integer mark, the prime-averaged normalized weight is at most \(L\) by divisibility. Markov thus removes the improper words with power slack for all but a power-small fraction of primes. This deletion uses absolute values, hence is uniform in the shifts. The self is affordable since \(p n^4=o(T/L)\). On a conventional divisor-good prime subset with total native stock \(\le LT/p\), (2) in particular gives \(T/(Lp)\) distinct proper original octets, not just prime labels counted with high multiplicity.

One can also recover an unweighted nontrivial kernel cut. On a fixed winner, integrate \({\bf1}_{a_{v,t} w(X)w(Y)\ge u}\) over \(0<u\le L\). Some such threshold set has true signed sum \(\ge H(d)/(Lp)\); the threshold can depend on the shift. The clipped coefficient itself in (2) does not.

## Limit and falsification guard

The finite [Actions calibration](../experiments/original_true_cube_unique_lifts.py) uses \(A=[1,48]\), raw or score labels, \(f=x^3\) and \(x^3+2x\), \(p=47\), short bank \(5,7,11,13,17,19\). It checks nontrivial collision rejections, all four lifts for every retained cycle, true orthogonality, capped mass and genuine signed samples. For example in the nonpure score case, \(X=(1,14,31,18),Y=(21,6,23,4)\) have common lag \(21216\), first discrepancy \(4\bmod47\) on both cycles; the two short tuples are \((13,17,13,17)\) and \((11,17,19,17)\). These are ordinary fifth-scale fixtures, not evidence of a growing excess.

With the four source roots and **the eight short marks** one recovers the four integer targets even at very large height. With the source and just \(p\), no subpower list of these extra marks was proved. At the true-label level each octet has at most \(L\) certificates, but this does not bound the number of certificates *before* the targets are known. A next falsifiable test is to price, on one true \((v,t)\)-bin law, the number of compatible partial pair bijections after fixing only the source and native prime. Merely multiplying the nominal independent bank sizes is not a probability estimate.