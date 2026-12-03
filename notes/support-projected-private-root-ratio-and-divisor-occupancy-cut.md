# Uniform short ordinary-defect deletion for roots with a large common divisor

**Result.** In the pure cubic critical range, a fixed-power projected excess can be taken with all 28 pairs of its actual roots simultaneously outside two explicit bad families: (i) small primitive pair height up to a power about \(n^{2\delta}\), and (ii) large common divisor whose original set of multiples has at most \(n^{\delta-\sigma}\) elements. This improves the literal relation-cardinality deletion, whose small-height cutoff was only about \(n^{\delta/2}\). The dilates and the restriction input are used before prime selection. No assertion that most integers in the original set are rough or that every primitive height exceeds \(M/p\).

Let \(A\subset[M,2M]\), \(M\asymp n^2,\ |A|=n,\ J\asymp n\), and let \(W=S_4(J)\) be the number of true tuples with equal sums of four cubes and signed ordinary defect at most \(J\). Assume \(W\ge n^{4+\delta-o(1)}\) with fixed \(\delta>0\). Write
\[
 F_B(\alpha,\beta)=\sum_{a\in B}e(\alpha a^3+\beta a),\quad
 B_D=\{a\in A:D\mid a\},\qquad b_D=|B_D|.
\]
Set \(L=\lceil 2J+2\rceil\). Use the *Fejér kernel* \(w_L(\beta)=L^{-1}|\sum_{j=0}^{L-1} e(j\beta)|^2\). Its Fourier coefficients are \((1-|d|/L)_+\), at least \(1/2\) on the required integers \(|d|\le J\), and zero at \(|d|\ge L\). These two features are both important. The tent function of compact frequency support in the previous physical projection should not be substituted here; its Fourier coefficients do not have finite support.

The integral \(I_A=\int_{\mathbb T^2}w_L|F_A|^8\) lies between \(W/2\) and \(O(W)\). For the upper, partition the actual four-term ordinary sums at each exact score into bins of integer width \(\lfloor J\rfloor\). The support \(|d|<L\) meets a bounded number of nearby bins; the sum of cross-bin products is at most a constant times the sum of squared bin counts by \(2xy\le x^2+y^2\). Each squared bin count contributes to \(W\). For \(D\ge L\), in the same integral \(I_D=\int w_L|F_{B_D}|^8\) the ordinary defect is divisible by \(D\), hence is exactly zero; its weight is one. After division by \(D\) and \(D^3\) in the ordinary and cubic equations respectively, this is precisely the complete joint \((m,m^3)\) eighth moment of the indicator of \(B_D/D\subset[1,\lfloor2M/D\rfloor]\). No translated cubic or arbitrary eighth-moment theorem on a scalar curve is being invoked.

Put \(\vartheta=1/2-1/47500\). [Lai and Wu, *An improved estimate for discrete \(L^8\) restriction on the cubic curve*, arXiv:2611.32210v1 (2026), Theorem 1.1](https://arxiv.org/html/2611.32210v1#S1.Thmtheorem1) gives
\[
 I_D\ll_\epsilon (1+2M/D)^{\vartheta+\epsilon} b_D^4.
\]
Also \(I_D\ll M^\epsilon b_D^5\), either by the positive-support sixth-moment bound (equation (1.2) in the same paper) and the sup norm, or by the identity \(3(x+y)(y+z)(z+x)=(x+y+z)^3-(x^3+y^3+z^3)\) for three positive roots. Fix any two slots, of either sign. Their contribution when both are in \(B_D\), with the remaining six arbitrary, is at most
\[
 2\int w_L|F_{B_D}|^2|F_A|^6\le 2 I_D^{1/4}I_A^{3/4}.
\]
Here the first inequality uses *positivity of individual Fourier coefficients* of the physical eight-tuple count before taking its absolute majorant. No independence of the six other roots is presumed. For every collection \(\mathcal D\subset[L,2M]\cap\mathbb Z\), even one selected from the actual \(A\), the union of such pair events therefore costs at most
\[
 \boxed{\,M^\epsilon W^{3/4}\sum_{D\in\mathcal D}b_D
       \min\{(1+2M/D)^\vartheta,b_D\}^{1/4}.\,}
\]
Double counting is upwards, and \(\sum_{D\le2M}b_D=\sum_{a\in A}\tau(a)\ll M^\epsilon n\).

**Consequences on the original record population.** For fixed \(0<\sigma<\delta\) discard all pairs having any divisor \(D\ge L\) for which \(b_D\le n^{\delta-\sigma}\) or \(1+2M/D\le n^{(\delta-\sigma)/\vartheta}\). The total cost over the 28 slot choices is \(O(W n^{-\sigma/4+o(1)})\). For \(D=\gcd(a,c)\), the primitive height \(H(a,c)=\max(a,c)/D\) satisfies \(M/D\le H\le 2M/D\). Thus one can in particular discard every pair with \(H\le n^\lambda\), for every fixed
\[
 \lambda<\min(1,\delta/\vartheta).
\]
The cap \(1\) ensures \(D\ge L\) using \(M\asymp n^2\); constants at the endpoint are not asserted. Any large common divisor remaining among two actual roots must itself carry \(>n^{\delta-\sigma}\) original roots, not just the two observed. There are at most \(n^{1-\delta+\sigma+o(1)}\) such divisors in total. This is a simultaneous fact about the same projected octuples retained by the marked-point reductions, not merely an average over dilations of another set.

**Independent four-ratio/scale bound.** For an opposing perfect matching write the raw slopes as primitive positive pairs \((u_j,v_j)\), actual scales \(k_j\), \(C_j=u_j^3-v_j^3\ne0\). Each reduced height \(H_j\le K_j\) has \(O(K_j^2)\) possible primitive ratios and at most \(n^{1+o(1)}\min(K_j,n)\) physical ordered pairs: fix one actual root \(a\), choose \(u_j\mid a\), then choose \(v_j\le K_j\), or use the trivial \(n^2\). Given two entire pairs \(i,j\) and the two other exact ratios \(s,t\), we have \(C_s k_s^3+C_t k_t^3=T\). For \(T\ne0\) the uniform binary Thue bound (Evertse, Theorem 6, as in the [powerclass deletion](support-absolute-score-chord-powerclass-erasure.md)) gives \(M^{o(1)}\) scale choices. For \(T=0\) the original records cost \(n^{4+o(1)}\) in total: the first two scores are opposite, likewise the last two, and true nonzero exact score fibres cost divisors. Therefore ordered \(K_1\le K_2\le K_3\le K_4\) give the absolute upper
\[
 n^{4+o(1)}+n^{2+o(1)}K_1^2K_2^2\min(K_3,n)\min(K_4,n).
\]
In particular the all-four-small region \(K_j\le n^\lambda\) is negligible relative to \(W\) if \(6\lambda<2+\delta\). This is a second restriction, not a proof that two heights exceed \(M/p\).

In the genuine [supercritical rational decoder](support-fixed-curve-slope-eliminants-and-supercritical-rational-recovery.md), once every other record of a circuit is fixed, all four missing ratios are known and each scale has one residue at its own designated inert prime \(p_j\). On the retained \(T\ne0\) sector the number of scale vectors is consequently at most
\[
 M^{o(1)}\min_{i<j}
 (1+2M/(p_iH_i))(1+2M/(p_jH_j)).
\]
This is a genuine same-record two-coordinate completion. In particular two tall ratios suffice for subpower completion; for general small \(\delta\) the deletion above does **not** supply two ratios above that threshold. Even exact completion after fixing every other record is not a sum bound over all choices of the partial circuit.