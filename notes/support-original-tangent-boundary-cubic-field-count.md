# An intrinsic tangent-boundary cubic field and its unmarked low-discriminant upper

**Unrestricted scalar eighth moment remains open.** Let \(F(z)=z^3+\kappa z\) be the monic integral centered form of a fixed cubic, \(n=|A|\), and the true signed inputs have height \(O(M)\). Fix any three literal signed slots of an original eight-root conservation record. Off the already payable repeated/opposite aliases, finitely many singular levels, and zero triple score, they produce an intrinsic cubic number field defined below. For \(B\ge2\), the total true stock on which this field has absolute discriminant at most \(B\) is bounded by
\[
   n^5\exp\!\left(C\,\log(2B)\log\log(3M)\right).
\]
In particular for every \(\eta>0\) there is \(c_\eta>0\) such that the entire original class with
\[
  |\Delta_K|\le\exp\!\left(c_\eta\frac{\log(3M)}{\log\log(3M)}\right)
\]
costs \(O_\eta(M^\eta n^5)\). This is an **unmarked** cross-field sum. Neither an advance list of possible fields nor a splitting condition on any previous prime is assumed.

## 1. The true triple always gives exactly three nonrational simple boundary poles

For the three genuine signed integers \(x,y,z\) set \(S=F(x)+F(y)+F(z)\), their actual score. The fixed smooth boundary at infinity of the projective cubic level \(X_S\) is the Fermat elliptic curve
\[
     E:\quad X^3+Y^3+Z^3=0
\]
with a fixed rational flex as origin. At the genuine point \(P=(x,y,z)\), the actual tangent plane intersects this boundary on the line
\[
     U X+VY+WZ=0,\qquad
     (U,V,W)=(3x^2+\kappa,\ 3y^2+\kappa,\ 3z^2+\kappa).
\]
We omit the finitely many singular fibre levels as in the [unmarked geometric envelope](https://github.com/Su-long-ai/math/blob/fc4b241e227a774d77aef54fd93f52b910064423/notes/support-original-unmarked-one-place-family-envelope.md); this omission is not dependent on any input-field label. The rational points of \(E\) are the three projective points obtained by permuting \([1:-1:0]\), by the degree-three case of Fermat's last theorem. Our line contains none of them: \(U-V,V-W,U-W\) can vanish only at actual equal or opposite raw inputs. Thus its degree-three intersection divisor on \(E\) is irreducible over \(\mathbb Q\). It is separable in characteristic zero (a repeated geometric support of a rational divisor of degree three would force a rational point in its support). Its three individual points are conjugate of degree three, and the isomorphism class of their field of definition is our \(K(P)\).

The tangent plane section itself is an irreducible geometrically rational plane cubic at every smooth \(P\) not on a geometric line, as proved in the linked note. It is also smooth at each boundary point because if this section were singular there, its tangent plane would cut the smooth Fermat boundary tangentially rather than transversely. Thus its normalization has exactly three distinct nonrational infinity poles. This strengthens the geometric obstruction: such three-moving-pole plane sections are always present on the cleaned actual stock, rather than possible artifacts of an unmarked covering argument.

For completeness the binary-field discriminant is explicit. Permute if needed so \(W\ne0\). The homogeneous binary polynomial for the boundary is
\[
 G(X,Y)=W^3(X^3+Y^3)-(UX+VY)^3.
\]
An expansion of the binary cubic discriminant gives
\[
 \mathrm{disc}(G)=-27W^6
       \left(U^6+V^6+W^6-2U^3V^3-2U^3W^3-2V^3W^3\right).
\]
In the pure case its rational square class is
\[
        3S\,(S-2x^3)(S-2y^3)(S-2z^3),
\]
by the four-factor Heron identity with \(x^3,y^3,z^3\). This is a true discriminant square class, not an equality with the field's absolute discriminant (which can be smaller by a square index and rational normalization). A power of a coefficient in this formula also does not count the number of fields.

## 2. Any true tangent boundary point and the given score determine boundedly many roots

The three conjugates of any boundary point of degree three determine its one rational line. So knowing such a point recovers the tangent coefficient ratio \([U:V:W]\). On any proper actual triple with this ratio there is a scalar \(\lambda\) with
\[
       3x^2+\kappa=\lambda U,\quad
       3y^2+\kappa=\lambda V,\quad
       3z^2+\kappa=\lambda W .
\]
The numbers \(U,V,W\) are pairwise distinct on proper triples. We claim that adding the known true level \(F(x)+F(y)+F(z)=S\ne0\) gives \(O(1)\) triples, uniformly in the ratio.

If \(\kappa=0\), the gradient-ratio curve is a finite union of rays over \(\mathbb C\), on each of which the score is a constant times the cube of a linear parameter. An identically zero ray has no hit at \(S\ne0\); on other rays the fibre has bounded size. If \(\kappa\ne0\), the nonzero \(\lambda U-\kappa,\lambda V-\kappa,\lambda W-\kappa\) with \(U,V,W\ne0\) have distinct simple finite zeros and thus independent classes modulo squares in \(\mathbb C(\lambda)^\times\). An index with zero coefficient among \(U,V,W\) merely has a fixed constant coordinate (at most one such index). On each irreducible component over the varying \(\lambda\), the nonconstant coordinate contributions to the score are nonzero rational coefficients times the corresponding square roots: e.g.
\[
 F(x)=\frac{\lambda U+2\kappa}{3}\,x,\qquad
 x^2=(\lambda U-\kappa)/3 .
\]
Independence of the multiquadratic character basis shows their sum cannot be constant. A component with fixed \(\lambda\) contains only finitely many roots in the first place. Hence the exact \(S\)-fibre is zero-dimensional, and the two ratio quadrics plus the score cubic give at most \(12\) affine points by Bézout. This is an exact recovery on genuine coordinates, not a substitute sparse-grid estimate.

To remove \(S=0\) in the original octet ledger, first expose the entire opposite quartet and then the marked fourth root \(a\) on the active shore. The opposite quartet fixes \(t\), and \(S=0\) forces \(F(a)=t\) with at most three choices. The remaining true triple has \(Ln\) completions by choosing one genuine root and using the fixed two-root cubic score divisor, with aliases treated as usual. The same ledger covers any fixed finite set of affine singular scores \(S\). For an arbitrary three selected literal slots rather than an initial shore grouping, complete them by one fourth slot and regard the other four signed slots with sign reversed as the opposite shore. Those assertions use the signs of the actual octet, not a new physical row.

## 3. Uniform bounded-height packing on the fixed Fermat curve over a given cubic field

The actual coefficients \(U,V,W\) have polynomial height, so each of the degree-three boundary points \(\xi\) has projective logarithmic height \(O(\log(3M))\): eliminate one coordinate using the line and use the three-term homogeneous polynomial \(G\) above of bounded degree and polynomial coefficient height. No coordinate of \(\xi\) can be zero, since a boundary point on an axis-plane section of the Fermat cubic has degree at most two. A fixed Weierstrass model of \(E\) thus gives canonical height \(\hat h(\xi)\ll 1+\log(3M)\). The usual canonical-versus-Weil bound for a fixed elliptic model is uniform in the number field (see [Silverman, canonical heights and Mordell–Weil lattice](https://swc-math.github.io/aws/2024/2024SilvermanOutline.pdf)). Northcott at fixed degree gives a positive lower bound for \(\hat h\) of non-torsion points of degree at most three, independent of the cubic field, and a fixed bound on the torsion of these fields. The quadratic Mordell–Weil norm therefore allows at most
\[
       O\bigl((1+C\sqrt{\log(3M)})^{\,\mathrm{rank}\,E(K)}\bigr)
\]
such points by Euclidean packing; differences within \(E(K)\) still have degree at most three, so the uniform lower bound applies to the packing. The count is valid for any abstract representative \(K\) of the predicted field isomorphism class. A boundary point with that residue field can be transported to \(E(K)\) by some isomorphism, and at least two of its three conjugates recover the unique true tangent line.

We record a weak but uniform elementary rank bound sufficient for the low-discriminant claim:
\[
            \mathrm{rank}\,E(K)\ll\log(2|\Delta_K|).
\]
Let \(L_0=K(E[2])\); its degree over \(\mathbb Q\) is bounded and the elementary compositum discriminant inequality gives \(\log(2|\Delta_{L_0}|)\ll_E\log(2|\Delta_K|)\). Over \(L_0\) there is full rational 2-torsion. The usual complete 2-descent injection uses the differences \(x-e_i\) from the three 2-torsion roots (see [Silverman, *Arithmetic of Elliptic Curves*, Chapter X, complete 2-descent](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf)). Its square classes have even valuations away from the places above finitely many fixed rational primes of the model: at good odd residue characteristic the \(e_i\) are integral with pairwise unit differences, so an integral \(x\) gives at most one divisible difference and the curve equation forces its valuation even. If \(x\) is nonintegral the valuations all equal \(v(x)\), also even by the curve equation. The torsion specializations yield units at these places as well. Hence this square-class dimension is bounded by a fixed constant plus the 2-rank of the \(S\)-ideal class group of \(L_0\). Indeed the even-valuation group is an extension of the \(S\)-unit group modulo squares by that 2-torsion, by taking the half-valuation divisor. The \(S\)-unit rank is bounded here (the field degree and number of omitted rational primes are fixed).

Finally Minkowski puts an integral ideal representative of every class under \(O_E(\sqrt{|\Delta_{L_0}|})\). For bounded field degree, the number of ideals up to any \(X\) is at most \(O_d(X(1+\log X)^d)\) by \(\zeta_{L_0}(s)\le\zeta(s)^d\) for \(s>1\) and Rankin's argument. Thus the log of the class number, and hence the 2-rank, is \(O_E(\log(2|\Delta_K|))\). Bounding the rank over \(L_0\) also bounds it over \(K\).

## 4. Summing fields without a supplied menu

There are at most \(B^{O(1)}\) cubic fields of absolute discriminant at most \(B\), even without a precise cubic-field asymptotic. For example the Minkowski lattice of the ring of integers has covolume \(O(B^{1/2})\) and first successive minima bounded below, since any nonzero algebraic integer has nonzero integral norm. Minkowski's successive minima bound gives a nonrational integer generator with every archimedean conjugate \(O(B^{1/2})\); any nonrational element generates a cubic field. The integer coefficients of its minimal polynomial are \(B^{O(1)}\), giving the elementary polynomial count.

Fix the entire actual opposite quartet and one true marked signed root in the other shore, as above. These \(n^5\) legitimate early choices fix \(S\). For any possible field of discriminant at most \(B\), the packing estimate and rank bound give at most \(\exp(O(\log(2B)\log\log(3M)))\) possible boundary points, hence at most that many true completions by the gradient-score recovery. Sum over the polynomial number of fields; it is absorbed by the same expression. This proves the unmarked upper asserted above. Alternatively a supplied finite list of fields of rank at most \(r\), with no coefficient-height restrictions, gives the corresponding packing bound \((1+C\sqrt{\log(3M)})^r\) per field without a discriminant condition.

A hypothetical original excess at fixed polynomial height must therefore largely live on **large-discriminant** intrinsic tangent fields. There is no general assertion that the original data produces a small field or that those variable high-discriminant fields mix at a common original or checking prime. This result is a true upper on one class, not a proof of the unrestricted moment.
