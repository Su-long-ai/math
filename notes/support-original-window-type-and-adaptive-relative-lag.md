# True raw-window types, adaptive forecasts and short physical four-root lags

**Unrestricted \(T_8\ll M^\epsilon n^5\) remains open.** This note refines the [raw affine slice estimate](https://github.com/Su-long-ai/math/blob/4e93fe5d453447e1ce31b5e27132e8508b3d2366/checkpoints/original-cubic-eighth-raw-projection-slices.md) on the original undilated octets. New parts are the simultaneous contacts (including same signs), width and complex operator accounting, exact-level window type collision, completely source-adaptive forecast menu, and the generic two-distinct-window/four-root lag receiver. It does not claim that a thick original shell consists of such window forecasts.

## 1. Actual weighted partitions and an arbitrary fixed window relation

Let \(f\) be a fixed integer cubic, \(A\subset[-M,M]\), \(w_x\ge0\) be a common genuine input weight, \(F(\theta)=\sum_{x\in A}w_xe(f(x)\theta)\), \(N_2=\sum w_x^2\), and \(T=\int|F|^8\). Write \(L=M^{o(1)}\). If the actual \(A_i\) partition the alphabet into raw windows of length \(W\ge1\), set \(F_i=\sum_{x\in A_i}w_xe(f(x)\theta)\) and \(B_W=\sum_i |F_i|^2\). The local raw projection bound on each unweighted actual subset \(S\subset A_i\) gives \(\|\sum_{x\in S}e(f(x)\theta)\|_8\le L W^{1/8}|S|^{1/2}\). Dyadically splitting the weights and using Minkowski therefore gives
\[
 \|F_i\|_8\le L W^{1/8}\Big(\sum_{A_i}w_x^2\Big)^{1/2}.
\]
Only \(O(\log(2n))\) dyads are needed: normalize by the block \(\ell^2\) norm and bound the tail below \(n^{-2}\) directly in \(\ell^1\). Thus
\[
 \|B_W\|_4\le\sum_i\|F_i\|_8^2\le L W^{1/4}N_2 . \tag{1}
\]
Non-unit widths can be retained in the actual sum \(\sum_i W_i^{1/4}\sum_{A_i}w_x^2\). No bound on the number of occupied windows appears.

Pair up any \(k\le4\) disjoint prescribed pairs of the eight original slots, with widths \(W_\nu\). Requiring the roots in each pair to be in the same corresponding window, the positive original octet weight is at most
\[
 L T^{1-k/4}N_2^k\prod_{\nu=1}^k W_\nu^{1/4}. \tag{2}
\]
For an opposite-sign pair its restricted sum is \(B_{W_\nu}\). A same-sign pair has \(\sum_i F_i^2\) or its conjugate, of absolute value at most \(B_{W_\nu}\). The other \(8-2k\) slots give a product of absolute value \(|F|^{8-2k}\); Hölder proves (2) directly. A large finite number of other octets poses no extra issue: each fixed configuration is counted once with its original weights. The condition \(|x-y|\le W\) is covered by two staggered width-\(O(W)\) partitions, so (2) applies with an absolute factor per pair to all such raw contacts. It does not authorize treating intersecting pairs as if their slots were disjoint.

For possibly different left and right partitions and a fixed nonnegative matrix \(G_\nu\) on their true window names, any opposite/same-sign bilinear restriction is bounded pointwise by
\[
 \|G_\nu\|_{\rm op}\sqrt{B_{W_\nu,L}B_{W_\nu,R}} .
\]
The consequent bound (2) uses \(\big(W_{\nu,L}W_{\nu,R}\big)^{1/8}\|G_\nu\|_{\rm op}\) in each factor. This sums arbitrary predeclared cross-window graphs even when windows are far apart. For complex signed restriction masks take the absolute matrix rather than inferring a positive bound from cancellations in \(G_\nu\). A fixed affine near-pair \(|x-\lambda y-b|\le H\) also qualifies after binning \(x\) and \(\lambda y+b\) together, with widths \(O(1+H)\) and \(O(1+H/|\lambda|)\); there is no raw-degree factor. The core is operator control of an actual window relation, not an operator of arbitrarily chosen record-dependent phases.

For \(w=1\), \(W=n^{1+\delta-\varepsilon}\), \(T\ge n^{5+\delta}\), each of the 28 raw pair contacts carries at most \(Ln^{-\varepsilon/4}T\). Thus after a power-small price the same original excess has every physical raw pair separated at scale \(W\); this also handles same-sign and simultaneous contacts. Arbitrary subordinate pre-attached masks bounded by the given nonnegative input weight can only reduce the absolute flagged contribution. If instead an arbitrary coupled weight defines a new measured T, the bound uses the dominating product stock's \(T\), not that new masked T.

## 2. True exact-level collision and completely source-adaptive menus

Use an exact signed four-root subtotal \(C\), with a fixed ordering/sign pattern \(\epsilon_1,\dots,\epsilon_4\), and two actual rows \(E,E'\) from the same \(C\). Take the weight \(w(E)=\prod_{x\ \text{in its slots}} w_x\); \(m_C=\sum_{E:C}w(E)\) and \(\sum_Cm_C^2=T\). For any \(k\) prescribed slots, let \(m_{C,\mathbf i}\) be the weight in each tuple of actual window labels (one genuine width \(W_\nu\) partition per slot). Equal labels between the two physical rows are disjoint opposite-sign contacts at these slots, so
\[
 R_k:=\sum_{C,\mathbf i}m_{C,\mathbf i}^2
    \le L T^{1-k/4}N_2^k\prod_{\nu=1}^k W_\nu^{1/4}. \tag{3}
\]
In particular the average of the exact conditional collision probability \(\sum_{\mathbf i}(m_{C,\mathbf i}/m_C)^2\) with original \(m_C^2/T\) weights is \(R_k/T\). When the common width is \(W=n\), \(T\ge n^{5+\delta}\), energy-typical exact \(C\)'s therefore require at least \(n^{k\delta/4-o(1)}\) effective actual window types. For \(k=4\), on any subcollection of exact boards with at most \(J\) actual types on each, the original whole-board mass is at most
\[
 L J N_2^4\prod_{\nu=1}^4 W_\nu^{1/4};
\]
this follows by elementary Cauchy within those boards and (3), with no enumerating the names and no multiplying by the number of levels.

A stronger receiver for late forecasts is available. **After the complete source \(E\) is known**, let it choose any at most \(J\) actual target \(k\)-types, all different choices even in one \(C\). Define \(h(E)=\|\Gamma_E\|_2\) for any chosen vector of absolute target-type amplitudes. Then the real compatible weighted count is at most
\[
 \Big(\sum_C(\sum_{E:C}w(E)h(E))^2\Big)^{1/2}\sqrt{R_k}.
\]
Indeed the genuine target type vector is the same over each fixed true \(C\) and ordinary Cauchy applies to each source's vector and subsequently over \(C\). If \(h(E)\le\sqrt J\), this is
\[
 L\sqrt J\,T^{1-k/8}N_2^{k/2}\prod_{\nu=1}^k W_\nu^{1/8}. \tag{4}
\]
This also handles forecasts of \(J\) arbitrary tuples of actual raw intervals of the given widths chosen after \(E\), rather than a pre-established label alphabet: each such interval is contained in the union of at most two cells of a single fixed adequate partition, increasing the menu by at most \(2^k\). Dyadic width families can be spliced with a logarithmic loss. For a source-dependent two-window matrix \(\Gamma_E\), the admissible norm here is Hilbert–Schmidt; operator norm with rank \(r\) costs the extra \(\sqrt r\). The stronger static operator estimate in §1 is not automatically available under arbitrary late selection. The same Cauchy proof works on genuinely bipartite weighted boards: the source contributes its own \(\sum_C(m_C^{\rm source})^2\), the target contributes its own \(R_k\). Even an arbitrary genuine unary row selection/weight on the source side is allowed there. On the target side, if the weights are majorized by a true product stock, use that stock's upper (3), not an unjustified moment assigned to the coupled mask.

For \(k=4\) and common \(W\), (4) reads \(L\sqrt{J WN_2^4 T}\). In particular any source-adaptive \(J<n^{\delta-\varepsilon}\) windows of width \(n\) in each of four target roots are negligible on true excess, even where the predictions are not fixed by \(C\) alone. This is a conditional receiver for actual predictions, not a stock supplier.

For a superlinear bank of true \(p\mid t\) with the original nonzero polynomial-height lag \(t\), each physical record has only \(L\) names in the bank. Thus the pooled absolute deletion charge of (2)–(4) is at most \(L\) times their actual unmarked price; no factor equal to the size of that bank. Whenever the original positive shell was supplied with total bank weight \(T/L\), the power-small bounds survive selection of a typical retained native prime **before** choosing its signed phase. There is no claim for an arbitrary already-pinned prime or for \(t=0\).

## 3. Fixed nonzero exact lag between two genuine high windows

For an actual directed pair \(x,y\) in a raw window \(I\) of width \(W_I\) and comparable positive high center \(Y_I\asymp Y\), put \(j=x-y\); use \(k=u-v\) for a second true pair in \(J\). Write \(G_I\) for the number of different actual nonzero raw gaps in \(I\). For a fixed nonzero \(t=f(x)-f(y)-f(u)+f(v)\), Taylor's theorem gives
\[
 |f'(Y_I)j-f'(Y_J)k-t|
 \ll_f Y(W_I|j|+W_J|k|).
\]
On the fixed positive high cubic tail \(|f'(Y_J)|\asymp_f Y^2\). Hence the admissible exact \((j,k)\) menu is bounded by
\[
 L\min\{G_I G_J,\ \min(G_I,G_J)(1+(W_I^2+W_J^2)/Y)\}. \tag{5}
\]
This only prices actual integer gaps, and (5) does not involve the distance *between* the two windows. For \(W_I,W_J\le\sqrt Y\), it is \(L\min(G_I,G_J)\). The completely separated height variant is also useful: if the actual windows lie at distinct positive scales \(Y_I,Y_J\), replace the error by \(O_f(Y_IW_I|j|+Y_JW_J|k|)\). In the direction fixing \(j\), the pitch denominator is \(Y_J^2\). For example, when \(Y_J\ge Y_I\), \(W_J\ll\sqrt{Y_J}\) and \(W_I\ll Y_J/\sqrt{Y_I}\) suffice to price \(L G_I\) actual gap pairs (requiring also \(W_I\ll Y_I\) to retain the specified positive dyadic scale). This buys a wider first window without asking for a common raw center. The case of one prescribed short raw pair anywhere in the true four-root lag has a separate useful estimate: if its length is at most \(W\), all four roots lie on comparable high shells, and \(|t|\le H\), the other opposite-sign raw pair necessarily has gap \(O_f(W+H/Y^2)\) by monotonicity and the derivative bounds. No forecast of that other pair's center is needed. Thus there are only \(O_f(W(1+W+H/Y^2))\) raw \((j,k)\) choices on this substock, regardless of how many distinct windows are occupied.

Beyond the bounded exceptional branch, each \((j,k)\) costs \(L\) actual representations. After the fixed integral-affine depression of \(f\), letting \(X=x+y,Y'=u+v\), the literal equation takes the quadratic norm form
\[
 3jX^2-3kY'^2=4t-j(j^2+4\kappa)+k(k^2+4\kappa).
\]
A nonzero right-hand side costs \(L\) uniformly in the integer polynomial-height coefficients, by factoring in the split case and by the quadratic ideal/unit argument otherwise. For zero right-hand side, \(j-k\ne0\) because \(t\ne0\), and \(j-k\mid4t\); fixing that difference fixes \(j\) to at most two values by the nonzero quadratic coefficient in \(j^2+jk+k^2+4\kappa\). Per such exceptional gap pair there are at most \(O(n)\) actual raw choices by selecting one head and solving the midpoint square. So the true fixed-\(t\) bound adds at most \(Ln\) to (5). In a global eight-root completion the same exceptional family can instead be paid just \(Ln^4\), as in the linked raw-projection note: across all \(t\), fixing one actual raw chord gives \(jX^2\ne0\) on this tail, so \(k\mid jX^2\) and the second midpoint has \(L\) options; for each such four roots, the full other opposite quartet has at most \(Ln^2\) completions. \(t=0\) costs \(Ln^4\) by the ordinary fourth moment; zero raw gaps are repeated physical roots and are not being included in the norm argument.

Consequently on the actual raw alphabet the total pairwise-distinct eight-root \(|t|\le H\) substock with at least one opposite-sign raw contact of size \(\le W\) in a specified four-root side is at most
\[
 L n^4 \big(1+W(1+W+H/Y^2)\big).
\]
Choose the entire opposite quartet first, reading the exact \(t\) there, and use the gap-pricing bound on the remaining side. A bounded union over which opposite-sign pair is close is legitimate. Arbitrarily many other exact lags or prime names are not being supplied by (5).

One compatible arithmetic sign refinement for the residual: after §1's original deletion \(a<b<c<d\) are physically separated by \(W\). If \(|t|\ll_f Y^2 W\), the only signs for a true \(2+2\) four-root relation are the two *outer* roots against the middle two (up to reversing all signs); the other sign patterns are sums of two same-sign increments of size \(\gg_f Y^2W\). On the high positive convex tail, take \(j=b-a,k=d-c\) and \(t=(f(d)-f(c))-(f(b)-f(a))\). If additionally \(|t|\ll_f YW^2\), then \(j\asymp_f k\) and \(j-k\gg_f W^2/Y>0\). In fact \(t=kD_R-jD_L\) with the actual two mean derivatives \(D_R-D_L\gg_f YW\), and \(D_L\asymp_f Y^2\); use \(k\ge W\). In the polynomial critical \(Y\asymp n^2\) raw shell, \(W=n^{1+\delta-\varepsilon}\) then gives an actual power separation of the two raw wing gaps. This conclusion uses a genuine short \(t\) shell if one was supplied; it does not force the original t-values into it.

## 4. Scope

These are global unmarked receivers when the predicted windows or the true narrow relative positions are genuinely present. The full \(T_8\) cannot yet be forced into them. In particular, same-level energy-typical boards may require **many**, not few, window types, as the unconditional bound (3) demonstrates. The earlier one-window small raw difference-set bound is not re-proved as a new result; (1) only transfers it into original same-sign and multiple-contact counts, actual heterogeneous windows, weighted exact levels and late target menus.


**Verified regression.** The tests at [0e707a65](https://github.com/Su-long-ai/math/blob/0e707a65be70d04078599f09ffbcfe4f568a8c81/experiments/support-original-four-weighted-spectral-chords.js) passed [GitHub Actions 48565571946](https://github.com/Su-long-ai/math/actions/runs/48565571946), job 149219273576. They check 24 weighted actual exact-\(C\) family collisions, 24 completely true source-adaptive interval forecasts, 12 fixed operator masks on same/opposite signs, 2,400 fixed true lag identities from distinct high-center pairs, and 1,303 nonzero short-lag nested configurations. The same run also verifies seven distinct-prime, sixteen-physical-root, exact ordinary-quotient, nonprincipal \(p^2\)-digit phase readouts in the separate reciprocal obstruction experiment.
