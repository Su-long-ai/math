# Fixed true diagonal anchors: exact powerclass exclusion and a nonadditive CRT prime cycle

This uses the actual anchors and exact values of the [single-pair CRT arrays](support-native-crt-single-pair-matrix.md) and [per-prime-pair positive source](support-native-transverse-excess-at-typical-prime-pairs.md), not an arbitrary residue matrix. A genuinely supplied short exact class menu can be paid. A prime cycle, even with all of its own roots genuinely private, does not itself make such a menu or a carry rectangle between different prime pairs.

Use the positive pure cube input. For opposite actual binary pairs \(A,D\), let \(a=T(A),d=T(D)\), \(K=a+d>0\), and \(\Delta=d-a\). For actual middle pairs \(B,C\) write
\[
 b=T(B),\quad T(C)=K-b,\qquad p\mid b-a,\quad q\mid b-d,
 \quad p\nmid b-d,\quad q\nmid b-a .
\]
All transitions used here are nonzero; the cross conditions in particular imply \(\Delta\ne0\). The signs of the two transitions need not be the same. The exact positive binary-score fibres are divisor-sized, uniformly at polynomial height. A fixed actual nonzero transition attaches to \(O(1)\) labels in its root-scale prime bank, not to all its divisors counted with multiplicity.

## 1. Exact product/ratio classes of the middle or transverse labels

For fixed true anchors, any one prescribed exact squareclass or cubeclass of
\[
 (b-a)(b-d),\quad (b-a)/(b-d),\quad b(K-b),\quad\text{or}\quad b/(K-b)
\]
allows at most \(M^\epsilon\) actual middle records, including their available prime labels. The assertion is independent of which graph of \((p,q)\)'s was found.

For the transverse forms use \(\gcd(b-a,b-d)\mid \Delta\); for the middle-score forms use \(\gcd(b,K-b)\mid K\). Outside primes dividing this fixed integer and the specified class, each nonzero valuation belongs to just one factor. Hence it must be divisible by \(m=2\) or \(3\), as appropriate; the sign for a squareclass is included. There are only \(M^{o(1)}\) possibilities for the two individual powerclasses. After fixing them one obtains a nonzero uniform binary quadratic or cubic norm equation, for example
\[
 \lambda u^m-\mu v^m=\Delta .
\]
The nonzero value, all coefficients and variables have polynomial height. This gives \(M^{o(1)}\) solutions by the bounded-degree ideal-divisor/unit count, or by factoring directly in split cases. A resulting \(b\) specifies both binary scores literally, giving only divisor-many actual physical pairs. None of this argument treats a residual class after dividing by the unknown labels \(pq\) as the same class.

The same decoder applies if one supplies the \(m\)-power class of \(F(b)\), where \(F\) is a fixed bounded-degree polynomial of polynomial height with **two distinct rational linear factors** each of multiplicity prime to \(m\). Outside the primes from the class, the coefficients and the nonzero resultants of distinct factors, those two linear values each have valuations divisible by \(m\). Once their individual classes are fixed, eliminating \(b\) between the two literal linear values gives a nonzero quadratic/cubic norm. Literal zeros of \(F\) give only boundedly many \(b\)'s and are counted separately. This covers, for instance, exact mixed products built from the four displayed linear factors, but not a hidden mod-\(p\) or mod-\(q\) substitute for that product.

It follows that a true fixed-anchor middle graph of power-superlinear size must use almost that many distinct classes for each of the four specified products or ratios (up to arbitrary subpower loss). Conversely a menu of \(L\) such exact classes specified **for each actual pair of anchors** pays at most \(L n^{4}M^\epsilon\) original marked tuples across all anchor choices. This is a branch payment, not proof that the actual graph concentrates on a short menu. Even on a single shore, an actual cubeclass \((b-a)\in\lambda\mathbb Q^{*3}\) forces \(p^3\mid b-a\) unless \(p\) belongs to the support of \(\lambda\); thus treating one marginal class as bounded without further data moves to a genuinely different higher-valuation branch.

## 2. One anchor orbit already pays the whole corresponding \(n^5\) stratum

A different useful menu specifies at most \(L\) rational cubeclasses of the **diagonal ratio \(d/a\)** for each known actual \(A\), without guessing the other anchor. Write \(d=\lambda u^3\) in one such class, with \(\lambda\) the positive cubefree representative of the actual score class of \(d\). Any nonempty class has a representative of polynomial height. If \(D=(x,w)\), then
\[
 (x/u)^3+(w/u)^3=\lambda .
\]
By the [uniform rational-point count on a fixed Fermat diagonal](support-concurrent-ordinary-sum-kummer.md#3-reverse-supplied-true-lines-constrain-moving-shared-ordinary-sums), there are \(M^\epsilon\) possible bounded-height rational pairs \((x/u,w/u)\). For each such pair, one actual root \(x\in A_{\rm source}\) fixes the scale and hence \(D\), since the ratio is nonzero on the positive tail. Thus there are at most \(LnM^\epsilon\) true \(D\)'s for each actual \(A\). Choose \(A\) in at most \(n^2\) ways and, given the two anchors, choose \(B\) freely in at most \(n^2\) ways and \(C\) by its fixed exact binary score at divisor cost. Including the bounded independent prime attachments therefore gives
\[
 \ll_\epsilon L n^5 M^\epsilon
\]
actual marked original tuples. The \(L\)-menu can vary with the already named actual \(A\), but may not depend on the hidden \(D\) or an unknown middle pair without a new budget. In particular the fixed-power scalar excess cannot come from rationally cubic-related opposite anchors.

This pays an **honest rational elliptic isogeny of the two diagonal Fermat anchor curves**, if one is independently obtained. Let \(E_a:X^3+W^3=aT^3\) and \(E_d:X^3+W^3=dT^3\), with the common rational infinity point as origin. If \(d/a\) is a rational cube, the curves are rationally isomorphic by scaling the two affine coordinates. Conversely over \(\overline{\mathbb Q}\) such a scaling by \(\beta\), \(\beta^3=d/a\), identifies them. Their characteristic-zero endomorphism rings are \(\mathbb Z[\zeta_3]\), since the visible cube-unit automorphism generates the maximal imaginary quadratic order; all these endomorphisms are defined over \(\mathbb Q(\zeta_3)\). If \(d/a\) is not a rational cube, its cube root does not belong to the quadratic field either (its minimal polynomial over \(\mathbb Q\) has degree three). A nonidentity automorphism of the cyclic cubic extension of \(\mathbb Q(\zeta_3)\) sends \(\beta\) to \(\zeta_3 \beta\), and so sends the chosen isomorphism to its composition with a nontrivial order-three automorphism. It fixes all endomorphisms of the source. Hence it cannot fix any nonzero homomorphism between the two curves (a nonzero elliptic homomorphism is surjective, so the nonidentity order-three automorphism cannot fix it). Thus the nonzero rational Hom case is exactly the cubic-related case.

A modular isomorphism does not imply this. For example at any inert prime \(p\equiv2\bmod3\) not dividing the scores, every unit \(d/a\) is a cube modulo \(p\), so these two twists are modularly isomorphic irrespective of their rational cubeclasses. An arbitrary high-genus correspondence dominating both anchors likewise need not give a nonzero homomorphism of their Jacobians. This cut uses true characteristic-zero nonzero Hom, not the existence of two separate modular projections.

## 3. A genuine finite prime cycle that is not an additive carry rectangle

Take the actual opposite root pairs
\[
 A=(385,558),\qquad D=(707,872),
\]
so \(a=230807737,\ d=1016448091,\ K=1247255828\). Use the true first-prime rows \(p=53,89\) and second-prime columns \(q=113,179\), all inert for pure cubing. The four actual middle choices, in row-major order, are
\[
\begin{array}{c|c|c|r}
p&q&B;C&b\\ \hline
53&113 &(404,817);(270,851)&611277777\\
53&179 &(837,854);(167,322)&1209212117\\
89&113 &(193,509);(335,1023)&139061286\\
89&179 &(622,653);(239,894)&519086925
\end{array}
\]
All twenty literal roots are distinct. On each leg (both edges at one fixed prime, with both anchors included), the twelve signed raw and signed-score residues are distinct up to sign modulo that very prime. Every native edge satisfies the exact sum \(b+T(C)=K\), the two stated transverse divisibilities, and both cross exclusions. Nevertheless
\[
 b_{11}-b_{12}-b_{21}+b_{22}=-217908701\ne0 .
\]
Thus cyclicity of the **prime label graph across different CRT arrays** does not make its real scores additive, even in a fully clean literal cycle. The four coupled product squareclasses and the four coupled product cubeclasses of the transverse shifts are also different. This is not a contradiction inside one fixed native array: each edge already is one genuine fixed-\((p,q)\) rectangle. Nor is it a growing superlinear counterexample or a claim that the four increments are all of the same sign. It refutes only an automatic cross-prime additive relation or automatic repetition of these literal classes on a prime cycle.

[Regression](../experiments/check_support_fixed_anchors_prime_cycle.js) recomputes every exact cube and native congruence, the prime-leg privacy checks, and the four different exact product classes. The proof above pays a **given** short class menu. It does not show that the larger actual fixed-anchor prime graph must have one.


## 4. A cross-prime curve bound without genus, good reduction, or a supplied height cap

Keep the first-root mask fixed at each first prime as in the native prime-pair supplier. In that mask distinct literal \(B\)-pairs of one native score row \(b\equiv a\bmod p\) form a matching: sharing one \(p\)-root residue determines the other score residue and hence the same pair. The same argument with subpower overhead applies if a subpower library of first masks is the version retained.

For these fixed actual diagonal anchors take any **supplied** geometrically integral curve \(X\) of bounded projective degree \(D_0\) in the four true middle endpoints. Project it to \((b,x)\), where \(b=T_{\mathbb Z}(B)\) is the true cubic score and \(x\) is one actual root slot of \(B\). If \(b\) is constant, the binary-score divisor bound already pays the whole curve. Otherwise the image closure is an irreducible plane curve of degree \(d_0\le3D_0\) (the projection uses forms of degree at most three). If there are at most \(d_0^2\) distinct actual \((b,x)\) values, each \(b\) and its complement have divisor-many true pairs and only boundedly many attached root-scale primes, so there is nothing to prove.

With more than \(d_0^2\) such actual points, the plane equation \(F(B_0,X_0)=0\) is recovered up to scalar by literal integer evaluation of the bounded-degree monomials and Bézout: any other relation of degree at most \(d_0\) would either be proportional or meet the image in at most \(d_0^2\) points. Taking integer minors gives a primitive integral equation of polynomial height, even if the original space carrier had no height bound. The nonconstant score means \(F(a,X_0)\) is not the zero polynomial over \(\mathbb Q\). There are only \(O_{D_0}(1)\) root-scale primes dividing all of its coefficients, because one fixed nonzero coefficient has polynomial height. At every other first prime \(p\), the true row condition \(b\equiv a\bmod p\) forces the actual raw prediction
\[
 F(a,x)\equiv0\bmod p;
\]
there are at most \(d_0\) candidate residues for the one root slot. Root injection and its same-row matching property pay them. At an exceptional prime this row has at most \(n\) actual pairs, still using its native matching; for each \(B\), the complementary score and second-prime attachments are divisor-bounded. Thus the entire supplied curve across **all** first and second prime choices costs \(O_{D_0}(n^{1+o(1)})\) at those fixed anchors.

This works directly for a supplied bounded-degree implicit relation in \((T_{\mathbb Z}(B),x)\) as well (factor it if necessary); it is not a good-reduction assumption or a claim about the equation of an unrelated score array. A menu of \(L\) such curves of bounded degree per fixed true diagonal-anchor pair costs \(L n^{5+o(1)}\) in the original marked sum. For a menu depending freely on the unknown prime or on the hidden \(B\) itself this conclusion does not follow.

## 5. Multiplicative rank before and after removing the marked prime powers

For a fixed actual anchor pair write \(R_b=(b-a)/(b-d)\). Suppose a collection of true marked records uses \(m\) different first/second bank primes altogether. Each prime used as a label appears with nonzero valuation in at least one \(R_b\), by the cross-divisibility exclusions. Each column of the valuation matrix of the \(R_b\)'s has only \(O(1)\) nonzero bank-prime entries, since the two literal shifts have polynomial height and all bank primes have size \(\asymp n\). Choose a basis of its column space. The union of their supports must cover all \(m\) used prime rows, so the rational multiplicative rank is \(\gg m\). This proof does not require that other nonincident bank divisors have been removed; the [stronger all-cross-divisor thinning](support-native-fixed-diagonal-anchor-prime-forest.md) instead makes the selected-prime submatrix diagonal on a forest. The same support bound works over \(\mathbb F_\ell\) for any fixed prime exponent \(\ell\) larger than the maximum possible individual bank-prime valuation, because a marked prime's own valuation remains nonzero there. With one literal pair per fixed CRT cell, each fixed \((p,q)\) gives only boundedly many records at fixed anchors. A subgraph of rank \(r\) of these ratios therefore has only \(O(r^2)\) edges up to its stated divisor multiplicity. The finite cycle in Section 3 has valuation columns exactly \((1,0,-1,0),(1,0,0,-1),(0,1,-1,0),(0,1,0,-1)\) at \((53,89,113,179)\); its alternating product is neutral at the four mark primes, without an additive carry relation.

There is nontrivial rank pressure even after removing the given prime powers. Put
\[
 b-a=p^e u,\qquad b-d=q^f v,\qquad p\nmid u,\ q\nmid v .
\]
If even **one** of the literal cofactors, say \(u\), is supported in a supplied prime set \(S\) of size \(o(\log M)\), there are only \(M^\epsilon\) possible \(u\)'s at the polynomial height of the problem. This requires no bounded exponent range inside \(S\): at a fixed small \(\eta>0\), bound the positive count by
\[
 M^{O(\eta)}\prod_{\ell\in S}(1-\ell^{-\eta})^{-1}
 \le M^{O(\eta)} \exp(O_\eta(|S|)),
\]
and include both signs. Given \(u\), its marked prime \(p\), and the bounded true exponent \(e\), the exact score \(b\) is recovered. The original fixed-anchor incidence then costs only \(n^{1+\epsilon}\), for any fixed final \(\epsilon>0\) by choosing small enough \(\eta\).

Likewise if the **exact** multiplicative rank of \(u/v\) or \(uv\) is \(r\), choose a basis from the actual numbers. Its total prime support is \(O(r\log M/\log\log M)\). Since \(\gcd(u,v)\mid\Delta\), outside the fixed primes of \(\Delta\) that support already contains every prime of either cofactor. Thus fixed or \(o(\log\log M)\) cofactor rank pays as above; this is not merely the automatic complexity of the marked primes. Quantitatively, ordering a support of size \(s\) by its primes improves the Euler exponent to \(O_\eta((1+s)^{1-\eta})\). A true fixed-anchor family with \(n^{1+\delta-o(1)}\) incidences therefore has \(s\gg(\log M)^{1/(1-\eta)}\), taking \(\eta>0\) suitably small depending on the excess and polynomial height. It follows that the rank \(r\) of either exact cofactor family must be \(\gg\log\log M\cdot(\log M)^{\eta/(1-\eta)}\) for such a fixed choice. This does not claim the analogous bound modulo squares/cubes for the cofactors; extra primes at divisible valuations would disappear in that quotient.


## 6. A genuine total ordinary-sum profile pays independently of the prime graph

For fixed actual \(K=a+d>0\) let \(\Sigma=x+w+y+z\) be the ordinary total on its true four middle roots, where \(b=x^3+w^3\) and \(c=y^3+z^3=K-b\). If a bounded-degree plane condition \(F(b,\Sigma)=0\) is supplied, this whole subset has at most \(nM^\epsilon\) actual middle rows, even before imposing any prime labels. In contrast to Section 4, the supplied plane relation need not predict **any individual raw root slot**.

Keep one true first root \(x\) of \(B\) fixed and write \(u=y+z>0\). Define
\[
 H_x(W)=K-x^3-W^3,\qquad G_x(W)=F(x^3+W^3,x+W).
\]
The true row satisfies \(u\mid H_x(w)\) by the two-cube factorization, and \(u\mid G_x(w)\) by reducing the true equation \(F(b,x+w+u)=0\) modulo \(u\). Use integral coefficients and discard any factor \(B_0-K\), since \(b<K\) on positive true rows. Then \(F(K,\Sigma_0)\) is not identically zero. If \(H_x,G_x\) share a root over the algebraic closure (including the case \(G_x\equiv0\)), some \(S=x+W\) has \(F(K,S)=0\) and \(x^3+(S-x)^3=K\). Each possible \(S\) is nonzero, since \(K\ne0\), and then this is a nonconstant quadratic in \(x\). Hence only \(O_{\deg F}(1)\) actual first roots \(x\) are exceptional in this step. Pay those by all \(n\) possible mates \(w\) and the usual exact complementary score bound.

For any other \(x\), the genuine \(u\) divides the fixed nonzero resultant of \(H_x,G_x\); this gives divisor-many true companion sums. For a known \(x,u\), the true \(w\) is a root of the bounded-degree polynomial
\[
 F(x^3+W^3,x+W+u).
\]
If this polynomial is nonzero there are only boundedly many mates \(w\). If it is identically zero, the supplied \(F\) contains the graph
\[
 B_0=x^3+(\Sigma_0-x-u)^3 .
\]
This graph is irreducible, and different \((x,u)\) give different graphs by comparing the quadratic coefficient and then the remaining constant. Thus there are only \(O_{\deg F}(1)\) exceptional pairs \((x,u)\) of this kind across the whole fixed \(K\), and each can be paid by all \(n\) possible \(w\). Finally, once actual \(w,u\) and the exact complementary score are fixed the companion pair is uniquely bounded up to ordering (or use the divisor-sized score bound). Summing gives the asserted \(nM^\epsilon\) budget.

Polynomial-height coefficients suffice by the resultant bound; if needed use actual \((b,\Sigma)\) evaluations and Bézout to recover the primitive equation of each irreducible supplied component, as in Section 4. A component with at most its degree-squared many true projections already costs only divisor-many actual rows. The same argument works for \(F(b,\alpha(x+w)+\beta(y+z))\) with nonzero fixed rational \(\alpha,\beta\) of polynomial height, after rescaling the integer coefficients and working with the fixed denominator cleared; the two branches of the proof compare \(\alpha(x+w)\) modulo \(u\), and the exceptional graphs compare \(\alpha x+\beta u\). A fixed ordinary total (or a rational or polynomial proposed profile of that total from \(b\)) is a special case.

There is therefore an \(L n^{5+o(1)}\) payment in the positive marked sum whenever each pair of genuine anchors has a supplied \(L\)-menu of these bounded-degree profiles. This is a true scalar-slot condition, not a condition on the geometry of a freely parameterized hidden CRT cell. The genuine root-theta's own alternating **B**-sum identity alone constrains only one shore; its private complementary roots do not automatically determine the total \(\Sigma\). No such profile supply is asserted.

[Exact trace checks](../experiments/check_support_fixed_anchor_ordinary_trace_profiles.js) verify specialization modulo the true complementary ordinary sum and the exceptional graph identities on the literal prime-cycle rows.
