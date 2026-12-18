# True four-factor frames: payment of low-affine-rank physical windows

18 December 2026 UTC. **A positive subregion of the original equal-sum count, not a bound for general rank-three frames.** Here all four short coefficients come from the actual roots, the remaining equation is an integer equality, and the windows are on the four true long cofactors.

Fix a physical dyad \((H/2,H]\) with the frozen cutoff \(y\ll(\log H)^{3/2}\), and let \(0<\sigma_1,\sigma_2\) be fixed with \(\sigma=\sigma_1+\sigma_2<1\). For each actual smooth root \(n\) use its prime list in increasing order, with multiplicity. Let \(u\) be the first prefix crossing \(H^\sigma\), and \(m\) the first prefix crossing \(H^{\sigma_1}\). They exist for large \(H\), and \(m\mid u\), since \(y H^{\sigma_1}<H^\sigma\). Thus
\[
 n=u w=m(u/m)w,\qquad
 H^\sigma\le u\le yH^\sigma,\qquad
 H^{1-\sigma}/(2y)<w\le X:=H^{1-\sigma}.
\]
The two short factors \(m\) and \(u/m\) and the long \(w\) are all real smooth numbers. The assignment is deterministic; it is not a freely adjustable divisor choice. The aggregate short menu has at most \(H^{\sigma/3+o(1)}\) values by smooth Rankin. If the two short factors are retained separately, any fixed \(u\) has only divisor-many such splits. We do not replace an original Fourier sum by a pointwise product.

For each actual short four-tuple, fix the signed coefficient vector \(b=(u_1,u_2,-u_3,-u_4)\). Its true long-fibre points satisfy the same integer equation \(b\cdot w=0\), with each \(w_i\) a genuine smooth long cofactor in its prescribed height range. The following bounds hold for any positively selected subfamily of the true points in each fibre.

## 1. Exact physical windows and the low-rank charge

Let \(R=H^\gamma\) with \(0<\gamma\le 1-\sigma\) fixed, and partition all four coordinates into half-open intervals of length \(R\). In each nonempty four-coordinate box for a fixed \(b\), choose **one** subset of the actual points of affine rank at most two; in particular one can choose a largest affine-plane intersection. The total size of the chosen subsets, summed over the genuine coefficient tuples and boxes, is
\[
                  \ll H^{5/3-\sigma/3-\gamma+o(1)}. \tag{1}
\]
To see this, on each selected affine subspace choose a pair of physical coordinates \(I\) whose projection is injective (for rank less than two extend an injective coordinate list to size two). This is ordinary linear algebra on the direction space: an appropriate minor in a basis is nonzero. There are at most six choices. For fixed \(b,I\), choose the two actual smooth values on \(I\), at cost \(X^{2/3+o(1)}\). Their window indices are now fixed. Give a window index to the remaining coordinate with smaller absolute coefficient, at cost \(O(1+X/R)\); the equation determines the last coordinate as an affine function of slope at most one in absolute value. Its image meets at most three of the fixed grid boxes. In each resulting four-coordinate box, the projection on \(I\) allows at most one chosen word with the two fixed values. This proves (1) after summing the short menus. At \(R=X\), (1) includes the bound \(H^{2/3+2\sigma/3+o(1)}\) for entire fibres of affine rank at most two.

For comparison, the direct three-coordinate box argument gives only \(H^{3-5\sigma/3-7\gamma/3+o(1)}\). In that argument skip a coordinate of maximal absolute coefficient, so its span in the box is at most \(3R\); then bound a rank-two subset by a pair of genuine short-window counts. The needed interval bound is indeed uniform under translation: for an interval of length \(C R\), split out numbers below \(2CR+1\); any remaining true smooth number has a greedy smooth divisor in \((2CR+1,y(2CR+1)]\), and each such divisor marks at most one multiple in the interval. Rankin at \(1/3\) bounds this by \(R^{1/3}H^{o(1)}\), with the factor \(y^{1/3}\) and frozen Euler product explicit. It is not a replacement of a translated interval by \([1,R]\). The sharper charge (1) only uses the global true bound at height \(X\).

## 2. What a high-energy family actually retains

Suppose the selected true word mass is at least \(H^{\beta-o(1)}\), and choose strict parameters
\[
       0<\sigma<\tfrac32(\beta-2/3),\qquad
       5/3-\sigma/3-\beta<\gamma<1-\sigma .
\]
Then (1) removes all affine-rank-at-most-two windows with a fixed power margin. More strongly, for a window with \(m_{\rm box}\) words, let \(L_{\rm box}\) be the largest size of a true affine rank-at-most-two subset. Discard the whole windows with \(L_{\rm box}\ge H^{-\delta}m_{\rm box}\), where \(\delta>0\) is a fixed amount smaller than the margin in (1). The total discard is at most \(H^\delta\sum L_{\rm box}\), still power-small. In a surviving high-density window, **every actual anchor word** has \((1-O(H^{-\delta}))m_{\rm box}^3\) ordered triples of actual other words whose three differences from the anchor are linearly independent: at each choice avoid respectively the anchor, the resulting affine line and the resulting affine plane, each costing at most \(L_{\rm box}\). These differences have coordinates of magnitude at most \(R\); their integer minors recover the primitive signed vector \(b/\gcd(b_1,b_2,b_3,b_4)\), since the common kernel has dimension one. They do not determine an arbitrary common divisor of \(b\). For example \(\sigma=1/10,\ \gamma=.89\) works for \(\beta\) sufficiently close to \(.75\); the true long height exponent is \(.90\).

Unlike the [three-short-slot modular factorial comparison](polylog-friable-energy-inverse-score-cyclic-rank.md#4-rank-two-factorial-control-for-genuine-marked-triples), this fixes all four real short coefficients and keeps signed integer equality while locating the comparison words in one physical window. The rank-three structure is necessary at the stated scales. There is no upper on those rank-three windows or power saving for the unrestricted four-root energy.
