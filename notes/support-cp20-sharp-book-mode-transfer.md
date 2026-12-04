# On the actual root-private CP20 book, loss of one center factor is sharp and many high-order modes survive

**Proved for the genuine old unrefined two-port operator on a root-private synchronized book.** With the original weights, original outer records, and one shared pair of frequencies, the effective \((Z,Q)\)-label support really has the same order as the number \(K\) of true centers. The positive-to-double-nonprincipal **second** moment ratio is therefore \(K^{-1}\) up to fixed factors, not merely a potential abstract obstruction. The fourth moment nevertheless forces many actual usable modes and permits deletion of rare analytic exceptions. This does not prove any power result for the arbitrary-set scalar eighth.

## 1. Use the exact previous measure

At a retained root-private \(K\)-book at native good \(p\equiv2\bmod3\), use the original [CP20 operator](https://github.com/Su-long-ai/math/blob/main/checkpoints/c08-joint-collision-two-port-schatten-factorization.md); the dyadic original row sizes are \(\asymp G\). Keep the physical walk data \(W=(s,e,u)\), original weight \(\omega(W)=N_e^{-2}N_s^{-1}N_u^{-1}\), true (unrefined) ordered graph boundary \(b\), and old half-label \((Z(W),Q(W))\). Put
\[
 F(\xi,\chi)=\|K^{\rm old}_{\xi,\chi}\|_{HS}^2,\qquad \Theta=F(0,1),\qquad
 A_b(h,q)=\sum_{\partial W=b,(Z,Q)=(h,q)}\omega(W),\qquad P_b=\sum_{h,q}A_b(h,q).
\]
Haar \(\mathbb E\) always means \([p(p-1)]^{-1}\sum_{\xi,\chi}\). Thus
\[
 Q_{\rm lab}:=\mathbb E F=\sum_{b,h,q}A_b(h,q)^2,\qquad
 \Theta=\sum_bP_b^2 .
\]
This \(Q_{\rm lab}\) is a scalar energy; it is not the individual multiplicative walk label \(Q(W)\).

Take the actual positive synchronized-book reservoir with \(\Theta\gg K^4G^{-8}\) from the [CRT book supplier](https://github.com/Su-long-ai/math/blob/main/notes/integrator-crt-strip-to-clean-two-port-theta.md). Each old boundary determines its two actual outer records, and each center contributes at most one physical canonical walk at that boundary. Hence the number of nonempty label values there is at most \(K\), so
\[
       Q_{\rm lab}\ge \Theta/K .
\]
Conversely, the genuine [companion-refined relative-recut per-port estimate](support-cp20-recut-relative-book.md#5-stronger-different-gap-cut-genuine-per-port-averaged-s_4) gives \(\mathbb E\|X\|_{S_4}^4,\mathbb E\|Y\|_{S_4}^4\ll K^3G^{-8}\). Pointwise Schatten Hölder at the **same** two modes gives \(\|XDY\|_{HS}^2\le\|X\|_{S_4}^2\|Y\|_{S_4}^2\); apply Cauchy to those two factors with the one Haar measure. Returning to the same **old** matrix is valid at every actual mode by the fixed factor-four companion Cauchy from [the literal CP20 fourth bound](support-cp20-recut-relative-book.md#4-actual-outer-pair-summation-and-normalized-energy). Thus
\[
      Q_{\rm lab}\ll K^3G^{-8}\ll\Theta/K,\qquad
      \mathbb E F^2\ll K^7G^{-16}.
\]
The fourth bound cited here is for the original unrefined matrix, not for independently applied phase restrictions on the two arms.

In particular the effective support in the [existing positive–signed dichotomy](https://github.com/Su-long-ai/math/blob/research/main-positive-mellin-transfer-20261204/checkpoints/main-positive-mellin-compressed-or-broad-label-dichotomy.md) is
\[
       \boxed{\Theta/Q_{\rm lab}\asymp K.}                \tag{1}
\]
For the local support \(R_b=P_b^2/\sum_{h,q}A_b(h,q)^2\), \(R_b\le K\) and
\(\mathbb E_{b:\,P_b^2} 1/R_b=Q_{\rm lab}/\Theta\ll K^{-1}\). Therefore the proportion of the actual positive square mass on \(R_b<\eta K\) is \(O(\eta)\). This is maximal-scale label dispersion on the very book carrying the old lower, not a synthetic uniform-histogram example.

## 2. Double-nonprincipal and safe mode deletions

Each summand \(F\) is nonnegative and bounded by \(\Theta\) by the original positive weights. The two omitted axes \(\xi=0,\chi=1\) jointly have Haar contribution at most \((p^{-1}+(p-1)^{-1})\Theta\). Root privacy and raw injectivity give \(4K\le p\). Therefore
\[
 \boxed{
 \mathbb E\big[F(\xi,\chi)\mathbf1_{\{\xi\ne0,\chi\ne1\}}\big]
       \asymp \Theta/K\asymp K^3G^{-8}.}                 \tag{2}
\]
No new conditional Haar normalization is used. On this carrier no transfer to a second moment of the unchanged original operator can be lossless up to a subpower when \(K\) is a fixed power: the very mass described by (2) has size exactly \(\Theta/K\).

For \(F_{\rm mix}=F\mathbf1_{\{\xi\ne0,\chi\ne1\}}\), Cauchy (or Paley–Zygmund) and \(\mathbb E F_{\rm mix}^2\le O(K^7G^{-16})\) show
\[
 \boxed{\#\{(\xi,\chi):\xi\ne0,\chi\ne1,\ 
              F(\xi,\chi)\ge cK^3G^{-8}\}
         \ \ge c'\,\frac{p(p-1)}K.}                    \tag{3}
\]
Indeed the below-threshold contribution is at most half (2) for suitably small \(c\), and the upper on the remaining contribution is the square root of its Haar measure times the fourth bound. Any bad set of actual modes of Haar measure \(\omega\) removes at most
\[
 O\big(\sqrt{\omega K}\;K^3G^{-8}\big)
\]
from (2). In particular one can delete any fixed number of low-order character bands whenever \(K=o(p)\); more generally, all characters of order at most \(L\) can be excluded at negligible cost if \(L^2K=o(p)\), since there are only at most \(\sum_{m\le L}\varphi(m)=O(L^2)\) such characters. A predeclared additive-value list of size \(o(p/K)\) is similarly removable. This is a many-mode statement about the true old joint transform; it does not select a character after forgetting the additive label, and does not provide the same lower on an arbitrarily preselected sparse bank.

The [same true 13-book regression](../experiments/check_support_cp20_recut_relative_book.js), using the unrefined original matrix and the exact two axis sums, gives effective support \(9.5137\ldots\) and a true double-nonprincipal fraction \(0.1038\ldots\) of its positive weight. The inequalities above do not infer anything asymptotic from that finite example. The unresolved branch now requires exploiting the genuinely broad fixed-outer labels, a stronger upper for their true unchanged modes, or an unsigned route.
