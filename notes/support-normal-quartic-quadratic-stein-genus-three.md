# The normal quartic cut with a quadratic one-pole native Stein field

**Unrestricted cubic eighth moment OPEN.** This excludes the remaining geometric genus-three branches, both pure and nonpure, on a supplied geometrically normal projective complete intersection with **rational quadratic one-pole native Stein base**. It allows arbitrary multiplicities at raw infinity. The original octet measure has not been shown to provide such a surface. A positive-genus Stein field, geometrically nonnormal surface, or generic native genus \(>3\) is not addressed.

Write \(f(X)=X^3+\kappa X\), \(a=f(x)-f(y)\), \(b=f(z)-f(w)=a-C\), \(C\ne0\). Both actual chord-plane projections are dominant; otherwise the usual binary receiver applies. We use the already [paid polarization cases](https://github.com/Su-long-ai/math/blob/149f37cc05aaaf946c2ca090e5f2cf95394b16eb/notes/support-native-genus-three-polarization-inertia.md), independently of the boundary analysis below.

## 1. From the actual Stein base to the moving constant of a fixed physical quadric

One has \(a=r+d t^2\), \(d\ne0\), with \(t\) regular on the normal affine \(S\) by integrality over \(\mathbb Q[a]\). At any infinity component of multiplicity \(e\), its pole order is at most \(\lfloor3e/2\rfloor\le2e\). By normality and the complete-intersection Koszul sequence, \(t=T(x,y,z,w)\) for an actual polynomial of degree at most two. Thus \(a-r-dT^2\) is a raw equation of degree at most four, not a multiple of \(V_C\): a quadratic \(T\) would require the irreducible top Fermat cubic to divide its pure square, and a linear \(T\) would leave only the upper homogeneous cube difference in degree three. A supplied complete intersection cut of raw hypersurface degree \(>4\) is therefore impossible. The degree-at-most-three genus-three cases are already paid by [the pure](https://github.com/Su-long-ai/math/blob/968af250629a2c030bd831086fab9f039224e414/notes/support-full-glue-pure-cubic-level-six.md) and [the nonpure](https://github.com/Su-long-ai/math/blob/7aaf0f2e54676f3eee28b54c81349c3e90e32f1d/notes/support-nonpure-split-cubic-four-six.md) low-degree arguments. It remains to consider raw type \((3,4)\), where the equation modulo \(V_C\) is proportional to \(a-r-dT^2\).

Over the actual geometric Stein base \(\overline{\mathbb Q}(t)\), the genuine native curve in \(E_a\times E_b\) has the equation \(T-t=0\). It is geometrically integral by definition of the Stein field, and its affine portion is smooth: the normal \(S\) has only finitely many singular points, and the generic fibre of its smooth locus is smooth in characteristic zero. Thus only boundary singularities contribute to its genus defect. Write
\[
 T-t=q_A(P)+q_B(Q)+B_0(P,Q)+L_A(P)+L_B(Q)+c-t
\]
with \(P=(x,y),Q=(z,w)\), \(q_A,q_B\) homogeneous binary quadratics, \(B_0\) bilinear and \(L_A,L_B\) linear. The total degrees of projection in each paired variable are at most six. At each physical infinity point, a direction vector \(U(u)\) in a local inverse-coordinate chart has angular variation at order \(u^2\) depending only on \(\kappa\), with the first score-dependent coefficient at order \(u^3\). At the rational equal-root point the \(u^2\) term vanishes altogether. These facts follow by solving
\[
 U_1^3-U_2^3+\kappa (U_1-U_2)u^2=a u^3
\]
in a direction chart; likewise for \(V(v)\) with score \(b\).

For \(q_A\ne0\), the loss at a direction where it vanishes is one if \(B_0(U,\cdot)+L_A(U)\not\equiv0\), and two otherwise: the next coefficient has \(-t\) plus a fixed polynomial in the other pair and the fixed \(\kappa\)-correction, and cannot vanish on its plane cubic. Rational constant conjugation makes losses equal at the two nonrational directions. Since a binary quadratic cannot vanish at all three directions, total projection degree is one of \(6,5,4,2\): no loss, rational loss one, rational loss two or nonrational losses one each, or nonrational losses two each. If \(q_A=0\), homogenize to upper degree one, and each direction loses at most one (again the next coefficient has \(-t\)); degree three has no loss and degree two loses the rational direction alone. In particular degree three forces \(q_A=0\). Identical statements hold for the other pair. All degrees in what follows are **actual**, and the compact divisor after removing the fixed boundary axes has arithmetic genus \(1+mn\) for degrees \(m,n\), by adjunction on the product of elliptic curves.

## 2. Double corners and the pure case

When both pure quadratics are present, the unreduced corner equation in the inverse-coordinate parameters \(u,v\) is
\[
 q_A(U(u))v^2+B_0(U(u),V(v))uv+q_B(V(v))u^2+
 L_A(U(u))uv^2+L_B(V(v))u^2v+(c-t)u^2v^2.
\]
Divide the true one-sided factors \(u^\alpha v^\beta\) from §1. At an ordinary \((0,0)\) corner the two quadratic tangent endpoints are nonzero. Distinct slopes give a node. At a repeated slope \(v=u\rho\), \(\rho=\rho_0\ne0\), divide \(u^2\). An order-one transverse term gives the usual cusp of delta one. If it vanishes, center the quadratic slope by its order-one displacement; both that displacement and the nonpure order-two angular coefficients are independent of \(t\). Thus at transverse order two the coefficient retains \(-t\rho_0^2\), nonzero as a term in \(t\). The two slope branches separate at order one, giving original contact order two and delta two. This excludes deeper angular cancellations of a constant-quadric chart.

Up to exchanging shores, a \((1,0)\) corner is smooth by the nonzero opposite quadratic coefficient and \((2,0)\) is absent for the same reason. At \((1,1)\), the constant after dividing is \(B_0(U,V)\); if it vanishes, the unary terms give a smooth point unless both vanish. In the latter case the remaining quadratic has a \(uv\) coefficient containing \(-t\) and all other coefficients fixed, hence is a nondegenerate node. At \((2,1)\) the constant is \(L_B(V)\) and the derivative in \(v\) contains \(-t\), making a surviving corner smooth. At \((2,2)\) the constant itself contains \(-t\), so the corner is absent. These statements follow from the displayed polynomial and the absence of a first angular variation.

If \(q_A=0\), use \(u\) rather than \(u^2\) as upper homogenizer. With upper \(\alpha=0\), a lower \(\beta=0\) corner is smooth by \(q_B(V)\ne0\); \(\beta=1\) is at most a node by the same \(uv\) coefficient; \(\beta=2\) has constant \(L_A(U)\) and \(u\)-derivative containing \(-t\), so is smooth if present. With \(\alpha=1\), \(\beta=0\) is absent and \(\beta=1\) is smooth if present: \(\alpha=1\) here is the rational upper direction with \(B_0(U,\cdot)=L_A(U)=0\), its angular correction starts at order three, and the divided equation has constant \(L_B(V)\) and \(v\)-derivative containing \(-t\). The combination \(\alpha=1,\beta=2\) is not needed for the coprime degree ledger.

In the pure surviving genus-three cases a primitive degree-three shore cannot have actual projection degree six, since degree ratio two is not an Eisenstein norm (norms are \(0,1\) mod three). Thus only actual \((3,3)\) and \((3,6)\) are possible. The latter has smooth corners by the degree-one versus degree-two calculation just given. The former is a bilinear quadric with true degree three on both sides and no losses. If its bilinear matrix is invertible it has at most three zero bilinear corners, and surviving singular corners there are nodes because the constant \(c-t\) is nonzero in the mixed corner term. If it has rank one, a zero of either factor at an infinity direction necessarily has a nonzero corresponding unary value (otherwise there would be a degree loss), so those corners are smooth. Rank zero makes both unary evaluations nonzero for the same reason. In either raw-degree pair, every one-sided infinity point is transverse: the condition on the finite chord is a fixed affine line or a nonzero constant; a fixed line has only finitely many critical values of the actual score restricted to it. Hence \((3,3)\) has geometric genus at least seven and \((3,6)\) genus nineteen, contradiction.

## 3. Nonpure projection degrees and the sole tuned one-sided branch

Over the actual quadratic score base no cyclic prime isogeny of either physical nonpure chord occurs. The \(j\)-map has degree eight there, with finite pole orders among \(1,2,4\), because the original nonpure pencil has orders \(2,1,1\) and a quadratic base multiplies these by at most two. A prime cyclic line requires the \(\ell+1\) covering degree and the width-\(\ell\) cusp of \(X_0(\ell)\). The only candidates \(\ell=3,7\) are both impossible from the physical pole orders. Thus the isogeny to a primitive elliptic factor can only be full multiplication followed by isomorphism. The degree-six raw bound and primitive degree \(\ge2\) rule out any nontrivial such multiplication. Actual degrees equal the unpriced primitive ones, so the only possibilities are the coprime pairs
\[
                      (2,3),(2,5),(3,4),(3,5),(4,5),(5,6).
\]

At a one-sided infinity, if the variable with the loss imposes a true fixed affine line on the opposite chord, the same generic transversality as above applies. This covers loss one in quadratic degree and no loss in linear degree. The other possible one-sided equation is
\[
                            T_B(Q)+c_*-t=0,
\]
where \(T_B=q_B+L_B\) is fixed and the correction \(c_*\) is constant (the order-two angular term depends only on \(\kappa\)). It occurs at loss two in quadratic degree, or loss one in linear degree. If the opposite chord has degree three then its pure quadratic vanishes, so \(T_B\) is linear. All critical values are \(O(a^{1/3})\) under the usual physical normalization (the degree and simple poles of a fixed nonzero linear form do not move). They cannot equal \(t-c_*\), since \(a=r+d t^2\). On the above coprime list, the only other relevant opposite degree is five: degree six never occurs opposite a loss-two or effective linear loss-one case. Thus the only remaining one-sided tangency gate is degree five opposite.

Degree five means that the opposite pure quadratic vanishes just at its rational infinity direction (including a double zero of the binary form), and its actual one-sided loss is one. Use physical lower gap \(k=z-w\) and sum \(N=z+w\). Its equation is \(4b=k(3N^2+k^2+4\kappa)\), and
\[
                       T_B+c_* = N(Ak+\gamma)+B_1k^2+D_1 k+E_1,
                 \qquad b=d t^2+r-C .
\]
Every critical point of \(T_B+c_*\) with value \(t\), as \(t\to\infty\) in a Puiseux field, must approach the rational infinity after normalization by \(b^{1/3}\). At the other two infinities the normalized quadratic has ordinary poles and the target tends to zero. At a finite limiting point its leading quadratic has only simple zeros: it is \(k(AN+B_1 k)\), the gap cannot vanish at a finite point of the pure nonzero score, and the other nonzero homogeneous line, when it meets the affine chord, meets transversely. This excludes finite limiting ramified zeros.

Near rational infinity \(k=o(t^{2/3})\) and \(N\asymp t/\sqrt{k}\) in the valuation sense, along either fixed square-root branch. If \(k\to0\), the normalized value is either divergent (\(\gamma\ne0\)) or tends to zero. If \(k\to\infty\) while \(k=o(t^{2/3})\), the term \(AkN\) dominates \(t\) and all others when \(A\ne0\). If \(A=0\) such a value would instead require \(k\asymp t^{1/2}\) from \(B_1k^2\) (\(B_1\ne0\)); the derivative \(2B_1k\) dominates \(\gamma\,dN/dk=O(tk^{-3/2})\), so there is no critical point. Thus \(k\) tends to a finite nonzero constant. In this chart
\[
       (T_B+c_*)/t\longrightarrow \pm\sqrt{4d/3}\,(Ak+\gamma)/\sqrt{k}
\]
with coefficientwise local convergence. Its unique finite nonzero critical gap exists only if \(A\gamma\ne0\), is \(k_0=\gamma/A\), and is simple. Its critical value is nonzero. The two leading sign choices cannot both equal \(+1\). Hence for the specified value \(t\) there is at most one such critical point for each affected upper direction, its ramification is simple, \(N\asymp t\), and the second derivative of the actual lower polynomial in analytic gap coordinates is of order \(t\). This proof permits an exact equality of the tuned critical value with \(t\); it does not assume away that case.

We now measure the actual geometric singularity there. At a true upper quadratic loss two, the coefficient of \(u\) in the divided one-sided equation is
\[
                a\,c_A+\kappa\big(B_0(U_2,Q)+L_A(U_2)\big),
\]
where \(c_A\ne0\) whenever the upper quadratic has a simple root at the affected infinity. This is the order-three angular \(a\)-term of \(q_A\) and the order-two angular correction of the linear coefficient before dividing by \(u^2\). Since \(Q\) is only of size \(t\) on the tuned branch, the \(a\)-term dominates and the point is smooth. This handles both affected directions when projection degree two is obtained from a nonzero pure quadratic; its two nonrational zeros are simple. The only residual quadratic danger is a double zero at the rational direction (degree four). Then \(q_A=\lambda j^2\) with the actual upper gap \(j=x-y\), \(\lambda\ne0\), while \(B_0(U,\cdot)=L_A(U)=0\) makes the remaining upper terms linear in \(j\). Locally the equation is exactly
\[
                  \lambda j^2+jL(Q)+R(Q),\qquad
                  R(Q)=T_B(Q)+c-t,
\]
with \(L\) affine-linear, and \(j\) has an ordinary double zero at upper rational infinity. At the simple lower critical point, if \(L\) is nonzero the curve has a node. If \(L\) is zero, its coefficient on \(N\) must vanish since \(N\asymp t\) and \(k\) tends to a constant. Its derivative in \(k\) is fixed, while \(R''(k)\asymp t\). Completing the square in the lower local parameter gives a nonzero \(j^2\) coefficient \(\lambda-(L')^2/(2R'')\), hence a local \((2,4)\) singularity of delta two. If instead the upper degree-two map came from linear degree and loss one, the same expression has \(\lambda=0\); an exact \(L=0\) at \(R=0\) would produce an entire vertical elliptic component in the actual affine native fibre, contrary to its geometric integrality and dominance. Thus in that case the singularity is at most a node.

## 4. Final physical boundary ledger

For \((2,3)\), if the degree-two shore has a nonzero pure quadratic its two affected directions lose two; the opposite pure quadratic is absent, so its corners are smooth (the divided equation at an affected corner has constant \(L_B(V)\) and a transverse coefficient containing \(-t\)). If the degree-two shore is instead linear with rational loss one, \(B_0\) uses its upper gap only. At any ordinary corner with zero bilinear value the lower unary term must be nonzero by the degree-three no-loss condition. The affected upper corners have again the derivative containing \(-t\). One-sided points are transverse. Thus this fibre is smooth.

For the remaining nonpure degree pairs, the preceding charts give the following maxima for the total delta:
\[
\begin{array}{c|r|l}
(m,n)&\delta_{\max}& \text{possible contributions}\\ \hline
(2,5)&5& \text{at most 4 at ordinary corners; at most one tuned linear-loss node}\\
(3,4)&6& \text{at most six loss-one corners; opposite linear map is transverse}\\
(3,5)&3& \text{three loss-one corners; no tuned loss}\\
(4,5)&10& \text{at most eight ordinary corner delta plus one tuned delta-two point}\\
(5,6)&12& \text{six ordinary corners; all other boundary points smooth/absent}
\end{array}
\]
For \((4,5)\), the two alternative losses in degree four cause no hidden extra: two nonrational losses one give only two ordinary corners and two simultaneous-loss nodes, while rational loss two gives four ordinary corners and only the single tuned point already counted. In every case \(1+mn-\delta_{\max}>3\). This excludes the nonpure as well as the pure native genus-three chart. In particular, nonpure genus three is now paid on all supplied normal complete intersections with rational Stein bases: degree two is treated here and in the low degrees, other rational one-pole degrees by the [literal linear section](https://github.com/Su-long-ai/math/blob/4f110bc680b5f728caaa1575308fc6c31ecd4770/notes/support-normal-one-pole-stein-linear-section.md), multi-pole bases by the [norm score count](https://github.com/Su-long-ai/math/blob/e6b78c74262a54e11f5d599438770b18bf9e9ccc/notes/support-native-stein-rational-boundary-prices.md), and the trivial Stein by [the Cartier receiver](https://github.com/Su-long-ai/math/blob/2462de1ce64d56e4a001e26ec91d4d38e0598526/notes/support-sextic-cartier-native-three.md). Low-degree exceptional true levels remain in their established original opposite-weighted ledger.

[Exact regression](https://github.com/Su-long-ai/math/blob/e8819aa3180b168e3e1f91d1b36cbceafdd0a2e7/experiments/check_support_normal_quartic_quadratic_stein_genus_three.py) checks the tuned branch, the moving-constant corner coefficient and the delta thresholds.
