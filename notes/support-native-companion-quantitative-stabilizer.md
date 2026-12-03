# Direct quantitative companion growth in the true shared-positive target chart

**Result.** Fix the actual two distinct C02 target chords \(d_i=(a,v_i)\), the same shared physical positive root \(a\), and the old two source ports. On a fixed native strip with both score-column and whole-record root privacy, the complete same-record code
\[
 X=\{(C,z_1,z_2,\theta_1,\theta_2)\}\subset
 G(\mathbf F_q),\qquad
 G=\mathbf G_a^3\times\mathbf G_m^2
\]
has \(|X^{-1}X|\gg |X|^{8/7}\), uniformly after \(O(1)\) exceptional physical leaves are removed. The same bound holds if the original literal exact score is used instead of \(C\bmod q\), by projection. This is a direct quantitative refinement in the shared-positive role of the [independent full companion derivative energy theorem](https://github.com/Su-long-ai/math/commit/72afd1b146c01696596707dd8605fe8c989b55c0). It uses neither a general connected subgroup classification nor iterative subgroup coset switches. It does not purport to prove the growth exponent for other target roles or to supply an original old-weight joint lower.

## 1. Elementary facts about the actual algebraic image

In the notation of the [absolute two-voltage theorem](support-native-distinct-companion-absolute-voltages.md), the actual active variables are three independent ambient coordinates \(a,v_1,v_2\); a literal unused fourth root, when restored, is bounded fibre. Let \(\mathcal U\) be the live active chart, with that note's genuine native lower score \(C=f(v_1)+f(v_2)\), additive voltages \(z_i\) and true phases \(\theta_i\). Work over \(k=\overline{\mathbf F}_q\). The rational code \(\Phi:\mathcal U\to G\) is regular on its live denominator chart and its image constructible of uniformly bounded degree complexity. Its closure has dimension at most three. We will use precisely the following two fibre facts.

1. On any fixed triple \((C,z_1,z_2)\) there are at most \(48\) active geometric points, hence at most \(48\) labels with that additive triple, by [absolute additive finiteness](support-native-distinct-companion-absolute-voltages.md).
2. At fixed two phases, the true live chart has dimension at most one. Indeed fix an \(a\) that is not on the bounded exception list where one port's rational phase as a function of \(v_i\) is constant. One way to see that list is bounded is to compare the leading two coefficients of its degree-two numerator and denominator in \(v_i\). Proportionality on the live chart requires
   \[
    (a-y_i+G_i/j_i^2)(a-x)+R(a,x)=0,
   \]
   a quadratic of leading coefficient two in \(a\), as in [the fixed-anchor port calculation](support-native-one-port-fixed-anchor-completion.md). The actual denominator chart also excludes the original mismatches \(a=x\) and \(f(a)=f(x)\); either appears only on a bounded set. Remove those values of \(a\) from the algebraic chart, costing \(O(1)\) leaves on the true root-private dictionary. Then each \(\theta_i\) fixes its own \(v_i\) in a bounded menu at fixed \(a\), so the two fixed phases give dimension at most one for every phase pair. In particular their true code image has dimension at most one.

All degree constants below are absolute for the fixed-degree phase formulas, independent of the native prime, fixed real cubic coefficient height and source residues.

## 2. Every additive affine line with moving score contains only boundedly many true labels

Let \(L\subset G\) be an affine line translated entirely in the additive factor on which \(C\) is nonconstant; then \(z_i=\alpha_i C+\beta_i\) are affine and the two phases are fixed units on this line. Its true preimage has bounded complexity and dimension at most one, and any one-dimensional component in that preimage has constant head \(a\). In fact if \(a\) were nonconstant, choose a place of its pole. For each fixed nonzero phase, the genuine numerator and cross bracket force \(v_i/a\) to be a primitive cube root \(\omega_i\). If \(v_i\) outruns \(a\), the phase has pole order twice that of \(a\); if it is smaller, the numerator has order five in \(a\) and the denominator at most order three. For a comparable slope \(\omega_i\ne0\), unless \(1+\omega_i+\omega_i^2=0\) the numerator again has order five and denominator at most three. Finally on the primitive slope the actual cross bracket has order exactly three, so
\[
 j_i^2R(a,v_i)-G_i(a-v_i)=O(1),\qquad
 z_i\sim (G_i/j_i^2)(1-\omega_i)^2a^2,\qquad
 C\sim 2a^3.
\]
The middle leading coefficient is nonzero. Its order two is incompatible with \(z_i=\alpha_i C+\beta_i\) whether the slope is zero or not. This is the same pole obstruction independently used in §2 of [the energy theorem](https://github.com/Su-long-ai/math/blob/72afd1b146c01696596707dd8605fe8c989b55c0/notes/support-native-full-companion-derivative-energy.md).

There are only boundedly many irreducible components or isolated points of the preimage. Thus every such line is represented by a bounded number of possible heads \(a\), with no need to assume the algebraic compactification has no vertical or boundary components. In the actual native strip the original physical root in the head slot is injective across records, so \(L\) contains only \(O(1)\) elements of \(X\). This use of actual root privacy, not a degree estimate for all residue points on a constant-head curve, is essential.

## 3. Stable differences are always light in a true component

Let \(M\) be a bounded-degree irreducible variety for which the actual geometric code image \(\Phi(\mathcal U)\cap M\) is dense. Any rational stabilizer element \(g=(v,m)\in G(\mathbf F_q)\) of \(M\) has \(g^q=(0,m)\), since the additive coordinate has characteristic \(q\) and \(m\) has base-field coordinates. Thus both its pure torus and its pure additive parts are themselves stabilizers. There are at most \(48\) pure torus stabilizer elements. Indeed choose a geometric point \(p\in M\) simultaneously in the true image after every one of these finitely many translations: the dense constructible image contains a nonempty open, and finitely many translates of that open have nonempty intersection on the irreducible \(M\). The orbit points \(mp\) are distinct and all have the same additive triple. Fact 1 bounds their number.

Each pure additive rational stabilizer \(v\ne0\) stabilizes \(M\) along the entire \(k\)-line \(kv\). For every point of \(M\), its \(q\) translates by \(\mathbf F_q v\) lie in \(M\); if the line through it were not contained, its intersection would be bounded by the degree. For sufficiently large \(q\), the whole line is contained. Applying both signs gives equality of each translation of \(M\). The span \(H\) of all these lines is therefore an additive geometric stabilizer. For a generic \(p\in M\), the affine orbit \(p+H\) contains a nonempty open of genuinely lifted labels and has fixed phases. Fact 2 forces \(\dim H\le1\). If its score coordinate is identically zero, two actual strip points in the same rational stabilizer coset must have equal score, and hence be identical. Otherwise \(H\) is a line with varying score, and each stabilizer coset is contained in at most \(48\) phase-fixed translates of that line; §2 bounds its actual points by a constant.

Thus for any actual subset \(Y\subset X\cap M\), at most \(O(|Y|)\) of its ordered pairs have differences stabilizing \(M\). The constant depends only on the fixed algebraic complexity. If \(q\) is below the degree threshold, the original one-per-native-column rule already makes \(|X|\le q=O(1)\); those finitely bounded sizes can be absorbed in the growth constant.

## 4. Three direct nonstationary cuts

Put \(K=|X|\), \(|X^{-1}X|=D K\), \(D\ge1\). Start with a bounded-degree irreducible component of the code closure retaining a constant fraction of \(X\). If the current component \(M\) is not dense in true geometric labels, replace it by an irreducible component of \(\overline{\Phi(\mathcal U)\cap M}\) retaining a constant fraction of the current actual labels. This is a dimension drop and cannot cost more than the recurrence below. Constructible images, projections, bounded-degree affine/multiplicative translations and intersections all have bounded complexity through the fixed number of steps; in particular there is no growing-degree family of bad components.

Otherwise \(\Phi(\mathcal U)\cap M\) is dense, so the stable ordered pairs of a current growing subset \(Y\) cost only \(O(|Y|)\). Some *nonstabilizing* actual difference \(g\) then occurs on at least \(\gg |Y|^2/(D K)\) pairs, all in the old physical code. These actual vertices lie in \(M\cap gM\); since \(M\) is irreducible and \(g\) does not stabilize it, this intersection has strictly smaller dimension. Keep one of its boundedly many components retaining a constant fraction of those vertices. Each step gives
\[
 |Y_{\rm next}|\gg |Y|^2/(DK).
\]
From starting dimension at most three, the successive lower quantities are \(K/D,\ K/D^3,\ K/D^7\), up to fixed factors. After at most three drops all surviving components are zero-dimensional and hence bounded. If a set becomes bounded earlier, its current lower bound is already incompatible with \(K/D^7\) arbitrarily large. Thus \(D\gg K^{1/7}\), proving the claimed direct growth.

Under an independently proved **same original weights** joint \(G_q^2\)-port difference lower, this theorem can be used directly on the actual distinct-chord code; no same-chord replacement is needed. In particular an edge-retaining BSG output of size \(K^{1-o(1)}\) with \(K^{1+o(1)}\) original complete joint label differences is impossible. The [actual CP94 placement audit](support-native-companion-growth-placement-audit.md) explains the remaining gap: the already-proved one-port lower is a marginal, and this arithmetic upper does not supply the joint conditional positive lower on the old frozen graph. The independent same-record energy theorem already gives the corresponding weighted power-dispersion consequence when the true complete derivative is actually read. The polarized CP20 walk still has independent outer slots.
