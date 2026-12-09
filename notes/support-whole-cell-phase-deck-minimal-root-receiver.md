# A small physical score cell pays arbitrary amplitudes on a supplied original phase deck

**Unrestricted scalar cubic eighth moment OPEN.** The earlier real digit receivers used one true root at the end of many padded pairs, costing \(n\), and hence only reached near-top amplitudes. A positive-padded **whole-cell Cauchy inequality** bypasses that loss at a *least-cardinality counterexample*. In particular, a supplied nested prime-power digit carrier with dense high-amplitude samples can now be paid also at \(V=n^{3/4+\eta}\). No assertion is made that a general excessive middle level supplies such a carrier.

## 1. A physical partition and one positive padding measure

Fix a polynomial \(P\), a physical root set \(A\subset[1,M]\), \(n=|A|\), and \(F(\theta)=\sum_{x\in A}w_x e(\theta P(x))\), \(|w_x|\le1\). Suppose the target eighth-moment bound
\[
                \int_{\mathbb T}|F_A|^8\le C_0 M^\epsilon |A|^5
\]
holds at the same \(M\) for **every strict subset** of \(A\), with unweighted sums. This premise is valid at any least-cardinality counterexample at fixed \(M,C_0,\epsilon\). It applies to bounded complex weights on each strict subset too, because in the eighth-moment expansion the absolute coefficient of every actual score equality is \(\le1\).

Use a supplied proper real carrier
\[
       \mathcal U=\bigcup_{0\le z_i<L_i}
            \bigl(\beta+\textstyle\sum_{i=1}^r z_i\alpha_i+I\bigr),
       \qquad \alpha_i\in \tfrac1Q\mathbb Z/\mathbb Z,\quad |I|\le 1/Q.
\]
Here proper means distinct original tuples give distinct phases modulo one, and the cells have disjoint interiors. Let \(\Omega\) be any measurable subset of \(\mathcal U\) on which \(|F|\ge V\), \(m=|\Omega|>0\), \(\vartheta=m/|\mathcal U|\). Assume \(1\le V\le n\), \(r=o(\log n)\). Put
\[
    s=\lceil C(1+r+\log(n/(V\sqrt\vartheta)))\rceil,\qquad W=C's,
\]
with fixed sufficiently large constants. Take the positive short pad for each axis from [the growing-rank argument, §1](support-growing-rank-cubic-carrier-one-parameter-parseval.md). Thus \(0\le k_i\le1\), it equals one on the original parameter interval, has support in an interval of length \(O(L_i)\), mass at most \(5L_i\), and satisfies
\[
   |\widehat k_i(u)|\le 5L_i\min(1,C_1s/(L_i\|u\|))^{2s}.
\]
For singleton and very short axes the asserted tail condition is vacuous. The function
\[
  \varrho(\theta)=\sum_{\mathbf z}\prod_i k_i(z_i)\,
              \mathbf1_{\beta+\sum z_i\alpha_i+I}(\theta)
\]
is nonnegative on the actual circle, majorizes \(\mathbf1_{\mathcal U}\), has integral \(\le5^r|\mathcal U|\), and satisfies \(\|\varrho\|_\infty\le C_2^r\). For the last statement, partition each padded parameter interval into \(O(1)\) intervals of at most the original length; each product of such intervals is contained in a translate of the original proper box. Thus we do not need the padded box itself to be proper. This also handles overlap of any arcs at endpoints, which is irrelevant to the integral. For any nonzero true frequency \(t\) with \(L_i\|\alpha_it\|>W\) for at least one \(i\), its coefficient \(|\widehat\varrho(t)|\) is at most
\[
                5^r|\mathcal U|(C_1s/W)^{2s}.                \tag{1}
\]
This is obtained by expanding the same real padding function in the common offset of \(I\), with \(|\widehat{\mathbf1_I}|\le |I|\). There is no use of discrete eighth moment orthogonality, so \(Q\) need not exceed the original score height.

## 2. Actual root cells and the least-cardinality bound

Partition the circle of each actual phase \(\alpha_i P(x)\) into \(J_i=\max(1,\lfloor L_i/W\rfloor)\) equal half-open intervals. These define genuine cells \(A_b\) of the original roots. Let \(D_\star=\max_b|A_b|\), and assume \(D_\star<n\). Two cells are called neighbors if each cyclic interval index has distance \(\le2\), including self, so an actual cell has at most \(5^r\) neighbors. For any **nonneighboring** pair of cells all their true root pairs satisfy \(L_i\|\alpha_i(P(x)-P(y))\|>W\) in some coordinate. Indeed when the cyclic index difference is \(\ge3\), the interval separation is at least \(2/J_i\ge 2W/L_i\); no assertion is needed when no such two cells exist. Sum (1) over all ordered nonneighbor root pairs. By the chosen \(s,W\) the absolute error is \(\le mV^2/2\).

Write \(F_b\) for the exponential sum of the actual \(A_b\), with its original weights. Expansion of the padded quadratic form, followed by that far-cell error bound, gives
\[
 \tfrac12 m V^2\ \le\ \sum_{b,b'\ \mathrm{neighbors}}
                 \int F_b(\theta)\overline{F_{b'}(\theta)}\,
                                                  \varrho(\theta)\,d\theta .
\]
The neighbor form is real since the graph is symmetric. Each **whole** neighboring rectangle is retained in this formula; we do not discard all its individual frequencies failing a sharp cutoff. Apply Cauchy–Schwarz using the nonnegative \(\varrho\,d\theta\) to get
\[
 \tfrac12 m V^2
   \le 5^r\sum_b\int |F_b|^2\varrho
   \ll C_3^r|\mathcal U|^{3/4}(C_0M^\epsilon)^{1/4}
                      \sum_b |A_b|^{5/4}
   \le C_3^r|\mathcal U|^{3/4}(C_0M^\epsilon)^{1/4}nD_\star^{1/4}.
\]
In the second inequality use Hölder, \(\int\varrho\le5^r|\mathcal U|\), \(\|\varrho\|_\infty\le C_2^r\), and the induction premise on the same actual smaller root sets. Thus
\[
           m V^8 \ll C_4^r\,\vartheta^{-3}
                  C_0 M^\epsilon n^4D_\star .               \tag{2}
\]
If \(\vartheta=n^{-o(1)}\) and \(D_\star\le n^{1-\delta_1}\), the original literal contribution of a dyad \([V,2V]\) within \(\mathcal U\) is \(\ll C_0 M^\epsilon n^{5-\delta_1+o(1)}\). More generally any such portion with \(\vartheta\ge n^{-\delta_2}\) retains a saving if \(3\delta_2<\delta_1\). Positivity is only invoked on the actual phase measure, not on signed score coefficients. A sufficient application to a counterexample is that one genuine high dyad is caught by such a carrier with enough mass to yield \(mV^8>C_0 M^\epsilon n^{5-\delta_3}\), for fixed \(\delta_3<\delta_1-3\delta_2\).

## 3. Genuine digit application at the new conductor

Take \(M\asymp n^2\), an admissible good prime \(p\), \(L=p^a\), \(B=L^2\), \(Q=B^d\), with \(\log\log M=o(\log L)\), \(\log L=o(\log M)\), and \(M^{5/3+\epsilon_0}\le Q\le M^{C_0'}\). In the supplied physical carrier take all \(d\) axes \(\alpha_i=\lambda_i/B^i\) with independent units \(\lambda_i\bmod p\), and \(L_i=L^{1+o(1)}\). The box is proper: reduce the phase difference after clearing \(B^d\) modulo \(B\) at its last nonzero coordinate, where the difference of two digit coefficients has absolute value \(<B\) and the multiplier is a unit. If \(\vartheta\) is at least a fixed inverse power of \(n\), then \(W=L^{o(1)}\) and \(d=o(\log n)\).

Each cell imposes on the same actual root \(x\) the nested arc tests
\[
                     \|\lambda_i P(x)/B^i-c_i\|
                                 \le L^{-1+o(1)},\qquad 1\le i\le d ,
\]
with true centers of its bucket intervals. This already gives \(D_\star\ll M^{1/2-\delta_4}\) from the [lower-conductor result](support-lower-conductor-prime-power-cubic-digit-receiver.md) with the [independent-unit extension, §1](support-physical-twisted-prime-power-phase-deck.md). To check the combined scope, after conditioning on each real low score prefix the current arc restricts its unit-multiplied digit to \(L^{1+o(1)}\) possibilities. On the derivative branch the slope changes by one of \(\lambda_i/\lambda_j\), a unit, exactly as in the independent-unit extension. The multiset of potentially bad base slopes still has \(\ll d^2 L^{2\eta}=L^{2\eta+o(1)}\) members at the improved exponent, so the longer high-part branching argument and chosen strict margins in the lower-conductor result are unaffected. On normalized valuation layers all arc tests divide by their actual \(p\)-powers, and their partial-prefix count is that same \(p^{b/2}M^{o(1)}\) at depth \(p^b\): count each complete multiplied digit condition in order. The normalization and large-valuation tail inequalities depend only on the prime powers, not the different units. Fixed integer depression of a general cubic preserves the good-prime statement. There is no assumption that the actual complete set of roots lies in one cell.

Consequently (2) applies through the whole amplitude band of this supplied real deck, under the stated induction premise. The near-top proof of the integer receiver alone did not give this result: its direct conversion yields only \(\vartheta V^2/n\) roots in a cell. The new inequality uses all physical cells and all old weights, but it still needs a **genuinely supplied periodic deck of adequate relative density**. The [actual convex-carrier supplier](support-physical-near-unit-phase-convex-carrier.md) neither supplies the nested prime-power shape nor reaches the middle band. Arbitrary low doubling, a count of one-anchor completions, and a point-sampled arithmetic congruence should not be substituted for this phase condition.
