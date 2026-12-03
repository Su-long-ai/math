# Exact center squareclasses and the additive-baseline obstruction on original necklaces

**Scope.** A true nonzero scalar edge \((X,Y)\) in the [induced necklace graph](support-induced-true-score-necklace-with-holes.md) has an actual witness \(u-v=t-X+Y\); in this note \(X,Y,u,v\) denote literal cubic scores, with their actual root multiplicities retained. Its integer sum center is
\[
C=X+u=t+Y+v.
\]
Exclude the exceptional reflected same-sign score (on either side), as in the [original private-necklace preparation](support-few-rectangles-private-long-induced-necklaces.md). All heights below may be \(M^{O_k(1)}\), and every \(M^\epsilon\) loss is uniform in the integer parameters at those heights for a fixed number of slots. Neither a natural exact closure nor a new upper for all unweighted original necklaces is asserted.

## 1. The genuine hole test and exact two-leaf ratio

A fixed center supports the actual rectangle of all left anchors \(X\) with \(C-X\in S\) and all right anchors \(Y\) with \(C-t-Y\in S\), on the ambient vertex-induced restriction forcing \(X\ne Y\) and \(X\ne t+Y\). If two nonadjacent edges of an induced \(C_{2k}\), \(k\ge3\), had the same center, at least one of their crossed corners would then be an edge. If two adjacent edges share a center, their common left or right anchor forces a repeated witness on that side. Hence **all centers of a fully witness-private induced necklace are distinct**. This uses actual off-cycle nonrepresentation, not an edge-color deletion.

At fixed \((t,C)\), the two independent exact pair sums \(C,C-t\) have \(M^\epsilon\) actual binary lifts each. Indeed, after the usual integer affine change to a scalar multiple of a depressed cubic plus a constant, a nonexceptional pair sum factors as the raw linear sum times a quadratic; the nonzero score fixes a divisor menu for the raw sum, and each such sum leaves a genuine quadratic. Multiplicities of actual roots are included. Thus \((t,C)\) has only \(M^\epsilon\) four-root records globally, not just for a fixed anchor.

Write \(\eta(C)=C/(C-t)\) where both center scores are positive; one can arrange this by adding an integer constant to all scores, but this changes \(\eta\). For two unknown different centers with an exact rational charge \(\eta(C_1)^{\varepsilon_1}\eta(C_2)^{\varepsilon_2}=\lambda\), reduce to \(\varepsilon_1=1\) by inversion. The two cases give
\[
 C_2=\frac{t\lambda(C_1-t)}{(\lambda-1)C_1-\lambda t}
 \quad(\varepsilon_2=1),\qquad
 C_2=\frac{t C_1}{(1-\lambda)C_1+\lambda t}
 \quad(\varepsilon_2=-1).
\]
After clearing the polynomial-height rational denominators, these are integral Möbius maps \((aC_1+b)/(cC_1+d)\) of nonzero determinant. If \(c\ne0\), integrality forces \(cC_1+d\mid cb-ad\), so there are only \(M^\epsilon\) possible pairs. In the affine case \(\lambda=1\), one has respectively \(C_1+C_2=t\) (impossible with \(C_i,C_i-t>0\)) or \(C_1=C_2\) (impossible by the private-hole argument). Thus two omitted adjacent edges of a private cycle cost \(M^\epsilon\) actual lifts whenever the other edges and the **exact** rational alternating charge have been exposed.

For clarity about scale: on one true bipartite piece with shore sizes \(a,b\) and maximum degrees \(\Delta_X,\Delta_Y\), a menu of \(B\) exact charges at that \(t\) gives at most \(M^\epsilon B\min(a,b)(\Delta_X\Delta_Y)^{k-1}\) such ordered \(2k\)-cycles, by exposing a length-\(2k-2\) path starting on the smaller shore. This estimate is only a gain over the natural cycle scale if the piece is sufficiently dense; it is not a general sparse-dyad bound. No such menu has been forced by the original positive input.

## 2. Exact common-translate rigidity for all squareclass shapes

Let \(t\ne0\), let \(d_1,\ldots,d_j\) be fixed **distinct** integer offsets, \(1\le j\le 2k\), and fix any exact rational squareclass \(D\). For each choice of signs \(\varepsilon_i\in\{1,-1\}\), the relation
\[
 \left[\prod_{i=1}^j\eta(B+d_i)^{\varepsilon_i}\right]=D
\tag{1}
\]
holds for only \(M^\epsilon\) polynomial-height integers \(B\) where all factors are defined and nonzero. The brackets are classes in \(\mathbb Q^\times/\mathbb Q^{\times2}\); signs of the exponents have no effect on them. One may choose the signed squarefree integer representative of \(D\); if it occurs, its height is bounded by that of the integer product of the \(2j\) factors, so it too has polynomial height.

In these classes the product equals \(\prod_i(B+d_i)(B+d_i-t)\). Remove the squares of duplicate linear factors. The remaining set of offsets is the symmetric difference between \(F=\{d_i\}\) and \(F-t\); it has even size, and is nonempty since a nonempty finite integer set cannot be fixed by a nonzero translation. If its distinct elements are \(a_1,\ldots,a_h\), \(h\ge2\), any prime outside the divisor support of
\[
 |D|\prod_{\ell<r}|a_\ell-a_r|
\]
can divide at most one \(B+a_\ell\), and only to even valuation by (1). Each factor has a signed squarefree part from a divisor-small menu. Fix the parts \(d,e\) of the first two factors, so \(B+a_1=d v^2\), \(B+a_2=e w^2\); then \(d v^2-e w^2=a_1-a_2\ne0\). With \(N=d(a_1-a_2)\ne0\), the algebraic integer \(\alpha=d v+w\sqrt{de}\) has norm \(N\). If \(de\) is an integer square use the nonzero integer product directly. Otherwise in the full ring of integers of \(\mathbb Q(\sqrt{de})\) the principal ideal \((\alpha)\) divides \((N)\), and admits at most \(\tau(|N|)^{O(1)}\) choices by unique ideal factorization and degree two; see [MIT 18.785, Lecture 3, Theorem 3.11](https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/mit18_785f21_lec3.pdf#page=3). For each ideal, two generators of norm \(N\) differ by a norm-one unit. In a real embedding, a norm-one unit of absolute value larger than 1 has absolute trace at least 3, so its absolute value is bounded below by an absolute constant larger than 1. The absolute values of both conjugates of our generators are bounded above by \(M^{O_k(1)}\) and below by \(M^{-O_k(1)}\), giving \(O_k(\log(2M))\) generators per ideal. In an imaginary field norm-one units have at most six choices by the degree-two trace bound. This proves (1) uniformly; there is no regulator or fixed-field hypothesis.

In particular one exact class \([\eta(C)]\) at one fixed \(t\) carries only \(M^\epsilon\) actual edges, including all true witnesses. For any fixed literal relative-center shape of a private necklace, imposing its total squareclass leaves \(M^\epsilon\) common integer translates of the centers, and thereafter \(M^\epsilon\) actual root lifts. This uses all true center offsets; short modular menus are not a replacement.

## 3. An exact obstruction to inserting a new averaged center Mellin lower

Adding an integer \(J\) to all scores is a source symmetry: every actual witness identity, difference, missing corner, scalar \(t\), private root assignment, and old positive weight is unchanged. It replaces the phase by
\[
\eta_J(C)=\frac{C+2J}{C-t+2J}.
\]
For each fixed \(k\), there is **one integer \(J>0\) of polynomial height \(M^{O_k(1)}\)** making all center scores positive and every nonempty subset of at most \(2k\) distinct centers in the same true \(t\) have nontrivial combined exact squareclass. Apply (1) with class 1 to each subset, using the unshifted centers themselves as offsets, and discard the \(M^\epsilon\) bad shifts per subset. There are at most \(O_k(n^{8k+4})\) subsets by the crude total \(n^4\) physical record count, so any sufficiently long positive polynomial-height interval contains a good \(J\). The count (1) is subpower also at the new polynomial height.

Fix such a \(J\) and choose a uniform character on the finite \(\mathbb F_2\)-space spanned by the resulting exact classes. On distinct centers within the same \(t\) the signs are \(2k\)-wise independent (every nonempty subset of size \(\le 2k\) averages to zero). Hence the original private cycle term, whose \(2k\) centers are distinct, averages to zero, **without** altering one physical record. More directly, if \(W_t(C)=\sum_{r:\,(t_r,C_r)=(t,C)}w_r\) is the original positive mass of physical records in a true center, then
\[
 \mathbb E_\chi\sum_t\left|\sum_C W_t(C)\chi([\eta_J(C)])\right|^2
 =\sum_{t,C} W_t(C)^2
 \ll M^\epsilon\sum_r |w_r|^2 .
\]
For unit weights on the old live records this is \(\ll M^\epsilon n^4\), not the unweighted scalar \(\sum_t R_t^2\). It rules out treating this synthetic Mellin average as a source-preserving positive **lower**, even though its labels are attached to the actual source and the baseline shift genuinely preserves the old graph. Likewise a finite-prime congruence or character closure does not supply the exact hypothesis in §1 or §2. A naturally present exact/short charge, or a quantitative lower for the very same twisted native action, would be a distinct new input.

The regression checks a genuine private, positive \(C_6\) for \(P(x)=x^3-3x\) at \(t=4048\), all three nonzero holes and all six actual witnesses, and finds a nonsquare, nonidentity alternating center charge. It also finds one small common integer baseline producing exact independence for all subsets of the six fixture centers. This is a finite obstruction and algebra check, not a hard-dyad example.
