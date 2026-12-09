# A true large-\(p\) six-step joint harmonic bound on the same physical surface

**The unrestricted cubic eighth moment remains OPEN.** These are *averaged* large-prime bounds on the [same actual \(pQ\)-marked concentrated stock](https://github.com/Su-long-ai/math/blob/3a94f8432806ba4357fd19ec51ad2b3d54bdac5e/notes/support-same-surface-native-small-large-cotag.md), including the [reflected variable chart](https://github.com/Su-long-ai/math/blob/27f4618a4e6e1d1596df3fe9cbf27d97115a93c8/notes/support-same-surface-reflected-variable-two-p-signs.md). A single literal port gives a four-step bound; averaging two **independent** actual harmonic indices on that same \(p\) gives the stronger six-step bound. Neither result claims saving for a prescribed quadratic character or a new above-self signed lower. Compare the shallow mixed zero-curl bounds on the different general diffuse graph in [original-native-joint-signal-beyond-empirical-coarse-cells](https://github.com/Su-long-ai/math/blob/fde383f2c5b5ced6b718b797f5d9dc6a0abe2fb6/checkpoints/original-native-joint-signal-beyond-empirical-coarse-cells.md).

## 1. Actual blocks and private comparison curves

Fix the *one actual* additional large \(p\), and a true same-surface block of the marked physical stock: fix \(S,C\), the common \(Q\)-score/component labels, and the common \(p\)-score and its same good geometric fibre component \(\Gamma\). The two sides may retain arbitrary sparse subsets and arbitrary weights in \([0,1]\). A raw \(p\) point reads at most one actual row by the already performed raw palette isolation. The geometric constants below depend only on the fixed surface/fibre degrees, tests, and fixed power exponents when used, not on \(p\) or cardinalities. As before all words are evaluated just on their literal raw live open.

Let \(H_E(F)=H'(E,F), I_E(F)=I(E,F)\) and \(A_E(F)=H_E(F)^2+H_E(F)^{-2}\). Remove the boundedly many exceptional source and target residue rows of the [private diagonal test](https://github.com/Su-long-ai/math/blob/f1f3b5d92d12f2c37ad701b617d2dd8f868a59a9/notes/support-same-surface-native-odd-diagonal.md). This costs \(O(s+t)\) weighted physical edges in a block of input/target masses \(s,t\); below it can either be paid absolutely or included in the spectral bound. For a regular source, the place \(F=E\) is an odd zero or pole for \(H_E\), a pole for \(A_E\), and a unit for \(I_E\). All but \(O(1)\) companions are units in both words at that place. Both outgoing and incoming forbidden-neighbour counts are \(O(1)\): after the removal, raw factor restriction to each source row or target column is a nonzero bounded-degree function, so only finitely many raw nonunits occur on either axis.

When the native ratio \(\lambda=j/r\) is variable on \(\Gamma\), the relative \(I_i/I_j\) of two source rows is nonconstant unless \(\lambda(E_i)=\lambda(E_j)\), by \(D=rk(\lambda(E)-1/\lambda(F))\) and exact separated unary factors. Equal-ratio pairs add \(O(1)\) bad companions per source. Put repetitions into the same symmetric bad-pair graph. Each other ordered pair \((i,j)\) defines two nonconstant-coordinate maps (use either)
\[
 \mathcal Z_{ij}(F)=(H_i(F)/H_j(F), I_i(F)/I_j(F))\in\mathbf G_m^2,
 \quad
 \mathcal Z_{ij}(F)=(A_i(F)-A_j(F), I_i(F)/I_j(F))\in\mathbf G_a\times\mathbf G_m.
\]
They have irreducible image closures which are curves of bounded degree, with bounded fibres on the literal open. A raw residue response with a fixed field image gives only that many **actual** targets; arbitrary thinning only decreases the bounds.

The image curves have bounded finite translation stabilizers over the algebraic closure. In the torus, a character relation \(X^aY^b=c\) would force \(a=0\) by the private nonzero \(H\)-valuation with relative \(I\) a unit. It then forces \(b=0\) by relative \(I\) nonconstant. Equivalently an irreducible Laurent equation for the image has support differences spanning rank two: rank one would give a one-variable irreducible Laurent polynomial and therefore a character coset. Any translation preserving the image must preserve the finite Laurent support up to a monomial, whose exponent is zero by finiteness; two independent support differences bound the stabilizer by their absolute determinant, \(O(1)\). In the mixed group, use a Laurent polynomial \(F(x,y)=\sum_j F_j(x)y^j\). A preserving translation gives \(F(x+a,by)=cF(x,y)\), since the minimum and maximum \(y\) exponents cannot move. There must be two distinct \(j\)'s and positive \(x\)-degree because both coordinates are nonconstant. Comparing the highest \(x\) term of each nonzero \(F_j\) forces \(b^{j-j'}=1\) for two distinct \(j,j'\); for fixed \(b,c\) the next coefficient of a positive-degree \(F_j\) fixes \(a\), as \(p\) exceeds the fixed degrees. This gives the same bounded stabilizer without needing an algebraic-subgroup classification.

## 2. Weighted four-edge curl menus and actual sampling

For two actual sources \(E,E'\) and two actual targets \(F,F'\), the additive curl for \(A\) is
\[
 A_E(F)-A_{E'}(F)-A_E(F')+A_{E'}(F'),
\]
and the multiplicative curl for a nonzero port \(R\) is
\[
 (R_E/R_{E'})(F)\,/\, (R_E/R_{E'})(F').
\]
Use \(R=H'\), or \(R=I\) on a variable-ratio component, or \(R=(H')^a I^b\) under the private test of [the one-word pricing note](https://github.com/Su-long-ai/math/blob/290df3db4d72f390a875b9727092bc627bd66703/notes/support-same-surface-large-native-forecast-rank.md). This also works for a small menu in a joint vector containing one of these priced coordinates. Allow arbitrary lists of at most \(K\) numerical curl values depending on the actual \(E,E',F\), their old marks and boxes, but not on the unread \(F'\). A regular pair's corresponding relative function is nonconstant, so after fixing \(E,E',F\) there are at most \(O(DK)\) allowed actual \(F'\), where \(D\) bounds its degree. There are only \(O(1)\) bad source companions per source, and the exceptional row/column contributions cost at most \(O((s+t)^3)\). With true product root-row weights (and any bounded coupled factors) the resulting count is
\[
                  O(DK(s+t)^3)
\]
per block. On a balanced identical unary roster of mass \(m\) this is \(O(DK m^3)\); for a block of mass below one use its trivial product bound. Taking a menu independent of \(F'\) does not require it to be independent of all other vertices, or of \(p,Q\).

Write \(Z=\sum_B m_B^2\) on the actual two-shore \(pQ\)-matched roster before coupled censors. Sample a block with probability \(m_B^2/Z\), then sample four physical vertices independently inside that block with weights \(w/m_B\). The probability of the just-priced curl condition is at most
\[
              O(DK)\frac{\sum_B m_B}{Z}\ \ll\ O(DK)\frac{n^4}{Z}.
\]
This is a true weighted sampling rate, not an assertion that unweighted rectangles have this ratio without the chosen block normalization. If a further coupled event is imposed, the denominator is its *actual* acceptance probability, not inherited without loss from \(Z\). Literal unreversed \(H'\) used as an **additive** curl is not proved by the private-zero argument; the displayed polar \(A\) works for both diagonal signs.

## 3. The joint \(p\)-Haar six-step price

For a closed six-step trace choose three source indices \(1,2,3\) and three target indices \(F_1,F_2,F_3\). In the first case of §1 use the two independently uniform character indices of \(\mathbb F_p^\times\) on the actual \(H',I\). In the second use the uniform additive index at the actual \(p\) on \(A\) and an independent uniform character on the actual \(I\). Orthogonality imposes exactly
\[
        \mathcal Z_{12}(F_1)\mathcal Z_{23}(F_2)\mathcal Z_{31}(F_3)=1
\]
in the respective group (addition in the first coordinate of the mixed case). More generally averaging over character subgroups leaves a finite joint kernel menu of size \(K\), the product of the orders of the two annihilator kernels for two tame ports, or the single multiplicative kernel size for full additive Haar and a multiplicative subgroup. This is a fixed menu **independent of the target choices** in this six-step argument.

For a good source triple and one specified group output, fix \(F_3\) temporarily. The two remaining images must meet as one bounded-degree curve and a translate of the inverse of the other. If the curves are distinct, Bézout gives \(O(1)\) image matches, hence \(O(1)\) actual pairs. The translations that make the two curves identical, if any, form one coset of their bounded stabilizer. Since \(\mathcal Z_{31}\) is nonconstant with bounded fibres, only \(O(1)\) actual choices of \(F_3\) land in that exceptional coset (even if a member of the coset is nonrational). For each such \(F_3\), choosing \(F_2\) leaves \(O(1)\) \(F_1\)'s. Therefore the total weighted target mass per good triple is \(O(Kt)\), not \(O(t^2)\). No generic equality/inequality between the three distinct comparison curves is assumed.

If a source triple has at least one bad pair **and at least one good pair**, its total true source weight is \(O(s^2)\). Specify the targets on the other two pairs; the remaining good pair's nonconstant curve has bounded fibres and reads the last target up to \(O(K)\) choices. So these triples cost \(O(Ks^2t^2)\). This includes the cases with exactly one good pair and exactly one bad pair. If all three pairs are bad, bounded conflict degree gives source weight \(O(s)\), and the trivial target cost is \(t^3\). Thus the averaged true six-step trace is bounded by
\[
                         O(K(s^3t+s^2t^2+st^3)).
\]
The proof is pointwise in the sparse candidate subsets and keeps input/target weights \([0,1]\) throughout. There is no independent sampling between the two large-prime coordinate systems.

## 4. Actual norm with arbitrary old weights and fixed other ports

Use the true matrix entries \(\sqrt{w_E w_F}\,c_{EF}\) times the large-prime tested phase, where arbitrary \(c_{EF}\) with \(|c_{EF}|\le1\) are fixed independently of the **averaged** large-prime indices. They can contain arbitrary old \(Q\) coefficients, a fixed additional large-prime phase, a fixed actual box/sign indicator, or any other coupled prior edge censor. Fourier expansion of the positive Schatten trace keeps exactly the conditions above, and each surviving tuple's absolute weight is bounded by the physical weight used there. No more than one true row is represented by a surviving residue state. The bounded full exceptional rows and columns may be included via the Schatten triangle inequality and their Hilbert–Schmidt bound \(O(\sqrt{s+t})\); on tiny weighted blocks use the trivial cut bound.

For \(s=t=m\), \(\|K\|_{\rm op}\le\|K\|_{S_6}\) and the two actual weighted unary gauge vectors have norm product at most \(m\). Thus the \(L^6\) harmonic mean of the supremum over both bounded unary gauges is \(O(K^{1/6}m^{5/3})\), even if the gauges are chosen *after* the test indices. A single averaged multiplicative port, or a single averaged additive polar port, uses the four-step price and gives \(O((DK)^{1/4}m^{7/4})\) in \(L^4\), including a fixed value of the other port. If only one harmonic index is averaged, one must not apply the six-step orthogonality in two coordinates.

Minkowski and \(\sum_B m_B^\alpha\le Z^{\alpha-1}(\sum_Bm_B)^{2-\alpha}\) give the global bounds, relative to \(Z\),
\[
 O\!\left(K^{1/6}(n^4/Z)^{1/3}\right)
 \quad\text{and}\quad
 O\!\left((DK)^{1/4}(n^4/Z)^{1/4}\right)
\]
respectively. At typical co-tagged \(p\), \(Z\) is within subpower factors of \(W/(pQ)\) on the full pre-censor stock by the actual collision ledger. A smaller prescribed true box or sign slice pays its real density \(\mathcal V\); no fake independent null is substituted. With full indices and \(\mathcal V\ge n^{-o(1)}Q^{-1/4+\epsilon}\), both yield a power saving relative to that positive denominator under the existing \(\beta+2b<\theta\). For a specified quadratic index, the quotient-kernel cost would be comparable to \(p\), and this proof gives no corresponding power cancellation. The result is an original harmonic upper on the same marked stock, not the original \(E_8\) proof.
