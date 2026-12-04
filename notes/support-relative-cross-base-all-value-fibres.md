# All-value cross-base fibres and a two-source gain before specializing the native shift

**Status: proved a bounded-degree arbitrary-value nonvertical theorem, and a quantified relative-center gain on a canonical role-compatible many-shift non-broad book. The main scalar eighth remains OPEN.** The proof answers the actual two-source collision \({\cal T}_{E,F}(c')={\cal T}_{E,F}(c)\), not merely the single-source condition \({\cal T}_{E,F}(c)=1\). It does not manufacture a word-level critical lower from the original pair census, and does not assert non-broad dominance.

## 1. Scope and statement

Use one actual root-private \(K\)-member synchronized CRT strip at good native \(q\equiv11\bmod12\) on the signed-root/signed-score injective tail; fix a genuine exact horizontal translation. For bases \(R,T\), the edges \(E,F\) carry four actual target chords \(d_1,d_2,d_3,d_4\) in the records \(R,R+d_*,T,T+d_*\). For one center source chord \(c\), let
\[
 {\cal D}_E(c)=F_c(d_2)F_c(d_1)^{-1},\qquad
 {\cal T}_{E,F}(c)={\cal D}_E(c){\cal D}_F(c)^{-1}.
\]
This is in the genuine additive--multiplicative one-port group; no new projector is used. A **cross match** means \(r_i=r_k\) or \(\lambda_i=\lambda_k\) (\(i\in E,k\in F\)), with gaps \(r\) and \(\lambda=Q/r\). Set aside those actual five-root paid outer matches; write \(P_B\) for their ambient original book pair budget, including any finite literal role matches, and assume \(P_B\le K^{2-\gamma}\) as provided by `support-high-center-original-book-coverage-and-cp73-arity.md`. Also set aside q-column resonances and cross-edge forward/reflected denominator graph, of sizes \(O(K)\) and \(O(K^{3/2}+K)\) respectively.

Then, outside an additional \(M^{o(1)}K\)-edge outer graph, **every** fibre of \({\cal T}_{E,F}\) has at most a constant number of isolated live points outside vertical source-gap lines, and no nonvertical live curve, uniformly over its specified value. The original source gap energy pays all vertical collision contributions. On the remaining graph, for every finite fixed source chord role and the physical centers in this book,
\[
 \#\{(c,c'):\ {\cal T}_{E,F}(c)={\cal T}_{E,F}(c')\}
 \ll M^{o(1)}(K+P_B). \tag{1}
\]
This is useful for a near-quadratic supply of relative center pairs across native shifts. It is still not a power saving relative to the size of just one chosen native matching.

Use the notation \(r_i,t_i,D_i,Q_i\) from `support-cross-base-vertical-and-internal-alias-exit.md`; \(t_i\) is the ordinary target chord sum here, not the strip's scalar level. Put \(\epsilon=(-,+,+,-)\). Choose the signs of the fixed additive/multiplicative value to match \(\sum_i\epsilon_i\zeta_i=B,\ \prod_i\nu_i^{\epsilon_i}=\mu\ne0\). The exact sign choice does not affect the result.

## 2. Two-branch odd Laurent coefficients

When all four gaps are distinct, let
\[
 \pi=\prod_i(j-r_i),\quad U=\sum_i\epsilon_i r_i\prod_{k\ne i}(j-r_k),
 \quad V=\sum_i\epsilon_i r_iD_i\prod_{k\ne i}(j-r_k).
\]
The fixed additive value gives \(g=(V+B\pi)/U\) where \(U\ne0\). If \(\deg U<2\), its top two coefficients would imply both \(\sum\epsilon_i r_i=0\) and \(\sum\epsilon_i r_i^2=0\); equality of sum and sum of squares for two pairs forces equality of their unordered sets, excluded by cross-gap cleanliness. Thus
\[
 g=Wj^2+Lj+O(1), \qquad W=0\ \text{if }\deg U=3.
\]
The quadratic cover \(s^2=(4/3)(g/j-j^2/4-\kappa)\) starts with \(-j^2/3\). If geometrically split its leading coefficient is nonsquare over the inert field, and there are no live rational points with \(s\ne0\) on the nonvertical chart. Otherwise the geometrically integral curve has two geometric places over infinity, \(s\sim\pm\eta j\) with \(\eta^2=-1/3\).

The internal \(\lambda\) comparison from the companion note works at every \(\mu\ne0\): after canceling the common source factor on the edge with internal equal \(\lambda\), the reflected forward-target point gives a zero/pole incompatible with the other edge off the cross-\(\lambda\)/reflected-denominator graphs. So in the remaining **all-distinct-gap** case assume all four \(\lambda_i\) distinct. When \(W=\lambda_i\) for one target, \(jQ_i-r_i Q_c\) loses a leading degree for just that target, contradicting a constant nonzero product ratio at infinity. Thus all leading factors used below are units.

The formal logarithmic coefficients of the multiplicative ratios at orders \(j^{-1},j^{-2},j^{-3}\) are well-defined in good characteristic \(>3\): take the coefficients of the logarithm of the normalized unit power series, not a field logarithm of leading constants. The parts that are odd under \(\eta\mapsto-\eta\), in a single \(\nu_i\) modulo terms independent of \(i\), are:
\[
 \begin{array}{c|l}
 j^{-1}& -3\eta t_i/2\\
 j^{-2}& \eta(9r_it_i/4+3Wt_i/2)\\
 j^{-3}, W=0&
 \eta\{(3/8)\Phi(r_i,t_i)+(3L/2+15\kappa/2)t_i\},
 \end{array}
\quad
 \Phi(r,t)=10t^3+9rt^2+6r^2t+3r^3+12\kappa r . \tag{2}
\]
For verification, use the exact denominator expansion (1) in the companion note and \(s=\eta j+s_0+s_1/j+s_2/j^2+\cdots\) in the quadratic cover. After removing the common term \(\log(-f(X)/g)\), the only remaining odd contribution from \(f(a_i)-f(X)\) through order three is \(9\eta f(a_i)j^{-3}\) since \(((1+\eta)/2)^3=\eta/3\). The \(jQ_i-r_iQ_c\) factor is even. Expanding the formal denominator logarithm gives (2), with the executable coefficient audit in `experiments/support_relative_cross_base_odd_laurent.py`.

A constant product ratio on the full nonvertical component therefore requires
\[
 \sum_i\epsilon_i t_i=0,\qquad
 \sum_i\epsilon_i r_i t_i=0,\qquad
 \sum_i\epsilon_i\Phi(r_i,t_i)=0\ \text{if }\deg U=3. \tag{3}
\]
The first two are also valid when the one-internal-gap case of §4 has \(g=O(j)\), with no extra choice of a common value.

## 3. All forward tangencies at an arbitrary value have bounded opposite-edge degree

Assume all four gaps distinct and no cross match/cross pole. The forward boundary zero order and the same-edge pole sign argument of the tangent note do not use \(\mu=1\), so both edges without internal \(\lambda\) must satisfy all four tangencies \(g'(r_i)=H_i=f'(a_i)+f'(v_i)\). Taking the constant term of \(\sum_i\epsilon_i r_i(g-D_i)/(j-r_i)=B\) at each \(j=r_i\) writes this as equality of the four rational scalars
\[
 B_i^{\rm tan}
 =\epsilon_i(2D_i+r_i^3)
   +\sum_{k\ne i}\epsilon_k r_k\frac{D_i-D_k}{r_i-r_k}. \tag{4}
\]
The common value \(B\) is allowed to vary with opposite edge. To see why it is not legitimate to use a fixed-\(B\) Bézout argument alone, the degree-four Hermite numerator adds \(B(j-r_1)^2(j-r_2)^2\) to the previous cubic. In the normalized Hermite equations of the tangent note this adds \(B(a-b)^2(x-3a)\), respectively \(B(a-b)^2(y-3b)\). Here a different argument removes free \(B\).

Fix \(r_1=a,r_2=b,t_1,t_2\); write \(x=r_3,y=r_4,w=x-y,T=t_2-t_1,H=bt_2-at_1\). The first two equations (3) give
\[
 t_3=(Ty-H)/w,\qquad t_4=t_3+T.
 \tag{5}
\]
Thus (4) plus (3) form a bounded-degree algebraic locus in \((x,y)\) after excluding the gaps already set aside. We rule out every curve by passing to a place of its geometric normalization where at least one of \(x,y\) has a pole. Asymptotics are with respect to pole orders at that place, purely algebraic.

* If just \(x\) has the stronger pole (the other case is symmetric), the two moving sums in (5) are bounded, and for a suitable one of the first two fixed indices \(B_i^{\rm tan}\sim x^3/4\). If \(y\) tends to a fixed gap choose the other index. But \(B_3^{\rm tan}\sim(3/2)x^3\). The leading terms conflict.
* If \(y\sim c x\) for \(c\ne0,1\), the moving sums are bounded. The leading \(4B_i^{\rm tan}/x^3\) for \(i=1,2\) is \(1-c^3\), whereas for \(i=3,4\) it is \(6-c(1+c+c^2)\) and \(-6c^3+(1+c+c^2)\), respectively. Thus \(c+c^2=5=5c^3\); \(c^3=1\), \(c\ne1\) instead gives \(c+c^2=-1\), impossible.
* Thus \(y\sim x\). If \(w\to\infty\) with lower pole order, \(t_i=O(x/w+1)\) for the moving pair, and \((D_3-D_4)/w\sim3x^2/4\). Then \(B_3^{\rm tan}\sim(3/4)x^3\) but the first two are \(o(x^3)\).
* If \(w\to w_0\ne0\) finite, \(t_3,t_4\) have leading term \(T x/w_0\). The first two \(B_i^{\rm tan}\) are again \(o(x^3)\), so
  \[
   B_3^{\rm tan}=(3/4)(1+3T^2/w_0^2)x^3+o(x^3)
  \]
  forces \(w_0^2=-3T^2\). In particular \(T\ne0\), and the individual \(Q_3,Q_4=o(x^2)\). Writing the \(i=1,2\) difference of (4) now gives
  \[
   B_1^{\rm tan}-B_2^{\rm tan}=(a-b)(Q_3-Q_4)+o(x)=(a-b)w_0 x+o(x),
  \]
  again impossible.
* If \(w\to0\) and \(T\ne0\), (5) gives \(t_3\sim T x/w\). Then \((D_3-D_4)/w\sim-(3/4)T^2x^2/w^2\) and \(B_3^{\rm tan}\sim(9/4)T^2x^3/w^2\), stronger than either fixed index. If \(T=0\), then \(H=(b-a)t_1\ne0\) and \(t_3=t_4=t=-H/w\). Comparing (4) forces equal pole orders for \(t,x\) and \(t\sim\chi x\) with \(\chi^2=-1\) (the leading third-index term before cancellation is \((3/4)x(x^2+t^2)\)). In this case the third moment in (3) is available: if \(\deg U=2\), then \(\sum\epsilon_i r_i=0\) forces \(w=a-b\ne0\) constant, so this subcase cannot occur. But for \(\deg U=3\) its moving contribution is
  \[
    \Phi(x,t)-\Phi(y,t)
    = w[3(x^2+xy+y^2)+6(x+y)t+9t^2+12\kappa]
    \sim 12\chi\, w x^2,
  \]
  which has a pole since \(wx\) tends to \(-H/\chi\ne0\). This contradicts the fixed other two terms.

This rules out any positive-dimensional gap pair locus, including in the deg-\(U=2\) case. Bounded degrees plus Bézout give \(O(1)\) possible opposite gaps over the algebraic closure, and (5) fixes the sums. The actual four roots lift uniquely and their exact companion pairs are divisor-sized. Therefore the entire possible **nonvertical arbitrary-value** exceptional graph in the all-distinct-gap case has size \(M^{o(1)}K\).

## 4. Internal equal gaps at arbitrary values

If one edge \(E\) has equal gaps \(r_1=r_2=r\) with no cross-gap matches, its additive derivative \(r(D_1-D_2)/(j-r)\) has a genuine simple pole. If the other gaps \(x,y\) differ, the fixed additive difference determines \(g=O(j)\) at infinity with a simple pole at \(j=r\); the coefficient of \(g\) in that edge is nonzero at \(r\). Its nonvertical cover has nonsquare leading coefficient at infinity and is geometrically integral if it contains a live point. The first two odd equations of (3) give
\[
 t_3=T(y-r)/(x-y),\quad t_4=T(x-r)/(x-y),\quad T=t_2-t_1\ne0.
\]
Above \(j=r\) the source sum \(s\) has a pole with \(j-r=O(s^{-2})\). If \(r+2x=0\) or \(r+2y=0\), a pole-order mismatch forbids an arbitrary nonzero constant multiplicative ratio. Otherwise, in the first Laurent correction in \(1/s\), the two internal equal-gap \(E\) terms agree and cancel, while the remaining condition from (2) of the **companion vertical note** is
\[
 (x-r)t_3/(r+2x)=(y-r)t_4/(r+2y).
\]
By the displayed \(t_3,t_4\) this gives \(x=y\), excluded. Thus there is no nonvertical arbitrary-value fibre on the one-internal-gap lane. If both edges internally have equal gaps (different from each other), the nonconstant additive comparison is a rational function of \(j\) with two genuine distinct simple poles, and every fibre is purely vertical.

## 5. The genuine source gap energy pays vertical collisions, not vertical witnesses

For the fixed-port choice let \(m_j\) be the number of center records in the original book whose literal source chord has gap \(j\). Then
\[
 \sum_j m_j^2\le K+O(P_B),
\]
because the same-gap pairs are actual original rectangle atoms in that book. This cost has **no newly introduced source prime**.

If the additive coefficient \(U\) is nonzero, it has \(O(1)\) possible vertical gaps. At each such fixed gap its additive value is fixed; any positive-dimensional fibre on that line also has just one multiplicative value, since a rational function of \(s\) is either constant or has only bounded point fibres. Our nonvertical theorem plus bounded degrees bound all other intersections after removing these actual vertical components. Thus the total number of relative collisions is at most \(M^{o(1)}(K+\sum_{j\ {\rm vert}}m_j^2)\). This includes mixed cases with one center on a vertical line and one isolated point. If both internal gap pairs are equal so no \(U\) is available, each additive value has at most two \(j\) choices by §4, and Cauchy gives \(O(\sum_jm_j^2)\) directly, with no multiplicative condition needed. This proves (1).

Consequently for all outer base pairs under one genuine horizontal translation, allowing **all** different physical center pairs (and hence all native shifts), the total two-source common-heavy-colour incidence is at most
\[
 M^{o(1)}\{K^2(P_B+K)+K^{7/2}\}. \tag{6}
\]
Indeed the \(O(P_B)\) cross-matched base pairs follow by the actual two-outer-record recovery at fixed direction, and the \(O(K^{3/2})+M^{o(1)}K\) other exceptional pairs may each be charged the crude \(K^2\) center choices. On a pretrimmed \(P_B<K^{2-\gamma}\) book, (6) is a fixed-power saving below \(K^4\). Finite fixed role lists cost only constants.

## 6. Precise CP73 interface

One relative CP73 partner is \(f=(r,r')\); it has a literal native shift \(\tau=C(r')-C(r)\). If, on the actual role-compatible carrier, the genuine dyadic word synthesis norm is near \(K^6G^{-16}\), the per-\(\tau\) upper and \(\sum_\tau m_\tau\le K^2\) give near-linearly many near-critical matchings. If near-linearly many such matchings each supply near-linearly many genuinely non-broad physical partners, the popular-direction simultaneity theorem gives \(L\ge K^{2-O(\varepsilon)}\) distinct **relative center pairs** with one common exact direction and near-linear heavy derivative bases. Comparing their common-base count \(LK^{2-O(\varepsilon)}\) with (6) eliminates this branch on every pretrimmed original book, with \(\varepsilon\) smaller than the fixed removed-mass exponent. The two-source label was not replaced. No separate spectator cost arises from summing native shifts, because each physical center pair specifies its actual shift.

This proof uses common literal target chords for the two sources of each relative port and fixed literal source chords throughout that port. CP23 already freezes each source port. The companion notes `support-relative-word-common-target-role-cleaning.md` and `support-relative-word-mismatched-companion-cap.md` now justify power-negligible deletion of the mismatched target companion pairs at the genuine near-critical word norm on the strict live CP22/23 chart, with unchanged reciprocal weights. The remaining alternatives include translation-broad words or failure of the original positive-to-critical word lower transfer; neither is resolved by the present arithmetic theorem. This theorem is therefore not an unrestricted proof of the eighth moment.
