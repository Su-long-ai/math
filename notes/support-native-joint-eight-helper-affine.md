# Joint eight-root confinement for matched helper-prime words

This tightens the [bilateral whole-helper](support-bilateral-native-whole-helper-gcd.md), [sparse-normal](support-bilateral-weighted-sparse-normal-upgrade.md), and [affine-rank](support-native-whole-helper-affine-span.md) cuts on their **same original weighted native product**. At each actual \((p,t)\) the labels \(p\mid t\ne0\), real weighted four-root rows \(E,F\), and prepared early whole-helper lists remain exactly the ones in those notes. Write \(s=M^{o(1)}\) for either list size. At an auxiliary prime \(q_0\sim Q\) our old construction matches \(E\) to one physical helper \(R\) and \(F\) to one physical helper \(S\), simultaneously. The matching now supplies the genuine paired vector \((R,S)\) modulo \(q_0\).

There are two independent joint restrictions. First the eight-coordinate gcd of the difference to **any** helper pair is \(\ll M/H^7\), \(H=M^\sigma,\ \sigma<\delta/8\), improving the two separate four-coordinate cuts. Second any chosen subset of simultaneous auxiliary names whose paired helpers have affine span dimension at most five has product \(\ll M^6\). If the corresponding dimension is six and its product is above \(CM^7\), the only unpaid native case is a true ordered pair of three-dimensional native carriers with a quantitative conditional-entropy floor. None of these bounds implies low entropy of the unfrozen prime-support labels or the original unrestricted scalar bound.

## 1. Eight-coordinate short normals with adaptive exact RHS

For a fixed short normal \(a=(a_L,a_R)\in\mathbb Z^8\), let \(\ell_{p,t}(u)\) be the original left histogram of \(u=a_L\cdot E\) and \(r_{p,t}(v)\) the right histogram of \(v=a_R\cdot F\). The two true shores are independent with their original product weights before testing the relation. For EACH actual \((p,t)\) and arbitrary exact \(h\),
\[
\sum_{u+v=h}\ell_{p,t}(u)r_{p,t}(v)\le
\|\ell_{p,t}\|_2\|r_{p,t}\|_2.
\]
Thus this upper bound also holds for an \(h\) preassigned separately at every level. The squared left norms summed over old \(p,t\) are at most \(D_{\rm old}U_{a_L}(w)\) by dropping screens and using the actual old divisor multiplicity \(D_{\rm old}=O(1)\); likewise on the right. Here \(U_0(w)=K\) if a whole side has zero normal. With \(k\) the total number of nonzero coefficients of \(a\), the support-sensitive \(U\) bounds therefore give
\[
 \sum_{p,t} \sup_h\sum_{u+v=h}\ell_{p,t}(u)r_{p,t}(v)
 \ \ll\ L K^{1-k/8}.
\]
For a side with only one active coefficient its proven exponent is stronger than needed. This last estimate uses the *unprojected actual* histogram of the old positive row product, not a transfer between two unrelated optimizers.

We may take the union of at most \(s^2\) exact right-hand sides \(h=a_L\cdot R+a_R\cdot S\) per level, and then across the \(O(H^k)\) actual normals with given support size and \(\|a\|_\infty\le H\). The total deletion at that support size is at most
\[
  L s^2 H^k K^{1-k/8}.
\]
Choose \(\sigma<\min(\delta/8,1/8)\) with fixed slack (and take the auxiliary tuple's tiny fixed density-loss exponent smaller). Then all nonzero normal sizes are polynomial-small relative to the original mass, even after the existing auxiliary tuple is frozen. Any previous filters only decrease this deletion. No \(p\)-dependent basis is needed here.

For a genuine eligible pair write \(g\) for the gcd of the eight integer coordinates of \((E-R,F-S)\). This difference is not zero. The integer dot products between its primitive quotient and the vectors of \(\{0,\dots,\lfloor H\rfloor\}^8\) have at most \(O(1+HM/g)\) values. If \(g>CM/H^7\), pigeonhole gives a forbidden nonzero short normal. This proves the claim for EVERY usable pair of real helper rows. In particular the set of auxiliary primes assigned to a single paired helper has joint product at most \(CM/H^7\). For an exactly frozen tuple of product greater than \(M^{(1-7\sigma+\tau)m_0}\) this forces \(>m_0\) genuinely different paired helper names. One may keep the larger tuple of the earlier construction to get a stronger minimum number; alternatively that construction works at this stated smaller product. This says nothing by itself about the entropy of individually named factors.

## 2. Actual adaptive low-dimensional joint affine carriers

Perform the original hot-cell trim and also delete all true rows with two disjoint score pairs divisible by their measured old prime, on either real shore. The latter loss was bounded in §1 of the [affine-rank cut](support-native-whole-helper-affine-span.md), including the case of two same-sign pairs. The recipient's complete four-raw-cell cap stays \(P^{-1-\kappa_0/2}B_{p,t}\) in the original level weight. Here \(\kappa_0\) is the optimizing-exponent slack. All these deletions remain polynomial-small.

Suppose an adaptive rational affine carrier in eight variables has dimension \(d\le5\), contains an actual integer helper-pair origin, and is supplied from a subpower per-level menu chosen before the received two targets. Use the saturated integer lattice in its rational direction space, so its canonical reduction is a full affine \(d\)-plane modulo \(p\). Let \((r_L,r_R)\) be the projection dimensions on the two actual four-slot shores **after** reduction.
* If both projection dimensions are at most two, on one shore we use a (complete if necessary) affine two-plane, whose good native row types are at most \(3p\). If its score restriction is zero, all types violate the actual disjoint-pair exclusion already made.
* Otherwise pick an actual source shore of projection dimension \(r_*\ge3\). Given its actual four residues, the affine fibre in the recipient has dimension \(d-r_*\le2\) and is injectively parametrized by the recipient residues. A fibre of dimension at most one contributes at most \(p\) cells, even with no score equation. If its dimension is two, the recipient score polynomial is nonzero there unless the whole fibre violates the same already-excluded actual disjoint-pair degeneracy. Thus again at most \(3p\) recipient types are permissible.

With the true weighted recipient cap, any orientation above costs \(O(P^{-\kappa_0/2})B_{p,t}^2\), not an estimate on independently completed finite-field rows. The same argument works at \(d=6\) whenever some measured projection rank is four. In dimension six the only unpriced possibility is \(r_L=r_R=3\), since their sum is at least six. In that case the **whole canonical reduction** is exactly the product of its two three-plane projections. Neither claim assumes the rational projection rank survives at the old adaptive \(p\).

A canonical menu of size \(s^{O(1)}\) at each old \((p,t)\) comes from affine spans of up to seven simultaneous helper pairs in the preannounced \(s\times s\) collection. Therefore the entire \(d\le5\) case, as well as the priced \(d=6\) case, costs only a fixed-power small part of the old measure, even after freezing the auxiliary primes.

## 3. Two genuine consequences for prime supports

Choose ANY subset of the assigned auxiliary primes whose paired helper vectors have span dimension \(d\). That span comes from \(d+1\) of the actual helpers, for \(d\le6\). Its independent integer linear equations have coefficients of size \(O(M^d)\) and constant terms \(O(M^{d+1})\) by minors of the actual difference matrix. They vanish at the true target pair modulo each of the assigned primes in this subset. If the prime product exceeds \(CM^{d+1}\), all those equalities hold at the original integer target. This uses two whole real raw rows at every measured prime, no reassignment of slots and no use of a free corner.

In particular any subset with \(d\le5\) has product at most \(CM^6\) after the proved payment. As in the earlier physical affine argument, greedily pack all but \(O(\log M/\log Q)\) primes of the same selected global tuple into blocks of seven: before completing each block, the span of at most six representatives can block at most \(O(\log M/\log Q)\) remaining primes. Each block therefore gives seven affinely independent paired helper vectors in \(\mathbb Q^8\). This does not claim independence in either individual shore or in the residue field of the old \(p\).

If there is some subproduct above \(CM^7\) with \(d=6\), select one such subproduct deterministically for each surviving physical record admitting one. Section 2 forces its native projections to be actual paired affine hyperplanes. Each contains at most \(3p^2\) native row types because the homogeneous Fermat cubic in four variables has no linear factor in characteristic \(p>3\), as in the older affine cut. For any such true substock \(B\), let \(A\) be its ordered native carrier-pair label and \(P_*\) the measured old prime. The exact weighted KL argument of the affine note applies without change, even if the chosen subproduct varies with the pair:
\[
 H(A\mid P_*)\ \ge\ [\kappa_0-(5+\kappa_0)\eta]\log P+\log(B/K)-O(1).
\]
A short conditional native menu would therefore remove this alternative. No short menu has been inferred just from bounded minors or a large fixed auxiliary product. Subproducts with \(d\ge7\) are unpriced by the affine-fibre argument; the joint short-normal cutoff of §1 still holds.

[Finite rank/fibre regression](../experiments/check_support_joint_native_helper_affine.js) checks 280 affine rank cases, fully enumerated fibres for seven dimensions, and ten native rank-(3,3) product instances. It does not verify any asymptotic entropy estimate.
