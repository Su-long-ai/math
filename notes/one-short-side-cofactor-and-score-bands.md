# One-short-side localization for true cofactor and scalar score bands

Let \(A\) be an actual integer input of size \(n\) at height \(M\) and \(P\) a fixed integral cubic. Work on its monotone one-sign tail, or on a fixed finite splitting of the domain into the applicable sign and dyadic ranges. Constants may depend on \(P,\eta>0\) and on fixed quadratic forms. A phrase such as “remove a marked family” below means a mixed absorption estimate against the total eighth moment, except where a direct bound on the marked count is given.

## 1. The mixed fourth moment only needs one short side

Let \(U,V\subset A\) be independent actual endpoint sets and suppose \(U\) is in an interval of length \(L\ge1\). Put \(G=F_UF_V\) or \(F_U\overline{F_V}\), where \(F_U(\alpha)=\sum_{x\in U}e(\alpha P(x))\). Split the four \(U\)-variables by their partial ordinary defect
\(d=x_1+x_2-x_3-x_4\), which takes \(O(L)\) values. The count at any such \(d\) is at most the count at \(d=0\): it is a Fourier coefficient in \(\beta\) of the nonnegative integral
\[
 \int_{\mathbb T}\left|\sum_{x\in U}e(\alpha P(x)+\beta x)\right|^4
                         |F_V(\alpha)|^4\,d\alpha.
\]
At \(d=0\), the nonzero scalar-score \(U\)-fibre is divisor-sized, as in [the ordinary-defect foliation](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height). The nonzero contribution therefore costs at most the total score mass \(|V|^4\) of the other side. Thus
\[
 \boxed{\displaystyle
 \|G\|_4^4\ll M^\eta L (|V|^4+|U|^2|V|^2)
        \ll M^\eta L (|U|+|V|)^4.} \tag{2}
\]
The zero-score term uses the scalar fourth moments on both sides. The final symmetric upper bound is the only one used below.

In particular, take a bipartite bounded-degree graph of root interval bins (the interval widths may differ on its two sides), and suppose at least one bin of each allowed pair has length at most \(L\). Enlarge selected chords only to genuine actual endpoints in the allowed rectangles. By monotonicity of the fourth moment in nonnegative integer score coefficients, Minkowski, and (2),
\[
 \Big\|\sum_{\text{selected chords}} e(\alpha\,\text{score})\Big\|_4^4
 \ll M^\eta L n^4. \tag{3}
\]
Indeed sum the fourth roots of (2) over edges; each actual vertex bin's population is counted only a bounded number of times. No Cauchy multiplication of the widths of the two bins is necessary.

## 2. Two slope-sensitive global band bounds

**Scalar score.** Restrict the actual signed pair score \(P(X)\pm P(Y)\) to any one fixed interval of width \(H\ge1\), at dyadic radial scale \(R\asymp\max(|X|,|Y|)\). Then
\[
                 \|G_{\rm score}\|_4^4\ll M^\eta (1+H/R^2)n^4. \tag{4}
\]
To see this, also fix the smaller endpoint's dyadic scale \(r\), paying only a logarithmic number of ranges. On each large one-sign dyadic range the derivative is \(\asymp_P\) its squared scale; the fixed finite head can be split into singleton bins. Put bins of respective widths \(1+H/R^2\) and \(1+H/r^2\), truncated at the length of the respective dyadic ranges. If the unrounded quotient is \(<1\), use singleton integer bins so there is no in-bin score variation. Otherwise the variation within each bin is \(O_P(H)\), so one bin confines the opposite endpoint's score to an expanded interval of width \(O_P(H)\). Monotone inversion meets only boundedly many opposite bins. Apply (3) with the short bins on the larger radial side. This strengthens the one-small-endpoint consequence in [the scalar-band bound](cubic-scalar-band-localization.md); no claim of improving its finer dependence on the separate endpoint populations is needed.

**Definite quadratic cofactor.** Let \(B(X,Y)=aX^2+bXY+cY^2\) be a fixed positive-definite integral binary form. Restrict \(B(X,Y)+k\), at radial scale \(R\), to a fixed interval of width \(H\ge1\), with arbitrary fixed additive shift \(k\). The Fourier score is still the true cubic pair score, not \(B\). Then
\[
                 \|G_{\rm cofactor}\|_4^4\ll M^\eta (1+H/R)n^4. \tag{5}
\]
This covers the actual depressed-cubic cofactors \(X^2\mp XY+Y^2+\kappa\). Here is the bin proof, including the possible degeneracy of one partial derivative.

* If \(H\ge c_0R^2\) for a sufficiently small fixed \(c_0>0\), all coordinates lie in intervals of total extent \(O(R)\), so (2) already implies (5). Otherwise the gradient of \(B\) has maximum component \(\gg_B R\), since the gradient matrix is invertible. Split into two cases according to a component of this size, with bounded overlap; say \(|\partial_X B|\gg_B R\). If both components are \(\gg_B R\), use bins of widths \(\asymp_B 1+H/R\) on both sides. A bin changes \(B\) by \(O_B(H)\), and the derivative on the other side gives only \(O_B(1)\) possible bins, allowing the two monotonicity branches of the quadratic. For integer bins of calculated width below one, again use singletons.
* When \(|\partial_Y B|\asymp D\), where \(\sqrt H\le D\ll_B R\) is dyadic, use \(X\)-bin width comparable to \(1+H/R\) and \(Y\)-bin width comparable to \(1+H/D\). Use small fixed constants in front of the nontrivial widths, or singleton bins if those widths are too small. For a fixed \(X\) bin, moving to its representative changes \(B\) by \(O_B(H)\) and changes \(\partial_Y B\) by \(O_B(H/R)\), which is smaller than a fixed fraction of \(D\) by the chosen constant and \(H\le D^2\). Thus monotonic inversion on the at most two regions where the latter derivative has magnitude \(\gg_B D\) gives \(O_B(1)\) opposite bins. For a fixed \(Y\) bin, movement to a representative changes \(B\) by \(O_B(D(H/D)+(H/D)^2)=O_B(H)\), using the derivative size at the admissible point and the constant second derivatives. It changes \(\partial_X B\) by \(O_B(H/D)\) and so retains \(\gg_B R\) magnitude with the same small fixed width convention. The reverse degree is also bounded. The singleton move is exactly zero in either calculation. Apply (3).
* In the remaining region \(|\partial_Y B|\ll_B\sqrt H\), the exact identity
  \[
       4cB=(2cY+bX)^2+(4ac-b^2)X^2
  \]
  confines \(X^2\) to an interval of width \(O_B(H)\). Here \(|X|\gg_B R\): otherwise the condition \(2cY+bX=O_B(\sqrt H)\), with sufficiently small \(c_0\) and \(|X|/R\), would give \(|X|,|Y|<R/2\), contradicting the radial scale (after fixing its lower normalization). Consequently these \(X\)'s lie in at most two short intervals of length \(O_B(1+H/R)\); no restriction on \(Y\)'s interval is needed by (2). If \(\sqrt H\) lies at a dyadic threshold, enlarge the implied constant in this final case to cover any omitted boundary.

The logarithmic summations and sign branches cost \(M^\eta\) by decreasing intermediate \(\eta\). These proofs allow any actual subset of the stated pairs by coefficient monotonicity, and all bins can be intersected with the real input; no distribution hypothesis on \(A\) is used.

By Hölder, if one marked chord enters a four-chord collision, then its mixed count is at most \(\|G_{\rm mark}\|_4 T^{3/4}\), where \(T\) is the full four-chord energy after harmless zero/repetition conventions. Thus (4) and (5) remove one such global band when \(H\ll R^2 n\) for scalar scores, or when \(H\ll Rn\) for cofactors. This is an absorptive estimate, not a claim that a large collection of unrelated global bands is removed for the price of one.

## 3. Direct adaptive band at a fixed common score

An independent occupancy observation gives an adaptive, narrower result. At radial scale \(R\), every cofactor interval of width \(H\) contains at most
\[
                 O_B\big(n(1+H/R)\big)
\]
actual ordered pairs. Split by a partial derivative of size \(\gg_B R\), pin the other actual root, and invert the quadratic on its two monotone branches. Each strong-derivative preimage has length \(O_B(H/R)\), and so has at most \(O_B(1+H/R)\) integer choices. The same argument for scalar scores gives \(O_P(n(1+H/R^2))\) pairs: pin the smaller-radius root, and invert the larger-root cubic branch.

Consequently, after the **full first four-root block** and its exact score have already been supplied, its second block's specified chord may be required to lie in any adaptively chosen cofactor band of width \(O(R)\), or any scalar score band of width \(O(R^2)\). Choose the chord in \(O(n)\) actual ways by the preceding estimate, and complete the complementary signed pair at its exact scalar score in divisor-many ways. The complementary score is assumed nonzero; the standard repeated-root/head exclusions or one-sign sums handle those zero cases. Summing the \(n^4\) first blocks gives a **direct** \(O(M^\eta n^5)\) bound. A list of \(J\) adaptive bands costs a factor \(J\). No comparison of the original resultant or cubic-product classes is needed. The exact common-score condition has not been shown to force such an adaptive band in general.

One further use is a mixed ordinary–cofactor kernel, separate from the first-block selection. If \(s\) is an ordinary pair label and \(C\) is a cofactor label of radial scale \(R\), suppose a monotone differentiable \(f\) on the retained \(s\)-interval has \(|f'|\gg R\). The matrix
\(K(s,C)=1_{\{|C-f(s)|\le H\}}\) has row degree \(O(n(1+H/R))\) on the **actual cofactor support**, and column degree \(O(1+H/R)\) on the ordinary integers. Its norm is \(O(\sqrt n(1+H/R))\) by Schur. The [pair-row operators](signed-square-pair-label-mixed-operator.md#3-mixed-ordinarysquare-collision-kernels-and-adaptive-rows) then give \(O(M^\eta n^5)\) when these marks are in opposite four-slot blocks and \(H\ll R\sqrt n\).

If instead the ordinary/cofactor condition is between two disjoint pairs **within a single four-slot block**, its restricted scalar phase is bounded in \(L^2\) by \(M^\eta n^2\|K\|\). To verify this, let \(D_s(\beta)=\sum_s|F_s(\beta)|^2\) and \(D_C(\beta)=\sum_C|F_C(\beta)|^2\) be the ordinary and cofactor row square sums. Each has constant coefficient \(O(M^\eta n^2)\), other coefficients \(O(M^\eta)\), and total sum of coefficients \(O(n^3)\), so both have \(L^2\) norm \(O(M^\eta n^2)\). The pointwise vector operator bound \(|\sum K F_s F_C|\le \|K\|\sqrt{D_sD_C}\) proves the claim using Cauchy–Schwarz in \(\beta\). Thus \(H\ll R\) suffices for one-sided mixed absorption against an arbitrary scalar partner block. The predicate is still an independently supplied band, not a relation deduced from equality of scores.
