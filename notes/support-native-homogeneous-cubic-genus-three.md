# Same-character CM differentials exclude native genus three on pure homogeneous cubic carriers

**Unrestricted scalar fifth-power bound OPEN.** This is a geometric cut on a supplied pure-cube carrier. It concerns the **native chord-score** fibre, not a fixed-raw-head slice, and complements [the general affine quadric cut](https://github.com/Su-long-ai/math/blob/366199b7dd5a3690c8d77d3a163081aee61e797b/notes/support-native-nonhomogeneous-quadric-genus-three.md) and [the direct homogeneous quadric calculation](https://github.com/Su-long-ai/math/blob/ef11d39e0fc8fbca7e25ebd65d84515d03979f5a/notes/support-pure-homogeneous-raw-quadric-native-genus.md).

Write
\[
       A=x^3-y^3,\qquad B=z^3-w^3,\qquad A-B=C\ne0 .
\]
Let an actual geometrically integral raw surface on this level be a full complete intersection with one homogeneous raw equation \(Q_d(x,y,z,w)=0\) of degree \(d\le3\). In degree three also allow \(Q_3(x,y,z,w)=D\) with any constant \(D\): the diagonal cube-root action still preserves the actual surface. Assume the actual two chord projections dominate. None of the remaining pure native genus-three shapes \((3,3),(3,6),(3,9)\) from [the partial-level theorem, §3](https://github.com/Su-long-ai/math/blob/6d78c271f878d1f2f860bffde1ebfcd8399c4c32/notes/support-native-genus-three-partial-level.md) occurs on such a carrier. This includes the case in which the geometric generic native fibre is disconnected. The underlying first argument is degree-free on any diagonal-stable geometric generic component with independent actual chord factors and a nonconstant third elliptic \(j\).

## 1. The stable component is impossible in any raw degree

Put \(a=A,b=a-C=B\), and let \(X\) be the smooth normalization of a geometric generic component. On each actual chord elliptic \(E_a:x^3-y^3=a,\ E_b:z^3-w^3=b\), the automorphism \(\sigma\) multiplies **both** raw coordinates by the same primitive cube root \(\omega\). On the raw carrier its diagonal action has order three, fixes the real function \(a\), and permutes the geometric generic native components. Suppose it stabilizes \(X\). Its action on \(X\) is nontrivial since the first actual chord projection is nonconstant. It extends to the smooth proper normalization and is equivariant for both actual maps to \(E_a,E_b\).

As in [the native polarized result, §§2,4](https://github.com/Su-long-ai/math/blob/149f37cc05aaaf946c2ca090e5f2cf95394b16eb/notes/support-native-genus-three-polarization-inertia.md), the two genuine CM elliptic images in \(J_X\) are independent on the unpriced pure stock, and their polarization complement \(B_3\) is elliptic with nonconstant \(j\). The two chord differentials are \(dx/y^2,dz/w^2\) in these charts, so **their two independent pullbacks have the same character \(\omega^{-1}\)**. The two images in \(J_X\) are individually preserved by equivariance; the third factor is preserved by functoriality of the polarization complement. Its geometric endomorphism ring is \(\mathbb Z\), since a CM \(j\) is constant. Thus the order-three action is trivial on it and yields an invariant differential. There is no need to choose a rational origin on \(X\) or to infer that any particular raw point is fixed.

Let \(Y=X/\langle\sigma\rangle\). The invariant differential gives \(g(Y)\ge1\); \(g(X)=3\) and tame Riemann–Hurwitz give \(g(Y)=1\) and exactly two totally ramified places \(P,Q\). A degree-three cyclic Kummer cover with two such places has opposite exponents \(1,2\), since the corresponding rational function has degree-zero divisor modulo 3. In particular the two nontrivial character line bundles of \(\pi_*\mathcal O_X\) have degree \(-1\): take \(L^3=\mathcal O_Y(P+2Q)\) and the two lines are \(L^{-1},L^{-2}(Q)\), from the ordinary integral closure at the two ramification points. Finite duality yields the two nontrivial \(\pi_*\omega_X\) lines of degree one (with inverse characters), since \(g(Y)=1\). See [Pardini, *On the period map for abelian covers*, equations (1.1)–(1.3)](https://www.numdam.org/item/ASNSP_1998_4_26_4_719_0.pdf#page=5). Riemann–Roch on \(Y\) therefore gives **one** differential in each nontrivial character, contradicting the two actual same-character forms above.

## 2. Count actual components before taking a quotient

On the geometric \(E_a\times E_b\), the total raw projection degree in either direction is at most \(3d\): freeze the other chord point and intersect its cubic mate with the actual equation of degree at most \(d\). We only count the closure of the original affine curve, not artificial one-sided boundary components. Every generic component is conjugate over \(\mathbb Q(a)\) because the original surface is integral; hence each has the same actual projection degrees, each at least three on the posited primitive genus-three stock. With \(d\le3\) there are at most three components. If the selected one is fixed by \(\sigma\), §1 applies. Otherwise there are exactly three, cyclically permuted, and necessarily \(d=3\) and both total projection degrees equal nine. This can only be the remaining primitive \((3,3)\) shape.

In that last case each pure-pair cubic \(Q_{30},Q_{03}\) is nonzero at all three corresponding Fermat infinities. Otherwise a generic finite point of the other chord would lose at least one of its nine projective intersections to infinity. Thus the closure of the affine divisor has no one-sided boundary. At each of the nine double-infinity corners the local initial form has degree three, specifically the restriction of \(Q_3\) to the join of the two corresponding Fermat directions, with nonzero end coefficients. The constant \(D\) only enters after multiplying by two local cube homogenizers (total order six). For explicit coordinates use \(u,v\) the local homogenizers and \(U_i,V_j\) the two direction vectors: the initial form is
\[
                               Q_3(v U_i,u V_j).
\]
At each corner \(\sigma\) acts by \((u,v)\mapsto(\omega^{-1}u,\omega^{-1}v)\). It fixes the corner and cycles the three global components, so all three pass through it. Total multiplicity is exactly three, hence each contributes one smooth local branch. Scalar action on the tangent space means the three tangents agree. Thus **all nine** binary cubic restrictions are perfect cubes.

## 3. The nine-line cubes force a single linear cube modulo the actual scores

Over algebraic constants choose \(U_i=(1,\omega^i),V_j=(1,\omega^j)\). Write \(Q_3=Q_{30}+Q_{21}+Q_{12}+Q_{03}\) by pair degrees. Read one full row of nine-line data with a fixed root of its \(Q_{30}\) value: \(Q_{21}\), linear in the second pair, gives a linear form \(\ell_B\) whose cube agrees with \(Q_{03}\) at its three infinity directions. In one full column \(Q_{12}\) now gives a compatible linear \(\ell_A\) with the analogous property. Both are nonzero at all three directions. Consequently
\[
                 Q_{30}=\ell_A^3+\mu A,\qquad
                 Q_{03}=\ell_B^3+\nu B
\]
as binary cubics. There is no need to descend these geometric constants to \(\mathbb Q\).

Normalize the mixed coefficients at each \((i,j)\) by
\[
  M_{ij}=\frac{Q_{21}(U_i,V_j)}{3\ell_A(U_i)^2\ell_B(V_j)},\qquad
  N_{ij}=\frac{Q_{12}(U_i,V_j)}{3\ell_A(U_i)\ell_B(V_j)^2}.
\]
A perfect cube gives \(M_{ij},N_{ij}\in\mu_3\), \(M_{ij}N_{ij}=1\). The initial row and column give \(M=N=1\). If \(\ell_B\) has two active monomials, on any given row the linear form with values \(M_{ij}\ell_B(V_j)\) must be a common phase times \(\ell_B\): phases equal at two points fix the form; if the three are all distinct, they have the form \(c\omega^{\pm j}\), and multiplying a two-active affine Fourier mode by them creates the prohibited third mode. Thus the phase read at the initial column makes every row trivial. The same argument works using columns when \(\ell_A\) has two active monomials.

If both \(\ell_A,\ell_B\) are monomials, swap their raw coordinates if necessary and relabel the two initial directions as \(i=j=0\) by a cube-root rotation. Both compared monomials are then the first coordinate. A row of \(M\) has the form \(\omega^{T_i j}\) with \(T_i\in\{0,1\}\) and a column of \(N\) the form \(\omega^{S_j i}\), \(S_j\in\{0,1\}\) (their values are cubes of the same nonzero constant on the three directions; the same elementary phase classification applies). At \(i=j=1\), \(M N=1\) forces both bits zero; at \((2,1)\) and \((1,2)\) it forces the rest zero. All mixed restrictions now agree with those of \((\ell_A+\ell_B)^3\). Evaluation at three distinct directions determines each binary quadratic coefficient, and a binary linear form is similarly determined. Therefore the actual polynomial identity is
\[
                      Q_3=(\ell_A+\ell_B)^3+\mu A+\nu B.          \tag{*}
\]

## 4. The surviving split linear fibres have genus ten, not three

At the genuine native \(a,b\), (*) yields three exact linear equations
\[
                \ell_A(x,y)+\ell_B(z,w)=\rho,\qquad
                \rho^3=D-\mu a-\nu b .
\]
The right side is not identically zero: otherwise, in the original level equation \(A-B=C\), the entire carrier would be supported on a linear section rather than the assumed degree-nine complete intersection. Thus all three factors are distinct. The product compactification of each linear equation has bidegree \((1,1)\) in the cubic embeddings, giving arithmetic genus ten. It has no one-sided infinity and is smooth at the double-infinity points by the two nonzero linear leading coefficients.

At an affine singular point both independent linear functions restricted to their true chord elliptics would have to be critical. Each critical value of \(\ell_A\) on \(E_a\) is a geometric constant times \(a^{1/3}\), by pure scaling, and that constant is nonzero. Indeed the zero line through the origin is transverse to the nonzero pure level, since it does not meet a Fermat infinity direction and its restriction of \(A\) is a nonzero monomial of degree three; similarly for \(b\). Thus a singularity would make
\[
                   (\lambda a^{1/3}+\eta b^{1/3})^3=D-\mu a-\nu b,
                   \qquad \lambda\eta\ne0 .
\]
The left side has two nonzero mixed basis terms in the degree-nine Kummer extension of \(\overline{\mathbb Q}(a)\) obtained by adjoining cube roots of \(a,b=a-C\). This extension is degree nine because the two scores have distinct simple zeros. It cannot equal the indicated base rational function. Thus all three linear fibres are smooth. They account for at least three components and there are at most three in the hypothesized case, so each is integral there and its genus really is ten. This contradicts the native genus-three premise and finishes the homogeneous degree-nine cut.

[Exact regression](https://github.com/Su-long-ai/math/blob/2aef09bb3ab4462e40a2c121da856cfc877628d5/experiments/check_support_native_homogeneous_cubic_genus_three.py) checks the Kummer quotient ramification/eigenbundle degrees, 1,296 Eisenstein-integer phase patterns, and the noncancelling affine critical terms. The symbolic local argument, not the sample choices of linear forms, proves the nine-line identity. No claim is made for arbitrary lower raw terms, native genus above three, or automatic concentration of the original positive corpus on these surfaces.
