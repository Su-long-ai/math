# An exact three-edge graph germ decodes all free levels when the leading fields are independent

This strengthens the [generic nine-jet result](support-c08-three-free-level-jet-code.md) on one real algebraic lane. If the actual leading quadratic squareclasses of the edges of a fixed-length B04 graph path are independent, then its complete exact unit germ and one physical endpoint determine only boundedly many physical paths with **all levels free**, without excluding the nine-jet critical locus. The argument reads each level from an orbit of leading infinity products. It does not assert independence on every C06 fixed-H private book, and does not give another unconditional main bound.

Use literal depressed root coordinates \(f(X)=X^3+\kappa X\) and the genuine graph shape on an actual edge with displacement \(\Delta=W'-W\). As in the nine-jet note write
\[
 W^2\Delta+\kappa\Delta/3+U W\Delta^2+V\Delta^3=T,\qquad T\ne0.
\tag{1}
\]
The edge's graph voltage is \(3T\) before any common affine normalization. The leading polynomial in \(s=\Delta/W\) is \(P(s)=s+Us^2+Vs^3\). Let the three leading output multipliers be \(1,\mu_+,\mu_-\), where \(s=\mu-1\). Keep simple and nonzero multipliers in both traversal directions, \(V\ne0\) and \(\mu_++\mu_-\ne0\); no nonunit is 1. Let \(L_i=\mathbb Q(\mu_{i,+})=\mathbb Q(\mu_{i,-})\) be the genuine B04 nontrivial leading quadratic field of edge \(i\); in this theorem these squareclasses are linearly independent.

## 1. Simple leading roots and independent fields force the full path field

A single edge cubic in \(\Delta\) is irreducible over \(\mathbb Q(W)\), indeed even over \(\overline{\mathbb Q}(W)\), on this simple chart. Otherwise its degree three would give a rational root \(\Delta(W)\). The leading coefficient in \(\Delta\) is the nonzero constant \(V\), so this root is integral over the polynomial ring in \(W\), hence polynomial. Comparing degrees gives \(\deg\Delta\le1\), since a term of degree \(>1\) would make \(V\Delta^3\) alone highest. A nonzero constant is impossible by the \(W^2\Delta\) term. A linear ansatz \(s_0W+b\) gives leading \(P(s_0)=0\); the coefficient of \(W^2\) is \(P'(s_0)b=0\) and forces \(b=0\). The nonzero constant \(T\) then contradicts the equation. The same proof applies backwards, since reversal replaces \((U,V,T)\) by \((2-U,1-U+V,-T)\) and preserves simplicity of the reciprocal multipliers.

At each consecutive step, suppose its degree over the genuine preceding path field dropped below three. Its cubic then has one root in that field. Regard the preceding path as a finite extension over the **shared** variable \(W\). The conjugates of this root over \(\mathbb Q(W)\) include all three roots of the next irreducible cubic. But every embedding of the preceding field at \(W=\infty\) has its coordinates in \(L_{\rm prev}((1/W))\), where \(L_{\rm prev}\) is the compositum of the earlier edge fields. To see this, start at that common \(W\) and solve the preceding edges backwards, using simple-root formal Hensel at each step. All the leading multipliers are simple and nonzero in either direction, so every preceding variable stays at infinity and all branch Laurent coefficients lie in \(L_{\rm prev}\). There are no missing finite branches above this place: the leading ratios are the three simple roots at every reversed equation. The finite eliminations are separable, so the conjugates of the next embedded root extend to embeddings of the old path field. Its two nonunit leading coefficients would therefore lie in \(L_{\rm prev}\). This contradicts the independent next quadratic class. Induction gives the full degree \(3^L\) for an \(L\)-edge path over its actual start, for any fixed \(\kappa\).

A local path at infinity chooses one multiplier from \(\{1,\mu_{i,+},\mu_{i,-}\}\) on every edge. Its endpoint leading rate is the product of the choices. The endpoint rate 1 comes only from the all-unit choice: an independent Galois flip of any one nonunit factor in a hypothetical other product 1 would change that product, since the two conjugates on that edge are distinct. Thus the all-unit endpoint image has only one extension to an embedding of the full path field, proving that the two endpoints generate the full field. Equivalently, the whole exact unit germ has a degree-\(3^L\) minimal polynomial over \(\mathbb Q(W_0)\) whose formal local roots include the endpoint of every leading tuple. This uses independence rather than assuming the underlying intermediate fields are in general position.

## 2. The orbit-two infinity rates recover each shape and its free level

The local splitting field of the endpoint polynomial at \(W_0=\infty\) is exactly
\[
 L_{\rm all}((1/W_0)),\qquad L_{\rm all}=L_1\cdots L_L.
\]
All endpoint branches lie there by Hensel. Conversely the rate of a branch choosing exactly one nonunit at edge \(i\) is \(\mu_{i,\pm}\); any automorphism of \(L_{\rm all}((1/W_0))/\mathbb Q((1/W_0))\) fixing all endpoint branches must fix each of these, so its fixed subgroup is trivial. Thus the multiquadratic group and its action are determined by the complete germ, not by a supply of original primes.

A product selecting nonunit multipliers on a set \(I\) of edges has Galois orbit size exactly \(2^{|I|}\). Indeed a nontrivial flip on \(I\) could stabilize it only if a product \(\prod_{i\in J} r_i\) of the conjugate-to-original ratios were 1 for some nonempty \(J\). Applying a single flip in \(J\) would give \(r_i^2=1\), contrary to the two multipliers being distinct and not negatives of each other. Thus the two-element orbits of endpoint rates are precisely the individual nonunit pairs of each actual edge. They are pairwise disjoint: the independent fields have trivial pairwise intersection and each nonunit multiplier is nonrational. A branch with one of those rates is unique even among all leading tuples (same rate would imply same orbit size and the same edge). From its full Laurent expansion one can therefore read the corresponding coefficient of \(W_0^{-2}\).

Given one recovered pair \(\mu_+,\mu_-\), the roots \(s_\pm=\mu_\pm-1\ne0\) determine \(U,V\) from \(1+Us+Vs^2=0\). For each edge, substituting its branch in (1) gives
\[
 W'\,=\,\mu W-\frac{\kappa(\mu-1)}{3P'(\mu-1)}W^{-1}
                    +\frac{T_i}{P'(\mu-1)}W^{-2}+O(W^{-3}).
\]
In particular there is no \(W^0\) term. For the endpoint branch selecting the single nonunit \(\mu\) at edge \(i\), its known \(W_0^{-2}\) coefficient is therefore
\[
 B_\mu=\mu\sum_{k<i} T_k+\frac{T_i}{P_i'(\mu-1)}
                  +\mu^{-2}\sum_{k>i} T_k .
\]
Cross-products involving \(W^{-1}\) only enter at order \(W^{-3}\) or lower. The all-unit coefficient is \(B_0=\sum_i T_i\). Try the boundedly many orders of the recovered edge shapes. In each order solve recursively using
\[
 B_\mu-\mu^{-2}B_0-(\mu-\mu^{-2})\sum_{k<i}T_k
 =\bigl(P_i'(\mu-1)^{-1}-\mu^{-2}\bigr)T_i.
\]
Both nonunit coefficients on the right could vanish only if \(P_i'(s_\pm)=(1+s_\pm)^2\) for both distinct nonzero \(s_\pm\), forcing \(U=1, V=1/3\). That shape corresponds on the genuine B04 \(\alpha\ne0,1\) chart to \(L_0=(1-\alpha)/2,\ \alpha=-1\); its companion endpoints are the same as the two graph endpoints, not an admitted distinct-root edge. Equivalently its nonunit multipliers are primitive cube roots and it is the translation case of the cubed pure germ; it was not a generic edge. Therefore one choice of \(\mu\) always decodes the exact \(T_i\). This proves boundedly many ordered \((U_i,V_i,T_i)\) per exact complete germ. The explicit quartic companion-shape inverse and actual known-root reconstruction from the nine-jet note give \(O_L(1)\) actual physical paths given the true start, plus the usual divisor-thin genuine decoration at fixed original \(t_0\).

In particular a loop with these independent leading fields has no exact identity branch, even without a separate first-unit-jet inequality, since the endpoint germ has degree \(3^L\). Also, two paths with the same complete exact germ in this lane have the same recovered set of edge leading fields, not merely one shared arithmetic modulus.

## 3. Input boundary and one exact regression

The extra \(\mu_++\mu_-\ne0\) is a fixed nonzero algebraic shape flag (in \((A_1,A_2)\) it is \(2A_2-3A_1\ne0\)). Like vanishing leading coefficients it can only cost \(M^{o(1)}n^5\) as a raw eight-variable quadruple-shape cut, by choosing the crossed four actual roots on one fixed polynomial hypersurface and returning the opposite quadruple with the usual fixed-score divisor bound. Such a raw good mask must be imposed **before** the original first-prime positivity extraction, not for free on a previously frozen \(p,t_0,H\) sector. Independence of several leading classes is not supplied by this polynomial mask. It is proved on the distinct actual [two-colour full grid](support-b04-irreducible-genuine-grid-fields.md), but that is not the same weighted source as an arbitrary C06 fixed-\(H\) private multi-level theta. Proving or paying failure of that hypothesis there remains the live interface.

[Exact regression](../experiments/support_c08_unit_germ_leading_orbits.js) takes an honest non-pure physical three-edge path, certifies independent rational leading classes by probe ranks, and independently checks the one-nonunit \(W^{-2}\) formula and recovery of all original exact level residues in a non-degenerate split field. It does not certify the final weighted existence statement.
