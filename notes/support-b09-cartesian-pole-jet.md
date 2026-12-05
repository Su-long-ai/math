# Exact B09 Cartesian carriers: pole gauges and a divisor-thin fixed-head jet

**Scope.** This treats a possible dual Cartesian component of the literal principal transition graph, not a general rank-one mask. The [irreducible residue curve](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md) already excludes a full dominating two-reference surface on its clean chart. The remaining adjacent-curve problem is not answered merely by the old [geometrically generic separation](https://github.com/Su-long-ai/math/blob/f7deef935798ce17e86e1e16fafcbab684887ebf/notes/support-b09-adjacent-generic-projection-separation.md). Below are a new obstruction to entirely principal products of two transition curves, and an exact fixed-head integer receiver inside the special-boundary alternative.

Write \(f(x)=x^3+\kappa x,\ Q(x,y)=x^2+xy+y^2+\kappa\), with fixed integer \(\kappa\). An oriented transition consists of \(a=(x,y),b=(X,Y)\) with \(I-G=T\), \(G=f(x)-f(y),I=f(X)-f(Y)\). Put
\[
 j=x-y,\quad k=X-Y,\quad h=X-x,\quad l=Y-y,\quad \Delta=f(X)-f(x),
\]
\[
 A=j Q(X,Y)-k Q(x,y),\quad B=h Q(Y,y)-l Q(X,x),\quad
 \phi(a,b)=A\Delta/B.
\]
The live exact chart has \(jkGI A B\Delta\ne0\), \(T\ne0\). The projective expansions below work in characteristic zero or \(>3\), with the indicated geometric conditions and all constants interpreted in that field. The true integer claims use \(|x|,|y|,|X|,|Y|\ll M\) on the original one-sign score-injective tail; lower or upper exact binary lifts at nonzero score cost \(L=M^{o(1)}\) by factoring the gap, then solving its quadratic cofactor. No primality test changes the original roots.

## 1. The fixed-head exact jet receiver

Fix a nonzero rational \(c\), a nonzero exact integer \(T\), and a single supplied rational relation
\[
 \gamma_1\,\frac{Q(x,y)}j+\gamma_2\,\frac{Q(X,Y)}k
   +b_1x+d_1 y+b_2 X+d_2Y=L_0,\qquad \gamma_2\ne0.        \tag{1}
\]
Suppose simultaneously
\[
                         \phi(a,b)=cjk.                 \tag{2}
\]
All coefficients may be polynomial height in \(M\). At every fixed actual \(x\) outside \(O(1)\) exceptional values depending on the data, (1)–(2) allow only \(M^{o(1)}\) true integer triples \((y,X,Y)\). On any set of \(n\) actual roots the exceptional heads cost \(O(Ln)\) as well: choose \(y\) among the \(n\) possible roots, then use the exact nonzero score \(I=G+T\) to lift \((X,Y)\). Thus a supplied constant \(c\) and one jet relation allow \(O(Ln)\) true transitions at a fixed \(T\). The useful part is the \(M^{o(1)}\) generic fixed-head bound, which is not supplied by merely placing \((x,y)\) on a plane curve.

**Valuations with no imposed primitive condition.** Put \(\sigma=\Delta/(jk)\), \(K_1=Q(x,y)/j\), \(K_2=Q(X,Y)/k\). Equations (2) and \(I-G=T\) give
\[
 c\, B\, j^2 k^2=(I j^2-G k^2)\Delta,\qquad K_2-K_1=cB/\Delta.     \tag{3}
\]
Work off the fixed support at the given head \(x\) of \(6 T\), the numerator and denominator of \(c\), all denominators in (1), \(f'(x)\), and \(4\kappa^3+27 f(x)^2\); any identically zero last two expressions in \(x\) give only finitely many excluded heads. A prime \(q\) outside that support cannot divide both \(j,k\). If \(q\mid\Delta\), then \(f'(X)\) is a unit by the displayed cubic discriminant. Also \(B\) is a unit: if \(q\mid h\), its reduction is \(-l f'(x)\), and otherwise \(Q(X,x)=0\bmod q\) and \(B=h Q(Y,y)\bmod q\); the lower head-score difference \(f(Y)-f(y)=\Delta-T\) is a unit. Equation (3) then forces exactly one of \(j,k\) to be divisible by \(q\); the corresponding \(G\) or \(I\) has exactly the same valuation as that gap, and \(v_q(\Delta)=v_q(jk)\).

If \(q\nmid\Delta\), then \(q\mid j\) is impossible: the two terms of \(I j^2-G k^2\) have different valuations, with the second exactly \(v_q(j)\), while the left side of (3) is divisible by \(j^2\). The only outstanding possibility is \(q\mid k\), in which case (3) forces \(v_q(I)\ge2v_q(k)\) and hence \(q^{v_q(k)}\mid f'(X)\), using \(I=k[f'(X)-3Xk+k^2]\). Thus outside the fixed support the numerator of \(\sigma\) is a unit, and its denominator part \(D\) divides both \(k,f'(X)\).

**Capture the moving derivative exceptions by the actual jet.** For a prime in this last case let \(r=X=Y\bmod q\). Then \(f'(r)=0\), \(f(y)=f(x)+T\), \(K_1=-T/(x-y)^2\), and
\(B=(r-x)(r-y)(x-y)\pmod q\); the latter follows by factoring \(Q(r,z)=(z-r)(z+2r)\) at a critical \(r\). All divisions in the following reduction are units, and \(K_2\) is indeed \(q\)-integral by (3), not by naively evaluating a quotient with denominator \(k=0\). The specialization of (1) and (3) gives
\[
\begin{split}
 R_{x,r}(y)={}&(x-y)^2(f(r)-f(x))
     [b_1x+d_1y+(b_2+d_2)r-L_0]\\
 &-(\gamma_1+\gamma_2)T(f(r)-f(x))
   +\gamma_2 c(r-x)(r-y)(x-y)^3=0\pmod q.                 \tag{4}
\end{split}
\]
For each characteristic-zero critical \(r\) this polynomial does **not** vanish identically on \(f(y)-f(x)=T\). That cubic is geometrically irreducible: a projective affine line component would have \(y=\zeta x+\beta\), \(\zeta^3=1\), then \(\beta=0\) from the quadratic coefficient and \(T=0\) from the constant coefficient; a vertical or horizontal line is likewise impossible. To see nonvanishing, divide (4) by \((x-y)^2[f(r)-f(x)]\) and go to the two primitive branches \(y\sim\zeta x\) at infinity. The squared inverse gap tends to zero and the term with coefficient \(\gamma_2 c\) stays bounded. The leading linear terms would force \(b_1+d_1\zeta=0\) at both distinct primitive roots, so \(b_1=d_1=0\). At the parallel branch \(x-y\sim -T/(3x^2)\), the inverse squared-gap term then forces \(\gamma_1+\gamma_2=0\). But the remaining term with coefficient \(\gamma_2 c\ne0\) tends to zero at that parallel branch and has nonzero limit at each primitive branch. It is not a constant, a contradiction. The simple infinity branches follow directly from the three distinct roots of the normalized leading equation.

After clearing coefficient denominators one may use the double resultant
\[
 \operatorname{Res}_r\!\left(f'(r),\
    \operatorname{Res}_y(f(y)-f(x)-T,\ R_{x,r}(y))\right).
\]
It is a nonzero integer polynomial in \(x\) of bounded degree by the preceding check at every critical \(r\), even if \(f'\) has a double root. Every still-unaccounted prime divides its evaluated value. The actual exceptional integer heads where the value is zero were already allowed. At any other head all numerator and denominator primes of \(\sigma\) therefore belong to the support of one nonzero polynomial-height integer \(N_x\). The number of such rational \(\sigma\) of polynomial height is \(M^{o(1)}\). For completeness, for any fixed \(e>0\) the count of positive \(N_x\)-supported integers up to \(M^C\) is bounded by \(M^{Ce}\prod_{p\mid N_x}(1-p^{-e})^{-1}=M^{Ce+o(1)}\); use distinct primes \(p_i\ge i+1\) and \(\omega(N_x)=O(\log M)\), then let \(e\) be arbitrarily small. Include both signs and numerator/denominator. This proof does not assume a large-prime cutoff or omit higher valuations. Without (1), the moving critical divisor is real; the [regression](../experiments/support-b09-cartesian-pole-jet.js) includes thousands of examples of it.

**Constant algebraic completion when \(\sigma\) is read.** Fix \(x,T,c,\sigma\ne0\). We claim the cleared live system \(\Delta=\sigma jk,\ I-G=T,\ B=(\sigma/c)A\) has boundedly many geometric points over \(\mathbb C\). On a positive-dimensional component with \(X\) nonconstant, take a curve through its live chart on which \(X\) is nonconstant and a place where \(X\) poles. Normalize pole orders relative to that of \(X\). Since \(jk\sim X^3/\sigma\), the orders of \(j,k\) add to three. Neither can be at most one: the other one then has order at least two and makes exactly one of \(f(Y),f(y)\) dominate \(f(Y)-f(y)=\Delta-T\sim X^3\). Since both exceed one, \(Y\sim-k,\ y\sim-j\), so their orders are equal to \(3/2\) and \(j/k\) tends to a cube root of unity.

If the limiting cube root is primitive, \(l=Y-y\) has pole order \(3/2\), \(Q(Y,y)=(\Delta-T)/l\) has order \(3/2\), and \(B=hQ(Y,y)-lQ(X,x)\) has order \(7/2\). But \(A=jQ(X,Y)-kQ(x,y)\) has leading term \(jk(k-j)\), of order \(9/2\). This is incompatible with proportionality. If the limiting ratio is 1, then \(Q(Y,y)/(jk)\to3\), so \(l\to\sigma/3\) and \(k-j=h-l\sim h\). The exact formula \(A=jT/k+(j^2-k^2)G/(jk)\) now gives \(A\sim-2j^2h,\ B\sim3j^2h\), so proportionality would require \(2B+3A=0\) identically. In fact
\[
 2B+3A=-3lj^2+j(6xh+3h^2-3hl+3l^2)
          -(h-l)(3x^2+\kappa+2hl),
\]
whose highest term is \(3h^2j\) of order \(7/2\), with no possible cancellation. Finally, on any component with \(X\) fixed, \(jk=\Delta/\sigma\ne0\) makes \(k\) a fixed nonzero constant divided by \(j\); the exact tail score equation is a nonconstant Laurent polynomial in \(j\), with nonzero cubic term. It has finitely many solutions. This proves the bounded completion by Bézout, after excluding nonlive components. Neither a divisor fibre nor a geometric fibre was substituted for the other.

The last calculation also gives a same-original-source conditional substitute when no jet is known. On a hereditary maximizing set \(A\) with \(E_8(B)\le E_8(A)(|B|/n)^{5+\eta_0}\) for subsets \(B\), delete the finitely many exact derivative roots and let \(A_D=\{a\in A:D\mid f'(a)\}\), \(b_D=|A_D|\). Since \(\sum_D b_D\le Ln\), Fourier Hölder for two specified true slots shows that all \(D\) with \(b_D\le n^{1-\xi}\) cost at most
\[
 E_8(A)\sum_{D:b_D\le n^{1-\xi}}(b_D/n)^{(5+\eta_0)/4}
      \le L E_8(A)n^{-\xi(1+\eta_0)/4}.
\]
This is the usual nonnegative original tuple count before the absolute majorant, also for slots with the same sign. It holds simultaneously for any fixed number of actual slot pairs. The remaining \(D\)'s have at most \(Ln^\xi\) names, independent of any \(x,T,c\). Because \(D\mid k,f'(X)\) also gives \(D\mid f'(Y)\), the remaining true (2) tuples thus have \(Ln^\xi\) possibilities for \(\sigma\) at each head without (1). The inherited \(Ln^{1+\xi}\) per-\((T,c)\) consequence only applies on this actual trimmed corpus, and does not provide a global menu for \(c\).

## 2. Where the exact jet comes from in the B09 graph

Let \(\mathcal C,\mathcal D\) be two geometrically integral curves of live transitions at the same fixed increment \(T\). Write their generic transitions as \((a,b)\) and \((c_0,e_0)\). A full principal-product identity is
\[
 \phi(a,b)\phi(c_0,e_0)=\lambda\,\phi(a,c_0)\phi(b,e_0)
       \qquad\text{on }\mathcal C\times\mathcal D, \quad \lambda\ne0. \tag{5}
\]
It is not inferred from many arbitrary finite graph edges without verifying containment of the whole product.

Suppose \(\mathcal C\) has a place with common pole order \(m>0\) for all four coordinates, leading coefficients respectively \((A_1,B_1,A_2,B_2)\) in a chosen local parameter \(u\), with \(A_iB_i(A_i-B_i)(A_i^2+A_iB_i+B_i^2)\ne0\) for both \(i\). At a fixed generic opposite chord \((x,y)\), put \(j=x-y,\ K=Q(x,y)/j\). The exact two top terms of the switch denominator with moving target \((Z,W)\) are
\[
 ZW(W-Z)+(Z+W)(Zy-Wx);
\]
after the corresponding numerator expansion, the mixed phase divided by \(j\) and the pure moving scalar \(Q(Z,W)f(Z)/[ZW(W-Z)]\) is
\[
 1+u^m\left(
       -\frac{A_i-B_i}{A_i^2+A_iB_i+B_i^2}\,K
       +\frac{A_i+B_i}{A_i(B_i-A_i)}\,x
       -\frac{A_i+B_i}{B_i(B_i-A_i)}\,y
       \right)+O(u^{m+1}).                                \tag{6}
\]
The explicit moving scalar absorbs all intervening corrections in the actual moving coordinates, so no equality of their lower Laurent jets is assumed. Simultaneous antisymmetry on the two mixed terms makes the two signs cancel. Comparison of leading terms in (5) now gives (2) on \(\mathcal D\); every mixed factor has pole order \(2m\). Comparison of the first normalized coefficient, using the product of the exact two moving scalars, gives (1) with both \(\gamma_i\ne0\) and the displayed coefficients. Over \(\mathbb Q\) a prescribed \(c\) has bounded height as soon as there is one actual point to evaluate it on. The jet initially can have algebraic or complex coefficients: on the actual opposite stock choose at most seven rational feature vectors spanning the rational row space of \((K_1,K_2,x,y,X,Y,1)\). If that space has a complex annihilator with \(\gamma_2\ne0\), it has a basis vector in its rational annihilator with \(\gamma_2\ne0\). Construct the vector from bounded-size minors. All these physical features have polynomial height, so the resulting rational relation has polynomial height. Thus §1 requires no implicit-curve coefficient-height hypothesis or algebraic prime specialization.

In particular a full product (5) cannot have such a **common generic pole on both curves**. The first pole forces (2) on the other curve, where its own common generic pole would make the vertical pole order \(2m_{\mathcal D}\); but its two mixed phases there force vertical pole order \(4m_{\mathcal D}\). Even **one** common generic pole is impossible if the leading switched denominator of the vertical \(\phi(a,b)\) is nonzero: then its numerator has pole order at most \(6m\), denominator exactly \(3m\), while the product of mixed phases demands \(4m\). For example, at positive real leading coefficients with nonzero leading chord score and distinct leading heads in the transition, the vertical leading switch denominator is nonzero. In fact \(U=A_2^3-A_1^3=B_2^3-B_1^3\ne0\) by the exact score equality at leading order; its vanishing would require \((A_2-A_1)^2=(B_2-B_1)^2\). Positivity and the shared nonzero \(U\) make the differences equal and the strict increase of the positive cofactor for a fixed displacement then forces \(A_1=B_1\), contradiction.

An additional limited corollary assumes (5) also for the phase with **both physical chords simultaneously reversed** in each of its factors. This is not an identification of the two original short-C4 principal tests. Their identical pole expansions then impose two opposite vertical gap gauges. The ratio of the reversed and original vertical kernels is \((\Delta-T)/\Delta\) exactly: reversing both negates \(A,B\) and replaces the head difference by the tail difference. Thus on this double-orientation assumption a single common generic pole forces \(\Delta\) constant on the opposite curve for \(T\ne0\). When both exact head and tail differences so obtained are nonzero on the physical chart, each true chord difference lifts at divisor cost, giving \(L\) true transitions on that opposite curve. This argument is not used when \(T\equiv0\) in a native field.

## 3. What all other pole types allow

On either geometrically nonconstant-score carrier, choose a place where \(G=d(a)\) poles. Then the score of its other chord also poles and at least one coordinate of each chord goes to infinity. For each mixed factor opposite a fixed generic chord \((x,y)\), write \(g=x-y,Q=Q(x,y)\). Up to a nonzero moving scalar, its first coefficient is one of the following target unary functions (parameters are determined by the moving place):
- \(g\) when both moving coordinates pole at different orders or their common-order leading ratio is not parallel or primitive;
- \(g/(\beta-y)\) if the moving tail is finite with limit \(\beta\);
- \(gQ(\alpha,x)\) if the moving head is finite with limit \(\alpha\);
- \(Q\), \(g\), or a nontrivial linear combination of \(Q,g\) on the primitive common-order branch, comparing pole orders of the moving cofactor and moving gap;
- \(g/(h_0+2g)\) in the parallel branch when the moving gap has finite nonzero limit \(h_0\); \(1\) if that gap tends to zero; \(g\) if it poles at order below the moving head.

Indeed the full degree-three moving denominator begins with \(ZW(W-Z)\), its degree-two term is the one in (6), the determinant is \(gQ(Z,W)-(Z-W)Q\), and the score head factor is either a pure leading moving pole or \(f(\alpha)-f(x)\). In the bounded-head case the denominator has leading \((\alpha-x)W^2\), hence \(Q(\alpha,x)\) after taking the head-score quotient. In the bounded-tail case its leading factor is \(-(\beta-y)Z^2\). In the parallel branch the cofactor behaves as \(3Z^2\), while the denominator's leading factor with bounded gap is \(-(h_0+2g)Z^2\). These comparisons require the displayed opposite leading numerator and denominator factors to be nonzero generically on the tested opposite curve. If one vanishes identically, that leg lies in the indicated explicit bounded-degree raw plane locus; no generic formula is asserted there, and the locus individually has \(O(Ln)\) true transitions by raw grid slicing and exact complementary score lift. In particular any product carrier off those loci imposes a vertical gauge made of two functions of the listed types. The constants, types and curves can depend on the references. An exact score-constant curve itself has at most divisor-many actual transitions.

The conditional §1 receiver for the gap-gauge/first-jet type is sharper at a fixed true head than the raw curve slice, but gives no bound on the number of changing curve components, no reason that all modular compatible components lift to exact products, and no global price for the moving exact gauges. Repeated adjacent middle curves whose relevant poles lie in the special types and the masked original signed-to-positive passage remain open. The arbitrary scalar eighth is not proved.

The [exact BigInt regression](../experiments/support-b09-cartesian-pole-jet.js) checks the full expression for \(2B+3A\), the fixed-head curvature equality, the moving derivative exception and the specialized jet congruence on actual integer roots for four cubics. It independently extracts the first Laurent coefficients by finite differences of the literal numerator and denominator. It neither manufactures an asymptotic product component nor verifies only a simplified kernel.
