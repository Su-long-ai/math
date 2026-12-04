# A shared old nonprincipal mode above the physical repeated-centre term

This is a **no-phase-box** positive off-centre result for the genuine unrefined CP20 operator of a narrow synchronized book. The diagonal subtracted is the actual repeated physical centre, not a projection-generated uniform null. This is not a lossless transfer of all old positive mass, and an admissible proper subbook of a very large carrier loses its usual size factor.

Use exactly the [actual root-private CP20 book and two-port weight](https://github.com/Su-long-ai/math/blob/67d636f2/notes/support-cp20-sharp-book-mode-transfer.md). At one native \(p,h\) let the genuine book have \(K\) leaves. Its exact positive normalized diagonal data on each **unrefined** physical boundary \(b\) consist of walks \(\pi\), one per actual centre at that boundary, with old half-labels \(Z_\pi,Q_\pi\) and weight \(\omega_\pi\asymp G^{-4}\) from the comparable genuine \(p\)-row-size dyad. The \((s,u)\) outer records are identified by the original boundary roots, not guessed after taking a phase.

Define
\[
 \begin{split}
 F(\xi,\chi)&=\sum_b\left|\sum_{\partial\pi=b}
                        \omega_\pi e_p(\xi Z_\pi)\chi(Q_\pi)\right|^2,\\
 D&=\sum_{b,\pi}\omega_\pi^2,\qquad
 \Theta=F(0,1),\qquad X(\xi,\chi)=F(\xi,\chi)-D .
 \end{split}
\]
Thus \(X\) is exactly the actual signed sum over **distinct physical centres** on each actual boundary, with no alteration of the two literal half-words. All frequencies use one common native character and one common native additive frequency. By the [complete genuine CRT book supplier](https://github.com/Su-long-ai/math/blob/main/notes/integrator-crt-strip-to-clean-two-port-theta.md), the two original outer records are genuine book leaves and there are only 16 possible boundaries per fixed ordered outer pair. Hence \(\Theta\asymp K^4 G^{-8}\), with \(\gg K^4\) physical off-centre words, and \(D\asymp\Theta/K\). The lower diagonal bound is also the Cauchy inequality \(P_b^2\le K\sum_{\partial\pi=b}\omega_\pi^2\). All old forward and reverse orientations are fixed.

## 1. Without any added mask

Let \(\mathcal B\) be any forbidden set of actual old modes of Haar density \(\eta\). Suppose \(\eta K^4\) is sufficiently small. Then at least \(c p(p-1)/K^4\) unexcluded old mode pairs satisfy
\[
                         F(\xi,\chi)-D\ \ge c'\Theta/K^3
                                             \asymp K G^{-8}.           \tag{1}
\]
In particular the forbidden set can contain \(\xi=0\) and all Mellin orders at most \(L\) when \(L^2K^4\ll p\). There is no claim of prescribed \(\chi\) or of large-amplitude selection at all modes.

Use normalized Haar on the actual mode group. All difference coefficients of \(X\) in the dual group are nonnegative: an ordered distinct-centre pair contributes weight \(\omega_\pi\omega_{\pi'}\) at its true two-coordinate difference. Hence
\[
 \mathbb EX\ge0,\qquad
 \mathbb EX^2\ge
       \sum_b\sum_{\pi\ne\pi':\partial\pi=\partial\pi'=b}
                  \omega_\pi^2\omega_{\pi'}^2
          \gg K^4 G^{-16}\asymp \Theta^2/K^4 .
\]
One need not assume that these pairs' phase labels are all distinct; collisions can only increase this last square-norm lower. Also \(-D\le X\le\Theta\) since \(F\ge0\), and \(|X|\le\Theta\) by its actual positive absolute weight. Removing the forbidden modes costs at most \(\eta\Theta^2\) in second moment and gives conditional mean at least \(-2\eta\Theta\) on the remaining modes.

For a real variable \(X\ge-D\) bounded above by \(\Theta\), and \(0<T<D\), use the pointwise inequality
\[
 X^2\le DT+(T-D)X+(\Theta+D)\Theta\,{\bf1}_{X>T}.
\]
Indeed it follows by expanding \((X+D)(T-X)\) and bounding the excess when \(X>T\). Take \(T=c'\Theta/K^3\), with \(c'\) small enough that \(DT\) uses at most a fixed small fraction of the surviving second moment. The possibly negative-mean error is \(O(D\eta\Theta)\), negligible under the stated hypothesis. This proves (1) including its mode count. The argument starts from actual off-centre coefficients; it does not borrow the positive uniform baseline that a double principal-axis **projection** of a uniform histogram would create.

## 2. A purely physical pre-mode mask improves the cutoff to \(\eta K^3\ll1\)

On a complete genuine CRT book one may freeze a static mask on the three **actual input roles**: retain some left outer leaves \(s\), some right outer leaves \(u\), and some true centres \(r\). A retained walk keeps the same old \(Z,Q,\omega_\pi\), current canonical port convention, and unrefined boundary. This is not a box in either phase or an adaptive sign/weight at the selected mode. There is a choice of these three masks retaining \(\Theta_{\rm mask}\asymp\Theta\), for which (1) holds under the weaker assumption \(\eta K^3\ll1\), with \(D_{\rm mask}\) and \(\Theta_{\rm mask}\) in the respective places.

To prove this, take independent Bernoulli flags \(\alpha_s,\beta_u,\gamma_r\) of mean \(1/2\) on the actual left, right and centre rôles. At a fixed original mode, expand \(X_{\rm mask}\) in Walsh characters of these independent flags, using signs \(2\alpha_s-1,2\beta_u-1,2\gamma_r-1\). For an unordered distinct-centre pair on one actual boundary, its genuine ordered outer records \(s,u\) and unordered centres \(\{r,r'\}\) identify the four separate flags. The coefficient of their degree-four Walsh monomial is
\[
  2^{-4}\cdot2\omega_\pi\omega_{\pi'}\,
       \Re\big(e_p(\xi(Z_\pi-Z_{\pi'}))\chi(Q_\pi/Q_{\pi'})\big).
\]
There is no second packet with these four indices: the old canonical walk is fixed for each ordered triple and each boundary; exchange of the two centres supplies exactly the conjugate term shown. The cosine-squared of a character has full Haar mean at least \(1/2\), and exclusion of the forbidden set costs at most \(\eta\) **per physical tuple**. Orthogonality of the degree-four Walsh monomials and the \(\gg K^4\) retained-index candidate words therefore give
\[
  \mathbb E_{\rm mask}\,
       \mathbb E_{\rm good\ modes} X_{\rm mask}^2
                         \gg K^4 G^{-16}.
\]
This avoids paying the whole positive square on the bad axes. With probability \(1-O(e^{-cK})\), all three actual role masks retain \(\ge K/4\) leaves. For such masks every allowed left/right pair of distinct leaves still has \(\gg K\) true centre candidates and at most 16 actual old boundaries, so \(\Theta_{\rm mask}\asymp\Theta\). The exponential exception contributes \(o(K^4G^{-16})\) to the last average, since \(|X_{\rm mask}|\le\Theta\). Freeze a good **physical** mask with conditional second moment \(\gg K^4G^{-16}\). For every fixed mask its good conditional mean is at least \(-2\eta\Theta\), by the nonnegative full-Haar mean. Now \(D_{\rm mask}\asymp\Theta/K\), and the same pointwise inequality uses only \(\eta K^3\ll1\) to pay the negative-mean term. This proves the claimed common-mode result.

If a subsequent genuine bound gives one-axis-equal off-centre mass \(O(D)\), one can instead remove that mass's terms in \(X\), with a negative floor still \(O(D)\), and run the identical argument for those words that differ in **both** literal labels. When only the two principal axes and a fixed small-order Mellin subgroup are forbidden, the same extra hypothesis \(A=O(D)\) on one-axis-equal mass gives the cutoff \(K^2\ll p\) for the off-centre test itself: only one-axis terms have potentially negative mean on these good modes, so the mean loss is \(O(A/p)\). This need not hold for an arbitrary extra frequency deletion set. No such marginal bound is assumed here; (1) removes repeated physical centres, not necessarily every equal-label pair.

## 3. Exact scope and real packet check

One may choose a deterministic smaller book of \(k\) genuine leaves before sampling any modes. It is still root-private with a legitimate native level, distinct native rows, all real original ports, and the same old \(G\)-weights computed on the original dictionary; the complete CRT argument gives \(\Theta_k\asymp k^4G^{-8}\). This legitimately reaches the narrow cutoff when the initial book is larger, but the retained positive scale loses \((k/K)^4\). Summing one best mode separately over different books therefore does **not** prove a common-mode lower at their combined full positive scale.

The [real input check](../experiments/support-cp20-narrow-offcentre.js) uses true leaves of exact \(t=1681624\), old \(p=30029\), and the original full raw dictionary \(A=[1,420]\) for the native row populations. On the \(K=6,8,10\) chosen genuine nested books it verifies \(\xi\ne0\), primitive Mellin order, actual graph boundary/centre/walk physics and respectively \(F/D\approx1.298,1.289,1.216\), without a box. The \(K=10\) check has 5,040 distinct-centre words; its contribution remains positive after dropping its two one-axis equal words. A four-flag finite difference in each book verifies the exact one-physical-packet Walsh coefficient used above. These finite calculations illustrate the actual signed object, not the asymptotic cutoff or the unrestricted scalar theorem.


## 4. Physical Walsh hypercontractivity reaches the cutoff \(\eta K^2\ll1\)

With the **same** three independent physical Bernoulli role masks of §2, there exists a fixed mask retaining \(\Theta_{\rm mask}\asymp\Theta\) and at least \(c p(p-1)/K^2\) unexcluded old modes at which
\[
                      F_{\rm mask}(\xi,\chi)-D_{\rm mask}
                               \ge c'\Theta/K^2 .                       \tag{2}
\]
Here it suffices that \(\eta K^2\) be sufficiently small. In particular one can remove the additive principal axis and Mellin orders at most \(L\) provided \(L^2K^2\ll p\). There is still no phase box, frequency-calibrated prefix choice, or replacement of the actual physical diagonal.

For a mode \(\omega=(\xi,\chi)\) write \(P_\omega=X_{\rm mask}(\omega)\) as a polynomial of degree at most four in the independent fair role signs. Put \(\mu_\omega=\mathbb E_{\rm mask}P_\omega\), \(Y_\omega=P_\omega-\mu_\omega\), and \(V_4(\omega)\) for the square norm of its degree-four Walsh component. The exact physical-coefficient calculation in §2 gives both
\[
        0\le V_4(\omega)\ll \Theta^2/K^4
       \quad\hbox{pointwise},\qquad
        \mathbb E_{\rm good}V_4\gg\Theta^2/K^4 .
\]
The pointwise upper uses at most \(O(K^4)\) packets and comparable actual weights; the lower is the true off-centre packet variance, not an aggregation of masks chosen per mode. Hence \(\mathbb E_{\rm good}\sqrt{V_4}\gg\Theta/K^2\).

For a real mean-zero Walsh polynomial \(Y\) of degree at most four, \(\|Y\|_4\le9\|Y\|_2\). For clarity this follows by tensorization: for the one-bit noise scale \(\rho=1/\sqrt3\), if the noisy partial polynomials are \(A,B\), then averaging \((A+\rho\varepsilon B)^4\) over the last bit gives \(A^4+2A^2B^2+B^4/9\le(A^2+B^2)^2\). Take \(L^2\) triangle and induct to get \(\|T_\rho F\|_4\le\|F\|_2\) in any number of bits. Invert \(T_\rho\) on the degree-at-most-four Walsh coefficients with factor at most \(\rho^{-4}=9\). By \(L^1,L^4\) interpolation, \(\mathbb E|Y|\gg \|Y\|_2\), and thus \(\mathbb E Y_+=\mathbb E|Y|/2\gg\|Y\|_2\). Cauchy–Schwarz on the above-constant-threshold positive part now gives
\[
      \mathbb P_{\rm mask}(Y_\omega\ge c\sqrt{V_4(\omega)})\ge c_0
\]
unless the variance is zero, in which case the weak inequality is automatic.

Since the unrestricted mean of \(X_{\rm mask}\) is nonnegative for every mask, \(\mathbb E_{\rm good}\mu_\omega\ge-2\eta\Theta\). It follows that
\[
      \mathbb E_{\rm good}\big(\mu_\omega+c\sqrt{V_4(\omega)}\big)
                                       \gg \Theta/K^2 .
\]
The expression is bounded above by \(C\Theta\); therefore at least \(c'/K^2\) of the good modes have \(\mu_\omega+c\sqrt{V_4(\omega)}\ge c''\Theta/K^2\). At each such mode at least a constant fraction of the **independently generated** physical masks satisfies (2). The joint independent product measure of success is consequently \(\gg K^{-2}\). Throwing away the exponentially rare masks with a small input role loses negligibly; by Fubini one may freeze one remaining physical mask that already satisfies (2) for the stated number of good modes. No mask is reselected across those modes. This proves the improvement with the same original root roles and weights.
