# A01: a dense genuinely high-ratio band paid by the prime-field product-of-differences energy

This gives an additional conditional region for the original four-state scalar kernel, beyond the atomwise moderate-ratio pruning. It is not a general upper for the remaining high/high sector.

Use the notation and signed difference-code push \(N_{\tau,c}\) from [the original-state occupancy note](support-signed-four-state-alternate-occupancy.md). On an injective good-prime core with \(p=n^{2-o(1)}\), partition actual states first by dyadic \(d_C\asymp D\) and \(N_g\asymp G\), and if desired by section density. In a given block suppose that every retained alternate \(C\) contains at least \(\rho D^2\) actual states in the block, with \(\rho\in(0,1]\). The coefficients of these states may still have arbitrary signs or magnitudes at most their original \(1/(n^2N_g)\). Then the block's genuine squared four-state norm is at most
\[
 n^{-2+o(1)}\,\frac{D^{6/13}}{\rho^3G}+O(p^{-1})
\]
including the true dual-nonzero axis projection. Thus the whole region \(\rho^3 G\ge D^{6/13}n^{-o(1)}\) may be paid, and it can include a power-large ratio \(d_C/N_g\). For example, at \(D\asymp n\) with subpower density loss, \(G\gtrsim n^{6/13}\) suffices. A dyadic union of paid blocks obeys the same bound with subpower losses; this does not automatically pay mixed correlations with the uncovered blocks.

## Physical positive upper, without asserting a lossless reweighting

Write \(X_C=\{\Phi(U):T(U)=C\}\) and let \(h_C\) be the probability measure on \((A,B)\) formed by two independent uniform ordered score pairs on \(C\), pushed to their potential values. The fibre per potential is at most six, so \(|X_C|\asymp d_C\). On a retained \(C\), the original signed measure is dominated coefficientwise by \(a_C h_C\) in absolute value, with \(a_C\ll D^2/(n^2G)\). This is an explicit positive **upper**, not a change to the original weight. By the density assumption and the original mass bound \(\sum_e1/(n^2N_g)\le1\), one obtains
\[
 \sum_C a_C\ll\rho^{-1},\qquad \max_C a_C\ll \frac{D^2}{n^2G}.
\]
This argument uses the count of true retained records before multiplying by their bounded signed coefficients. In particular small signed magnitudes are harmless and do not pretend to improve the density.

## External input at its actual exponent

Let \(D^\times(X)\) count \((x_1-x_2)(x_3-x_4)=(x_5-x_6)(x_7-x_8)\) on \(X\), or its nonzero restriction. [Macourt–Petridis–Shkredov–Shparlinski, Theorem 4.3](https://arxiv.org/pdf/2003.03493) gives \(\lesssim |X|^{84/13}\) for \(|X|\le\sqrt p\), where \(\lesssim\) permits logarithmic factors. [Murphy–Petridis, Lemma 14](https://arxiv.org/pdf/1705.06581), or its displayed proof for nonzero products, bounds the corresponding mixed energy for four sets by the geometric mean of their four \(D^\times\)'s. For \(|X_C|>\sqrt p\), split into almost equal parts of size at most \(\sqrt p\), and use this mixed bound for all eight choices explicitly (if the four sets in the first product differ from the four sets in the second, first apply Cauchy–Schwarz at the product value). The number of colours is \(n^{o(1)}\) since \(d_C\le3n\) and \(p=n^{2-o(1)}\). This gives \(D^\times(X_C)\le n^{o(1)}d_C^{84/13}\) throughout this range.

Consider the raw nonzero-product multiple difference of actual product models \(h_C,h_{C'}\), ignoring the \(C\)-coordinate for this pair of rows. Its squared \(\ell^2_c\) norm is bounded by
\[
 \frac{6^8}{d_C^4d_{C'}^4}
 \big(D^\times(X_C) D^\times(X_{C'})\big)^{1/2}.
\]
The four factors of each \(d_C\) are from two occurrences in each of the two colliding differences; no independence of the genuine original weights is claimed. Taking the square root yields the upper \(\ell_C\ell_{C'}\), with \(\ell_C=n^{o(1)}d_C^{-5/13}\), since \(8-84/13=20/13\).

## Global C convolution and the residual

The \(\ell^2_c\) norm on a fixed \(\tau\)-row of the positive majorant is at most \(\sum_C a_Ca_{C+\tau}\ell_C\ell_{C+\tau}\) by Minkowski. If \(b_C=a_C\ell_C\), summing squares over actual \(\tau\) yields \(\|b*\widetilde b\|_2^2\le\|b\|_{4/3}^4\) by Young. For a single block,
\[
 \|b\|_{4/3}^4\le \|b\|_1^3\|b\|_\infty
 \ll n^{-2+o(1)}\rho^{-3}\frac{D^{6/13}}G.
\]
For any dyadic union of blocks the coefficientwise majorants add: use the same convolution with \(b=\sum_{\rm blocks}b^{\rm block}\) and the \(\ell^{4/3}\) triangle inequality. This is why mixed terms **between paid blocks** are covered, even though generic self/mixed comparison for the centered Fourier Gram would not be justified. The original signed axis correction costs \(O(p^{-1})\) in squared norm because the absolute original \(C\) marginals have total mass at most 1, independently of the larger ratio of the positive majorant. The lack of a corresponding argument for sparse or low-\(G\) high-ratio rows is a genuine open part of this approach.
