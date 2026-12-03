# Independent diagonal rigidity of numerical two-shore coupling

**Independent verification and extensions of [607df4bd](support-two-shore-numerical-curve-rigidity.md).** On a genuine old Cartesian cell, bounded-degree numerical coupling of the two corrected quartic modes is power-small. The independent proof uses a finite-rank exact weighted rectangle, then formal localization at the **true upper-moment diagonal**, rather than two five-anchor bases or local ramification at infinity. It also allows the two original vertex shores to have *different* fixed raw score offsets at the common prime, improves the rank-based exponent from \(1/(r+1)\) to \(1/r\), and is explicit about why this does not charge the CP94-A matching.

## 1. Input and weighted bound

Let \(p>3\), \(k=\overline{\mathbf F}_p\), and fix a depressed cubic \(f=X^3+\kappa X\). At each vertex retain the two actual moment pairs \(m=(s,u), n=(s',u')\) from two distinct physical pairs of roots, with
\[
 \Phi(m)-\Phi(n)=a_0,\qquad
 2\Phi(s,u)=s(3u-s^2+2\kappa).
\]
The two vertex shores \(S,T\) may have different **fixed** levels \(a_0,b_0\) in \(\mathbf F_p\); typically each follows from its own literal exact scalar level. Keep the old signed raw and, where needed in the pure case, signed score injective mask. Raw and score privacy are per actual vertex; this theorem does not assume numerical distributions independent across the two shores. With a raw integer anchor shift one must already have the displayed raw score-level input and true Cartesian support; the proof does not transfer an unshifted signed phase to that offset.

Let the original vertex weights on \(S,T\) be normalized to probability measures \(\alpha,\beta\). Let \(\epsilon_0\) be the larger of the four largest individual moment-cell masses (upper/lower on each shore). For a physical edge put \(\Lambda_+=\Lambda(m_i-m_j)\), \(\Lambda_-=\Lambda(n_i-n_j)\), where
\[
 \Lambda(L,U)=(L^2+2\kappa)^2+3U^2 .
\]
Any supplied nonzero polynomial \(F\in k[Z,W]\) of bounded degree \(d\) has density \(\rho\) of the true relation \(F(\Lambda_+,\Lambda_-)=0\) bounded by
\[
 \rho\ll_d(p\epsilon_0)^{1/r},\qquad
 r=\binom{4d+4}{4}-\binom{4d+1}{4}.
 \tag{1}
\]
For affine \(F\) one may take \(r=10\), as in the original Gram expansion. Multiplying (1) by the original total vertex masses gives the weighted edge deletion. For actual exact levels and the usual nonzero opposite exact scores, raw root injection and binary-score divisors bound each such moment cell by \(M^{o(1)}\) actual rows before the weights; it is nevertheless the actual \(\epsilon_0\), and not an invented row cap, that appears in (1).

## 2. A complete weighted rectangle in the original supports

Factor \(F\) over \(k\) first, and pigeonhole over its boundedly many irreducible components if needed. One-variable factors already cost \(O_d(p\epsilon_0)\) by fixing the opposite vertex and bounding the number of moments with a prescribed translated \(\Lambda\). For the remaining factor, for each source \(x=(m,n)\) view
\[
 P_x(Y)=F(\Lambda(m-m_Y),\Lambda(n-n_Y))
\]
as a degree-\(\le4d\) polynomial on the target raw score hypersurface. Divide by its single cubic equation using a degree-compatible monomial order. Standard monomials are all degree-\(\le4d\) monomials except those divisible by the leading monomial of this cubic, which gives exactly the indicated dimension at most \(r\). Its coefficient vector \(V(x)\) is a polynomial map of bounded degree; the division only uses fixed target coefficients. If \(F\) is affine, the cross terms use the four features \(s,s^2,s^3,u\) on each physical shore and only two singleton terms, giving rank at most ten. The genuine neighbor equation is evaluation of that coefficient vector at the true \(Y\).

A small sharpened dependent-choice argument avoids losing a further factor \(\rho\). Sample \(r\) left vertices independently from \(\alpha\). For any right vertex \(Y\) of degree \(w(Y)\ge\rho/2\), insist before the left span threshold \(\rho/4\) is reached that each draw lie in its neighbors and outside the preceding coefficient span. Each step has conditional success probability at least \(w(Y)/2\). Once the threshold is reached, require only a neighbor, of probability \(w(Y)\). There cannot be \(r\) independent increases without reaching the threshold, because the ambient vector dimension is at most \(r\). The span threshold itself is intrinsic to a sampled tuple; thus a successful tuple yields a common right neighbor set for all left vertices in its span. Since \(\int_{\{w\ge\rho/2\}}w\,d\beta\ge\rho/2\), Hölder gives
\[
 \int_{\{w\ge\rho/2\}}(w/2)^r\,d\beta\ge(\rho/4)^r.
\]
Hence some actual sampled tuple gives a complete rectangle of original left mass \(\ge\rho/4\) and right mass \(\ge(\rho/4)^r\).

Given the resulting coefficient span \(E\), impose \(V(x)\in E\) on the left score hypersurface, and on the right impose that all chosen basis polynomials vanish. These are genuinely bounded-degree algebraic sets \(X,Y\), and the relation holds identically on \(X\times Y\) over \(k\). The weighted sets just produced lie in them on those original physical vertices. On either side any bounded-degree component projecting to dimension at most one on either moment plane costs \(O_d(p\epsilon_0)\) original weight (the bounded-degree projected curve has \(O_d(p)\) rational moment points, also if defined over \(k\)). The ambient chart is covered by \(s,s'\ne0\) on signed raw privacy; on it the score hypersurface is rational irreducible of dimension three by solving the linear square-sum coordinate. Any missing zero-sum boundary can instead be charged by its \(O(p)\) deficient moments. A three-dimensional component is impossible in the rectangle: fix a generic upper source moment, and its lower score curve has
\[
 u'(s')=\frac{(s')^2-2\kappa+2C/s'}{3}
\]
with fixed \(C\). Its translated \(\Lambda\) is genuinely nonconstant (leading coefficient \(4/3\) in \((s')^4\)). Then the rectangle would force \(F(Z,W)\) to be identically zero as \(W\) varies for each of generically many \(Z\), a contradiction. The same reasoning applies in the other direction. Thus if both rectangle masses exceed a large enough multiple of \(p\epsilon_0\), we obtain **two geometrically irreducible surfaces**, each hit by actual vertices and each with both moment-plane projections dominant. They still form the genuine algebraic rectangle. All component degrees are bounded in \(d\); hence for \(p\) greater than a constant depending only on \(d\), all these projections are generically finite separable. Bounded smaller primes are absorbed in the constant of (1), since \(\epsilon_0\ge1/p^2\).

## 3. Formal diagonal removes all moment-map sheets

Use the upper moment planes of the two irreducible surfaces as a common base. On a nonempty open of that plane both upper maps are finite étale, and the lower maps are étale at all points above it after shrinking further. This is possible because the image of each proper exceptional locus has dimension at most one under the finite upper projection. In the product, take the generic point of **any** component of the inverse image of the upper diagonal. Each of these components dominates both surfaces: its two projections are finite dominant on the appropriate irreducible opens. Thus all independent upper sheets on both surfaces are tested, not one conveniently chosen pair.

Let \(c=4\kappa^2\). In the completed strict local ring transverse to this upper diagonal, the independent coordinates \(L,U\) are actual upper differences. The morphism to the affine curve \(F=0\) is dominant because \(\Lambda_+=\Lambda(L,U)\) is nonconstant. It lifts to its normalization on the smooth product open: elements integral over the curve ring pull back to elements integral over the normal local ring and hence regular there. At the generic diagonal point its image \(P\) is one of the finitely many normalized geometric points over \(\Lambda_+=c\). At \(P\) write \(Z-c=\text{unit}\cdot\pi_P^e\) with \(\pi_P\) a uniformizer. Its pullback has **two reduced formal branches**:
\[
 \Lambda_+-c=L^4+4\kappa L^2+3U^2.
\]
For \(\kappa\ne0\) these are \(U\pm L\sqrt{-(L^2+4\kappa)/3}\), with a square root of a unit in the completed geometric local ring; for \(\kappa=0\) they are \(U\pm\sqrt{-1/3}L^2\). Both have multiplicity one, even in the pure tangent case. Hence \(e=1\): a prime valuation on either displayed branch could not be a multiple of \(e>1\). It follows in that completed local ring that \(\Lambda_-\) is a formal one-variable function \(\Psi(\Lambda_+)\) with coefficients at \(P\); in particular its differential vanishes at the diagonal.

The lower moment projections are étale there, so \(\Lambda_-\) has zero differential only if the difference of the two lower sheets is an actual critical point of \(\Lambda\). Such a difference is constant on each diagonal component and has form \((b,0)\) with \(b(b^2+2\kappa)=0\). The lower projection of that component is generic, and the same upper moment is used in the two score equations. Their difference forces \(\Phi(n+(b,0))-\Phi(n)\) constant on the whole lower plane. Its coefficient in \(u'\) is \(3b/2\), so \(b=0\); also \(a_0=b_0\) necessarily. Thus **every pair of sheets over the same generic upper moment coincide as actual algebraic lower coordinates**. Since each surface is embedded as a pair of upper and lower moments and the upper map is separable, its geometric degree is one. The two surfaces are therefore the graph closures of the same rational map \(n=\phi(m)\).

The coordinate degrees of \(\phi\) are bounded in \(d\) without an arithmetic coefficient assumption: project its bounded-degree graph to \((s,u,\phi_i)\); that irreducible hypersurface is linear in the third coordinate over \(k(s,u)\), bounding the degrees of the numerator and denominator. The formal diagonal now has \(\Lambda_-=c\), and \(\Psi'(c)=:\eta\ne0\). Indeed \(\Lambda_+-c\) has order two in the diagonal ideal, and so does \(\Lambda_--c\) because the local map \(\phi\) is étale at the generic point. If \(\Psi'(c)=0\) its order would be at least four. This avoids assuming smoothness of the original \(F\) at its numerical diagonal value.

## 4. The only affine maps contradict literal privacy

For \(\kappa\ne0\), the quadratic part of the formal identity gives
\[
 D\phi^{\mathsf T}\operatorname{diag}(4\kappa,3)D\phi
 =\eta\operatorname{diag}(4\kappa,3).
\]
In isotropic plane coordinates the quadratic form is a nonzero multiple of \(xy\), so the invertible derivative is diagonal or anti-diagonal, and the two nonzero entries multiply to \(\eta\). After possibly swapping coordinates, each component of \(\phi\) depends only on its corresponding variable and the two derivatives must separately be constant. In characteristic \(p\) the “depends only” inference holds here because the displayed rational coordinate degrees are bounded and smaller than \(p\): zero derivative in one variable means it belongs to the field of that variable's \(p\)-th power over the others, and a nonconstant dependence through that field has reduced degree at least \(p\). The same observation after removing the constant derivative excludes hidden \(p\)-th power terms. Thus \(\phi\) is affine.

In the pure case \(\Lambda=L^4+3U^2\), compare order two in the formal diagonal. The lower second component is \(\phi_u=\alpha u+a_1\), with \(\alpha^2=\eta\), by the same bounded-degree differential argument. Restrict the formal differences to \(U=0\) and compare \(L^4\): \(\partial_s \phi_s=\gamma\) is constant, \(\gamma^4=\eta\), so \(\phi_s=\gamma s+h(u)\). The mixed coefficient of \(L^3U\) on the left is \(4\gamma^3h'(u)\); the right is \(\Psi(L^4+3U^2)\) and has no such term. Thus \(h\) is constant by bounded degree, and the map is affine here as well.

In either case compare the cubic and bilinear parts of
\[
 \Phi(\phi(s,u))=\Phi(s,u)-a_0 .
\]
The sole degree-three term is \(-s^3/2\); consequently \(\phi_s=\gamma s+s_1\) with \(\gamma^3=1\). In the non-pure case the quadratic-form identity forces \(\phi_u=\alpha u+a_1\) (the cross derivative coefficient kills any \(s\) term), with \(\alpha^2=\gamma^2=\eta\). The pure case already has this shape. The \(su\) and \(u\) coefficients give \(\gamma\alpha=1,\ s_1=0\), and the constant term forces \(a_0=0\). For \(\kappa\ne0\), \(\gamma^4=1\) from \(\alpha^2=\gamma^2\); together with \(\gamma^3=1\) this gives \(\gamma=\alpha=1\), and the linear score coefficient gives \(a_1=0\). The map is the identity, forbidden by actual moment-pair privacy. For \(\kappa=0\), the linear score coefficient gives \(a_1=0\), so the lower pair of root residues is precisely the upper pair multiplied by \(\gamma\), since its moments are \((\gamma s,\gamma^2u)\). If it gives actual rational residues, the individual cubic scores still repeat, using \(\gamma^3=1\). This contradicts actual signed-score injectivity and four-root privacy, whether the test prime is split or inert. Hence every such algebraic rectangle is incompatible with the true supports, proving (1).

## 5. CP94-A and the remaining transfer

[CP94-A's same-record completion](https://github.com/Su-long-ai/math/blob/6368273a632b40fa7e0d2f5f3cff42ca0fd43214/notes/c04-heavy-fibre-companion-derivative-dichotomy.md) yields one near-full **matching** \((s,s+d)\) at one fixed actual CRT translation and one fixed pair of genuine port derivatives. It is not a Cartesian relation on two independently variable old moments. Even if a bounded-degree terminal-curve proof produced a single fixed numerical constraint \(F(\Lambda_+,\Lambda_-)=0\) on all its \(K^{1-o(1)}\) old pairs, (1) on a \(K\)-row thick cell only controls roughly \(K^2(p/K)^{1/r}\) pairs; that does **not** pay a single matching. Moreover its two genuine target ports can read different directed chords from the same outer record; the [same-active near-Sidon result](support-native-companion-quadratic-growth.md) cannot substitute one chord for the other, and its joint cardinality theorem alone never bounds one fixed derivative multiplicity. The [CP100 retraction](https://github.com/Su-long-ai/math/blob/6368273a632b40fa7e0d2f5f3cff42ca0fd43214/notes/c04-cp98-retraction-actual-two-port-arity.md) separately prevents taking a same-record left/right word as a new spectral block.

A legal use would need the same supplied bounded-degree numerical relation on a genuine family of independently varying original pairs, with relative weighted density exceeding the right side of (1), or a different terminal upper acting directly on the true one-dimensional fixed-derivative carrier. This proof gives a shifted-level option for the former when such an actual Cartesian reservoir has independently been verified. It does not supply that reservoir, a second independent Mellin character, or completion of the scalar eighth theorem.

[Exact regression](../experiments/verify_support_numerical_shores_diagonal_rigidity.js) checks the diagonal branch factors for pure/non-pure models, the degree and mixed-coefficient isometry conclusions with finite coefficient tests, and the rectangular ranked step on a fixed-\(t=3979938,p=39019\) physical signed-clean four-state matrix with distinct original weights; the script verifies 8 branch tests, 20 affine classifications and 120,340 pure mixed-coefficient cases. The finite replay does not substitute for the normalization and separability arguments.
