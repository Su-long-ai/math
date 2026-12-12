# Two disjoint corners price source-only rows at all good primes

**Proved conditional receiver.** The [native single-return corner bound](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-native-single-return-corner-codegree.md) can use every good native prime (split and inert) and allows arbitrary source-selected lower terms. It does not supply a row or a short menu. The point is that a common curve must visit two corners with **different left and different right infinity points**; looking for a special rational corner expansion or a nonrational corner is unnecessary.

Work in the actual marked cell at an ordinary prime \(p>3\): true integer level \(z\), common reduced binary scores \(t,s\), and smooth binary cubics
\[
 E_t:\ g(u)+g(v)=t,\qquad E_s:\ g(u)+g(v)=s,\qquad g(x)=x^3+b x.
\]
The integer owners reduce to \(E_t\times E_s\); score branches, literal lifts, and the genuine matched cells are unchanged. Assume throughout the usual nonzero reduced binary scores. Fix an integer \(k\ge1\), \(3\nmid k\). For source \(P\) consider any row
\[
 Q_P(Y)=\sum_{i=1}^4 w_i(P_i)Y_i^k+L_P(Y),\qquad \deg L_P<k.
\]
Here \(w_i(x)=a_i x+c_i\) with \(a_i\ne0\bmod p\) and the four affine maps fixed for the prime, and \(L_P\) is arbitrary after the true source is known, not after any target is seen. The original quadratic uses \(w_i=P_i\), and its genuine Vieta affine terms are among the allowed choices. Require for both dyads
\[
         w_1^3+(-1)^k w_2^3\ne0,\qquad
         w_3^3+(-1)^k w_4^3\ne0.                              \tag{1}
\]
Also require the genuine source to avoid
\[
            (P_1P_4)^3=(P_2P_3)^3
               \quad\hbox{or}\quad
            (P_1P_3)^3=(P_2P_4)^3 .                          \tag{2}
\]
For \(w_i=P_i\), all are fixed polynomial unary tests on the actual source, so the [single native match supplier](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-generic-native-single-match-transverse-secants.md) accommodates them across the original bank. For affine weights changing with the prime, the receiver holds on any roster already satisfying (1)–(2); no extra supplier for these varying tests is asserted.

## 1. Each common irreducible curve supplies a matching of size two

Compactify to \(\overline E_t\times\overline E_s\) and work over the algebraic closure. Each binary infinity factor has precisely the three simple points with ratios \(\rho^3=-1\), or \(\sigma^3=-1\); the plane infinity line is transverse at them, as seen from the three distinct roots of the leading binary form. Each ordinary pole coordinate of that factor therefore has a simple pole, and the top row coefficient at that infinity point is \(w_1+\rho^k w_2\) or \(w_3+\sigma^k w_4\). These are all nonzero by (1).

Suppose two sources' rows have a shared positive-dimensional affine component, and choose a common irreducible affine curve in it. If one projection of its projective closure were constant, that value would be affine (the original curve had affine points); the opposite projection would be the entire other projective cubic. The row cannot vanish along that full slice, since its pure-side top degree gives an uncancelled pole at any of its infinity points. Thus both projections are nonconstant and are onto the respective projective cubics.

In particular this curve meets every one of the three infinity values of each factor. No such point can have the other factor affine, because its single top pole cannot be cancelled. Thus the corners lying on the curve cover **all three vertices on both sides** of the \(3\)-by-\(3\) bipartite corner graph. Such a graph has a disjoint matching of size two: if an edge and an edge from another left vertex use the same right vertex, take an edge at any other right vertex; it is disjoint from at least one of those two edges.

To compare the tags at an encountered corner, take a branch of the common curve, using the discrete valuation on its normalization. If the two polar coordinates have different orders, the larger one gives an uncancelled top pole: a monomial of total degree \(<k\) is strictly lower than \(k\) times the larger order. Therefore their orders agree. Comparing leading coefficients on this **same branch** of both rows forces the same tag
\[
                 \mathcal R_{\rho,\sigma}
                    =\frac{w_1+\rho^k w_2}{w_3+\sigma^k w_4}.
\]
Neither transverse intersections of the two row hypersurfaces nor a calculation at the rational corner is needed. The argument treats Galois-conjugate infinity points over the algebraic closure, so is valid at split and inert primes alike.

## 2. Two tags cost only \(O_k(1)\) source residues

Choose any disjoint corner pair \((\rho,\sigma),(\rho',\sigma')\) of the shared curve. Both \(\rho^k\ne(\rho')^k\) and \(\sigma^k\ne(\sigma')^k\) since \(3\nmid k\). The two equations of fixed tags for a prospective source imply an invertible **linear** map from its right weighted dyad to its left weighted dyad: the two matrices of rows \((1,\rho^k),(1,(\rho')^k)\) and \((1,\sigma^k),(1,(\sigma')^k)\) are invertible and both tags nonzero. On the actual residue raws this becomes an invertible **affine** map \(T\) from the right binary plane to the left binary plane.

The prospective right dyad lies on \(E_s\) and the affine pullback \(T^{-1}E_t\). By Bézout and smooth irreducibility there are at most nine such points unless the curves agree. In the latter case,
\[
      g(T_1(u,v))+g(T_2(u,v))-t=\kappa\,(g(u)+g(v)-s)
\]
for a nonzero scalar. Write \(T_i=L_i+\tau_i\); the \(L_i\) are independent linear forms. Comparing the quadratic terms forces both \(\tau_i=0\), since \(3\tau_1 L_1^2+3\tau_2 L_2^2=0\) as polynomials and \(p>3\). The leading binary form then gives a projective transformation permuting the three Fermat infinity directions. Its six possibilities are exactly the diagonal or antidiagonal maps whose nonzero coordinate ratio is a cube root of unity: these visibly give all six permutations, and three projective points determine the map. The original source itself also obeys this \(T\) relation, because the tags came from it. The monomial relation puts it in (2), a contradiction. There are at most \(\binom92\) choices of the corner pair. Consequently each retained source has only \(O(1)\) residue partners with any positive-dimensional common row component, independently of their adaptive lower terms.

A single row is nonzero on the affine surface by evaluating its pole along a generic fixed opposite-side point. Two nonexceptional source rows have \(O_k(1)\) common residue targets by affine Bézout on the two cubics and the two degree-\(k\) rows.

## 3. Original integer multiplicities

For the same real cell count \(r_{z,t}\) and raw residue cap \(B\), each residue vertex has \(O(LB^2)\) genuine lifts: fix first two actual raw roots in their residue classes and then resolve the exact opposing binary score by the binary divisor bound, with no independent four-slot lift assumption. This applies to the target codegree and to lifting exceptional source partners. Thus target-degree Cauchy--Schwarz gives exactly the original bound for one row per owner,
\[
          W_{\rm rows}\ll_k n^4+L B n^2\sqrt{W_p}.
\]
For \(J\) rows use a best-hit row for each particular source before multiplying by \(J\). As previously, this prices subpower menus throughout the genuine native window wherever that roster has \(W_p\gg T/p\); the all-primes proof does not turn arbitrary parameter choices after target observation into early tests. The same argument works for other fixed homogeneous binary top forms if at each side the coefficient evaluation pairs at any two of its three infinity points are independent and the top polar tags on the roster are nonzero.

## 4. Nonlinear coordinate weights via normalization

One may further let \(w_i(x)=a_i(x-c_i)^{m_i}+b_i\) with fixed positive \(m_i\) prime to \(3\) and to \(p\), and \(a_i\ne0\); the exponents on a dyad need not agree. Retain the pole gates (1), the gates (2), and the extra single-source requirement that its weighted point in each dyad has a **unique geometric raw preimage on the binary curve**. This extension costs constants depending on the fixed exponents.

For each dyad, the polynomial map
\(\psi:(u,v)\mapsto(w_1(u),w_2(v))\) is finite onto its affine image: the two raw coordinates satisfy monic equations over the image coordinate ring. It is generically birational. Otherwise its generic geometric fibre has more than one point (the function field extension is separable because \(p\nmid m_i\)). Another preimage differs by one of finitely many diagonal affine changes \(x_i\mapsto c_i+\zeta_i(x_i-c_i)\) with \(\zeta_i^{m_i}=1\). A nonidentity such change must preserve the binary cubic, since otherwise its intersection with the original cubic is finite. Comparing quadratic terms removes its translations; comparing the constant terms at nonzero \(t\) and the cubic leading terms gives \(\zeta_1^3=\zeta_2^3=1\). Coprimality of each \(m_i\) with \(3\) forbids this. The nonsingular raw cubic is therefore the normalization of its affine image. The map extends between the projective closures, and the preimage of their affine complement is exactly the three infinity points on the raw cubic: at an infinity point each unshifted raw coordinate has a simple pole and each corresponding weight a pole of its positive order.

The two tags now give an invertible linear map of the two **weighted** planes. If the image curves are unequal after applying it, they have only \(O_{\boldsymbol m}(1)\) intersection points by degree bounds and Bézout, with bounded raw preimage counts. If the image curves agree, this isomorphism lifts to the normalizations, and preserves the set of the three points at infinity in each. Their reduced divisor \(D_\infty\) is the complete hyperplane linear system of the raw smooth plane cubic: its degree is three and \(h^0(D_\infty)=3\) by genus one Riemann–Roch, so the plane embedding uses the complete system. Hence the lifted isomorphism is induced by a projective linear map of the original raw planes preserving the line at infinity, i.e. it is affine in the raw coordinates. The cubic comparison from §2 makes it monomial. Since the original source's weighted points have unique raw preimages, this map again sends its right raw dyad to its left raw dyad, violating (2).

For fixed rational weights, the added geometric-preimage gate is genuinely a finite fixed family of source polynomials: for each nonidentity pair of roots of unity, exclude equality of the two binary scores before and after the indicated diagonal affine change. None of these polynomials is identically zero by the same cubic and quadratic coefficient comparison. Products over the cyclotomic conjugates clear the fixed coefficient field; exclude its finitely many bad reduction primes. Alternatively use the receiver only on a roster with the explicit gate.

**Provenance:** improvement to secant-algebra’s genuine source-only receiver. The integer lift and aggregation are unchanged; the new argument is projective surjectivity plus disjoint-corner locking.
