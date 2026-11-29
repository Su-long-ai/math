# Adaptive algebraic hypersurfaces of the actual four lengths

Let \(P\) be any fixed integral polynomial of degree \(k\ge2\), \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and \(d_i=y_i-x_i\ne0\) for \(x_i,y_i\in A\). Fix signs \(\epsilon_i=\pm1\), and require
\[
                  \sum_{i=1}^4\epsilon_i(P(y_i)-P(x_i))=0 .
\tag{1}
\]
This note always retains the true four lengths, not candidate modular pseudo-lengths.

**Theorem.** After choosing the first two complete pairs, one may prescribe any nonzero real polynomial \(F(d_3,d_4)\) of degree at most \(D\). The total count of (1) on \(F(d_3,d_4)=0\) is \(O_{P,D,\eta}(M^\eta n^5)\). The polynomial may vary completely arbitrarily with the four actual anchors. A family of \(J\) curves per four anchors incurs only \(J\). Consequently any independently prescribed nonzero polynomial cut on the **four** ordered lengths \(F(d_1,d_2,d_3,d_4)=0\), of uniformly bounded total degree, also has the \(M^\eta n^5\) bound.

Examples include reciprocal tests on the four lengths, arbitrary bilinear and genuinely nonlinear mixed length relations, and relations in simultaneous power sums of the lengths, provided the resulting polynomial in all four lengths is nonzero. The statement works for every fixed polynomial \(P\), although this does not solve its unrestricted eighth moment.

## 1. The proof

We repeatedly use the elementary binary difference bound. If \(P(y)-P(x)=V\ne0\), then \(y-x\) is a nonzero divisor of \(V\); after fixing this difference, the equation in \(x\) has degree \(k-1\) and nonzero leading coefficient. Hence there are \(O_{P,\eta}(M^\eta)\) such pairs. If \(V=0\), there are \(O_P(1)\) unequal positive pairs because \(P\) is injective on a sufficiently large tail and each of the finitely many head points has at most \(k\) mates. If any of the four lengths is zero, cancellation, the scalar fourth moment \(O_{P,\eta}(M^\eta n^2)\) from this same binary bound, and the supremum bound \(n\), give \(O_{P,\eta}(M^\eta n^5)\) for that case too.

Write \(S=\sum_{i\le2}\epsilon_i(P(y_i)-P(x_i))\). If \(S=0\), the first two and last two pairs separately cancel in scalar value; each such pair-of-pairs costs \(O_{P,\eta}(M^\eta n^2)\), so no length cut is needed. Assume \(S\ne0\).

Per anchored four roots, replace \(F\) by an integer polynomial of height \(M^{O_D(1)}\), by a kernel vector from the monomials evaluated at all attained length pairs which meet the cut. Strip any factors \(d_4\) since \(d_4\ne0\). Then \(H(w)=F(w,0)\) is a nonzero integer polynomial, where \(w=d_3\). Expose \(X=x_3\), leaving \(w\) unchosen. Put
\[
                       G(X,w)=S+\epsilon_3(P(X+w)-P(X)).
\]
For each actual completion of (1), both \(G(X,w)\) and \(H(w)\) vanish modulo \(|d_4|\). Thus \(|d_4|\) divides the integer resultant \(\operatorname{Res}_w(G(X,w),H(w))\). It is not the zero polynomial in \(X\): for each complex \(w_0\) with \(H(w_0)=0\), if \(w_0\ne0\), then \(G(X,w_0)\) has degree \(k-1\) with nonzero leading coefficient; if \(w_0=0\), then \(G(X,w_0)=S\ne0\). This proves nonidentity including a constant \(H\). At the \(O_{P,D}(1)\) exceptional \(X\)'s where the resultant vanishes, choose actual \(y_3\in A\) and finish the fourth pair by the binary difference bound, costing at most \(O_{P,D,\eta}(M^\eta n)\) per four anchors.

Otherwise enumerate signed \(d_4\) from the nonzero resultant. If \(F(w,d_4)\) is not the zero polynomial, there are only \(O_D(1)\) lengths \(w\); they fix \(y_3\). Fixing the last length \(d_4\ne0\) in the last \(P\)-difference leaves a nonzero-leading polynomial of degree \(k-1\) for its base root \(x_4\). Thus these are divisor-many completions per five actual roots. The finitely many \(d_4\) at which \(F(w,d_4)\) is identically zero depend only on the four anchors, not on \(X\); indeed they are common roots of its \(w\)-coefficient polynomials. For these lengths choose \(x_4\in A\) first, then both endpoints \(X,y_3\) by the binary difference bound (unequal roots in case their difference value is zero). This costs \(O_{P,D,\eta}(M^\eta n)\) per four anchors. All branches are at the scale asserted.

For a fixed four-length polynomial, its specialization to \(d_3,d_4\) can be identically zero only when every coefficient vanishes at \((d_1,d_2)\). Pick one coefficient which is a nonzero polynomial. The map from the first four roots to \((d_1,d_2)\) is surjective over \(\mathbb C\), so the composite remains nonzero. By the Cartesian polynomial zero bound these exceptional first four anchors number \(O_D(n^3)\), and their completions cost \(O_{P,\eta}(M^\eta n^2)\) each (choose the third pair in full, then use the binary difference bound on the fourth). This proves the hypersurface version.

## 2. A five-root variant (pure cube)

For \(P(T)=T^3\), consider an adaptive polynomial \(F(w,d_4)\) picked after observing \(X\) as well. Suppose it has degree at most two in \(w\) (and bounded degree in \(d_4\)), and no factor depending only on \(d_4\) with a nonzero integer root. Then the same target bound holds. Replace real coefficients by polynomial-height rational ones **when that nonvertical condition is maintained**; a sufficient assumption is that the stated polynomial is already rational of polynomial height, or that it has nonvertical replacement in the kernel. Strip \(d_4\) factors as before.

In the nonzero-\(S\) case, the only possible common root in the resultant would lie on \((X+w)^3=X^3-\epsilon_3 S\). If the integer on the right is not a cube, the polynomial is irreducible over \(\mathbb Q\) and cannot share a root with the nonzero polynomial \(F(w,0)\) of degree at most two. If it is an integer cube, divisor counting of its fixed nonzero difference from \(X^3\) leaves only divisor-many exceptional \(X\) per four anchors. For those choose \(y_3\) and complete the scalar difference. A vanishing specialization \(F(w,d_4)\) would force one of the excluded vertical factors \(d_4-d_*\), so off that exceptional anchor set the same bounded completion argument applies. Without the nonvertical condition an adaptive \(F\) can assign one fixed fourth length per \(X\), with a different one on each \(X\), and the last exceptional-length argument of Section 1 no longer applies unchanged.

## 3. A larger polynomial cut involving ordinary and secant coefficients

For fixed cubic \(P(T)=aT^3+bT^2+cT+e\) define
\[
 H_1=\sum_i\epsilon_i d_i,\qquad H_2=\sum_i\epsilon_i(y_i^2-x_i^2),\qquad
 B=\sum_i\epsilon_i(3a x_i+b)d_i^2,\qquad C=\sum_i\epsilon_i d_i^3.
\]
For any fixed nonzero bounded-degree polynomial in the **four** numbers \(H_1,H_2,B,C\), its zero set in (1) has \(O_{P,D,\eta}(M^\eta n^5)\) actual lifts. The curve proof in [the two secant coefficients](algebraic-secant-coefficient-cuts.md) applies literally with this four-dimensional coefficient tuple: each missing increment is divisible by its true length. The first-two-pair coefficient map is dominant over \(\mathbb C\): after changing input to \((d_1,d_2,x_1,x_2)\), the Jacobian for \((H_1,C)\) in the lengths is \(3\epsilon_1\epsilon_2(d_2^2-d_1^2)\), and that for \((H_2,B)\) in the two bases is \(6a\epsilon_1\epsilon_2 d_1d_2(d_2-d_1)\). Thus the exceptional anchors have \(O_D(n^3)\) choices. The first resultant's verification with \(S\ne0\) uses \(d=O(X^{-2})\) on the diagonal branch as \(X\to+\infty\), so \(d,\,2Xd+d^2,\,(3aX+b)d^2,\,d^3\) all tend to zero. For \(S=0\) all four increments vanish on the diagonal. For the second resultant \(Z=O(d^{-1/2})\) as \(d\to0\) on the last-pair score curve; all four increments again tend to zero. The score curve for a fixed nonzero \(d_4\) is the same absolutely irreducible cubic in the two unchosen roots. Finally both exceptional-resultant counts remain exactly those of the two-coordinate proof. This extension couples ordinary and quadratic defects with actual secant coefficients; no coverage by one such hypersurface is deduced from large scalar energy.

## 4. A true integer obstruction to the five-anchor fake cusp (pure cube)

In the pure-cube five-anchor secant projection, with first two coefficient contributions \((P_0,C_0)\) and \(X=x_3>0\), the formal third-pair-only coefficient curve is
\[
        b=\beta-P_0=Xw^2,\qquad c=\gamma-C_0=w^3,\qquad w=Y-X.
\]
The kernel of polynomial substitution \(\mathbb Q[b,c]\to\mathbb Q[w]\) is exactly \((b^3-X^3 c^2)\): this absolutely irreducible cusp generates the prime ideal of the one-dimensional parametrized image. Thus a polynomial cut vanishing on every fake \(w\) necessarily contains this factor.

The **actual two-tail-pair** image cannot meet this cusp in the nonzero-score, nonzero-length branch. Indeed it satisfies
\[
 b=Xw^2+\delta Z d^2,\qquad c=w^3+\delta d^3,\qquad \delta=\epsilon_3\epsilon_4 .
\]
If \(b^3=X^3 c^2\) and \(c\ne0\), then \(c=v^3,\ b=Xv^2\) with \(v=Xc/b\) rational. The identity \(v^3=w^3+\delta d^3\) has no solution in nonzero rationals by Fermat's last theorem for exponent three. If \(c=0\), then \(b=0\), \(d=-\delta w\), and \(\delta Z=-X\). Positivity gives \(\delta=-1,\ Z=X,\ d=w\), so the two score contributions cancel and the first two chords had combined score zero, already handled. Therefore cusp factors can always be stripped from a bounded-degree five-anchor pure-cube condition without admitting any new genuine count. This removes the identically-zero specialization on the fake one-parameter image; it does not remove all nonzero specializations divisible by the cubic fake-score polynomial to order two or more.
