# A supplied rational curve and one relative class: sublinear exact count without a conductor

**Unrestricted \(E_8\) is open.** This is a conditional global receiver with no successfully marked modulus. It differs from [the fixed actual \(D_1\)-color theorem](https://github.com/Su-long-ai/math/blob/27b28bd0d6622b5f78297524d4ec2733766357cc/notes/support-growing-curvature-one-pole.md), which gives a stronger subpower count after naming the conductor and its curvature color. Here a supplied curve and one relative rational squareclass are the only additional data after the actual full source \(E\).

Keep the relative class \([\mathscr L\Lambda]\) of the [true double sextic](https://github.com/Su-long-ai/math/blob/0c920ecb1a50fecf9d21f0451e4dd8f93f6ba0c6/notes/support-native-relative-double-sextic-rational-carriers.md), with square representative the bounded-degree affine polynomial \(B_E(X,Y)\) there. Fix the full genuine \(E\) (hence the true \(t\)), a geometrically integral plane curve \(U\) of bounded degree with a supplied rational polynomial-height parametrization, and a prescribed signed squareclass. If \(U\) has two or more geometric infinity places, the [height-free multi-pole bound](https://github.com/Su-long-ai/math/blob/3fb239d93ce8dd6f27dd7af741ec23fd6e855cb6/notes/height-free-multipole-rational-curve-count.md) already pays its integral upper pairs at \(M^{o(1)}\). We address the one-pole case, including high coefficient denominators. The genuine singular/raw exceptional pairs cost only \(O_D(1)\) choices per curve.

Choose the unique geometric pole as parameter infinity (it is rational), so \(X=P_1(T)/q_1,\ Y=P_2(T)/q_2\) are rational polynomials of polynomial height. Let \(D\) be their maximal degree, and let \(m\) be the number of distinct nonconstant irreducible factors over \(\mathbf Q\) occurring to odd order in \(B_E(X(T),Y(T))\). The raw parametrizing and polynomial degrees are fixed in this statement. For \(m\ge1\), the number of true \(F\)'s is
\[
                         \ll L M^{1/(D\,2^m)},\qquad L=M^{o(1)}.
 \tag{1}
\]
If \(m=0\), the geometric constant-class carriers, also including geometric genus-zero double lifts, are handled globally by the linked K3 theorem; the carrier need not be sparse by itself. This is not a supplied-curve conclusion on the unrestricted rooted stock.

## 1. Local integral packets give a genuine short integer parameter

Pick one coordinate \(P(T)/q\) of degree \(D\). If \(T=a/b\) in lowest terms gives an integer value \(v\), then \(a/b\) is a rational root of the integer polynomial \(P(T)-qv\). Hence \(b\mid\operatorname{lc} P\), so there are only \(L\) choices of \(b\). For each one write \(P(a/b)/q=F(a)/Q\) as a rational coefficient fraction in \(a\), removing the common gcd of all numerator coefficients and the denominator. For every \(p^e\parallel Q\), the Gauss norm of \(F\) over \(\overline{\mathbf Q}_p\) is one. Factor it \(c\prod (a-\alpha_i)\). Nonintegral roots contribute a constant on \(\mathbf Z_p\), and that constant cancels the leading coefficient valuation exactly by the Gauss norm:
\[
 v_p(F(a))=\sum_{\alpha_i\ {\rm integral}}v_p(a-\alpha_i),\qquad a\in\mathbf Z_p.
\]
If this is at least \(e\), some integral root has \(v_p(a-\alpha_i)\ge e/D\). Any two ordinary integers in that same disk are equal modulo \(p^{\lceil e/D\rceil}\). Thus even a nonunit leading coefficient allows at most \(D\) candidate integer residues modulo that power. Over all \(p\mid Q\) there are at most \(D^{\omega(Q)}=L\) ordinary CRT progressions, each of step \(s\ge Q^{1/D}\). No selection of a successful curvature prime appears in this argument.

Write \(a=a_0+s j\) on one such progression. The leading coefficient of \(F(a_0+s j)/Q\) has absolute value at least one. Imposing the true physical coordinate bound \(|F(a_0+s j)/Q|\le M\), complex factorization shows that \(j\) must lie within distance \(M^{1/D}\) of one of the \(D\) complex roots, hence in a bounded union of real intervals of length \(O_D(M^{1/D})\). All shifts, coefficients, and absolute \(j\) heights are polynomial in \(M\), by bounded degrees and heights. This in particular gives \(L M^{1/D}\) actual upper pairs on a supplied polynomial curve even without a class. Unlike a naive rational parametrization estimate, its length bound does not lose a power to the coordinate denominators.

## 2. One class separates all distinct factors up to divisors

On each integer progression translate one of its interval centers to a nearest integer and regard the integer parameter as \(j\) of length \(H\ll_D M^{1/D}\). Pull back the physical \(B_E\) and remove all even powers in its rational polynomial factorization. After fixed constants and squared factors, take its remaining primitive integer factors \(P_1(j),\ldots,P_m(j)\), irreducible over \(\mathbf Q\) and pairwise coprime. Their degrees and heights are uniformly bounded and polynomial respectively (Gauss factorization or fixed-degree root bounds). An invertible rational affine change of parameter does not change this \(m\). At a target where the class is defined every \(P_i(j)\ne0\).

A prime dividing two distinct \(P_i(j)\)'s divides their fixed nonzero resultant. Thus knowing the global product class forces each individual signed squareclass \([P_i(j)]\) to be supported on the represented class, these fixed resultants and the fixed rational content factors. All have polynomial height (a realizable class has a polynomial-height representative). The number of possible \(m\)-tuples of individual squareclasses is \(L\), by the ordinary distinct-prime divisor estimate. No unverified global independence is inferred from local fields.

Fix one such tuple, and choose signed squarefree integers \(d_i\) so that each actual parameter admits an integer \(u_i\) satisfying
\[
                              u_i^2=d_i P_i(j).
\]
The functions \(d_iP_i(T)\) have independent classes over \(\overline{\mathbf Q}(T)\): each has private simple roots and no other factor vanishes there. Therefore over \(\mathbf Q(T)\) their square-root compositum has degree \(2^m\), and the element \(w=u_1+\dots+u_m\) generates it since its \(2^m\) formal sign conjugates are distinct (the individual radicals are independent basis monomials). The corresponding norm polynomial in \(T,w\) is monic of degree \(2^m\) in \(w\), with integer-polynomial coefficients: expand the sign product and collect even radical powers. It is irreducible over \(\mathbf Q(T)\), hence over \(\mathbf Q\) as a two-variable polynomial. All actual \(|w|\) are polynomial in \(M\). For a chosen integer \(j\), at least one true sign tuple gives a point on this norm curve; no injectivity from multiple sign choices is needed for an upper.

Apply [Chow–Dietmann, Theorem 2.2](https://wrap.warwick.ac.uk/id/eprint/167876/1/WRAP-Towards-van-der-Waerdens-conjecture-Chow-22.pdf) on \(|j|\ll H\), \(|w|\le M^{O_D(1)}\). The highest vertical monomial is \(w^{2^m}\) with coefficient one, so their lopsided exponent is at most \(H^{1/2^m}\), with arbitrarily small power loss in \(M\). This is (1), after the true old exact \(t\) completes the two remaining roots by the nonzero binary difference divisor bound. If an interval has \(O(1)\) lengths, one can instead count those integer parameters directly.

## 3. Actual menu budget and its boundary

In particular, when all five raw-line/conic pullbacks are nonconstant, squarefree and pairwise coprime, \(m\ge5\); at critical \(M\le n^{2+o(1)}\) and \(D\ge2\), a supplied curve and one class then cost only \(Ln^{1/32+o(1)}\) targets per full source. More generally a prescribed list of \(K\) pairs of such curves/classes per source is charged by
\[
                              L K n^4 M^{1/(D_0\,2^{m_0})},
\]
where \(D_0,m_0\) here denote lower bounds on the two shape degrees, not conductor labels. The two actual growing conductor attachments on the nonzero \(t,D_*\) branch cost only \(L\) more. No curvature center, valuation vector, or prime name is supplied in (1); conversely, the absence of those names does not supply the curve-class menu. The arbitrary class/curve complement and the scalar main bound remain open.

[Regression](../experiments/check_support_native_rational_curve_class_receiver.js) checks primitive p-adic packets with nonunit leading coefficients, and exact multiquadratic norm projection degrees.
