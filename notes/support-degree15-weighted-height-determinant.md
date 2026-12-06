# The degree-fifteen carrier with a high weighted equation height is globally paid

On a genuine geometrically integral two-slope, double-boundary carrier of weighted degree seven, \(S\) has actual projective degree fifteen on the true fixed-cubic level. The [low-degree curve deletion](https://github.com/Su-long-ai/math/blob/c3e5725abea89868531db4faf19b429c04b63d32/notes/support-two-boundary-all-fixed-cubic-twisted.md) has already paid every actual line, conic and cubic on \(S\) by \(M^\epsilon n\), apart from globally paid exceptional levels. The universal Salberger degree-fifteen affine count retains \(M^{2/\sqrt{15}+\epsilon}\), slightly too large for arbitrary small excess at the critical \(M\asymp n^2\). This note pays one more actual range via the height-sensitive determinant of Castryck–Cluckers–Dittmann–Nguyen; it does not remove the uniform low-height case.

Take a bounded-size integral affine-linear projection of the physical \(\mathbb A^4\) to \(\mathbb A^3\) which is finite and birational on the projective closure (with the same homogenizing coordinate). Such projections exist: a generic infinity center is outside S and the true generic double point locus has dimension at most one by the incidence of pairs and their direction at infinity. Its non-birational exceptions cut a proper algebraic locus of bounded degree, so a bounded integer center suffices. Projection preserves integral points, increases their affine height by a bounded factor, and preserves raw degree fifteen on the image. Let \(f=f_0+\cdots+f_{15}\) be this image's primitive irreducible equation, split into homogeneous parts in the three affine projected coordinates. Define
\[
                H_M(f)=\max_{0\le k\le15} M^{k-15}\|f_k\|_\infty .
\]
This is the weighted height of the **primitive** projected equation. In particular \(H_M(f)\ge\|f_{15}\|_\infty\); it is not the unweighted coefficient height of all f. With one such genuine bounded projection, the total actual rows on \(S\) are at most
\[
        M^\epsilon\big(n+A^2+A M^{1/4}\big),\qquad
        A=1+ M^{1/\sqrt{15}}H_M(f)^{-1/(2\cdot15^{3/2})}.        \tag{1}
\]
Consequently the whole surface costs \(M^\epsilon n\) when \(M\le n^{2+o(1)}\) and
\[
                          H_M(f)\ge M^{30-\frac{15}{2}\sqrt{15}+o(1)}.
\]
In particular top height at least M suffices, as do large lower coefficients after their explicit normalizing powers.

## The actual coefficient gain

One may assume that \(\|f\|\le M^{O(1)}\). Indeed on actual projected tuples form the monomial evaluation matrix for degrees at most fifteen. If its kernel is one-dimensional, Cramer's rule gives the height bound for the primitive f. Otherwise choose any g independent of f in that fixed-degree kernel. Its pullback properly cuts \(S\) into curves of bounded total degree, whose actual rows cost \(M^\epsilon n\) by the already paid degree-at-most-three pieces and ordinary affine curve bounds in degree at least four. This case already implies (1).

By a bounded translation of the projected affine variables, arrange \(f_0\ne0\); this does not change \(H_M(f)\) by more than bounded multiplicative factors, since both changes of coordinates preserve the normalized coefficient box up to a fixed-degree constant. Choose a prime \(H\asymp M\) not dividing \(f_0\), possible uniformly by the polynomial height bound and plentiful primes in a fixed factor window. Put
\[
           F_H(X_0,X_1,X_2,X_3)
              =\sum_{k=0}^{15} H^k f_k(X_1,X_2,X_3)X_0^{15-k}.
\]
This is absolutely irreducible and primitive: over the rationals it is the ordinary homogenization after an invertible change, and only H could divide all its coefficients despite f primitive. The constant affine term prevents that possibility. Every projected actual integer point \((z_1,z_2,z_3)\) gives the projective point \([H:z_1:z_2:z_3]\) of height \(O(M)\) on \(F_H\). Equally importantly, \(\|F_H\|\asymp M^{15}H_M(f)\).

Apply [Castryck–Cluckers–Dittmann–Nguyen, Theorem 3.1.1 and §4.2.1](https://arxiv.org/pdf/1904.13109#page=17) with projective surface dimension two. It produces an auxiliary homogeneous form, not divisible by \(F_H\), of degree
\[
 O\left( M^{3/(2\sqrt{15})}\|F_H\|^{-1/(2\cdot15^{3/2})}(\log M)^{O(1)}
                     +(\log M)^{O(1)}\right)
   \ll_\epsilon M^\epsilon A .
\]
Here their bad-prime factor is \(O(\log (2+\|F_H\|))\) for fixed degree. The \(M^{15}\) part of the norm gives the ordinary affine exponent \(1/\sqrt{15}\); the remaining weighted norm gives the displayed extra power. This combines their explicit homogenizing trick with their homogeneous norm estimate, and does not presume a height dependence on unweighted lower coefficients. Specializing \(X_0=H\) gives an affine aux polynomial not divisible by f (homogenization would otherwise give divisibility by \(F_H\)). Pulling it back to the real \(S\) cuts a proper divisor, a union of curves of total degree \(O_\epsilon(M^\epsilon A)\), and contains all its actual affine points.

## Paying the genuine divisor

The already proved actual degree-at-most-three bound applies to their union on \(S\). For the rest the uniform affine curve bound of [Binyamini–Cluckers–Novikov, Theorem 2](https://arxiv.org/abs/2302.04209) in fixed ambient dimension gives \(O(d_i^2 M^{1/d_i}(\log M)^{O(1)})\) for each geometrically integral degree-\(d_i\) piece. If a piece is not defined over \(\mathbf Q\), its rational points lie at conjugate intersections and the same \(d^2\) payment suffices when aggregated by rational components. For \(d_i\ge4\), \(d_i M^{1/d_i}\ll M^{1/4}+d_i\): below \(\log M\) the function is decreasing, and above \(\log M\) the exponential factor is bounded. The bounded total degree gives exactly the last two terms of (1). To make \(A\le M^{1/4+o(1)}\), the height exponent is \(2\cdot15^{3/2}(1/\sqrt{15}-1/4)=30-\frac{15}{2}\sqrt{15}\).

All statements are for the same actual raw tuples on a supplied carrier. No top-height lower bound for every carrier, nor a source for a short menu of such carriers, is claimed. In particular a genuine carrier with normalized projected weighted height much smaller than \(M^{0.9526\ldots}\) is not paid at the fifth-power endpoint by this argument.


## A genuinely scaled low-height family exists

This demonstrates the missing hypothesis is not automatic from bounded weight and genuine roots. It is not an energy counterexample. For pure cubes use
\[
 (x,y;u,v)=(8,2;16,23),\quad (J,K,G)=(6,-7,504),\quad t_0=8575,
\]
and
\[
 F(J,K,G)=J(G-8575)(G-503)+KG+JK(-1194+J+K+JK).
\]
Both literal boundaries and their nonzero slopes hold, and the given actual four roots satisfy the equation. The J- and K-degrees are two and the genuine weighted degree is seven. It is geometrically irreducible: as a quadratic in K the leading coefficient is \(J(1+J)\), the linear coefficient \(G+J(-1194+J)\) is coprime to the leading and constant coefficients in the coefficient ring, and the discriminant at \(J=1\) is the separable quadratic \((G-1193)^2-8(G-8575)(G-503)\). A polynomial square over the fraction field would specialize to a polynomial square here, which it does not. As a quadratic in J, the discriminant at \(K=1\) is \(((G-8575)(G-503)-1193)^2-8G\), also nonsquare by the degree of a difference of two squares. Thus it meets the true two-slope assumptions of the raw degree calculation.

Scale the four actual roots by an arbitrary positive integer \(L\), hence \(t=t_0 L^3,\ J,K\) by L, and G by \(L^3\); scale the carrier equation by these same weighted substitutions. Its projective raw surface is the actual affine dilation of the fixed genuine degree-fifteen surface, not a modular approximation. For any fixed bounded affine projection, its degree-k primitive equation coefficients before fixed-coordinate translations are proportional to \(L^{15-k}f_{k,0}\). The content divided out is bounded by the nonzero fixed leading coefficient of the base projected surface, and the finitely many bounded projections only change this constant. Thus \(H_M(f)\asymp1\) at \(M\asymp L\), including bounded translations. For each L one may add entirely unrelated genuine integers to the four-root alphabet so \(n\asymp\sqrt M\) without changing the carrier's admission of these four roots. This does not assert many actual rows on any member. The [actual scaled regression](https://github.com/Su-long-ai/math/blob/bb8869b77da00eb7b3b6decb9934f7aff0bf9888/experiments/degree15_scaled_low_height_regression.js) verifies 105 literal scales and 1,357 boundary identities.


For this fixture a fully literal projection is \((x,y,u)\). Set \(g=x^3-y^3,\ j=x-y,\ q_+=x^2+xy+y^2,\ A=8575-g+u^3\). On the exact raw level divide the carrier by its literal gap factors; the remaining equation in \(v\) is \(a v^2+b v+c=0\), where
\[
 a=g-503,\qquad b=ua-(1+j),\qquad
 c=u^2a+q_+-1194+j+(1+j)u .
\]
Together with \(v^3=A\) its eliminant is
\[
 f_0^{\mathrm{proj}}=c^3+b^3 A+a^3 A^2-3cabA.
\]
The projection center is off the cubic threefold. At the actual projected point \((8,2,16)\) the first polynomial is \((v-23)(v+32)\) and the second has three distinct roots, of which only 23 is common. The finite projection therefore has generic degree one: two generic branches would both persist at this point with distinct cubic roots. Its highest-degree part is \(g^5=(x^3-y^3)^5\), obtained directly in the norm formula from the terms \(a\sim g,b\sim u g,c\sim u^2g,A\sim u^3-g\). Thus the eliminant already has exactly genuine degree fifteen, giving an explicit projection instance independent of abstract existence of bounded centers.


## A true single short-gap class is also paid, without the weighted-height hypothesis

Suppose instead that the actual rows of the same degree-fifteen surface under consideration have their literal physical gap \(J=x-y\) in one integral progression of length \(H\), not an interval necessarily of stride one. On this supplied subset put \(J'=(J-J_0)/d\) for its actual stride \(d\ne0\), and work with this integer coordinate and the other unchanged integral physical coordinates. Any genuine affine interval is the special case \(d=1\). This is an invertible affine coordinate change over \(\mathbf Q\) and preserves the raw degree. One can choose an integral bounded-coefficient generically birational projection to three coordinates **preserving \(J'\)**: choose a generic infinity center in the \(J'=0\) plane avoiding the actual infinity curve; the pair-incidence locus with the same \(J'\) has dimension at most three, so for a generic such center its double points occupy dimension at most one. The remaining affine height bounds are \(O(M)\).

There is an exact bound on the resulting infinity weight loss. With the original weight conventions, the top part of \(F\) is
\[
                  (A_0J+B_0K)G^2+C_0J^2K^2G,\qquad
                        (A_0,B_0,C_0)\ne(0,0,0).
\]
On the smooth Fermat cubic surface at infinity, write the two real cofactor forms as \(Q_+,Q_-\); then \(G=JQ_+=KQ_-\). After removing the exact literal J and K boundaries, the leading raw divisor equation there is
\[
                      Q_+\left[(A_0J+B_0K)Q_-+C_0 J^2 K\right].
\]
The section \(J=0\) of the Fermat cubic surface consists of three distinct lines with multiplicity one. At its line \(K=0\), both cofactor forms are units generically, and \(K/J=Q_+/Q_-\) varies. Thus the multiplicity in the displayed divisor is one if \((A_0,B_0)\ne(0,0)\) and three otherwise. At either of the two other lines K is a unit, and \(Q_-=JQ_+/K\). The generic order is one if \(B_0\ne0\) and two otherwise; for the latter case \(Q_+/K^2\) varies so no farther cancellation is possible. The total multiplicity-degree of components in \(J=0\) is therefore
\[
                       r=\begin{cases}
                         3 & B_0\ne0,\\
                         5 & B_0=0,\ A_0\ne0,\\
                         7 & A_0=B_0=0 .
                         \end{cases}
\]
The rescaling and affine translation preserve this infinity count. Projection retaining \(J'\) is finite birational and sends each such infinity line isomorphically to the line \(J'=0\) in the projected infinity plane. No other component is mapped into that line. By pushforward of the infinity section, \(r\) is exactly the highest common power of \(J'\) in all top homogeneous terms of its projected degree-fifteen equation.

Use [Salberger, Theorem 1.2 and Notation 1.1](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/plms.12508) for the actual box \((1,H,M,M)\) (bounded factors are immaterial). The monomial parameter \(T\) is at least \(H^r M^{15-r}\), since such a top monomial has exponent \(r\) on \(J'\), and \(V\asymp HM^2\). Thus the raw auxiliary intersection has total degree, up to logarithms,
\[
                A\ll 1+\left(M^2(H/M)^{1-r/15}\right)^{1/(2\sqrt{15})}.
\]
The same genuine curve count used in (1) applies. In particular at critical height the true \(J\)-class costs \(M^\epsilon n\) if
\[
           H\le M^{1-\sigma},\qquad
           \sigma\ge \frac{2-\sqrt{15}/2}{1-r/15}+o(1).
\]
Uniformly one may use \(\sigma>0.12\). A true \(J\) residue modulo \(d\ge M^{0.12}\), for example, suffices. This is a **supplied single residue or interval** on a common physical carrier, not a claim that arbitrary splitting into all such classes is free or that the original positive mass supplies this coordinate restriction.
