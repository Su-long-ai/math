# Two true closing leaves can be paid on bounded graph-phase profile rosters

**Conditional on two actual leaf banks admitting short one-dimensional profile rosters, not on a change of character or original weights.** A literal old \(p\)-prime common-spectrum CP47 collision with fixed graph boundaries can pay two leaves instead of one on these rosters. A bounded exceptional set of relative shifts is paid by solving a different actual leaf, not by discarding these shifts. The arbitrary high native carrier is not shown to admit the hypothesis.

## 1. The exact rooted profiles that suffice

Work at the same true \(p\mid t\) with live full original two-leg
\[
 \Phi(r,s)=(H(r,s),Q(r,s))\in \mathcal A_p:=\mathbf F_p^+\times\mathbf F_p^\times .
\]
The group law is addition in the first coordinate and multiplication in the second. These are precisely the [full CP47 phases and fixed-boundary fibres](support-full-graph-hq-fixed-physical-boundary-fibre.md). Each leaf here has a fixed original centre record \(r\) and a prescribed graph boundary that is an actual **target root** in one fixed slot. Assign each physical member of its bank to at most one deterministic class of a declared roster, with a class phase image contained in one geometrically irreducible algebraic curve in the torus-augmented plane. Classes and curves need not be related across different centres or boundaries.

Assume each image curve has degree at most \(d\), and neither coordinate is constant on it. Its actual image need not be dense in the field points. Over the algebraic closure horizontal and vertical have their ordinary coordinate meanings. Put \(J=14d\) if starting instead with explicit live polynomial profiles of degree at most \(d\); their image degree is at most \(J\). Indeed the literal \(H,Q\) rational expressions from the boundary note have degree pairs at most \((5,2)\), \((10,9)\) in target coordinates; a generic plane line pulls back to degree at most \(14d\).

For clarity, a **genuine** starting profile of the latter kind is a polynomial quartet over \(\mathbf Q[z]\), with one real target slot constant, exact same nonzero level \(t\), and the fixed source, live flags, and physical orientation unchanged. Here \(H\) cannot be identically constant over \(\mathbf Q\). For \(H\ne0\) constant, the varying endpoint in the fixed slot's chord has degree \(l>0\), so its target score and \(\delta\) have degree \(3l\). The companion chord score differs by a constant; over the reals its largest coordinate degree is at most \(3l/2\), by \(f(A)-f(B)=(A-B)(A^2+AB+B^2+\kappa)\). Then the two linear pencil denominators have summed degrees at most \(l+3l/2<3l\), contradicting \(\delta\) times the integer-polynomial pencil determinant equalling \(H\) times their product. If \(H=0\), the two displacement vectors are parallel. Because one slot of the first is a nonzero constant, the other displacement vector is this first one times a polynomial. Comparing exact score degrees forces this polynomial constant, and comparing leading real scores forces it equal to \(1\). The variable target endpoint then differs from its counterpart by the corresponding fixed source displacement, and equality of scores up to a constant forces that displacement zero, violating source privacy. The full fixed-root theorem excludes simultaneous constant \(H,Q\); nonconstancy of \(Q\) alone is in addition a stated roster condition and can be checked directly on a supplied profile. For explicitly checked rational profiles, the reduction preserves nonconstancy at any prime not dividing the respective nonzero coefficient tests or the live denominators. Such a check must be made at the **actual** native prime, not inferred from unrelated good primes.

## 2. The two-leaf relative phase intersection

Given fixed curves \(\Gamma_1,\Gamma_2\) of degree at most \(J\) with both coordinates nonconstant, and any \(v\in\mathcal A_p\), solve
\[
 \Phi_1(s_1)\Phi_2(s_2)^{-1}=v .
\]
The same argument applies to prescribed signs by inverting one of the curves; group inversion is \((H,Q)\mapsto(-H,1/Q)\) and increases the plane degree by at most a fixed factor. Unless \(\Gamma_1=v\Gamma_2\), affine Bézout bounds their intersection by \(O(J^2)\), and the true fixed-boundary fibre cap bounds the number of physical pairs for any such \(v\) by \(O(J^2)\).

For one fixed pair of curves the exceptional \(v\)'s are either absent or a coset of the translation stabilizer of one curve. In characteristic \(p>2J\) this group has size \(O(J)\). In fact, if \((h,q)\) stabilizes a curve and \(h\ne0\), raising it to \(\operatorname{ord}(q)\mid p-1\) gives a nonzero pure additive translation. It produces \(p\) points at the same generic \(Q\), exceeding the degree because \(Q\) is nonconstant. Thus \(h=0\) for every stabilizer element. At a generic \(H\), the orbit of any nonzero \(Q\) under all stabilizer scalars lies in a finite fibre of size at most the curve degree. This bounds the stabilizer itself. The argument is over the algebraic closure but the tested shifts and the stabilizer group are in the native finite group, as required.

## 3. Same common Haar, and how to pay its exceptional shifts

After fixing all centres, boundaries and role signs in a common-spectrum eight-leaf expansion, denote by \(L_i\) the old total absolute weight of leaf bank \(i\), and by \(\beta_i\) its old maximum single physical leaf weight. Additional fixed cross-code and endpoint-exclusion masks can only lower an absolute surviving count. The physical Fourier expansion imposes the single group equation \(\prod_{i=1}^{8}\Phi_i(s_i)^{\epsilon_i}=1\). Assume only banks 7 and 8 have the above rosters, of sizes \(K_7,K_8\). Fix their curve indices and the first six leaves. For a nonexceptional closing shift, the last two leaves jointly cost \(O_J(\beta_7\beta_8)\). For an exceptional shift, first fix one of the \(O_J(1)\) possible shifts and the first five leaves. The phase of leaf 6 is now fixed. Its true centre and boundary have already been declared, so the fixed-boundary theorem pays that leaf at \(O(\beta_6)\), without any profile assumption on bank 6. Of leaves 7 and 8, fixing either one fixes the other's phase, so the pair costs \(O(\min(L_7\beta_8,\beta_7L_8))\). Consequently the entire surviving weighted sum is bounded by
\[
 O_J(K_7K_8)\left[
    \beta_7\beta_8\prod_{i\le6}L_i+
    \beta_6\min(L_7\beta_8,\beta_7L_8)\prod_{i\le5}L_i
 \right].
\]
This includes the coincident-curve and identity-shift cases. Both terms pay **two** actual leaf loads in balanced heavy banks. There is no additional Fourier coordinate, no independence assumption on the shared \((\xi,\chi)\), and no modification of any old reciprocal row or pad. In a true common-boundary factorization one fixes its actual centres and boundary variables first, regards the exterior leaf slots as independent physical variables subject to the original masks, and applies this bound to those exact phase factors. It applies to the full-atom literal CP47 variant described in the boundary note, not to a relabelling of the single-crossed-port CP20 spectrum. The remaining original problem is to derive suitable rosters in the *same* high carrier and sum centre/boundary weights, or to find such a two-leaf count without roster hypotheses.

## 4. Large finite genuine fixed-boundary decks

For positive integers \(a,c,u\) let the signed four-root record be
\[
 (a,\ 6cu^3+c;\ 6cu^3-c,\ 6cu^2).
\]
Its exact pure cubic carry is \(a^3+2c^3\) by direct expansion. With
\[
 (a,c)=(121,539),\quad (463,476),\quad (649,275)
\]
all three families have the same nonzero exact carry \(314953199\), divisible by the actual good prime \(5503\). Choose the true source from the first family and two fixed-boundary target banks from the other two. Deterministic greedy sampling of \(1\le u<5503\), with physical source/target live flags and global signed raw/score residue injection except for each intentionally repeated boundary, yields 105 and 121 true live leaves. Each of the two within-bank non-diagonal relative \((H,Q)\) histograms has maximum multiplicity one, and the cross-bank histogram of \(12705\) ordered relative pairs has maximum multiplicity two. See the [BigInt exact-carry and native-phase check](../experiments/check_support_shared_graph_phase_polynomial_decks.js). This is an illustrative finite genuine corpus, not a supply theorem for arbitrary \(A\) or an assertion about an asymptotically growing sequence of primes. The scalar eighth remains **OPEN**.
