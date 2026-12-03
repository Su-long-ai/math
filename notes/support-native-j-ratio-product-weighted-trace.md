# Numerical $j$ ratios and products: original-weight fourth-trace deletion

**Proved.** Use the exact non-pure lifted binary $j$ in [the rainbow note](support-native-rainbow-nonpure-j-disc-holonomy.md), with fixed $\kappa\ne0$. Given any polynomial-height rational $C\ne0,1$, at most $M^\varepsilon$ ordered pairs of *integer* $\Lambda_1,\Lambda_2$ in the genuine $\Lambda$ range have $j(\Lambda_1)/j(\Lambda_2)=C$. The same holds for any fixed nonzero rational product $j(\Lambda_1)j(\Lambda_2)=C$, including $C=1$. Thus exact numerical multiplicative holonomy coincidences in a fixed-true-$t$ genuine fourth trace cost only $M^\varepsilon$ times the **original diagonal fourth coefficient budget**, for four arbitrary edge weights, with no uniform weight cap and no extra phase assumption. This does not count all rational $\Lambda$, replace exact numeric equality by a squareclass equality, or assert an extra signed lower.

## 1. The rational $j$ map has multiplicatively thin integer fibres

Here $j(\Lambda)$ is finite and nonzero and $\Lambda\ne0$. Its reduced form is
\[
 y=3-\frac{16\kappa^2}{\Lambda},\qquad j=256\frac{y^3}{y+1}.
\]
Every actual $\Lambda$ and all rational quantities formed using a bounded number of operations from these values are of height $M^{O(1)}$. All constants can depend on the fixed coefficients and on the power in that height bound.

**Ratio.** Given $C=j_1/j_2$, write $u=y_1/y_2\ne0$. The equality becomes
\[
 C(u y_2+1)=u^3(y_2+1),
 \quad y_2=\frac{u^3-C}{u(C-u^2)},
 \quad
 \Lambda_2=16\kappa^2\frac{u(C-u^2)}{-4u^3+3Cu+C}.
\]
When $C\ne0,1$, the possible zero divisor $u(C-u^2)$ in the first formula never occurs on the original equation: it would force $u=1,C=1$. The displayed denominator is separable: a common root with its derivative satisfies $u^2=C/4$ and $C(2u+1)=0$, hence $C=1$. A simultaneous numerator zero would have $u=0$ or $u^2=C$; neither is possible for $C\ne0,1$ on the denominator. Thus there are three genuinely distinct finite poles including over an algebraic closure, regardless of their rationality. The fixed-height **multipole** rational-score lemma from [the number-field note](support-native-number-field-low-difference-score-intermediate.md) applies to the actual integer $\Lambda_2$ at the actual rational parameter $u$. There are $M^\varepsilon$ permissible $u$, and $y_1=u y_2$ gives both $\Lambda$ values.

For the ratio identity $C=1$ we do **not** claim absolute pair sparsity: the same $\Lambda$ can appear on both sides. If $\Lambda_1\ne\Lambda_2$, then $u\ne1$ and cancellation of the common factor gives
\[
 \Lambda_2=16\kappa^2\frac{u(u+1)}{(2u+1)^2}
 =4\kappa^2\bigl(1-(2u+1)^{-2}\bigr).
\]
In particular these actual $\Lambda_2\ge0$ lie in a fixed finite interval. No use of this latter refinement is needed for the weight argument.

**Product.** Given $C=j_1 j_2\ne0$, set $u=y_1 y_2$, $a=256^2/C$. Then
\[
 y_1+y_2=a u^3-u-1,\qquad
 \Lambda_1\Lambda_2=\frac{(16\kappa^2)^2}{12+4u-3a u^3}.
\]
This rational function has at least two distinct poles for every $a\ne0$: a cubic with only one distinct root would be a triple-root cubic, and the zero quadratic coefficient would force that root to be zero, incompatible with the nonzero linear coefficient. Apply the same multipole lemma to the exact **integer product** $\Lambda_1\Lambda_2$. For each permitted $u$, the two $y_i$ are the ordered roots of a fixed quadratic. All specializations (including a double pole, a split denominator, and $C=1$) are covered. Neither ratio nor product invokes unproved bounds for rational points on a general elliptic curve.

## 2. Exact $j$ is subpowerly proper at each genuine vertex

Fix an exact true scalar level $t$ and the original old physical row labels $r=(x,u;y,v)$. Let the two row shores be arbitrary subsets of genuine $t$ rows. On an edge the chosen $j$ may be from either the upper binary transition or the lower binary transition; it may also be prescribed separately on each of the four edge families below. Assume the original opposite pair scores on the chosen charts are nonzero. Fixed original phases, modular marks (even different primes on different edges), and other masks may all remain.

Given one original endpoint and one numerical $j$ on a selected binary side, at most $M^\varepsilon$ other physical rows are possible. Indeed $j$ gives the finite $\Lambda$ menu; the Eisenstein norm fixes $L,U$ up to $M^\varepsilon$ choices, and the selected binary pair is reconstructed by its first two moments. Its exact opposite pair score is prescribed by $t$, so divisor lifting reads the remaining two roots. This readout needs no exact $h$ once a true endpoint and exact $t$ are given. The absolute [readout without an endpoint](support-native-absolute-j-cross-readout.md) instead uses fixed $h$; those are different statements.

Below $D=M^\varepsilon$ absorbs this degree and the thin pair-fibre bounds. Each physical endpoint pair should be one matrix position per genuine book. If independently marked refinements occupy the same position, add the absolute coefficients first (or treat a verified bounded-multiplicity edge colouring); the budgets are then those of that actual aggregated matrix. The assertion is not one for free unrestricted repeated prime multiplicities.

## 3. Trace upper with the original four arbitrary coefficients

Let the genuine oriented four-square coefficient be
\[
 A_{rc}B_{sc}C_{sd}D_{rd},
\]
where $A,B,C,D$ may have completely different weights, phases and allowed supports. In the estimates write $A,B,C,D$ for their coefficientwise absolute values; the resulting bound controls the absolute change in any original complex signed trace under the stated deletion. Use $A_2(r)=\sum_c A_{rc}^2$ for squared row norm, and $A_2(c)=\sum_r A_{rc}^2$ for squared column norm, and likewise on other shores. To avoid collision with the matrix named $D$, write $\mathcal D$ for a subpower fibre bound.

* **A numerical holonomy.** For each exposed $(c,d)$ bucket the true rows on each side by the numerical ratios $j_{rc}^{A}/j_{rd}^{D}$ and $j_{sc}^{B}/j_{sd}^{C}$. In every nonidentity bucket, §1 bounds both $\Lambda$ values by $\mathcal D$ (independently of $r,s$); §2 at the known $c$ reads the physical row with only subpower loss. Therefore the two bucket sizes are at most $\mathcal D$. Cauchy over the two row sums in a paired bucket and then over the partition $(c,d,\text{ratio})$ bounds the trace on this event by
\[
 \mathcal D\left(\sum_r A_2(r)D_2(r)\right)^{1/2}
             \left(\sum_s B_2(s)C_2(s)\right)^{1/2}.
\]
This is the same diagonal budget as if a repeated row were forced. For the identity bucket $C=1$, the two adjacent edges at row $r$ have equal numerical labels. Bound it by the adjacency estimate below, not by a nonzero ratio inversion. If the local sign pattern uses products on one or both two-edge paths, the same proof uses the product lemma (now no exceptional bucket on that side); inverses of ratios or products just relabel the buckets. A fixed correspondence of bounded row and column degree between the two buckets increases the bound by its two-sided Schur norm.
* **Equality or a fixed finite-valence relation on adjacent edges.** For each common column $c$, the admissible $(r,s)$ relation between their two labels is a graph of degree at most $J\mathcal D$ on each side if the label relation has two-sided degree $J$. It may depend on the exposed $c$. Apply $\sum_d C_{sd}D_{rd}\le\sqrt{C_2(s)D_2(r)}$ and the Schur bound on that graph. Then sum over $c$ by Cauchy. The result is $J\mathcal D$ times the displayed row-diagonal budget. Adjacent edges with a common row use the symmetric column budget.
* **Equality or a fixed finite-valence relation on opposite edges.** Decompose $A=\sum_z A_z$ and $C=\sum_w C_w$ by their exact labels and put $X_z=A_z B^{\mathsf T}$, $Y_w=C_w D^{\mathsf T}$. The selected total is a sum of $\operatorname{Tr}(X_zY_w)$ over the given relation. Its absolute value is at most $J(\sum_z\|X_z\|_{\mathrm F}^2)^{1/2}(\sum_w\|Y_w\|_{\mathrm F}^2)^{1/2}$. By §2, $\sum_z A_z^{\mathsf T}A_z\preceq \mathcal D\,\operatorname{diag}(A_2(c))$: at each row each actual class contains at most $\mathcal D$ columns, so apply Cauchy within each class and sum over rows and classes. Similarly for $C$. The result is $J\mathcal D(\sum_c A_2(c)B_2(c))^{1/2}(\sum_d C_2(d)D_2(d))^{1/2}$. This opposite-edge relation is fixed on the exposed whole book (it cannot be adaptively replaced by a relation depending on all four positions).

In particular for one old matrix $W$ throughout, **any pairwise exact numerical $j$ alias, or the non-diagonal numerical multiplicative holonomy-one class, costs only $M^\varepsilon(\sum_r \|W_{r,*}\|_2^4+\sum_c \|W_{*,c}\|_2^4)$**. No factorization or modification of $W$ is needed. Union such deletions across the finite choices of upper/lower labels or sign patterns at the shown cost. Any lower that already exceeds this *actual* diagonal budget by a fixed power survives these deletions. We do not assert such a lower for a third mode or a modified twist.

[Exact regression](../experiments/verify_support_native_j_ratio_product_weighted_trace.js) replays the ratio/product inverses, pole discriminant exceptions and the four-matrix Cauchy budgets on distinct genuine frozen states. It includes a literal pairwise numerical $j$ collision in a true sixteen-private $f=X^3-X$ four-square on exact $t=3979938$ with four distinct genuine transverse divisor primes $71,131,7829,66553$ (first prime $39019$); both the first and switched ports are live on all four true marked edges. It tests all sixteen choices of which physical binary side each matrix reads. Thus the deletion is not an assertion that the unwanted event is algebraically impossible.

**Limits.** The displayed identities concern exact numerical $j$, not $\mathbf F_q$ numerical aliases or exact squareclasses of $j$. Multipole arithmetic exploits literal integer $\Lambda$ and height; finite-field points on the rational parameter curve can still be numerous. A fresh test prime can avoid any fixed nonzero numerator before bias selection, but the old divisor prime is not independent. The nonzero and smooth $j$ chart, fixed true $t$, actual old endpoint anchoring, and original diagonal budget are necessary hypotheses here. On a full tilted graph where $t$ varies with the edge and is not determined by a true vertex, §2 cannot be copied unchanged. The unrestricted scalar eighth target remains open.
