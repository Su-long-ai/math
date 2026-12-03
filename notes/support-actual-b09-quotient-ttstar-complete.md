# A complete saving on the original B09 quotient, including moving additive denominators

**Result.** For the genuine B09 one-port quotient \(\theta(c,d)\) of original ordered raw pairs, the complete prime-field matrix of any nontrivial \((\text{additive voltage},\text{Mellin phase})\) character has operator norm
\[
 \|K\|_{\rm op}\ll p^{7/4}.
\]
Here the real denominator is kept throughout. One may use either the chord voltage or the literal graph voltage, or both, and even choose a different nontrivial frequency vector in each row. This is a fixed power saving relative to the complete trivial norm \(p^2\); on a genuine \(p\asymp n\) thick weighted Cartesian cell it saves \(p^{-1/4+o(1)}\) after the unchanged atom normalization. It is not the square-root \(O(p)\) norm proved previously for the two **separate** numerator and denominator tests. It does not transfer the old signed scalar lower to this quotient, prove a signed estimate for arbitrary pair-dependent masks, or give a gain on the sparser \(p\asymp n^2\) prime normalization.

## 1. Exact surviving polynomial of the real numerator

Use \(f(z)=z^3+\kappa z\), \(p>3\), \(R(u,v)=u^2+uv+v^2+\kappa\). Let the true source be \(s=(x,y)\), the true target \(t=(a,b)\), and set
\[
 j=x-y,\quad r=a-b,\quad G=f(x)-f(y),\quad D=f(a)-f(b),\quad c=G/j^2 .
\]
We keep the actual denominator of [the one-port formulas](support-actual-b09-port-numerator-and-additive-denominator.md):
\[
 B_s(a,b)=(a-x)R(b,y)-(b-y)R(a,x).
\]
The real first quotient is \(j(f(a)-f(x))N_c/(G B_s)\) where
\[
 N_c(a,b)=R(a,b)-cr=b^2+(a+c)b+a^2+\kappa-ca .
\tag{1}
\]
The other true gauge uses \(f(b)-f(y)\) instead, up to the known vertex gauges. In the two additive gauges we allow the true chord voltage \(r(G-D)/(j-r)\) and the graph voltage \((a-x)(G-D)/(j-r)\). Source rows have \(jG\ne0\). Matrix entries where the specified live formulas are undefined or \(\theta=0\) are set to zero. Standard live finite-polynomial deletes (distinct roots, both crossed gaps nonzero, phase denominators) can be included in this definition.

Fix one \(c\) with \(c^2\ne\kappa\). As a monic polynomial in \(b\) over \(\overline{\mathbf F}_p(a)\), \(N_c\) is irreducible: its discriminant is
\[
 -3a^2+6ca+c^2-4\kappa ,
\]
whose discriminant in \(a\) is \(48(c^2-\kappa)\ne0\). Hence its two \(a\)-zeros are simple, and that rational function is not a square. For \(c'\ne c\), the analogous monic numerator polynomials cannot share a factor. Nor can \(N_c\) be a factor of any source denominator \(B_{s'}\): both are quadratic in \(b\), but the \(b\)-coefficient of \(B_{s'}\) after division by its leading coefficient \(a-x'\) is
\[
 y'-\frac{R(a,x')}{a-x'}
 =y'-a-2x'-\frac{3x'^2+\kappa}{a-x'} ,
\]
with leading \(-a\), whereas (1) has leading \(+a\). This uses characteristic other than two, not a generic separation of source roots. A factor of the vertical \(f(b)-f(y')\) cannot equal \(N_c\) over that rational function field: over \(\overline{\mathbf F}_p\) all its roots in \(b\) are constant. The vertical factor \(f(a)-f(x')\) can only remove finitely many \(a\)'s.

Consequently, for every two sources with distinct \(c,c'\) and \(c^2,c'^2\ne\kappa\), outside an absolute number of \(a\)'s the two roots of \(N_c(a,b)\) are simple and unshared with the other row's numerator, either denominator, or either vertical polynomial in \(b\). This specialization statement follows from the just-proved nonzero discriminants and resultants in \(a\), all of fixed degrees. Zeros on the denominator or raw masks do not make the underlying one-variable character a perfect power; omitting finitely many \(b\)'s from a complete sum is allowable.

## 2. Complete TT* with physically defined joint characters

Rows may choose a nontrivial frequency vector \((\rho_s,\xi_s,\eta_s)\), where \(\rho_s\) is a possibly principal multiplicative character, \(\xi_s,\eta_s\in\mathbf F_p\), not all trivial. The entry on the live chart is
\[
 K(s,t)=\rho_s(\theta(s,t))\, e_p\!\left(
      \xi_s\frac{r(G-D)}{j-r}+\eta_s\frac{(a-x)(G-D)}{j-r}\right).
\tag{2}
\]
We keep the genuine oriented \(\theta\) in (2), rather than separately averaging its factors. Fix a row pair \(s,s'\) and sum its TT* product over target \((a,b)\). If \(j=j'\) or \(c=c'\) we use only the trivial bound \(p^2\) for that row pair. For every other pair with \(c^2,c'^2\ne\kappa\), fix a typical \(a\) as in §1.

If at least one of the two row Mellin characters is nonprincipal, choose that row's \(N_c\). In the TT* ratio it provides a simple unshared divisor with nonzero multiplicative character exponent. This remains true for different row characters: express them as powers of a fixed primitive character, and the multiplicity at that root is the nonzero exponent of the chosen row modulo \(p-1\). There is no need to assume any relation between the two additive frequencies. If both Mellin characters are principal, each row's additive vector is nonzero. For the chosen row the endpoint \(r=j\), i.e. \(b=a-j\), is a simple pole except at boundedly many \(a\)'s, because its residue numerator is the product
\[
 [\xi_s j+\eta_s(a-x)]\,[G-(f(a)-f(a-j))],
 \qquad f(a)-f(a-j)-G=3j(a-x)(a+y),
\tag{3}
\]
which is not identically zero. The other source has a different \(j'\), so it cannot cancel this pole at fixed \(a\). These calculations also explain why the two additive regimes, chord and literal graph voltage, are genuinely both covered, even though their physical values are different.

Apply the classical one-variable mixed rational-function bound in \(b\), uniformly \(O(\sqrt p)\). The [primary Cochrane–Pinner paper](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf), §§1–2, eq. (1.4) and Theorems 1.1–1.2, treats pure and mixed sums. Its additive pole orders here are bounded (simple finite poles and bounded polynomial part), and its multiplicative conductor counts distinct zeros and poles, not the numeric character exponents. More explicitly, if written with a primitive character and powers \(g_j^{k_j}\), remove constant factors and extract any common perfect powers before applying their formulation; the chosen unshared divisor with exponent not divisible by \(p-1\) ensures the resulting character is still nonprincipal. If the additive expression is constant, use the pure multiplicative version. If the Mellin part is principal, (3) gives a prime-to-\(p\) simple pole and the pure additive version. The number of points excluded by the fixed-degree live rational factors is bounded on each \(b\)-slice unless the whole slice is empty. These hypotheses apply equally to the second true numerator gauge.

Thus the generic complete \((a,b)\)-correlation is \(O(p^{3/2})\), adding \(O(p)\) for the bounded exceptional \(a\)'s. For one genuine source row there are \(O(p)\) exceptional comparison rows: fixed \(j\) gives at most \(p\), fixed \(c\) gives at most \(2p\) because \(R(x',y')=c(x'-y')\) is monic quadratic in \(y'\) at fixed \(x'\). Schur on \(KK^\ast\) yields
\[
 \|KK^\ast\|\ll p^2p^{3/2}+p\,p^2\ll p^{7/2}.
\tag{4}
\]
The discarded rows \(c^2=\kappa\) are only \(O(p)\) in the entire raw plane, again by the quadratic equation in \(y'\) for each of the at most two cofactors. Their complete Hilbert–Schmidt norm is \(O(p^{3/2})\), harmless even without a row deletion on the true model. This proves the stated operator norm. For a retained set of \(R\) good residue rows the more precise squared bound from (4) is \(O(Rp^{3/2}+p^2 L)\), with \(L\) the largest number of retained rows having one fixed gap or cofactor (up to a constant for their union).

## 3. Old atom weights, not a new lower

Compressing a column set independent of the row never increases the norm. The original thick old Cartesian lift with exact nonzero complementary score and raw-score injectivity lets the actual oriented source and target raw pair lift with the same bounded or subpower multiplicity as in the numerator/denominator note. With the existing positive atom caps \(B_S,B_T\) on those two genuine raw pair inventories, the weighted complete bound is
\[
 \|D_S^{1/2} K D_T^{1/2}\|\ll p^{7/4}\sqrt{B_SB_T}.
\]
Equivalently the signed correlation tested with vectors of squared norms \(W_S,W_T\) is bounded by this expression times \(\sqrt{W_SW_T}\). This is a power gain over mass product on a genuinely thick \(p\asymp n\) Cartesian pair inventory with \(W_S/B_S,W_T/B_T\ge p^{2-o(1)}\). It is not a claim of gain on sparse original primes, arbitrary edge-dependent deletions after the phase has been seen, or a power-sized copy map from two independently polarized leaves. The key point is that the **literal quotient** receives a new bound directly, rather than a false product of its two separate operator bounds.

The [regression](../experiments/check_support_actual_b09_quotient_ttstar.js) checks 617,642 actual directed pole identities, 179,846 coprime simple-numerator specialization slices over 8,025 genuine row comparisons, and their complete mixed numerical TT* correlations across six primes and three pure/nonpure coefficients. Its largest observed exceptional-\(a\) menu in a tested comparison was 13. The square-root exponential sum estimate itself rests on the proved rational-function nondegeneracy and the cited Weil bound.
