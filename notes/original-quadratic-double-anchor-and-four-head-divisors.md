# Quadratic Stein anchors pay the fourth and fifth surface strata

This is arithmetic for the **supplied true-score surface** receiver, not a proof or a supply of that receiver's hypothesis. Use the notation and reductions of [the bounded four-head divisor checkpoint](https://github.com/Su-long-ai/math/blob/10375209b849b4f5590a6196f03e6672e545a33a/checkpoints/original-bounded-four-head-surface-divisor.md). In particular \(\phi(x)=x^3+\kappa x\), signed monotone integer roots of height \(O(M)\), critical \(M=n^{2+o(1)}\); \(L=n^{o(1)}\) denotes adjustable losses. We restrict to the true integer marks on a selected rational irreducible surface \(W_H\subset X_H\), and may delete the already paid surfaces with a dependent coordinate pair. Their actual pair projections have \(O_d(n)\) possibilities and the complementary score has \(L\) binary representations. The competing moment \(T=\sum_H r_H^2\) and no coordinates or scores are changed.

## 1. Twofold integer anchors: Pell or a true quadratic parameter

Let a geometric double cover \(C\to\mathbf P^1_x\), defined over \(\mathbf Q\), be the Stein curve of one of the heads of a degree-\(O(1)\) surface. Retain the true rich anchors, for which the single selected component is rationally defined. By factor specialization these anchors have a rational preimage on \(C\), outside the bounded exceptional set of the preceding checkpoint.

The finite branch points of such a bounded-degree surface may be specified at polynomial height. Indeed the degree-\(d\) defining equation of \(W_H\) within \(X_H\) has a rational primitive integer representative of height \(M^{O_d(1)}\) whenever the actual marked stock is \(\gg_d n\). Fixed-degree evaluation minors give a small-height basis of forms vanishing on all the marks. Every candidate form nonzero on \(X_H\) must vanish on \(W_H\), since otherwise its intersection with \(W_H\) consists of bounded-degree curves carrying \(O_d(n)\) actual grid points. Equality of divisor classes then identifies its divisor with \(W_H\). Project as in the bounded-divisor checkpoint and take the generic projected factor polynomial monic in one complementary coordinate. The monic absolute-factor coefficient tuples have a finite splitting extension. Its ramification is confined to the leading/discriminant guards from a fixed number of small integral specializations of the other complementary coordinate: the roots of the specialized polynomials give the monic factor coefficients there, and interpolation in that coordinate recovers the full tuples. Choose the specializations off the nonzero discriminant and degree guards, and recover in their compositum. Each guard has bounded degree and polynomial height by fixed-dimensional elimination and the factor-height inequality. Hence any finite branch polynomial, and in particular a unique finite rational branch position, has polynomial height. Square-class scaling can be fixed at polynomial height by using one genuine unramified integer anchor.

If \(C\) has genus zero, it has two geometric branch points. With infinity unramified the lifting condition is \(y^2=ax^2+bx+c\) with integral polynomial-height coefficients and nonzero discriminant, after square-class normalization; \(y\) is integral after clearing a fixed square denominator. The completed-square norm
\[
             (2ax+b)^2-4ay^2=b^2-4ac\ne0
\]
gives at most \(L\) true \(x\)'s. For a square norm discriminant use two factors; for a nonsquare use integral ideals in the corresponding quadratic field. The number of ideals with given norm \(|b^2-4ac|\) is at most the square of its divisor count. Two generators of the same ideal differ by a unit; in a real quadratic field their permitted polynomial-size archimedean range contains \(O(\log M)\) units, uniformly by the absolute lower bound on a nontrivial quadratic unit \(>1\). In an imaginary quadratic field there are at most six. No class-group bound is necessary.

With infinity ramified, the other branch point is a rational \(A/B\), written in lowest terms with \(B>0\), and membership is
\[
                              Bx-A=Dk^2                                     \tag{1}
\]
with \(D\) signed squarefree and \(k\) integral. If \(Bx-A\ne0\) at a true anchor, \(D\) and \(B\) are coprime. The condition \(Dk^2\equiv -A\bmod B\) is a unit-root condition with at most \(2^{\omega(B)+1}=L\) classes. In each sign and class \(k=k_0+Bt\), the actual \(t\)'s lie in one integer interval of length \(O(1+\sqrt{M/(B|D|)})\) and \(x=(A+D(k_0+Bt)^2)/B\) is an integer-coefficient quadratic in \(t\). This length bound uses the span of the square root over the actual interval, not the size of its shift. The single branch value is harmless.

The family of full integer anchor subsets \(B_i\subseteq A\) defined by distinct normalized profiles \((A/B,D)\) has pair intersections \(\ll L\). When branch positions coincide distinct square classes are disjoint except for the branch point. Otherwise elimination of \(x\) from (1) gives the nonzero binary norm
\[
 B_jD_i k_i^2-B_iD_j k_j^2=B_iA_j-B_jA_i\ne0,
\]
and the previous uniform argument applies. All coefficients and unknowns are of polynomial height.

A sixth-degree parametrization of the scores on each genuine parameter class gives a **weighted** moment bound
\[
                             T_8(B_i)\ll L\sqrt M\,m_i^4,\qquad m_i=|B_i|.     \tag{2}
\]
Here is the short difference proof. On one class let \(F_i=\sum_t e(\theta P(t))\), \(P(t)=\phi(x(t))\), where \(t\) occupies an interval of length \(K\ll\sqrt M\). Split at the finitely many real zeros of \(P''\), and work on one piece. With \(F_{i,h}\) the sum on true pairs \((t,t+h)\) in the piece with phase \(\Delta_h P(t)\), Cauchy gives
\[
 |F_i|^4\le 2m_i^2+O(K)\sum_{h\ne0}|F_{i,h}|^2.
\]
Multiply by \(|F_i|^4\) and integrate. The diagonal \(k=0\) in \(|F_{i,h}|^2\) costs \(\ll m_i^2 T_4(B_i)\ll Lm_i^4\). A true pair of nonzero steps cannot have mixed difference zero: the four true corners lie in the same interval where \(P''\) has fixed strict sign. For any nonzero four-score difference on the opposite side, \(hk\) divides that true difference. It has size \(O(M^3)\); after choosing \(h,k\) there are \(O(1)\) possible parameters since \(\Delta_h\Delta_kP\) has degree four. Thus all nonzero terms cost at most \(Lm_i^4\). Minkowski over the subpower residue-class and interval list proves (2). This estimate does not count arbitrary modular lifts.

Finally this pays **surface-dependent** choices of profile, not just a common global curve. Let \(H\) be assigned to one of its rich quadratic anchor profiles \(B_i\), and group \(H\)'s into disjoint lists \(\mathcal H_i\); one chosen head suffices, and we can split into four lists for its slot. If a sextic fibre has at most \(L M^{1/6}\) points, then each contributing surface with \(m_H\ge n^{1+\delta-o(1)}\) marks requires \(|B_i|\ge n^{2/3+\delta-o(1)}\). The usual \(R\)-dyad and relative-marks truncation from the two-crossing checkpoint ensures precisely this lower threshold. Writing \(S=\sum_i m_i\) and \(m_0=\min m_i\), the pair intersection estimate gives
\[
                      S^2/n\le S+L(S/m_0)^2,\qquad S\le 2n
\]
for large \(n\). Put \(r_{i,H}=(1_{\phi(B_i)}*1_{\phi(A)}^{*3})(H)\). By Cauchy on the disjoint \(H\) lists, then Hölder on the circle and (2),
\[
 \sum_i\sum_{H\in\mathcal H_i}r_H r_{i,H}
 \le T^{1/2}\left(\sum_i\int |F_i|^2 |F|^6\right)^{1/2}
 \le L M^{1/16} T^{7/8} S^{1/2}
 \le n^{5/8+o(1)} T^{7/8}.                                                   \tag{3}
\]
This is power-small relative to \(T\) under any fixed positive excess, with the original marks only overcounted. Bounded exceptional anchors cost at most \(Ln\) marks per \(H\) by the ternary divisor cap, regardless of the degree of a special fibre. A genus-zero degree-two sextic head is thus paid in either infinity case.

## 2. The Fermat first-normal graph and degree five

The common pencil base \(B_i=\{x_i=t=0\}\subset X_H\) is the fixed Fermat elliptic curve. Write the first normal term of \(W_H\) there, when its order \(v_i=1\), as \(A_i x_i+C_i t\). If \(A_i\ne 0\) and \(-C_i/A_i\) is nonconstant on \(B_i\), blowing up the ideal \((x_i,t)\) yields its graph over \(B_i\) at the actual exceptional ratio \(x_i/t=-C_i/A_i\). The strict transform is regular at the generic point of this graph, since the derivative in the ratio coordinate is \(A_i\ne0\). The Stein map extends there: a smooth model resolving the raw pencil maps to the normalization of its base in the surface function field, and the description is at a regular prime divisor where the ratio is nonconstant. Consequently the fixed \(B_i\) maps nonconstantly over \(\mathbf Q\) to the smooth projective Stein base. Its genus is at most one by Riemann–Hurwitz. In genus one choose the image of a rational Fermat point as origin; the map is an isogeny after translation. Fermat's cubic has rank zero (its rational points are the three coordinate-zero points by the exponent-three case of Fermat's last theorem), so the base has rank zero and uniformly bounded rational torsion by Mazur. This leaves only \(O(1)\) anchors. For a genus-zero double cover use §1.

For the degree-five residual, the possibilities in the bounded-divisor checkpoint are four double sextic heads with \(v=(1,1,1,1)\), or three such heads and one triple planar head with \(v=(1,1,1,2)\). This follows from \(\sum v_i\le5\) and the head caps there. On the true infinity Fermat cubic surface the form of degree five is respectively
\[
                    x_1x_2x_3x_4 L_1\quad\text{or}\quad
                         c\,x_1x_2x_3x_4x_\ell ,
\]
as a section modulo the Fermat equation, with \(L_1\) linear and \(c\ne0\). Indeed divide out the stated effective divisors, which are exactly hyperplane sections. Choose a double sextic head \(i\) whose first-normal \(x_i\) coefficient \(A_i\) is nonzero (a linear \(L_1\) could be proportional to at most one \(x_i\)). Its restriction on \(B_i\) is the product of the other three coordinates times a linear form, or two coordinates times the square of the third.

If the first-normal ratio were constant, the boundary of the movable generic ternary section after discarding the base factor would have a **fixed** divisor on \(B_i\), the divisor of \(A_i\). A connected geometric cover cannot permute different boundary divisors chosen from a fixed finite list of divisors on a fixed curve: the divisor varies algebraically, and the support and multiplicity list are finite. Thus the two conjugate quadric sections must have identical boundary divisor, making \(A_i\)'s divisor even. The three coordinate sections on the fixed plane cubic have pairwise disjoint, reduced divisors of degree three. A linear factor can cancel at most three of their nine odd zeros; a squared coordinate leaves six odd zeros. Both contradict evenness. Hence the first-normal map is nonconstant, and its already paid genus-zero or genus-one double cover excludes this whole degree-five stratum.

## 3. A degree-four double sextic head has a rigid norm

In degree four some double sextic head \(i\) must occur, unless all heads are planar: a connected sextic has \(d-v_i=2\), while a plane head has \(d-v_i\le3\), and these cannot sum to \(3d=12\) if at least one is sextic. So \(v_i=0\). The two conjugate quadric components on the generic slice \(x_i=x\) have the same boundary on \(B_i\), by fixed-support monodromy as above. Thus their boundary quadratic homogeneous forms agree after scaling, and are independent of \(x\) (restriction in degree two to the fixed plane cubic is injective). Choose both normalized quadrics with this leading form \(Q_2(Y)\ne0\).

Their coefficients have no finite poles and at infinity the complementary linear and constant coefficients grow at most like \(x,x^2\), respectively. Indeed on the coefficient-field curve, take the valuation order of each quadric coefficient tuple, in the DVR ring \(\mathcal O[Y]/(F_x(Y))\), where \(F_x=\sum\phi(Y_j)-(H-\phi(x))\) is monic in a coordinate. The reduction at every finite place is a domain, since the irreducible degree-three homogeneous Fermat polynomial is the top part of its reduction. A primitive polynomial of degree two stays nonzero in this quotient and a product of primitive polynomials has nonzero reduction. Each normalized quadric has at least one fixed unit coefficient, so the equality of their product with the actual bounded polynomial section, up to a fixed nonzero scalar and modulo \(F_x\), implies both quadrics are integral at any finite place. The product scalar is fixed by their degree-four restrictions on \(B_i\). At infinity replace \(Y\) by \(xZ\), dividing the two quadrics by \(x^2\), \(F_x\) by \(x^3\) and \(P_4\) by \(x^4\); the new special-fibre cubic \(F_3(Z)+1\) is again integral. This gives the claimed individual pole bounds even along a ramified infinity place.

If a complementary linear coefficient has nonzero anti-invariant part, its square is a rational polynomial in \(x\) of degree at most two by those bounds; the quadratic extension has genus zero, paid in §1. Otherwise all complementary quadratic and linear coefficients are fixed under the involution. The trace of the remaining constant coefficient is an \(x\)-polynomial of degree at most two. Centering that coefficient, the global defining section, on \(X_H\) and up to a nonzero scalar, has form
\[
                           P_4=G_i^2+A_i(x_i),
              \qquad \deg G_i\le2,\quad \deg A_i\le4.                       \tag{4}
\]
The square-root cover of \(-A_i\) is assumed to have positive genus, so \(\deg A_i\ge3\).

## 4. Eliminating the degree-four configurations

Write \(a_j\) for coefficient of \(x_i^j\) in \(A_i\) in (4). Suppose another head \(\ell\) has \(v_\ell=1\), so its movable degree is nine, three plane cubics. Restricting the homogeneous equation to \(B_\ell\) gives \(G_i^{\rm top}=c x_i^2\) there, \(c^2=-a_4\), with equality of sections. Since degree two is below the Fermat ideal's degree, in the \(\ell\)-slice the polynomial \(G_i\) has form \(c x_i^2+L_u(Y)+\text{constant}\) with complementary linear part \(L_u\) (the head is \(u=x_\ell\)). The boundary of the residual plane product on \(B_\ell\) is
\[
                            x_i^2(2c L_u(Y)+a_3 x_i).
\]
If \(c=0\), positive genus means \(a_3\ne0\), so every plane has leading form \(x_i\). If \(c\ne0\), each fixed point of \(x_i=0\) on \(B_\ell\) occurs equally often in each of the three components, by geometric monodromy fixing that point. Its total multiplicity cannot be two. The residual linear form must therefore vanish at all three such points, hence be proportional to \(x_i\). The same conclusion follows: on each connected \(\ell\)-fibre \(x_i\) is constant, contrary to pair independence.

Suppose another head \(\ell\) has \(v_\ell\ge2\). Write \(G_i^h=c x_i^2+x_\ell L_1+t L_2\) on the homogeneous coordinates. If \(a_4=0\) then \(c=0\), and vanishing to order two around \(B_\ell\) forces \(a_3=0\), a genus-zero cover. If \(a_4\ne0\), the first-order coefficient of \(x_\ell\) in \(P_4\) forces \(L_1|_{B_\ell}=0\), so \(G_i^{\rm top}=c x_i^2+\lambda x_\ell^2\). Here \(\lambda\ne0\), for otherwise \(P_4\) would have zero restriction to the whole infinity surface. Consequently
\[
                     P_4|_\infty
                =\lambda^2 x_\ell^4+2c\lambda x_i^2x_\ell^2.                \tag{5}
\]
Any second \(v=0\) head \(j\ne i,\ell\) is another double sextic, for which (5) must be a square on \(B_j\). After dividing by \(x_\ell^2\), the remaining degree-two binary form is not a square; being of degree less than three its equality with any squared linear section cannot arise by reduction modulo the Fermat equation. If there is no second \(v=0\) head, \(\sum v_j\le4\) gives exactly \((0,2,1,1)\), and the full infinity divisor is \(x_\ell^2 x_j x_k\); its restriction to \(B_i\) already contradicts a square by disjoint simple coordinate divisors. This disposes of configurations with nonzero \(v\).

The only last case has all \(v_i=0\), hence four double sextic heads. Here use the following direct argument, independent of the equivalent infinity-factorization proof. All four surviving norm covers would have positive genus, with (4) for every \(i\). Fix \(i\ne j\) and work over \(\mathbf C(x_i,x_j)\). On the remaining smooth binary-cubic curve
\[
                         \phi(u)+\phi(v)=C,\quad C=H-\phi(x_i)-\phi(x_j),
\]
the polynomials \(G_i-G_j,G_i+G_j\) are units with nonzero product \(A_j(x_j)-A_i(x_i)\). Their divisors are supported at the three infinity points \(O,P,-P\); \(O=(1:-1:0)\) is a flex, and inversion is exchange \(u\leftrightarrow v\), since the line \(u+v=\text{constant}\) passes through \(O\). The order at each of the three points is in \([-2,2]\): both a unit and its inverse, up to the nonzero constants of this field, are represented by polynomials of degree at most two. For \(\kappa=0\), \(P\) is nontrivial of order three. For \(\kappa\ne0\), \(P\) has none of orders \(1,2,3,4\): distinctness eliminates \(1,2\); its tangent is not a flex; the third tangent point is
\[
           (-\zeta C/(\kappa(1-\zeta)),\, C/(\kappa(1-\zeta)),\,1),
\]
where \(\zeta\ne1\), \(\zeta^3=1\), and is not fixed by \(u\leftrightarrow v\), eliminating order four. The principal divisor condition \( (e_P-e_{-P})P=0\), with \(e_O+e_P+e_{-P}=0\), gives either zero or a signed permutation of \((2,-1,-1)\); in the nonpure case only the pair supported symmetrically at \(P,-P\) is possible. Thus the two units are either both constants in \(u,v\), or constant multiples of
\[
                         u+\zeta v,\quad u^2-\zeta uv+\zeta^2v^2+\kappa
\]
with \(\zeta=1\) in the nonpure case. This follows by matching the divisors explicitly; a function with no zero or pole on the compact cubic is constant.

In the first case \(G_i\) depends only on \(x_i,x_j\), so (4) gives a genuine pair dependence unless the expression vanishes identically, which would contradict \(W_H\) being a proper divisor. In the second case compare the actual polynomials: their degree at most two means restriction to the binary-cubic curve has no kernel in that degree. The coefficient of the displayed quadratic unit is constant in \(x_i,x_j\); the coefficient of the linear unit is affine in them. Their product on the binary-cubic curve is that affine function times a nonzero constant times \(H-\phi(x_i)-\phi(x_j)\). Absence of mixed \(x_i x_j^3,x_i^3x_j\) terms in \(A_j(x_j)-A_i(x_i)\) makes the affine coefficient constant also. Therefore \(G_i\) genuinely depends on the two remaining slots only, with nonzero \(u^2,v^2\) terms. Applying the same argument for \((i,k)\), \(k\ne i,j\), is incompatible with this polynomial dependence. All degree-four configurations are paid.

These arguments leave the lower supplied-surface classes needing their own estimates, and do not force a real algebraic surface or a nonzero same-prime central probe from any original excess. The unrestricted scalar eighth moment remains open.
