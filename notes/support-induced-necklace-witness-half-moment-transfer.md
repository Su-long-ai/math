# Two oriented witness arcs and the original cubic moment-curve restriction

**A genuine large-level cut for the induced necklace, not a global upper.** The \(2\ell\) complementary differences around an actual rectangle/necklace already determine its complete code, without its ancestor scalar as an extra parameter. Split their stream into **two arcs**. Whenever the ordinary and quadratic moment totals of the two *arcs* are coupled by a low-norm relation on their own common cubic subtotal, the cardinality of all such true codes has a sharp moment-curve bound. This pays the corresponding part of the hard four- and six-cycle budgets on stated high \(R_t\)-dyads. The actual scalar excess does not itself impose this coupling. In particular, a submenu selected separately for each original \(t\) may not be inserted unless its union (or a paid lift) still has the asserted norm at the *arc* subtotal.

Use the [positive induced reduction and its definition of \(\mathcal I_\ell(U)\)](support-induced-true-score-necklace-with-holes.md). Write an oriented cycle in consecutive edge order
\[
 d_{2i}=t-X_i+Y_i,\qquad d_{2i+1}=t-X_{i+1}+Y_i,\quad i\bmod \ell .
\]
Choose an actual ordered complementary-root witness \(d_j=P(u_j)-P(v_j)\) on every edge. No independence or uniqueness is assumed. The alternating sum of the \(d_j\) vanishes. Moreover, \(z=d_0\), \(h_{i+1}-h_i=d_{2i}-d_{2i+1}\), and \(g_{i+1}-g_i=d_{2i+2}-d_{2i+1}\). Anchoring \(h_0=g_0=0\) reconstructs the entire code from this ordered witness stream alone; the original \(t\) and translated rosters have at most \(L^2\) possible lifts as before. We may sum over all witness streams to upper-bound the distinct codes having *at least one* qualifying witness. This neither invents extra closure nor pays an additional independent \(t\).

For an ordered half-stream \(B\) of \(\ell\) signed pairs take its vector sum of differences of \(\gamma(x)=(x,x^2,P(x))\). Use signs \((-1)^j\) on the first half, \(-(-1)^j\) on the second. The two triples thus have the forms \((v,\sigma),(w,\sigma)\), \(v,w\in\mathbf Z^2\), where \(\sigma\) is the same cubic subtotal; it need not equal \(t\). For each \(\sigma\) let \(K_\sigma(v,w)\) be an arbitrary nonnegative matrix dominating the indicators of admissible pairs of moment labels on that one physical subtotal; other conditions (including the hard \(U\) window and original full-graph holes) can be kept or dropped as upper bounds. Suppose \(\sup_\sigma\|K_\sigma\|_{\ell^2\to\ell^2}\le B\). A sufficient condition is row sum \(\le b_L\) and column sum \(\le b_R\) uniformly in each matrix, \(B=\sqrt{b_Lb_R}\). The matrices may be different for distinct subtotals. One may also use different actual weights on the arcs, paying their true \(\ell^2\) norms by Cauchy.

Let \(F_\ell(v,\sigma)\) count all ordered ways to form this signature out of \(\ell\) true differences. It is independent of the preassigned individual signs by reversing ordered witness pairs. The number of coded cycles under this restriction is at most
\[
 \sum_\sigma \langle F_{\ell,\sigma},K_\sigma F_{\ell,\sigma}\rangle
 \le B\sum_{\sigma,v}|F_\ell(v,\sigma)|^2.
\]
For \(\ell=2,3\) the last sum is
\[
 \int_{\mathbb T^3}\left|\sum_{x\in A}e(\alpha x+\beta x^2+\gamma P(x))\right|^{4\ell}
 \ll_{P,\epsilon} M^\epsilon n^{2\ell}.                          \tag{1}
\]
Indeed the triangular integer change from \((x,x^2,P(x))\) to the ordinary moment curve preserves torus Haar (the leading coefficient need not be one). For the weighted discrete moment use [Bourgain–Demeter–Guth, Theorem 4.1, dimension three, \(p=8,12\)](https://arxiv.org/pdf/1512.01565), putting zeros at omitted integers and using periodicity after \(t_j=j/O(M)\); translate a signed input interval into a positive one first. At \(4\ell>12\), the elementary interpolation from this critical result gives only \(M^\epsilon n^{4\ell-6}\); we do **not** extrapolate \(n^{2\ell}\) to the long-cycle branch.

For \(\ell=2\) there is also an elementary independent proof of (1). Given the first two moments \(h=x_1+x_2-y_1-y_2,\ q=x_1^2+x_2^2-y_1^2-y_2^2\) and the \(P\)-subtotal, the pure cubic subtotal \(c=x_1^3+x_2^3-y_1^3-y_2^3\) is determined. If the two unordered pairs have a common root, its cancellation leaves one chord; the remaining nonzero \(h\) and \(q\) determine both endpoints, so at most \(O(n)\) representations for each of \(O(n^2)\) labels. The all-zero diagonal contributes \(O(n^4)\) in the square mean too. Without shared roots
\[
 h^4+3q^2-4hc=12(x_1-y_1)(x_1-y_2)(x_2-y_1)(x_2-y_2)\ne0 .
\]
The four integer factors have divisor-many possibilities; they determine all roots up to common translation. For \(h\ne0\) fixing \(q\) determines that translation since translating by \(s\) replaces \(q\) by \(q+2hs\). If \(h=0\) then \(q\ne0\) (else the two unordered pairs coincide), and translating replaces \(c\) by \(c+3qs\). Hence each such joint label has only \(M^{o(1)}\) representations, and the offdiagonal square mean is at most \(M^{o(1)}n^4\). This does not assert divisor-many in a label where roots actually cancel.

In the notation \(U\asymp R_t\) the target code budgets are \(nU^2\) for \(\ell=2\) and \(U^4/n\) for \(\ell=3\). Consequently the above families meet their target bounds provided respectively
\[
 B\le U^2/n^3,\qquad B\le U^4/n^7 .                              \tag{2}
\]
For example a bounded two-way prediction is already paid for \(U\ge n^{3/2}\) on rectangles and \(U\ge n^{7/4}\) on six-cycles. Both permit an operator norm as large as \(n\) at \(U\asymp n^2\). These are restrictions on the *original* \(U\)-dyads without summing an independent subtotal or charging auxiliary raw anchors. In particular, on a truly super-budget high rectangle dyad an adaptive bounded-degree coupling between the two witness-half signatures cannot explain its mass. An example of an admissible relation is a menu of \(B\) possible translations \(w-v\) depending only on \(\sigma\); a union of partial matchings or fractional kernels works just as well. A small-modulus congruence alone is not a small exact-translation menu: the integer lift widths in both \(O(M)\) and \(O(M^2)\) coordinates must be paid. For an arbitrary hard \(n^{1+\delta}\) dyad with small \(\delta\), (2) need not even reach one. No unrestricted arithmetic upper follows.

[Integer regression](../experiments/check_support_induced_necklace_witness_arcs.js) chooses genuine complementary roots in 259 complete-ambient induced examples, reconstructs all code coordinates from the ordered complement stream alone, and checks exact equality of the two arc cubic coordinates. In 256 of the 259 samples the arc subtotal differs from the original scalar, an explicit warning against mixing their bookkeeping.