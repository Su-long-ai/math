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
