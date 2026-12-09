# The nonpure D9 index-two zero-linear-subresultant branch is paid

**Unrestricted scalar theorem OPEN.** For the retained degree-nine, degree-six-sum, index-two fixed-head shape, all regular shapes whose first subresultant in the actual \(b\) variable vanishes identically have the absolute \(M^{o(1)}n^4\) physical price. The regular branch with a nonzero linear subresultant, and all index-one branches, remain open. This is a paid subfamily, not a proof that the original positive measure supplies it.

## 1. The actual regular cut

Work in the rational \(\Delta\)-scaled chart of the [vanishing \(p\)-pivot](https://github.com/Su-long-ai/math/blob/89854d146c7d81f8b4474d1f8e571ba2edc3e40f/notes/support-nonpure-d9-r6-index2-vanishing-p-pivot.md) and [degree-drop](https://github.com/Su-long-ai/math/blob/e41f55e48b935b133ae0eaefd97f557f9a04e422/notes/support-nonpure-d9-r6-index2-b4-degree-drop.md) cuts. Put
\[
r=s^{3}+ps+q,\qquad Z=(-3r+b)s+c(s^{2}+2p/3)-hr/4,\qquad
m=1/\Delta,\quad v=m^{3},\quad d=(1-h)/12.
\]
The actual coefficient norm is \(X^3+kX-l=\operatorname{Res}_s(r,X-Z\bmod r)\). The equation is
\[
 (s-d)Q_4(s)^2 = \frac{4(l-Z^{3}-kZ)-v r^{3}-4mkr}{108r}.
\]
Both \(k\ne0\) and \(c h m K L\ne0\) are retained, with
\[
K=-110592c^2+196608cv-768c+65536v^2-3584v-5,\qquad L=K-331776c^2.
\]
Solve for the four coefficients of the monic \(Q_4\) by comparing orders \(s^8,\ldots,s^5\), for \(q\) from the remaining \(s^4\) term, and for \(p\) from the \(s^3\) term (its coefficient is a nonzero constant times \(K\)). Clear denominators in the residuals for \(s^2,s^1,s^0\), giving \(f_2,f_1,f_0\). Their \(b\)-degrees are \(3,4,4\). In particular \(f_2\) has nonzero leading coefficient on \(c\ne0\); \(g_1\) drops degree only at \(L=0\) as above.

In the polynomial subresultant sequence of \((f_1,f_2)\) in \(b\), let \(S_1\) be the degree-one entry, including its exact coefficient normalization (a common nonzero rational scalar would not matter). Write
\[
 S_1=K^2(A_0b+B_0),\qquad
 a=d-4c-1/48,\quad b_0=-[48a(a-d)+2a-d]/192,\quad
 B_0^{*}=(B_0+A_0b_0)/v .
\]
Here \(A_0,B_0^*\) are polynomials, by exact division. Take \(A,B\) their separate primitive integral scalar multiples; their \((c,h,v)\)-degrees are \((13,5,9)\), \((15,5,9)\). On \(K v\ne0\), \(S_1\) vanishes **identically in \(b\)** exactly when \(A=B=0\). The condition is not \(S_1(b)=0\) at a common root: that holds on the generic branch too. Nor does the vanishing of the coefficient of \(b\) alone suffice. At an actual common root with degrees \(4,3\) retained, if the coefficient of \(b\) vanishes the constant must vanish too. The final \(f_0=0\) equation is not needed for this cut.

## 2. Exact fixed projection

Let \(H(c,v)=\operatorname{Res}_h(A,B)\) with both homogeneous \(h\)-degrees fixed at five. The companion code derives \(A,B\) from Section 1, then verifies the following.

* \(\deg_c H=111\) and \(\deg_v H\le90\). A determinant assignment gives upper \(c\)-degree 113. The two top possible coefficients vanish on 91 distinct *integer* \(v\)'s, so vanish identically by the \(v\)-bound; the next does not. The assignment DP computes the top three coefficient jets of the exact Sylvester determinant, not a modular bound.
* \(c^2(c-1/192)^2\) divides \(H\) over \(\mathbb Q\). Over \(\mathbb Q(v)\), at \(c=0\) reverse both \(h\) polynomials in homogeneous degree five to put their common infinite root at zero; at \(c=1/192\) keep the original polynomials. The gcd in each case is \(h\); at least one polynomial has simple root there and there is no common root at infinity in this chosen chart. The two-variable derivative determinant at the common root is zero. Locally solving the simple root by the implicit theorem, the other polynomial vanishes there to order at least two in \(c-c_0\); the remaining resultant factors are units. At \(c=1/192\) the ordinary gcd \(h\) also means that a nonzero \(h\) can occur only for finitely many \(v\), by Bézout over \(\mathbb Q(v)\) and clearing denominators. We already excluded \(c=0\).
* Every vertical factor in \(v\) divides \((65536v^2-3584v-5)^2\): take the gcd of \(H(1,v)\) and \(H(-1,v)\). This quadratic is irreducible over \(\mathbb Q\), so such components contribute no rational \(v\). There are **no free \(h\)-fibres** at rational \(c\ne0,v\): divide the leading \(h^5\) coefficients by the common factor \(c^2(65536v^2-3584v-5)\), take primitive parts \(U,V\), and let \(A_4\) be the primitive part of \([h^4]A\). The two rational resultants \(\operatorname{Res}_v(U,V)\) and \(\operatorname{Res}_v(U,A_4)\) have constant gcd. If both original \(h\)-polynomials vanished identically, their leading coefficients and \([h^4]A\) would all vanish, forcing a common root of those two resultants.

Set \(H_*=H/[c^2(c-1/192)^2]\) (rational scalars that are units at 257 are immaterial). Modulo 257 it retains full degree 107 in \(c\), and is a vertical factor nonzero at \(v=0\) times \(F_{25}F_{82}\), where the subscripts are \(c\)-degrees. The data file gives these two explicit polynomials in coordinates \(c,v-19\). The code checks the full polynomial identity, including vertical factor, by an exact finite-field grid whose two side lengths strictly exceed the proven degree bounds. The factor-degree subset sums of nine full-degree \(v\)-specializations intersect exactly in \(\{0,25,82,107\}\). Thus each of \(F_{25}\) and \(F_{82}\) is irreducible in \(\mathbb F_{257}(v)[c]\); a proper factor of degree 25 in \(F_{82}\), for example, would require a complementary factor of degree 57. Their \(v=0\) specializations, and that of their product, have respectively **6, 20, and 16** simple geometric roots. Checking the product is needed: a simple root of one factor need not stay simple after multiplying by the other.

## 3. Why the cube and the modular test imply a finite rational palette

For any positive-\(c\)-degree irreducible \(\mathbb Q[c,v]\) factor \(F\) of \(H_*\), use a primitive model over \(\mathbb Z_{(257)}\). No factor can lose \(c\)-degree upon reduction, since the entire product retains \(c\)-degree, and every normalized factor is nonzero modulo 257. Over \(\mathbb F_{257}(v)\) its reduction contains one or both of the two modular factors, each to exponent 1, and any vertical scalar factor is nonzero at \(v=0\). In each case it has at least four simple geometric \(c\)-roots at \(v=0\). Each simple root lifts by Hensel over a finite unramified extension of \(\mathbb Q_{257}\) to a distinct simple root of \(F(c,0)\) in characteristic zero; these roots are algebraic over \(\mathbb Q\). Since \(F_c\ne0\) there, the corresponding points on the normalized geometric projective curve have order of vanishing of the actual function \(v\) exactly 1.

If \(F\) is not geometrically integral, all its rational points lie in the finite pairwise intersection set of distinct geometric components, because Galois acts transitively on those components. Otherwise its function \(v\) is not a cube on the geometric normalization and the characteristic-zero cover \(m^3=v\) is geometrically connected of degree three. The four or more simple zeroes just found are distinct totally ramified points. Riemann–Hurwitz gives \(2g'-2\ge3(2g-2)+2\cdot4\ge2\). Thus the smooth projective normalization of the actual fixed cubic cover has genus at least two. By [Faltings](https://geodesic.mathdoc.fr/item/IM_1983__73_143051/) it has finitely many rational points; singular affine points add only a finite set. This does not claim that \(H_*\) is geometrically irreducible or that a finite-field point translates to a rational shape.

There are accordingly only finitely many rational \((c,m)\) in the zero-subresultant branch. The no-free-\(h\)-fibre result bounds \((h,c,m)\), the genuine cubic in \(b\) bounds \(b\), and then \(p,q,k,l\) are fixed algebraically by the earlier equations. These are fixed finite choices independent of the physical height or the original cubic.

## 4. Original physical price and what is still not proved

The ratio \(l^2/k^3\) equals the original \(\ell^2/\kappa^3\). The finite palette therefore confines the true integer normalized level \(\ell=C-f(h_0)\) to \(O(1)\) choices at any actual fixed nonzero integer \(\kappa\). Retain the same exact-score and root-privacy exclusions as in the [physical price ledger](https://github.com/Su-long-ai/math/blob/a59e5a68b40a0f50d2d8ab42e5714edd7d806695/notes/support-nonpure-degree-nine-r3-shape-finite.md#4-real-count-and-limits). Given \(\ell\), choose the genuine head \(h_0\) and one further original root; the remaining nonzero binary score has \(M^{o(1)}\) actual completions by the gap-divisor estimate. The other shore has the now fixed \(C\) and costs another \(M^{o(1)}n^2\). Hence the whole branch costs \(M^{o(1)}n^4\) true octets before previously bounded marking factors.

The nonzero \(S_1\) branch has \(b\) rationally determined by \(c,h,v\) and still requires \(f_0=0\) with \(v=m^3\). The present proof does not pay it, establish a signed lower, or close the unrestricted eighth-moment theorem.

**Reproduction:** `python3 experiments/check_support_d9_r6_index2_zero_linear_subresultant.py` with the [sibling modular data](../experiments/d9_r6_index2_zero_linear_subresultant_mod257.json) (SymPy 1.14).
