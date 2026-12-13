# Rational degree-six ternary sections on a true cubic level

This pays a geometrically rational subfamily of the supplied true-score quadric sections; it does not pay all irreducible degree-six curves. Let
\[
 S_K:\quad \phi(y)+\phi(z)+\phi(w)=K,\qquad \phi(t)=t^3+\kappa t,
\]
on the true positive monotone root tail of height \(O(M)\). Consider geometrically integral, rationally defined curves of class \(2H_{\rm hyp}\) on the smooth \(S_K\), cut by a quadric, in the setting of [the arithmetic Picard and four-pencil note](https://github.com/Su-long-ai/math/blob/10375209b849b4f5590a6196f03e6672e545a33a/checkpoints/original-nonpure-picard-and-four-pencils.md). The notation \(L=M^{o(1)}\) denotes subpower losses. All estimates concern actual integer points. In the pure case \(\kappa=0,\ K\ne0\), every genus-zero such curve costs \(L\) true points on the positive tail. For every fixed nonpure cubic the same holds off an exceptional set of \(O_{f,\epsilon}(M^{3/20+\epsilon})\) actual ternary levels. Charging all true words at even those exceptional levels costs \(L n^4 M^{3/20+o(1)}\), below fifth scale at critical height.

## 1. Two or more infinity places

A genuine rich quadric section has a defining equation of polynomial height: evaluate degree-two monomials at enough of its actual points, choose a rational kernel basis by minors, and use Bézout with the original integral curve to exclude any extra degree-two form not vanishing on the whole curve. As its genus-zero normalization has a rational point, it is \(\mathbf P^1_\mathbf Q\). Its homogeneous degree-six birational parametrization also has polynomial-height coefficients, for the following direct reason. Prescribe three distinct actual rational smooth points as the images at \(0,1,\infty\). In fixed degree impose that the four homogeneous coordinate forms satisfy the cubic and quadric identities in the parameter and have no common zero. This latter condition can be imposed by making the resultant of two small chosen linear combinations a unit with an extra variable: bounded-degree avoidance finds such combinations for a genuine parametrization. Normalize one nonzero coefficient to one. Over \(\mathbf C\) this system has only one solution in that patch: a basepoint-free map of degree six onto the degree-six curve is birational, its normalization automorphism is fixed by the three prescribed points, and the normalized forms are unique. Its coordinate equations have fixed bounded degree and polynomial height, so fixed-dimensional resultant elimination bounds the rational solution's height polynomially. Points with too few genuine smooth rational marks were already paid.

Write that map as \([P_1:P_2:P_3:P_0]\) with primitive integer forms. A small integer combination \(V\) of \(P_1,P_2,P_3\) avoids every zero of \(P_0\). Their nonzero homogeneous resultant \(R_0\) has polynomial height. If a primitive integer pair \((u,v)\) maps to an affine integer point then \(P_0(u,v)\) divides all the numerators and hence divides \(R_0\), by the two homogeneous resultant identities and \(\gcd(u,v)=1\). Those parameters themselves have polynomial height by a nonzero equation \(P_j-x_j P_0=0\) at the actual height-bounded point. If \(P_0\) has at least two distinct geometric roots, choose a rational irreducible factor and fix its value to a divisor of \(R_0\). A linear factor and a distinct other factor give boundedly many points (restrict the latter form to the nonzero fixed line); an irreducible quadratic factor uses the uniform norm/ideal-and-units argument of [the quadratic anchor note](original-quadratic-double-anchor-and-four-head-divisors.md); if all factors have degree at least three, use the usual uniform primitive Thue bound with divisor many right sides. The result is \(L\).

## 2. One infinity place: the actual degree pattern

For a single geometric infinity place it is rational, so choose it as the pole of the rational parameter. The true affine coordinates become rational-coefficient polynomials. Some coordinate has degree six, since the original projective degree is six and infinity has only that preimage. The degree-six leading coefficients have sum of cubes zero. Fermat's theorem over \(\mathbf Q\) forces exactly two of them, opposite. Call those coordinates \(y,z\), put \(A=y+z,\ U=y-z,\ R=w\), and write \(r=\deg R\), \(e=\deg A\). The constant \(K\ne0\) and leading-term balance in
\[
 \phi(R)+\frac14 A^3+\kappa A+\frac34 A U^2=K                              \tag{1}
\]
give \(3r=12+e\), with \(0\le e<6,\ r<6\); \(A=0\) would leave a line. Thus \((r,e)=(4,0)\) or \((5,3)\).

In the first case \(A>0\) is constant on any genuine positive-tail stock. The equation for \(R,U\) is a cubic of the shape
\[
                       \tfrac34 A U^2+R^3+\kappa R=\text{constant}.
\]
A nonsingular such elliptic curve does not admit a nonconstant map from \(\mathbf P^1\). In the singular case its right-hand adjustment is \((R-R_0)^2(R+2R_0)\) on the left; the repeated critical root \(R_0\) is bounded in terms of fixed \(\kappa\), and the equation has no point with \(R\) on the large positive tail. This argument includes the pure cubic.

In the second case the boundary divisor of the quadric on the fixed Fermat plane cubic is \(6P\) at the rational flex \(P=(1:-1:0)\). The linear form \(A\) has divisor \(3P\) on that cubic; hence the homogeneous quadratic top of the quadric section is proportional to \(A^2\), by injectivity of restriction in degree two. Its lower affine terms must have a nonzero coefficient of \(U\), since \(A^2\) has degree six and cannot cancel the remaining terms of degrees at most five without it. Therefore
\[
                      U=\alpha A^2+\beta R+\gamma A+\delta,\qquad
                       \alpha\ne0.                                       \tag{2}
\]
This explicitly reduces the one-place sextic to rational coefficient elimination, not to general equations of three cubes in polynomials.

## 3. True rational normalization and trace/norm equations

Common rational rescaling of the three root polynomials permits \(\alpha=6\), replacing \(\kappa,K\) by their accordingly rescaled values. Translate the parameter rationally to remove the quadratic coefficient of \(A\). If its leading coefficient is \(a_3\), make \(A=t^3-pt-q\) by \(t=a_3^{1/3}\tau\) with the real cube root. At first the parameters in this last change could be algebraic. Over the rational function field of \(x=A\), write
\[
 R=a(x)(t^2-2p/3)+b(x)t-\beta^2x/4,\qquad
 a(x)=-3x+a_0,\quad b(x)=\beta x+b_0.                                     \tag{3}
\]
To justify it, the general form before centering is \(a(x)t^2+b(x)t+c(x)\), with each coefficient of degree at most one, from \(\deg R=5\). Since the extension of \(x\) has degree three and \(R\) has degree five it generates that extension; (1)–(2) give its monic cubic equation. The trace determines the centering, the top norm coefficient gives \(a_1^3=-27\), hence \(a_1=-3\) over the reals, and the top second elementary symmetric coefficient gives \(b_1=\beta\). The nonzero coefficient \(a_1\) before normalizing \(t\) was rational divided by \(a_3^{2/3}\). Thus \(a_3^{2/3}\) and \(a_3^{1/3}=a_3/a_3^{2/3}\) are rational. All parameters in (3) are genuinely rational.

For \(a=a(x), b=b(x), X_0=x+q\), the trace-zero part \(R+\beta^2 x/4\) has pair coefficient and norm
\[
\begin{aligned}
 E_2&=-p^2a^2/3-3X_0ab-pb^2,\\
 E_3&=a^3(X_0^2-2p^3/27)+pX_0a^2b+(2p^2/3)ab^2+X_0b^3 .
\end{aligned}                                                            \tag{4}
\]
These follow from the \(3\times3\) multiplication matrix for \(t^3=pt+x+q\), and are checked symbolically in the committed calibration. Set \(C=6x^2+\gamma x+\delta\) and \(k=\beta^2x/4\). Formula (1) gives
\[
 E_2=\kappa+\tfrac32 x\beta C-3k^2,\qquad
 E_3=K-\frac{x^3}{4}-\kappa x-\frac34 x C^2
        +k\bigl(\kappa+\tfrac32 x\beta C\bigr)-2k^3.                        \tag{5}
\]

### The \(\beta=0\) branch, all cubics

Comparison in \(E_2\) gives \(b_0=p^2/3\). If \(p=0\), then \(\kappa=0\) and \(R=-3(A-r)t^2\) with \(r=a_0/3\). Comparing \(x^4,x^3,x^2,x^1\) in
\[
            x^3+3x(6x^2+\gamma x+\delta)^2
                         =4K+108(x-r)^3(x+q)^2
\]
forces \(r,q\ne0\). Indeed \(r=0\) gives \(\delta=-1/36\) from \(x^3\) and \(\delta=0\) from \(x^1\); \(q=0\) gives \(\delta=0\) and contradicts \(x^2\). The same comparison gives
\[
 \gamma=6q-9r,\quad
 \delta=-9rq+\tfrac94r^2-\tfrac1{36},\quad
 (\tfrac{q}{r}\cdot6-9)(\delta/r^2)=18(-3(q/r)^2+6q/r-1),\quad
 (\delta/r^2)^2=36(q/r)(3q/r-2).
\]
Here \(q/r\ne3/2\) by the third equation. Eliminating \(\delta/r^2\) gives
\(3(q/r)^4-8(q/r)^3+9(q/r)^2-6(q/r)-1=0\), which has no rational root.

If \(p\ne0\) then \(a=-3(x+q)\), \(\kappa=-p^5/9\), and
\[
 E_3=-27(x+q)^5+5p^3(x+q)^3-5p^6(x+q)/27.
\]
The constant coefficient shows \(q\ne0\) when \(K\ne0\). Comparing the four coefficients of degrees \(4,3,2,1\) gives \(\gamma=15q\), \(27q^2-4p^3+1=0\), and \(3p^5-5p^3+1=0\). The last has no rational root. This completes \(\beta=0\) even for nonpure \(\kappa\).

### The pure \(\beta\ne0\) branch

Put \(d=\beta^2-12p\). The \(x^2\) coefficient of (5) gives \(b_0=d^2/432-a_0\beta/6\). If \(d=0\), write \(a_0=3r\). At \(\kappa=0\) the constant coefficient of \(E_2=0+\cdots\) forces
\(r=0\) or \(q=\beta^3/108\). If \(r=0\) then \(R=0\) at \(A=0\), hence \(K=0\). Otherwise \(t^3-pt-q=(t+\beta/6)^2(t-\beta/3)\) at \(A=0\); on these roots \(R/r=3t^2-\beta t/2-\beta^2/6=0\), again \(K=0\).

For \(d\ne0\), scale \(x=\beta^3 X,\ t=\beta T,\ R=\beta^5R^\ast,\ U=\beta^6U^\ast\). Renaming scaled parameters gives the same centered trace and norm (4) with \(\beta=1\), now with \(\xi X^3/4\) in place of \(X^3/4\) in the pure identity, where
\[
                             \xi=\beta_{\rm original}^{-6}>0.
\]
This removes a spurious scale parameter. Equations (4)–(5) are now an explicit two-variable resultant calculation: solve \(E_3\)'s degree-four equation for \(\gamma\), its degree-three equation for \(\delta\), \(E_2\)'s degree-two equation for \(b_0\), and its degree-one equation for \(\xi\). The resulting constant equation is \(a_0^2p^2+9a_0b_0q+3b_0^2p=0\). If \(a_0=0\) or \(b_0=0\), it forces \(p=0\) (both cannot vanish since \(1-12p\ne0\)); substitution into the two remaining norm equations gives gcd \(1\) in \(q\). Otherwise eliminate \(q\) with the constant trace equation and take the \(a_0\)-resultant of the remaining norm equations at degrees one and two, after clearing denominators. Discard only factors supported on \(a_0b_0(1-12p)=0\). The exact resultant is a nonzero constant times
\[
                                p^{14}(12p-1)^{68}\mathcal R(p)
\]
with \(\deg\mathcal R=20\). The primitive \(\mathcal R\) has unit leading coefficient modulo 11 and no finite root there, so it has no rational root, even with a denominator. The excluded \(p=1/12\) is our \(d=0\) case. For \(p=0\) the only rational lift off the guards is
\((a_0,q,\xi,K^\ast)=(1/36,0,0,0)\), contradicting \(\xi>0\).
The exact checks, including the coefficient traces, exceptional gcds, modulus-11 certificate, and unique terminal rational lift, are reproducible in [the fixed script](https://github.com/Su-long-ai/math/blob/602ab31bee1777b0c39d8d81b5c7218eb42c78f4/experiments/check_one_place_sextic_coefficients.py#L100) and [the successful exact job](https://github.com/Su-long-ai/math/actions/runs/49136790092/job/151152277083). In contrast, direct untapered Groebner runs timed out and are not used as evidence.

## 4. Nonpure \(\beta\ne0\): a high-degree exceptional-level map

Keep the physical \(\kappa\ne0\) fixed. Along with the common rational scalar \(\sigma\) used to make \(\alpha=6\) (multiply physical coordinates by \(\sigma\)), use the same \(\beta\)-scaling as above. Rename the scaled depressed cubic parameter as \(s=\beta^{-1}\), put \(u=\sigma/\beta^5\), and denote the respective linear coefficients of \(R^\ast,X\) in the scaled (1) by \(k_R,k_X\). Then
\[
 k_R=\kappa u^2\ne0,\qquad k_X=k_Rs^2,\qquad
                  \xi=s^6\ne0,\qquad K^\ast=K\,u^3.                         \tag{6}
\]
Use \(x\) for the scaled independent variable \(X\), \(p,q,a=a_0\) for the scaled coefficient variables (in formulas (4) the linear coefficient is now \(a(x)=-3x+a\), and \(b(x)=x+b_0\)). With \(k=x/4\), let
\[
\begin{split}
 \mathscr P(x)&=E_2-\tfrac32 x C+3 k^2,\\
 \mathscr Q(x)&=E_3+\xi x^3/4+\tfrac34 x C^2-\tfrac32 kxC+2 k^3.
\end{split}
\]
The equations are \(\mathscr P=k_R\) and
\(\mathscr Q=K^\ast+(k_R/4-k_X)x\). Solve in the very same order as in the pure case: coefficients \(4,3\) of \(\mathscr Q\) determine \(\gamma,\delta\), and \(2,1\) of \(\mathscr P\) determine \(b_0,\xi\). Thus \(k_R,k_X,K^\ast,\xi\) are explicit polynomials with fixed rational denominators in \((p,q,a)\), and the two equations for these three variables are
\[
                F=\mathscr Q_2=0,\qquad V=k_X^3-\xi k_R^3=0.                \tag{7}
\]
Here subscripts extract coefficients, after substitution. Clear constant rational denominators. The following are exact computations in the fixed scripts, not statistical tests:

* In the exceptional slices \(1-12p=0,\ a=0,\ b_0=0\), the two equations have no rational solution complying with \(k_R\ne0\) and (6). The auxiliary univariate resultants have, apart from the already exceptional factor \(12p-1\), only factors of degrees \(6,6,17\), respectively, with no rational roots; the relevant \(12p-1\) lifts are also checked. [Exact jobs](https://github.com/Su-long-ai/math/actions/runs/49137133266/job/151153383420).
* The **full unpruned** \(\operatorname{Res}_q(F,V)\) consists, up to scalar, of irreducible factors of degrees \(3\) and \(45\), each to power one. The degree-three factor is
\[
                 (12p-1)^3-72a(12p-1)-1296a^2 .
\]
The coefficient of \(q^2\) in the chosen cleared \(F\) is \(7776(12p-1)^2\), so projection is finite off that guard. The exact first nonconstant \(q\)-remainder is linear; after clearing denominators and removing common factors, its \(q\)-coefficient has bidegree \((27,16)\) in \((p,a)\). Its total degree is therefore at most \(43\), so it cannot vanish identically on the degree-\(45\) component. [Unpruned factorization](https://github.com/Su-long-ai/math/actions/runs/49137524719/job/151154665794) and [remainder degrees](https://github.com/Su-long-ai/math/actions/runs/49137217513/job/151153657127).
* Off \(12p-1=0\) the cubic component is rationally parametrized by \(p=v^2/12,\ a=(v^2-1)(v-1)/36\). On it the generic \(q\)-gcd of (7) is \(q+v^3/108\). Substitution gives identically \(\xi=k_X=0\); (6) therefore excludes it except at finitely many exceptional specializations of the gcd. [Cubic-component check](https://github.com/Su-long-ai/math/actions/runs/49137524719/job/151154665545).
* Over the exact degree-twenty number field defined by \(\mathcal R(p)\) from the pure computation, the first surviving specialized \(a\)-subresultant is linear. Its unique \(a\), together with the \(q\) read from \(k_R=0\), satisfies \(F=k_R=k_X=0\) with \(\xi,K^\ast,a b_0(1-12p)\) and the cubic projected factor all nonzero. [Exact number-field check](https://github.com/Su-long-ai/math/actions/runs/49137524719/job/151154665765).

The last point really belongs to the unique dominant \((p,a,q)\) graph above the irreducible degree-\(45\) plane curve. Every local component of the two equations in affine three-space has dimension at least one; the projection at this point is finite since the leading \(q^2\) coefficient is a unit, while the other plane factor is nonzero. The nonzero generic linear remainder makes the dominant graph unique over \(\mathbf Q\). Its boundary point has residue degree exactly \(20\) over \(\mathbf Q\) (it contains \(p\) and the other coordinates lie in that field).

Adjoin \(u,s\) as in (6) to any genuine component dominating this graph, and take its smooth projective normalization. The finite dominant map of curves has a point above that boundary point. There \(u^2=k_R/\kappa\) vanishes while \(K^\ast\) stays a unit. Thus the true \(K=K^\ast/u^3\) has a pole of residue degree at least \(20\) on each such irreducible \(\mathbf Q\)-component. In particular \(\deg(K)\ge20\). Components that do not dominate the graph project to the finitely many exceptional base points; at each of these the \(q\)-fibre is finite off the already removed guard, then \(u,s,K\) have finitely many possibilities too. Non-geometrically-integral components can contribute only finitely many rational points and are harmless as well. The full resultant, the separate guard checks and finiteness of the \(q\)-fibres are needed here: using only a pruned generic resultant would not justify these exclusions.

Apply the single-anchor integer projection bound from [the bounded-divisor checkpoint](https://github.com/Su-long-ai/math/blob/10375209b849b4f5590a6196f03e6672e545a33a/checkpoints/original-bounded-four-head-surface-divisor.md#2-an-effective-integer-anchor-bound-for-the-stein-degree) to each fixed cover of the \(K\)-line. Indeed a rational point above an integer \(K\) supplies a rational root of a primitive-element polynomial, made monic and integral coordinatewise by multiplying the root by the leading coefficient; ignore the finitely many bad base values. With \(|K|\ll_f M^3\) and degree at least twenty this gives \(O_{f,\epsilon}(M^{3/20+\epsilon})\) actual integer levels. There is no reliance on a conjectural supply of rational points on the coefficient curve.

At any such fixed actual \(K\), with at most \(Ln\) ternary roots, at most \(n\) choices of an actual head \(x\), and four-score weight \(r_{K+\phi(x)}\le Ln^2\), the original octet cost is at most \(Ln^4\). Thus all exceptional levels together cost \(L n^4 M^{3/20+o(1)}\), enough even if every old word at those levels is charged. This proves the genus-zero sextic payment for every fixed cubic at critical height. The exact computations are contained in the [fixed script](https://github.com/Su-long-ai/math/blob/2afc3638653a43689b7e51e49121d1a060114202/experiments/check_one_place_sextic_coefficients.py) and run on the authorized repository Actions; no finite sample is being substituted for the pole or covering argument.

Positive-genus irreducible quadric sections, a supply of a surface prescribed by actual four-score, and the unrestricted scalar moment are all distinct open steps here.
