# The all-\(v=0\) degree-six surface with two ninth-degree components at every head

This is a structural payment for one supplied true-score surface stratum, not a supply and not the unrestricted scalar moment. Let \(X_H\subset\mathbf P^4\) be the smooth cubic threefold with affine score \(\sum_{i=1}^4\phi(x_i)=H,\ \phi(x)=x^3+\kappa x\). Let a rational geometrically integral surface \(W\subset X_H\) have divisor class \(6H_{\rm hyp}\). For each raw coordinate assume its fixed-pencil-base multiplicity is zero, and its geometric generic movable fibre consists of two degree-nine components cut by cubics on the ternary cubic surface. Write \(B_i\to\mathbf P^1_{x_i}\) for the quadratic Stein cover. If all four \(B_i\) have genus at least two, then an algebraically independent set of all six coordinate pairs is impossible. Dependent-pair surfaces are paid by the actual binary-score divisor estimate as in [the bounded four-head checkpoint](https://github.com/Su-long-ai/math/blob/10375209b849b4f5590a6196f03e6672e545a33a/checkpoints/original-bounded-four-head-surface-divisor.md). The genus-one cover case remains distinct.

## 1. Normalized cubic factors and the higher-genus norm form

On the complement of head \(i\), represent each cubic factor modulo the ternary cubic defining equation using the same normal monomial list including no chosen pure cube. Its restriction at the fixed Fermat curve at infinity is then the natural degree-three section, and two different such restrictions differ only if their selected top forms differ. Since the geometric head cover permutes the two components over a fixed supported boundary divisor, the two restrictions coincide after scalar normalization and are independent of \(x_i\). A nonzero common top coefficient may be normalized throughout. The full fibre product differs from the actual defining form by a constant scalar modulo the score cubic (the constant is fixed by the top restrictions).

The DVR proof in [the degree-four norm](original-quadratic-double-anchor-and-four-head-divisors.md#3-a-degree-four-double-sextic-head-has-a-rigid-norm) applies unchanged with cubics in place of quadrics: reduction of the ambient cubic gives an integral domain and the normalized monomial representatives stay nonzero modulo it. At finite places both normalized factors are integral. At infinity scale the three complementary coordinates by \(x_i\), divide each factor by \(x_i^3\), the ambient cubic by \(x_i^3\), and the defining form of \(W\) by \(x_i^6\). The relevant reduction is again integral, so the coefficient of a complementary degree-\(k\) monomial has growth at most \(x_i^{3-k}\). In a quadratic extension represented by a squarefree polynomial \(D_i(x_i)\), its anti-invariant part is \(\sqrt{D_i}\) times a polynomial: at any finite branch point a pole in that multiplier has order at least one and cannot be cancelled by the half-order of the square root. If the cover has genus at least two, \(\deg D_i\ge5\); thus any anti-invariant coefficient of complementary degree \(k\ge1\) must vanish. The common part of the two factors gives a global polynomial \(G_i\) of total degree at most three. On \(X_H\), after normalizing the defining section \(P\) once and absorbing constant scalars by square roots over \(\mathbf C\), we obtain
\[
                              P=G_i^2+A_i(x_i),\qquad \deg A_i\le6.         \tag{1}
\]
Here \(-A_i\) represents the actual nontrivial quadratic cover, so \(A_i\) is not constant.

## 2. Low-degree units on a binary cubic over the two fixed heads

Fix \(i\ne j\) and work over \(\mathbf C(x_i,x_j)\). The remaining projective binary cubic
\[
                   E_C:\ \phi(u)+\phi(v)=C,\qquad C=H-\phi(x_i)-\phi(x_j)
\]
is smooth at this generic \(C\). Its three infinity points are \(O,P_*, -P_*\), with \(O=(1:-1:0)\) the flex origin. Negation exchanges \(u,v\): the affine line \(u+v=\text{constant}\) passes through \(O\). In the pure case \(P_*\) has order three. In the nonpure case it has none of orders at most six. Distinctness excludes one and two, its tangent at \(P_*\) is not a flex, and writing \(\zeta\ne1\), \(\zeta^3=1\), the remaining tangent point is
\[
     R=\left(-\frac{\zeta C}{\kappa(1-\zeta)},\
                  \frac{C}{\kappa(1-\zeta)},1\right).
\]
Then \(2P_*=-R\); \(R\) is not fixed by negation, excluding order four. The tangent at \(R\) does not contain \(-P_*\): after applying its linear equation to \(-P_*\) the coefficient is \(3(\zeta^2-\zeta)v_R^2+\kappa(1-\zeta)\), nonzero generically. This excludes order five. The Hessian determinant at \(R\) is \(-144u_Rv_RC-24\kappa C\ne0\) generically, excluding order three for \(R\) and hence order six for \(P_*\).

By (1), \(G_i-G_j\) and \(G_i+G_j\) are units on the affine binary cubic with product \(A_j(x_j)-A_i(x_i)\ne0\). Each unit and its inverse, up to constants of the field, has a polynomial representative of degree at most three. Its order vector at \((O,P_*,-P_*)\) has entries in \([-3,3]\), sum zero, and \((e_{P_*}-e_{-P_*})P_*=0\). In the nonpure case the only nonzero order vectors are the opposite pair of sign variants of \((2,-1,-1)\) with coordinate \(2\) at \(O\). In the pure case we also have permutations of that pair and of \((3,0,-3)\). The first type gives constant multiples of inverse units
\[
             u+\zeta v,\qquad u^2-\zeta uv+\zeta^2v^2+\kappa
\]
with \(\zeta=1\) in the nonpure case. In the pure case the second type gives ratios of the distinct line units, with homogeneous cubic polynomial representatives proportional to \(L_\alpha^2L_\gamma\) and \(L_\beta^2L_\gamma\), where \(L_\alpha L_\beta L_\gamma=u^3+v^3=C\). This is checked by comparing the three divisors; remaining unit ratios are constant on the compact curve.

The cubic/cubic case is impossible: total degree at most three forces both multipliers to be constant in \(x_i,x_j\), by the nonzero top modulo the binary Fermat cubic. Their product is a nonzero scalar times \(C^2\), which has genuine mixed monomials, unlike \(A_j(x_j)-A_i(x_i)\). If both units are constants on \(E_C\), then \(G_i\) depends only on \(x_i,x_j\) modulo the global score equation. Equation (1) gives a genuine pair algebraic dependence on \(W\) (if it vanished identically, \(W\) would not be a proper divisor). These are paid.

## 3. Cross the remaining linear/quadratic unit representations

In the remaining case each representation of \(G_i\), modulo the global score equation, is half a sum of a linear unit with multiplier \(b(x_i,x_j)\) of degree at most two and a quadratic unit with multiplier \(c(x_i,x_j)\) of degree at most one. Degree bounds follow by looking at their distinct highest complementary pieces. The possible ambiguity from reduction in \(E_C\) is a constant multiple of the global score polynomial: the polynomial differences have complementary degree at most three, and the coefficient of a complementary pure cube in a polynomial of total degree at most three is constant.

Use all three choices \(j\ne i\) for a fixed \(G_i\). For any two slots \(r,s\), select the partition in which both belong to the initial pair (when one is \(i\)) or both belong to the complementary pair (when neither is \(i\)). No mixed cubic monomial supported exactly on those two slots can occur in that representation; adding the score cubic does not change such coefficients. In particular \(x_i u^2,x_j u^2\) vanish in every representation, forcing the multiplier \(c\) of the quadratic unit to be constant. Then
\[
                     b c\bigl(H-\phi(x_i)-\phi(x_j)\bigr)
                                   =A_j(x_j)-A_i(x_i)
\]
forces \(b\) constant too, by the highest mixed monomials of the nonconstant degree-one or degree-two part of \(b\) multiplied by \(x_i^3+x_j^3\). Thus \(G_i\) has a degree-at-most-two representative depending only on the two remaining slots, with nonzero squares of both. Choices \((i,j)\) and \((i,k)\) give different omitted coordinates; their low-degree representatives must actually agree, which is impossible. This excludes the all-higher-genus configuration.

## 4. A necessary infinity condition if a quadratic Stein base is elliptic

For genus-one covers the same coefficient bounds give instead a normalized norm \(P=G_i^2-D_i(x_i)L_i^2\), where \(G_i\) has total degree at most three, \(L_i\) at most one, and \(D_i\) degree three or four. At two independent doubled heads the degree of the generic projection \(W\to\mathbf A^2_{x_i,x_j}\) is divisible by four, because it factors through the product of their independent quadratic Stein covers. On the generic remaining cubic \(E_C\), the degree starts at \(18\) and subtracts the orders of \(P\) at its three infinity pts. Each order is even by either norm form: the two leading terms cannot cancel at an equality of valuations without making \(D_i(x_i)\) a square in the base field. Conjugate nonreal infinity places have the same order, so the **rational** opposite-coordinate Fermat vertex must have odd half-order at every independent pair of doubled heads. This is an extra coupling condition, not an exclusion of the elliptic cover case. All mixed \(v=1,2\) footprints lie outside the all-\(v=0\) conclusion.


## 5. Exclusion when the four elliptic Stein covers branch at infinity

Suppose all four squarefree elliptic discriminants in §4 have degree three. This configuration is impossible as well, unless the already paid coordinate-pair dependence occurs. There is no positivity assumption on the original coordinates.

With \(t\) the homogeneous coordinate vanishing at infinity, depressed variables give the ambient equation
\[
     F_\infty+\kappa t^2\sum_i x_i-Ht^3=0,\qquad F_\infty=\sum_i x_i^3 .
\]
It agrees with the Fermat surface to first order. Compare the four normalized norms modulo this equation. Because each degree-three discriminant homogenized to degree four contributes a factor \(t\), all \(G_i\) have one common cubic top \(G_0\) on the Fermat surface, after changing signs. This top is nonzero; otherwise the section vanishes on all of infinity, a divisor component distinct from \(W\). Let \(D=(G_0=0)\) on the smooth Fermat surface, with its scheme multiplicities. Write \(a_i\ne0\) for the leading coefficient of the \(i\)-th discriminant, and \(\ell_i\) for the top homogeneous linear form of \(L_i\). The first-order comparison yields, as sections **on the Cartier divisor scheme** \(D\),
\[
               a_i x_i^3\ell_i^2=a_j x_j^3\ell_j^2 \qquad (i,j=1,\dots,4).       \tag{5}
\]
Indeed the difference before restriction is divisible by \(G_0\), from the first-order term in the difference of \(G_i^2\) and \(G_j^2\). Every \(x_i\) is nonzero generically on every component of \(D\): a component with \(x_i=0\) would be the whole irreducible plane Fermat curve at that head, making its fixed-pencil-base multiplicity positive, contrary to \(v_i=0\).

Consider an irreducible component \(C\) of \(D\) outside the common zero set of the \(\ell_i\). By (5) every \(\ell_i\) is then nonzero generically there, and every \(x_i/x_j\) is a square in \(\mathbf C(C)\), since its cube is a square. The finite map from the degree-six Fermat surface to the degree-three Fermat surface given by squaring all four homogeneous coordinates therefore has a component above \(C\) mapping birationally to \(C\): choose rational square roots of the three ratios in its function field. Pullback of the hyperplane bundle is twice the hyperplane bundle upstairs. Consequently \(\deg C\) is even, by the degree formula on the normalizations. But \(\deg D=9\), so at least one odd-degree component lies in the common zero set. Thus the span of the four forms \(\ell_i\) has rank at most two.

For rank two write \(\ell_i=\lambda_i L+\mu_i M\) using independent linear forms \(L,M\). On a component outside their common kernel, if their projective ratio is constant, all nonzero \(\ell_i\)'s are proportional there and (5) makes all coordinate ratios constant, impossible on a curve. Otherwise set \(s=L/M\); dividing the Fermat equation using (5) gives the rational-function identity
\[
                      \sum_i \frac{1}{a_i(\lambda_i s+\mu_i)^2}=0 .
\]
At every distinct finite pole, the terms in that direction must cancel. Terms in the direction of the constant linear polynomial must likewise sum to zero once the finite poles have canceled. Each represented direction needs at least two terms, so rank two forces two pairs. The cancellation within each pair, put back in (5), implies \(x_i^3+x_j^3=0\) within both pairs. Such a component is a line over \(\mathbf C\), contradicting its even degree. In rank one a component outside the common plane is also impossible, by the constant-ratio argument. Therefore for ranks one and two the whole support of \(D\) lies in their common linear kernel.

A rank-two kernel is a line. If that line \(J\) is in the surface, then \(D=9J\), impossible since \(D\cdot J=3\) and \(J^2=-1\); if it is not in the surface there is no curve support at all. In rank one let the common plane be \(L=0\). Its scheme section \(B_L\) has no repeated line: if it did, the gradient of the cubic along that line could only have a transverse component, a quadratic which vanishes somewhere on the projective line, contradicting smoothness. If \(B_L\) is irreducible, degree gives \(D=3B_L\). If it is a line \(J\) and conic \(Q\), then \(J^2=-1,\ Q^2=0,\ J\cdot Q=2\); intersecting \(D\) against each yields coefficient three on both. If it is three distinct lines, the intersection matrix has diagonal \(-1\) and off-diagonal \(1\), and gives the same answer. Thus \(D=3B_L\) and \(G_0\) is proportional to \(L^3\) on the surface.

Write \(\ell_i=c_iL\). Now (5), as a scheme equality, allows division by \(L^2\) followed by restriction to \(B_L\). Hence all \(a_i c_i^2x_i^3\) agree on \(B_L\). If all \(c_i\ne0\), every coordinate ratio is constant along each component, impossible. If some but not all vanish, every component lies in a coordinate plane \(x_j=0\) with \(c_j\ne0\), again prohibited by \(v_j=0\). The only remaining case is rank zero from the outset, or all \(\ell_i=0\). Then \(L_i\) is constant, and the degree-three discriminant term depends only on \(x_i\). The norm-unit proof in §§2–3 applies verbatim: that part requires the nonconstant univariate terms, not any genus hypothesis. This pays the four degree-three elliptic discriminants. The argument does not cover degree-four elliptic discriminants or their mixtures with other heads.


## 6. Two higher-genus heads already suffice for an arithmetic payment

Only two distinct heads \(i,j\) need the univariate norm form (1); all other heads may be arbitrary. Keep the degree-six class and \(v_i=v_j=0\) with those two double ninth fibres. The unit calculation in §2 works on the same generic binary cubic. Constant units give the already paid coordinate-pair dependence; the pure cubic/cubic unit case is impossible by the same genuine mixed \(C^2\) term. Thus the two units in the remaining case have linear and complementary quadratic forms and their product is a polynomial multiple of \(C=H-\phi(x_i)-\phi(x_j)\); the polynomial degree bounds on those multipliers do not use any third head. In particular
\[
             H-\phi(x_i)-\phi(x_j)\mid A_j(x_j)-A_i(x_i).                 \tag{6}
\]
The \(A_i,A_j\) here may have absorbed nonzero constant scalars over \(\mathbf C\). Undoing an individual constant scaling does not affect the conclusion below.

Because \(\phi\) is monic cubic, each univariate polynomial \(A_j(x_j)\) has a unique expansion \(\sum_{k=0}^2 x_j^k Q_k(\phi(x_j))\). Reduce (6) in the monic polynomial \(\phi(x_j)-(H-\phi(x_i))\) over \(\mathbf C[x_i]\); its coefficients of \(x_j^1,x_j^2\) must vanish. Since \(H-\phi(x_i)\) is nonconstant, \(Q_1=Q_2=0\). Interchanging \(i,j\) gives the same result for \(A_i\). Hence the original rational norm term at each head is \(Q(\phi(x_i))\) with \(\deg Q=2\): its degree must be at least five for the higher-genus Stein cover and at most six by §1. We may work with the original rational normalized factor coefficients, of polynomial height in \(M\): a fixed normalized term is recovered from the two factors over the quadratic extension by their symmetric coefficient expressions. As in the arithmetic normalization of [the quadratic-anchor note](original-quadratic-double-anchor-and-four-head-divisors.md), the factors and the normalization have bounded-degree polynomial-height equations, by a fixed-size coefficient identity and factor-height bounds. Equivalently, one may recover the rational normal-form combinations from finitely many nonsingular specializations with bounded heights.

For a nonexceptional true rational head having a rich rational component, this says that \(-Q(\phi(x_i))\) is a rational square. Clear its fixed polynomial-height denominators by multiplication by a square; then for the original **integer** score \(T=\phi(x_i)\) one obtains an exact integer equation
\[
 y^2=aT^2+bT+c,\qquad
                 (2aT+b)^2-a(2y)^2=b^2-4ac\ne0 .
\]
The nonzero discriminant is necessary for geometric nontriviality of the actual quadratic Stein extension. All coefficients and both integer coordinates have polynomial height. If \(a\) is a square, factor the last expression over the integers. Otherwise separate its square part and use the norm in the resulting quadratic field. An element of this fixed nonzero norm generates an ideal dividing the nonzero rational norm ideal, giving \(M^{o(1)}\) choices uniformly by the divisor bound (this does not assume a principal ideal class). Each principal ideal's generators of the indicated polynomial height differ by \(O(\log M)\) units uniformly: an imaginary quadratic field has boundedly many units; a real quadratic unit larger than one is uniformly bounded away from one, and both conjugates of the element are bounded above and below using the norm. Thus there are \(L\) scores and at most \(3L\) actual raw heads. Exceptional bad specializations are bounded as in the original factor argument. Each such head has at most \(Ln\) actual complementary triples, so weighting by the untouched \(r_H\) and summing over true \(H\) costs \(Ln^5\).

In particular the unramified elliptic degree-four residual of the all-\(v=0\) class needs at most one higher-genus head. The argument does not constrain a single isolated higher-genus head against elliptic companions.


## 7. Jointly two-head anti terms: a squareclass test on the true binary cubic

The preceding payment extends to two possibly elliptic heads if their anti multipliers depend only on the two chosen raw heads. Precisely, use normalized norms
\[
               P=G_i^2-D_i(x_i)L_i(x_i,x_j)^2
                =G_j^2-D_j(x_j)L_j(x_i,x_j)^2
\]
over \(\mathbf C\) on the four-score hypersurface, with rational underlying discriminants \(D_i,D_j\) of degrees between three and six. The permitted univariate anti when the genus is at least two can also be used here. Constants absorbed into \(D_i\) do not affect geometric squareclasses. The norm multipliers are assumed nonzero; their degrees are at most one for the elliptic case and zero for the higher-genus normal form.

On the complementary binary \(E_C\), \(D_iL_i^2-D_jL_j^2\) is a nonzero constant of its ground field: its vanishing as a function of two independent raw heads would equate the two independent geometrically nonsquare univariate squareclasses. Consequently \(G_i\pm G_j\) are units as in §2. If both are constant on \(E_C\), then the norm depends only on the two heads and gives the paid pair dependence. In every other case the product is divisible by \(C=H-\phi(x_i)-\phi(x_j)\), whether linear/quadratic or, in the pure case, cubic/cubic. The original degree bounds make their multipliers polynomial as in §3. Hence the two univariate discriminants have the same squareclass on the **other** smooth binary curve \(C=0\): neither multiplier vanishes identically on that degree-three curve. Exclude the fixed \(H\)'s where \(C=0\) is singular by the already available binary-score bound.

We record the direct branch count for this squareclass comparison. For any \(a,b\) with \(\phi(a)+\phi(b)=H\), at most one of \(a,b\) is critical for \(\phi\). At the resulting smooth point of \(C=0\), write \(e_a,e_b\) for the multiplicities of \(a,b\) in their scalar \(\phi\)-fibres. The respective orders of \(x_i-a,x_j-b\) are \(e_b,e_a\): one is \(1\), and the equation gives the other. If \(m_a,m_b\in\{0,1\}\) indicate membership in the two squarefree branch sets, equality of squareclasses requires
\[
                              m_a e_b\equiv m_b e_a\pmod2 .
\]
A raw root of even multiplicity cannot be a branch root, by choosing a regular complementary root. For every true score value \(t\) that contains a branch root, this relation therefore requires **all odd-multiplicity roots** of \(\phi(X)=t\) and of \(\phi(Y)=H-t\) on their respective sides to be branch roots. The regular cubic fibre has three such roots, and the critical one has one (this includes the pure triple root). Since the two sides cannot be simultaneously critical for smooth \(C=0\), each occupied matched score contributes \((3,3),(3,1)\), or \((1,3)\). Each discriminant has degree at most six, so there are at most two occupied scores: if there were three then all contributions would be mixed and both side totals would have to be six, impossible since each side sum is odd. For any one discriminant, the occupied scores are Galois invariant. Its squareclass is therefore, up to a rational scalar, the squareclass of
\[
                                 \prod_{t\ {\rm occupied}} (\phi(x)-t)
\]
with a rational polynomial of degree at most two in the **score**. Coefficients have polynomial height: recover its degree-at-most-two monic coefficients by taking the distinct \(\phi\)-values of the bounded-degree discriminant roots and taking their elementary symmetric functions (the bounded-height discriminant follows as in §6).

When one Stein discriminant has degree at least four, exactly two occupied scores are necessary. If both degrees are three and we are in the four-double-ninth, all-\(v=0\) class, the two odd discriminants are already excluded by the infinity parity argument: on a third geometric ninth head curve the total infinity degree is nine, yet at each infinity point at least one of those two heads has its full pole, and that pole order must be even. Thus in the surviving current class the required polynomial in the score is quadratic and has distinct roots. The actual square-specialization condition, including its rational scalar, now gives precisely the quadratic norm payment of §6. This branch leaves open the configuration in which every potentially useful pair has an anti multiplier involving one of the other slots.
