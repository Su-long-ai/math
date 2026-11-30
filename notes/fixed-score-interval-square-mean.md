# Absolute fixed-score interval square mean

Let \(P\) be a fixed integral cubic, \(A\subset[1,M]\cap\mathbb Z\), and \(n=|A|\ge1\). Write
\[
 r(\ell)=\#\{(a,b,c,d)\in A^4:P(a)+P(b)-P(c)-P(d)=\ell\}.
\]
For every real interval \(I\) of width \(H\ge1\), with an arbitrary center, we have
\[
 \boxed{\quad \sum_{\ell\in I}r(\ell)^2
 \ll_{P,\eta} M^\eta\min\left(n^6,Mn^4,\ n^5+n^{13/3}H^{1/3}\right).\quad} \tag{1}
\]
In particular any \(H\ll n^2\) gives an **absolute** \(O(M^\eta n^5)\) bound on both blocks at the common exact level, not an absorption inequality involving the unrestricted energy. This does not assume equal product, cofactor, ordinary-defect, or resultant classes. It bounds a window of exact score levels, not the generic pointwise fibre by \(M^\eta n\).

## 1. Two actual anchors and one radial root

Let \(R\ge C_P\) be a radius threshold. For blocks with some root at least \(R\), use the finitely many choices of a signed pair with one positive and one negative slot containing that root. Call this the hidden pair \((x,y)\), in signs \(+,-\), and expose the actual other two roots \((u,v)\), also in signs \(+,-\). Fix which of \(x,y\) has radius at least \(R\). The hidden pair difference must lie in the translated band
\[
            P(x)-P(y)\in I-\big(P(u)-P(v)\big).
\]
In fact the same proof allows **any** interval \(I(u,v)\) of width \(\le H\) to be chosen after the two exposed roots, before the hidden pair is seen.

Pin the nonradial hidden slot in at most \(n\) ways. By monotonicity and \(|P'(w)|\gg_P R^2\) for \(w\in[R,M]\), the other slot ranges over an interval of length \(O_P(H/R^2)\). Thus the actual hidden-pair mass at each exposure is \(\ll_P n(1+H/R^2)\). Apart from the zero pair score, each exact hidden score has \(O_{P,\eta}(M^\eta)\) endpoint lifts: the nonzero integer gap divides the score, and for a fixed gap a genuine quadratic equation remains. On the fixed positive tail the zero score at distinct roots is impossible.

Let \(B_{u,v}(\theta)\) be the actual scalar phase of that restricted anchor bank, at its *total* score \(\ell\). Parseval gives
\[
 \|B_{u,v}\|_2^2\ll_{P,\eta}M^\eta n(1+H/R^2).
\]
By Minkowski in the actual anchors (up to \(n^2\)) and the bounded choices of hidden pair, the square mean of this entire high-root part is bounded by
\[
                  O_{P,\eta}\!\left(M^\eta n^5(1+H/R^2)\right). \tag{2}
\]
For the fixed-interval theorem, the split may be chosen to hide the largest root. For prescribed exposed slots, (2) requires a radial root in the prescribed hidden pair. It does not reveal or shorten an unknown interval from the cubic equation.

## 2. Low roots and the optimization

The blocks with all roots below \(R\) are dominated coefficientwise by all blocks from \(A\cap[1,R]\). The [localized ordinary-defect eighth moment](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height) bounds their square mean by \(O(M^\eta R n^4)\). This remains true if a subset of these blocks is marked by an adaptive rule.

For completeness the harmless restrictions used in (2) have absolute square-mean budgets, even without a score interval. A block with a root in the fixed finite head is bounded by a sum of \(O_P(1)\) shifts of signed triple-score banks, each of square mean \(O(M^\eta n^4)\) by the scalar fourth moment and the supremum bound. If the chosen hidden opposite-sign pair repeats a root, its score is zero and the block score is that of the other opposite-sign pair. The corresponding coefficient vector is dominated by \(n\,d(\ell)\), with \(d\) the ordinary signed cubic-difference count on \(A^2\). Its square mean is \(O(M^\eta n^4)\). These cases do not use a fictitious divisor bound at zero.

Combine the high and low parts by the triangle inequality in scalar \(L^2\). With \(R=\max(C_P,n,(nH)^{1/3})\), or just the ambient bound if that is \(>M\), we obtain the third term in (1). The two other terms are the unrestricted trivial upper \(O(M^\eta n^6)\) from the scalar fourth moment and supremum, and ordinary-defect upper \(O(M^\eta M n^4)\). All constants are independent of the center of \(I\), and one can use the same proof for different actual role subsets. A union of \(J\) intervals of width \(O(n^2)\) costs \(O(M^\eta J n^5)\) by summing over the score intervals. Mixed comparisons of two such restricted block families obey (1) by Cauchy–Schwarz. If only one block is restricted and its partner has no level window, Cauchy–Schwarz gives the corresponding mixed bound against the partner's unrestricted square mean.

## 3. Quantitative dispersion consequence at a genuine high radius

Keep only blocks having some root \(\ge R\). Then (2) itself shows that **every** interval of exact levels of width \(O(R^2)\) has square mean at most \(O(M^\eta n^5)\), with no low-root term. At the critical scale \(M\asymp n^2\), this can reach windows of width comparable to \(M^2\) for genuinely macroscopic blocks.

For example, assume an available lower bound \(T=\sum_\ell r(\ell)^2\ge n^{6-\delta}\) with \(0<\delta<s\), and put \(R=M n^{-s}\) (with \(s<2\)). The block family with all roots below \(R\) has squared norm \(O(M^\eta n^{6-s})\). Its mixed contribution against an arbitrary partner is \(O(M^{\eta}n^{-(s-\delta)/2}T)\), so a fixed-power proportion loss suffices to remove these blocks, with the exponent \(\eta\) taken small enough. For the remaining high-root blocks, a collection of \(J\le n^{1-\delta-\xi}\) allowed windows of width \(O(R^2)\) captures only \(O(M^\eta n^{-\xi}T)\). This is a direct necessary dispersion of the *physical scalar levels*, not a theorem that a generic high-energy level set can be covered by that many windows or that its full eighth moment is \(O(M^\eta n^5)\).
