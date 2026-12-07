# Whole-surface planar heads: an early boundary directory and an exact high-genus fixture

**Unrestricted scalar eighth moment OPEN.** These statements are for the actual common pure surface in the [simultaneous head alternative](https://github.com/Su-long-ai/math/blob/ec90339e69cbdc183582e8a2f87092c7f5a1c5bd/checkpoints/original-same-surface-multihead-and-genus-three-gate.md). In contrast to the [cyclic sextic obstruction](./support-common-surface-at-most-one-cyclic-head.md), all four no-rational-puncture **planar** heads are geometrically compatible with high genus in every native pairing. There is an arithmetic price if these planes draw their directions from an early short directory, including a common infinity-boundary directory. Neither this receiver nor the fixture settles the moving-direction/high-rank problem.

## 1. Exact degree and infinity points before looking at the actual head

Let \(C\ne0\) and \(\mathcal V_C:\sum_{i=1}^4 X_i^3=CW^3\) be the genuine signed projective cubic threefold. Let \(S\) be a geometrically integral surface, not contained in infinity, of class \(mH\), with \(H\) the hyperplane class. Write \(F=0\) for its homogeneous degree-\(m\) defining section in \(\mathcal V_C\). For the \(i\)-th physical head let \(E_i=\mathcal V_C\cap\{W=X_i=0\}\), the Fermat infinity cubic of the three complementary slots.

If \(E_i\not\subset S\), the \(3\)-point infinity divisor of any actual plane cubic head component lies in the fixed set \(E_i\cap S_\infty\) of degree at most \(3m\). This determines its planar **direction** up to \(O(m^2)\) alternatives. Indeed the direction is the line at infinity in the three complementary variables; two distinct points determine it, while a single geometric point with total intersection multiplicity three specifies the flex tangent. The line still determines the direction when the three points are conjugate over \(\mathbb Q\), including the exact no-rational-infinity case. Thus if the induced infinity sections on \(E_i\), across the actual surfaces at different scores, belong to a short prescribed directory, so do the projected plane directions. It is not enough that each score chooses a short directory of its own.

For the general fibre-degree statement, let \(b_i\) be the order of \(F\) in the normal ideal \((W,X_i)\) at the generic point of \(E_i\) on \(\mathcal V_C\). In the generic head section \(X_i=xW\) the fixed component at infinity is \(b_iE_i\): its first normal term evaluated at \((W,X_i)=(W,xW)\) is not identically zero for variable \(x\). If \(e_i\) is the multiplicity of \(E_i\) in \(F|_{W=0}\), one has \(b_i\le e_i\); equality need not hold. The four curves \(E_i\) in the same Fermat cubic surface at infinity are distinct of degree three. Hence \(\sum_i b_i\le\sum_i e_i\le m\). If all generic components at the \(i\)-th head are plane cubics, the number of them is \(m-b_i\) by Bézout; this is the geometric degree of the relative constant field over the head line. In particular three geometrically integral generic planar head fibres force \(m=1\), since \(3(m-1)\le m\). Even that final hyperplane form need not have low native genus.

## 2. The exact real hyperplane fixture

On the genuine signed level \(C=-82\), take
\[
 S:\quad x^3+y^3+w^3+z^3=-82,\qquad x+2y+3w+4z=-20 .
\]
It contains the actual signed row \((1,2,-3,-4)\) with four distinct positive root magnitudes. The projective surface is smooth: at infinity the nonzero hyperplane offset rules out parallel projective gradients; in the affine chart a singularity would imply
\[
 (-20)^3/(-82)=(\epsilon_1+2\epsilon_2\sqrt2+3\epsilon_3\sqrt3+8\epsilon_4)^2
\]
for some independent signs. The right side is never rational, by its nonzero \(\sqrt6\)-coefficient in the biquadratic basis. Thus the surface is geometrically integral (also by connectedness of a smooth projective complete intersection). It has, in all four head projections, generic smooth plane genus-one fibres. To see why there are only finitely many singular heads, tangency of the plane to the fixed-head cubic reduces, by proportional gradients, to \((h-a_i x)^3=\Lambda(C-x^3)\) for one of finitely many constants \(\Lambda\) from the other three coefficients. This cannot be an identity when \(C\ne0,a_i\ne0\), by its quadratic and constant coefficients; and infinity tangency could make the projective curve singular only when \(h-a_i x=0\). Each generic fibre has **no rational infinity**: a rational point of the Fermat boundary has one zero coordinate and two opposite nonzero ones, by Fermat at exponent 3, and none can lie on a plane direction with three pairwise distinct coefficients.

In every native pairing fix the actual first binary cubic score \(g\). The other score is \(C-g\), so the normalized compact native fibre is the fibre product of the two elliptic maps to a line
\[
 E_g:\quad U^3+V^3=g,\quad (U,V)\longmapsto aU+bV
\]
and \(E_{C-g}\longrightarrow h-cU-dV\). All four coefficients are nonzero and their cubes remain pairwise distinct. Each map has degree 3 and three simple poles, with six simple finite branch values. For the first map the critical ratios \(U/V\) are \(\pm\sqrt{a/b}\) by the tangent condition; cubing the image values gives \(g(a^{3/2}\pm b^{3/2})^2\). The two nonzero cube constants are distinct, so precisely six distinct finite values occur, which by Riemann--Hurwitz are all simple. The same holds on the other side. The branch sets are disjoint for generic \(g\), for if a common value were \(\lambda\), then \(\lambda^3=c_1 g\), \((h-\lambda)^3=c_2(C-g)\) for two nonzero constants. As \(\lambda\) is transcendental over the coefficient field, substitution would yield a polynomial identity whose quadratic and constant coefficients force \(h=C=0\). For the same-sign versus cross partitions, using the true signed score split changes only the naming of the pairs and does not alter this argument.

Over the algebraic closure of the \(g\)-function field, the Galois closures of the two degree-three maps have disjoint branch loci and are linearly disjoint, since any common extension would be unramified over the projective line. Thus the degree-nine fibre product is geometrically integral. Riemann--Hurwitz gives \(2g_{\rm curve}-2=-18+36=18\), hence its normalization has genus **ten**, not at most two. This one genuine row and geometric fixture does **not** give a rich integer sample or an extremizer; it only prevents eliminating this case on the basis of native genus and the four planar-head labels alone.

## 3. Early fixed whole directions at original weights

There is also a receiver for genuine **whole affine hyperplanes**, without separately fixing one head. For arbitrary \(n\) true roots in height \(M\), put \(f(z)=z^3+\kappa z\), \(T=\sum_C m_C^2\) with the old nonnegative \(m_C\). An early menu of \(D\) projective directions in the four raw variables is fixed *before the whole exact score \(C\)*, but the intercepts and the choice of \(J\) total resulting hyperplanes can otherwise vary arbitrarily at every exact \(C\). Then their retained original paired weight is
\[
 I\ll L\sqrt{JD}\max(M^{1/4}n^2,n^{5/2})\sqrt T,\qquad L=M^{o(1)}. \tag{1}
\]
Indeed for one direction with all four coefficients active, after clearing denominators, the square sum of level/intercept counts is
\(\int_{\mathbb T^2}\prod_{i=1}^4|F_i(\alpha,\lambda_i\beta)|^2\), where the \(F_i\) are the literal signed Fourier sums on the real slots. Use Hölder of exponent four and \( \beta\mapsto\lambda_i\beta\) preserving Haar. The scalar \(\kappa\) is removed by the shear \(\beta\mapsto\beta+\kappa\alpha\) *after* this dilation for each separate norm. The sixth and tenth moment bounds of [Hughes--Wooley, Sections 1--2](https://arxiv.org/html/1911.12262) give by Cauchy
\[
 \int_{\mathbb T^2}|F_i|^8
 \le (\int |F_i|^6\int |F_i|^{10})^{1/2}
 \ll M^{1/2+o(1)} n^4 ,
\]
using the true sparse support, not the full-interval moment.

For three active coefficients, group actual triples by their linear intercept. Two different cubic scores leave at most \(L\) choices for the exact nonzero difference of the unused singleton scores; the total square of the linear-only group sizes is at most \(n^5\). Equal triple scores cost at most \(3n\) times the tilted ternary sixth bound \(Ln^3\) from [the early parallel-plane receiver](https://github.com/Su-long-ai/math/blob/6d0c765fe685b6e3675e3262051502d94148b4cd/notes/support-anchored-true-matching-second-moment.md). For two active coefficients, their pair banks have total square sizes at most \(n^3\), and the remaining opposite two-root score collision at any lag costs at most \(Ln^2\), by Cauchy and the binary divisor bound plus its true zero diagonal. For one active coefficient the score/intercept norm is \(n\) times the scalar third additive energy, at most \(Ln^4\) since each ternary score has at most \(Ln\) actual lifts. These give \(Ln^5\) in all zero-coefficient scopes, without applying Haar dilation to zero. Summing squares over the fixed \(D\) directions, then Cauchy over the \(J\) selected true intercepts and against the untouched opposite \(m_C\), proves (1).

At the critical height \(M\le n^{2+o(1)}\), (1) pays \(JD\le n^{\delta-\eta}\) on fixed excess \(T\ge n^{5+\delta}\). Alternatively the short score-independent boundary directory in §1 can be fed to the head-first receiver, with no new whole-direction inequality needed. There is no generic supply here of either early directory, and none of these estimates remove the high-rank planar residual for freely moving directions.

[Exact three-pairing fixture check](../experiments/check_support_whole_planar_boundary_and_native_genus.py).
