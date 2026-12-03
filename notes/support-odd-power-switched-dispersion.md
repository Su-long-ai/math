# Odd-power switched product classes disperse even on a true affine line

The squareclass inverse [proved earlier](support-short-squareclass-surface-inverse.md) has a genuine same-line exception. That exception disappears for every fixed **\(p\)-th power label for odd prime \(p\)** of the product of the two directed coordinate differences. This result neither supplies a short square menu from scalar excess nor identifies quadratic labels with odd-power labels.

## 1. Statement on the actual graph

Fix an odd prime \(p\) and \(\nu>0\). Let \(F\ge M^\nu\) actual rows have integer \((x_j,y_j)\) of height \(O(M)\), with \(M^{o(1)}\) multiplicity at each exact \(x\) and each exact \(y\). Use arbitrary directed weights \(0\le w_{ij}\le1\), with each positive pair having two nonzero actual differences. Suppose every base row has a menu of at most \(F^\theta\) \(p\)-th power classes in \(\mathbb Q^\times/\mathbb Q^{\times p}\), and all its flagged targets satisfy that menu for the literal product
\[
                           (x_j-x_i)(y_j-y_i).
\]
Then for sufficiently small positive \(\theta,e_0\) depending only on \(p,\nu\), the total weight of such pairs is \(O(F^{2-e_0})\). In particular no dense subset, and no dense subset of an actual affine projected line, can keep a genuinely short adaptive cube-class product menu. The same assertion holds after replacing either slot by its actual fixed polynomial score, with the corresponding fixed height change and bounded score multiplicity.

## 2. Use the same surface method, but keep the double zero on diagonal anchor fibres

Assume larger weight and choose \(k\) true anchors by the actual weighted common-neighbor inequality of the squareclass inverse. The individual slot cap permits distinct anchor \(a_i\)'s and \(b_i\)'s, and the same off-diagonal full rank test **for vertex-disjoint cross-pair lists** in degree \(\le m\). In particular every nonvertical/nonhorizontal plane curve of degree \(\le m\) contains \(O(m^3)\) off-diagonal anchor crosses. We do **not** exclude collinear anchor tuples or bilinear anchor tuples in this argument. The weighted actual common-neighbor sum remains \(\gg F^{1-k e_0}\), while each target gives one of \(F^{k\theta}\) allowed true class tuples.

For a fixed tuple choose signed integer power-free \(D_i\), so the target has literal integer lifts of height \(O(M)\) on
\[
                       D_i W_i^p=(X-a_i)(Y-b_i).
\]
Over \(\overline{\mathbb Q}(X,Y)\) the classes are independent modulo \(p\) by unique simple first-coordinate divisors. Thus the geometrically integral affine surface has degree \(p^k\) by its generic \((X,Y)\)-fibre and Bézout. The same finite degree-preserving \(\mathbb A^4\) projection as before uses \(X,Y,U=\sum W_i,V=\sum c_i W_i\) with bounded integer coefficients depending on \(k,p\). The first collision equations now read \(\sum_i(1-\zeta_i)W_i=0\) for \((\zeta_i)\in\mu_p^k\) not all 1. The distinct Kummer characters ensure these are genuine hyperplane sections, and the same finite coefficient-grid criterion on their components leaves just \(O_{p,k}(1)\) double collisions off the branch locus. The projective center misses infinity: in homogenized degree \(p\), \(W_i^p=(X Y/D_i)w_0^{p-2}\) there gives every \(W_i=0\) and the center also requires \(X=Y=0\).

Now consider a hypothetical low-degree image curve through a live actual target outside those finitely many points. In its function field lift the \(W_i\)'s and project to the true plane curve \(C\) of degree \(\le m\). If it is horizontal or vertical, \(k-1\) distinct linear factors are independent modulo \(p\). If either coordinate generic degree of \(C\) is at least two, use that projection, exclude the bounded bad fibres and the \(O(m^3)\) off-diagonal crosses, and choose a genuine geometric fibre point away from the diagonal \(b_i\). One class has order 1 there, all others 0. This is unchanged from the square case.

The remaining projections are nonvertical/nonhorizontal affine lines and irreducible bilinear curves. Work in their first-coordinate fibre, excluding the bounded exceptional fibres and off-diagonal crosses as before. **If the diagonal anchor lies on \(C\), do not remove it.** Both \(X-a_i\) and \(Y-b_i\) have a simple zero at that point, because a line of nonzero slope or a nonconstant Möbius transformation is étale there. Thus the \(i\)-th radicand has order **2**, still nonzero modulo the odd prime \(p\), and all other classes have zero valuation. If it is off \(C\), the order is 1. These private tests give \(k-O(m^3)\) independent classes for both low-degree projections, including when every anchor lies on one common line. Hence any lifted curve has degree at least \(p^{k-O(m^3)}>m\) for large fixed \(k\); that contradicts low degree.

Apply [Verzobio’s affine surface bound, Lemma 2.2](https://arxiv.org/pdf/2503.19451#page=5) with \(m\) sufficiently large in terms of \(\nu\) and then \(k\gg m^3\). Each class tuple gives \(O(M^{\nu/4})\) targets up to subpower multiplicities. The number of possible tuples is \(F^{k\theta}\), smaller than the original weighted DRC count after the fixed smallness choices on \(e_0,\theta\). This proves the assertion. The proof is for a **fixed** odd prime \(p\); no uniformity when \(p\) grows is inferred.

For comparison, in the true same-line parametrization \((x,y)=(a t+u,b t+v)\) one has \((x-x')(y-y')=ab(t-t')^2\). Its squareclass is genuinely constant; its cube class still varies with the exact ordinary step. The theorem gives this distinction uniformly with moving basal row menus and also without any projected line hypothesis.

[Exact regression](../experiments/check_support_odd_power_switched_dispersion.js) includes a growing raw literal same-gap Mahler projection: negative switched squareclass is constant and genuine cubic power classes are not; signed normalizations, the order-two versus order-three check, and an actual cube-root-of-unity fibre collision are verified independently. Asymptotic density bounds use the stated surface theorem, not the sample.
