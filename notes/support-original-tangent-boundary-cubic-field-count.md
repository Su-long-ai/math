# An intrinsic tangent-boundary cubic field and its unmarked low-discriminant upper

**Unrestricted scalar eighth moment remains open.** Let \(F(z)=z^3+\kappa z\) be the monic integral centered form of a fixed cubic, \(n=|A|\), and the true signed inputs have height \(O(M)\). Fix any three literal signed slots of an original eight-root conservation record. Off the already payable repeated/opposite aliases, finitely many singular levels, and zero triple score, they produce an intrinsic cubic number field defined below. For \(B\ge2\), the total true stock on which this field has absolute discriminant at most \(B\) is bounded by
\[
   n^5\exp\!\left[
        C\,\log(2B)\left(1+\log\left(1+\sqrt{\frac{\log(3M)}{\log(2B)}}\right)\right)
      \right].
\]
In particular for every \(\eta>0\) there is \(c_\eta>0\) such that the entire original class with
\[
  |\Delta_K|\le M^{c_\eta}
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

The actual coefficients \(U,V,W\) have polynomial height, so each of the degree-three boundary points \(\xi\) has projective logarithmic height \(O(\log(3M))\): eliminate one coordinate using the line and use the three-term homogeneous polynomial \(G\) above of bounded degree and polynomial coefficient height. No coordinate of \(\xi\) can be zero, since a boundary point on an axis-plane section of the Fermat cubic has degree at most two. A fixed Weierstrass model of \(E\) thus gives canonical height \(\hat h(\xi)\ll 1+\log(3M)\). The usual canonical-versus-Weil bound for a fixed elliptic model is uniform in the number field (see [Silverman, canonical heights and Mordell–Weil lattice](https://swc-math.github.io/aws/2024/2024SilvermanOutline.pdf)). Northcott at fixed degree gives a positive lower bound for \(\hat h\) of non-torsion points of degree at most three, independent of the cubic field, and a fixed bound on the torsion of these fields. For this fixed Fermat elliptic curve there is a stronger minimum spacing depending on the **field's** discriminant. The rational points, the three flexes, are torsion. Every non-torsion point in a cubic \(K\) is therefore nonrational, and a nonrational coordinate ratio \(\alpha\) generates \(K\) because cubic fields have no intermediate fields. The primitive minimal polynomial of \(\alpha\) has logarithmic coefficient height \(O(h(\alpha)+1)\), and \(h(\alpha)\le h(P)+O(1)\). Multiplying \(\alpha\) by its polynomial's leading coefficient gives an integral generator with a monic polynomial of comparable logarithmic height. The field discriminant is at most the absolute discriminant of this integral generator, so
\[
               \log|\Delta_K|\ll h(P)+1\ll \hat h(P)+1.
\]
For bounded \(|\Delta_K|\) the previously uniform Northcott gap absorbs the additive constant. Thus every nonzero lattice vector of the Mordell–Weil free part has quadratic norm at least a constant times \(\sqrt{\log(2|\Delta_K|)}\). The packing gets the improved bound
\[
 O\left(\left(1+C\sqrt{\frac{\log(3M)}{\log(2|\Delta_K|)}}\right)^{\mathrm{rank}\,E(K)}\right).
\]
Differences within \(E(K)\) still lie in \(E(K)\), so this discriminant-dependent lower bound on spacing applies to the whole packing. The count is valid for any abstract representative \(K\) of the predicted field isomorphism class. A boundary point with that residue field can be transported to \(E(K)\) by some isomorphism, and at least two of its three conjugates recover the unique true tangent line.

We record a weak but uniform elementary rank bound sufficient for the low-discriminant claim:
\[
            \mathrm{rank}\,E(K)\ll\log(2|\Delta_K|).
\]
Let \(L_0=K(E[2])\); its degree over \(\mathbb Q\) is bounded and the elementary compositum discriminant inequality gives \(\log(2|\Delta_{L_0}|)\ll_E\log(2|\Delta_K|)\). Over \(L_0\) there is full rational 2-torsion. The usual complete 2-descent injection uses the differences \(x-e_i\) from the three 2-torsion roots (see [Silverman, *Arithmetic of Elliptic Curves*, Chapter X, complete 2-descent](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf)). Its square classes have even valuations away from the places above finitely many fixed rational primes of the model: at good odd residue characteristic the \(e_i\) are integral with pairwise unit differences, so an integral \(x\) gives at most one divisible difference and the curve equation forces its valuation even. If \(x\) is nonintegral the valuations all equal \(v(x)\), also even by the curve equation. The torsion specializations yield units at these places as well. Hence this square-class dimension is bounded by a fixed constant plus the 2-rank of the \(S\)-ideal class group of \(L_0\). Indeed the even-valuation group is an extension of the \(S\)-unit group modulo squares by that 2-torsion, by taking the half-valuation divisor. The \(S\)-unit rank is bounded here (the field degree and number of omitted rational primes are fixed).

Finally Minkowski puts an integral ideal representative of every class under \(O_E(\sqrt{|\Delta_{L_0}|})\). For bounded field degree, the number of ideals up to any \(X\) is at most \(O_d(X(1+\log X)^d)\) by \(\zeta_{L_0}(s)\le\zeta(s)^d\) for \(s>1\) and Rankin's argument. Thus the log of the class number, and hence the 2-rank, is \(O_E(\log(2|\Delta_K|))\). Bounding the rank over \(L_0\) also bounds it over \(K\).

## 4. Summing fields without a supplied menu

There are at most \(B^{O(1)}\) cubic fields of absolute discriminant at most \(B\), even without a precise cubic-field asymptotic. For example the Minkowski lattice of the ring of integers has covolume \(O(B^{1/2})\) and first successive minima bounded below, since any nonzero algebraic integer has nonzero integral norm. Minkowski's successive minima bound gives a nonrational integer generator with every archimedean conjugate \(O(B^{1/2})\); any nonrational element generates a cubic field. The integer coefficients of its minimal polynomial are \(B^{O(1)}\), giving the elementary polynomial count.

Fix the entire actual opposite quartet and one true marked signed root in the other shore, as above. These \(n^5\) legitimate early choices fix \(S\). For \(b=\log(2|\Delta_K|)\) the packing and rank bound give at most
\[
    \exp\!\left(O\left(b\log\left(1+C\sqrt{\log(3M)/b}\right)\right)\right)
\]
possible boundary points, hence at most that many true completions. The function \(b\mapsto b\log(1+C\sqrt{\log(3M)/b})\) is increasing for positive \(b\), since \(\log(1+u)\ge u/(1+u)\). Sum over the polynomial number of fields, multiplying by \(\exp(O(\log(2B)))\), to get the displayed unmarked bound. For \(B=M^{c_\eta}\), the exponent divided by \(\log(3M)\) is \(O(c_\eta+c_\eta\log(1+C/\sqrt{c_\eta}))\), which tends to zero with \(c_\eta\). This proves the fixed-power cutoff. If \(M\le n^H\), choose \(\eta<\delta/H\): a hypothetical \(T_8=n^{5+\delta}\) excess must avoid this entire class, even imposing the conclusion on all 56 distinct actual choices of a literal triple. The exclusion is by a finite union, not by changing the physical octet. Alternatively a supplied finite list of fields of rank at most \(r\), with no coefficient-height restrictions, gives the corresponding packing bound \((1+C\sqrt{\log(3M)})^r\) per field without a discriminant condition.

A hypothetical original excess at fixed polynomial height must therefore largely live on **large-discriminant** intrinsic tangent fields. There is no general assertion that the original data produces a small field or that those variable high-discriminant fields mix at a common original or checking prime. This result is a true upper on one class, not a proof of the unrestricted moment.


## Exact GitHub regression

[Run 48786439552, job 149987918817](https://github.com/Su-long-ai/math/actions/runs/48786439552/job/149987918817) at [fa1c477e](https://github.com/Su-long-ai/math/commit/fa1c477ec9a0c9d130ab81843b484b38a66a014d) constructs the binary cubic from every one of the 56 genuine three-slot choices on each of the pure and nonpure (\(\kappa=-154\)) equal-score true octets. It checks the explicit discriminant identity, the pure four-factor identity, and finite-field no-root irreducibility certificates. It also exhausts 13,728 and 13,704 exact physical grade-ratio/score boxes, respectively, on a small signed palette; actual maximum multiplicity is one in both grids. These fixtures do not assert multiplicity one in general or simulate the Mordell–Weil bound.


## Primitive normal height and a genuine radical exclusion

Write the actual tangent normal in a primitive integer representative \((U,V,W)\), and let \(Q_6(U,V,W)\) be the polar sextic in the discriminant formula above. Then
\[
        |\Delta_{K(P)}|\ll |Q_6(U,V,W)|,\qquad
        |\Delta_{K(P)}|\ll \operatorname{rad}(|Q_6(U,V,W)|)^2 .
\]
In particular for primitive normal height \(H_\nabla=\max(|U|,|V|,|W|)\) one has \(|\Delta_K|\ll H_\nabla^6\). This has a smaller scale than the raw polynomial obtained from one arbitrary integral affine-coordinate generator.

For each \(p>3\) separately, choose the pivot \(W\) to be a \(p\)-adic unit, which is possible by primitive normalization. The binary cubic \(G\) is not identically zero modulo \(p\): if both of its mixed coefficients vanish then \(UV=0\), and one pure coefficient is a unit. Thus some \(\mathbb F_p\)-rational direction is not a zero, as a nonzero binary cubic has at most three projective zeros. A matrix in \({\rm GL}_2(\mathbb Z_p)\) moving this direction to the first coordinate makes the leading coefficient a unit and changes the binary discriminant by a unit. Dividing by the leading coefficient gives a monic local integer equation for the étale cubic algebra \(K\otimes\mathbb Q_p\). The discriminant valuation of its maximal order is at most that of this order, namely \(v_p(Q_6)\), since \(W\) and 27 are units at \(p\). The valuation of a tame algebra of degree three is also at most two. At 2 and 3 the discriminant exponent of a local field of degree at most three is bounded absolutely (e.g. by the standard different bound \(d_{L/\mathbb Q_p}\le e-1+e\,v_p(e)\) on each local factor, with the residue degree accounted for). Multiplying proves both inequalities. This argument permits a different pivot at each rational prime and asserts no uniform splitting behavior.

Consequently, in addition to the low-field class, all original records having a selected true triple with \(H_\nabla\le M^{c_\eta/6}\) up to an absolute harmless constant, or \(\operatorname{rad}(Q_6)\le M^{c_\eta/2}\), fall under the same \(O_\eta(M^\eta n^5)\) bound (decrease \(c_\eta\) slightly if needed). For pure input the first condition includes triples with a common raw integer divisor very close to their height, because the gcd of the three squared coordinates can be removed before constructing the tangent line. Hence a genuine fixed-power excess at polynomial height must supply large actual primitive gradient direction and substantial polar radical for every three-slot choice, in addition to having smooth line-free conservation geometry where that was separately enforced.

The additional [totally-real regression, run 48786968292/job 149989727553](https://github.com/Su-long-ai/math/actions/runs/48786968292/job/149989727553) checks a proper original Mahler/Taxicab octet, with the genuine signed triple \((257049,-257010,177948)\). Its tangent cubic has positive discriminant and is certified irreducible at the actual good prime 23. Thus both signs of the intrinsic discriminant occur in verified physical inputs. This still gives no general frequency of signs or splitting at any chosen prime.
