# Rational physical-gap forecasts in the shared-endpoint fan

This gives a conditional integer exit after the [shared-root zero-norm cut](support-shared-root-composite-zero-norm.md). It also checks exactly what the upstream four-root joint fibre can contribute to these genuinely reclosed faces. None of these arguments forces a short forecast menu in the full residual.

Fix the common actual endpoint \(w\) of column zero in a true fan, and let \(x\) be its true moving partner. The two other genuine chord scores then have the form
\[
 D_i(x)=\varepsilon\bigl(P(x)-P(w)\bigr)+t_i,\qquad
 \varepsilon\in\{1,-1\},\quad i=1,2,
\]
where \(t_i\) are the signed fixed top-row shifts. Orient all score signs accordingly. A candidate row value of \(x\) determines the exact three scores; the nonzero binary multiplicity is subpower for each actual chord, and the selected fan uses one row per exact score.

## 1. Full closure of one exact affine forecast, and a rational classification

Use the integral depressed coordinates \(X=3Ax+B\), \(f(X)=X^3+\kappa X\) and \(G=3A g\) for a genuine gap \(g\). The score is rescaled by \(27A^2\). We temporarily write \(x,g,S,D\) for the depressed moving coordinate, the depressed gap, its target chord's depressed center sum, and the rescaled column score. Thus \(D(x)=\varepsilon f(x)+C_0\) and
\[
                  4D(x)=g(g^2+3S^2+4\kappa),\qquad g\mid D(x).
\]
All rational forecasts transfer between coordinate systems with bounded degree and polynomial coefficient height. The selected depressed roots have one nonzero sign.

Suppose one **exact nonconstant rational function** for this genuine gap is furnished, with fixed degree and polynomial coefficient height, depending on the fixed actual fan data but not on the row. Except for a literal quadratic factor of \(D\), it allows \(M^{o(1)}\) rows.

* If the forecast is \(g=A_0(x)/B_0(x)\) with coprime integer polynomials and nonconstant denominator, integrality implies \(B_0(x)\mid A_0(x)\). An integral Bézout identity in the one variable makes \(B_0(x)\) a signed divisor of a fixed nonzero integer of polynomial height. Each value of \(B_0\) has boundedly many \(x\)'s. Exclude poles and \(g=0\), as required on actual rows.
* For a polynomial forecast, the genuine cofactor \(D(x)/g\) is also integral. Apply the same denominator argument to its reduced rational form. Thus only the case \(g\mid D\) as rational polynomials is left, with degree one, two or three. In degree three the cofactor is constant; the definite binary norm \(g^2+3S^2=\text{constant}\ne0\) has divisor-size multiplicity, and a fixed gap value has boundedly many \(x\)'s.
* For a degree-one divisor write \(g=\alpha(x-\xi)\), \(\alpha\ne0\), so \(D(\xi)=0\). Put \(q=\varepsilon/\alpha\) and \(t=x-\xi\). Then
\[
       3S^2=(4q-\alpha^2)t^2+12q\xi\,t+12q\xi^2+4\kappa(q-1).
\]
The leading coefficient is nonzero since the rational cube \(\alpha^3\) cannot equal \(4\varepsilon\). If the discriminant is nonzero, completing the square gives a nonzero binary quadratic norm. Clearing fixed denominators keeps polynomial heights, and the [uniform quadratic-norm argument](support-triangular-strip-and-physical-gap-primitivity.md#3-why-the-three-column-homogeneous-norm-mechanism-fails-on-these-genuine-rows) gives \(M^{o(1)}\) possibilities. It uses a divisor-sized menu of ideals, with a bounded unit-logarithm count in the polynomial box; it is not a bound with an untracked field-dependent Pell constant.
* If that discriminant is zero, the right side is a rational constant times a rational square-linear polynomial. A nonsquare coefficient gives at most the one vertex solution. In the square case, each of the two sign choices expresses both target roots as rational affine functions \(r x+b,\ s x+d\). They satisfy the exact score identity \(f(rx+b)-f(sx+d)=\varepsilon f(x)+C_0\) identically. Comparing highest coefficients gives \(r^3-s^3=\varepsilon\). By Fermat's theorem for exponent three, clearing rational denominators excludes both slopes nonzero; one is zero and the other is \(1\) or \(-1\). Comparison of the quadratic coefficient makes the moving intercept zero. The target chord then contains \(x\) or \(-x\), contrary to physical separation within the face or the one-sign depressed sector, respectively.

In particular this closes every nonconstant affine forecast (whether or not the affine gap divides \(D\)). All counts here are actual integer counts, uniform in the supplied rational coefficients of polynomial height. A real tolerance is not automatically the same forecast: for a rational polynomial with common denominator \(L\), an error window of width \(\Delta\) gives \(O(1+L\Delta)\) exact shifted forecasts, a budget which must be charged separately. A constant gap is not part of this single-forecast result.

For **one original eight-term equality**, if an independently supplied list of \(J\) such admissible predictions is given per complete first block and specified true endpoint \(w\) in the second, the corresponding global count is \(O(J n^{5+o(1)})\): there are \(n^4\) first blocks and \(n\) choices of the true \(w\), and every row prediction has subpower completions. This conditional bound does not give a list for an arbitrary input or allow a free third chord when evaluating the predictor.

## 2. Two exceptional quadratic factors: a near-physical-height composite pitch

There is a stronger use of having **two** fixed true horizontal score shifts. Continue on the same height/hereditary extremal source; the following argument uses *original*, unscaled root and score coordinates again. Set
\[
                 \mathcal H=\max\{|A|M^3,\ |B|M^2,\ |C|M\}.
\]
One can trim all true chord scores of size at most \(\mathcal H M^{-3\rho}\) for any fixed small \(\rho>0\), at a power-saving cost in the exact eighth moment, and transfer this to the strip. Here is the coefficient-uniform reason. After \(x=My\), the coefficients of \(P'(My)\) have magnitude \(\asymp\mathcal H/M\) in maximum norm. By factoring this degree-two polynomial, its coefficient norm is at most a constant times its leading coefficient times \(\prod_{\gamma}\max(1,|\gamma|)\). Outside intervals of radius \(M^{-\rho}\) about the real parts of the complex roots, in \(0\le y\le1\) each \(|y-\gamma|\gg M^{-\rho}\max(1,|\gamma|)\), including far roots. Thus \(|P'(x)|\gg\mathcal H M^{-1-2\rho}\) on the retained original pieces. The short physical root intervals deleted here cost a power by the affine-height hereditary bound and a one-root Hölder cut. On the remaining finitely many monotone pieces, a scalar bin of width \(\mathcal H M^{-3\rho}\) has physical index length \(O(M^{1-\rho}+1)\). The pairs of bins at that score distance form a bounded-degree graph. Hölder and the affine-height bound applied to each bin, then Minkowski, bound the fourth norm of the (enlarged genuine) binary phase by \(T^{1/4}M^{-c_\rho}\): writing the two bin populations as \(u,v\), the sum of \(\sqrt{uv}\) over a bounded-degree matching menu is \(O(n)\), so \(\sum (uv)^{5/8}=O(n^{5/4})\). The remaining six true root phases give \(T^{3/4}\) by Hölder. This proves the trim without assuming any monic normalization is relative to the dominant Archimedean coefficient.

Consider exactly the degree-two divisor exception from §1 for each unanchored column. For one such column its original cubic \(D_i\) factors as
\[
 D_i(x)=(s_i x-r_i) Q_i(x),\quad (s_i,r_i)=1,\ s_i>0,\quad Q_i\in\mathbb Z[x],\ \deg Q_i=2.
\]
Indeed a rational linear root has \(s_i\mid A\), and the primitive linear factor divides the integer polynomial by Gauss's lemma. The forecast's true binary cofactor is
\[
 \frac{D_i(x)}{g_i(x)}=\frac{u_i}{v_i}(s_i x-r_i),\qquad
 (u_i,v_i)=1,\ v_i>0.
\]
In particular \(u_i\mid D_i(x)\), by integrality of the actual cofactor, and \(u_i\mid Q_i(x)\), by integrality of \(g_i=v_iQ_i/u_i\). The constant term of each original \(D_i\), after removing the constant of \(P\), has size \(O(\mathcal H)\), as it is built from true scores on the source and \(P(w)\). The elementary coefficient bound on roots of a cubic gives
\[
 \left|x-\frac{r_i}{s_i}\right|
       \ll M\,\frac{\mathcal H}{|A|M^3}\qquad (x\in[1,M]).
\]
For example use the maximum of \(M, |B/A|, |C/A|^{1/2}\) and the cube root of the constant-to-leading ratio; each matches this weaker upper. On the retained actual chord, \(|D_i(x)/g_i(x)|\gg\mathcal H M^{-1-3\rho}\). Therefore the fixed label satisfies
\[
              |u_i|\gg v_i |A| M^{1-3\rho}/s_i
                    \ge c M^{1-3\rho}.
\]
This avoids assuming the third rational root \(r_i/s_i\) stays inside a bounded multiple of the original source interval when the coefficients move.

The content of \(Q_i\) divides \(A\) (its leading coefficient is \(\pm A/s_i\)). One may trim any genuine chord score with a large common factor of fixed \(A\) by the same fixed-divisor score budget as in the [zero-norm cut](support-shared-root-composite-zero-norm.md#1-a-square-root-pitch-for-original-integer-roots-when-kappaneq0). Thus replacing \(u_i\) by \(u'_i=u_i/\gcd(u_i,\operatorname{cont}Q_i)\) loses at most \(n^\theta\), and \(u'_i\) divides the evaluated primitive quadratic. A primitive quadratic modulo \(p^e\) occupies at most two classes with pitch \(p^{\lceil e/2\rceil}\): three such classes would give a Lagrange interpolation with product denominators of valuation \(<e\), making every coefficient divisible by \(p\), impossible. CRT gives subpower many classes of pitch at least \(\sqrt{|u'_i|}\). The two fixed numerators \(u_1,u_2\) have gcd at most \(n^\theta\), by primitive **actual** score pairs in the closed third face and \(u_i\mid D_i(x)\). Hence combining the two conditions gives subpower many classes of common pitch \(\gg M^{1-3\rho}n^{-2\theta}\). There are at most \(n^{o(1)}(1+M^{3\rho}n^{2\theta})\) genuine movable roots, an arbitrarily small fixed power after choosing \(\rho,\theta\) relative to the fan surplus. The argument only needs integer score and gap identities; it does not require an effective uniform rational-point result on the coupled quartics.

If one forecast is a **constant long gap** and the other this quadratic divisor, the same proof works for a non-pure cubic: the constant gap gives \(D_i(x)\equiv0\bmod |g_i|\), the [square-root pitch](support-shared-root-composite-zero-norm.md#1-a-square-root-pitch-for-original-integer-roots-when-kappaneq0) applies after pruning its common \(\kappa\) factors, and \(\gcd(g_i,u_j)\le n^\theta\) again follows from true scores. If both gaps are constant, the nonzero-norm factorisation and the earlier zero-norm cut already close the pair. In the pure-cube mixed case a sufficient additional condition in integral depressed pure-cube units is \(\gcd(m,|C_0|)\le n^\theta\) for the constant-gap modulus \(m\) and fixed score offset \(C_0\), with fixed scaling factors removed or controlled. Indeed the roots of \(x^3=C_0\) lie in at most three p-adic balls of pitch with global lower bound \(\gg\sqrt m/\gcd(m,|C_0|)^{1/6}\): for \(p^e\) with \(v_p(C_0)\ge e\) use the cube-root pitch, and otherwise at least one of the three root distances is at most \(v_p(C_0)/3+v_p(3)\) by the distance between cube-root-of-unity conjugates; the other two then yield the same two-root argument. The factor at 3 is harmless. The case \(C_0=0\) for a nonzero pure-cube chord contradicts Fermat at exponent three. Large common factors of the **fan-dependent** offset \(C_0\) are not a fixed global polynomial-content menu, and are not removed here.

## 3. What the upstream four-root fibre adds on the actual closed face

In [Flatseafly Rev13 §3.1](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/02_DK_Fiber.md) the exact \(D,K\) fibre is controlled with \(L\ne0\); [dhw1225's subsequent Lean result in the same discussion](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/7400) gives \(16\tau(|K|)^2\) without that restriction, uniformly for all integer cubics of nonzero leading coefficient. The algebra of the published local count is independently applicable here; no additional Lean replay is claimed.

For the anchored native face orient its actual four slots as \((x,y_i;w,x_i)\) after reversing signs if necessary. Its exact \(D\) is the fixed horizontal level, its actual \(K=(x-w)(x-x_i)(y_i-w)(y_i-x_i)\ne0\), and its root height and integrality are precisely the hypotheses of the joint fibre. The third reclosed face also fits when its own actual \(K\) is fixed: its exact \(D=t_{12}\) is available, its roots are pairwise distinct, and the theorem does not require their fixed ordinary defect to be nonzero. But neither the native prime factor of \(D\) nor the transverse switched mark supplies a menu for these exact \(K\)'s. Therefore the upstream uniform local theorem is legitimate and useful **after** a label is given, but not a global saving on its own.

There is a genuine extra local conclusion with the shared endpoint: knowing only the nonzero **two-factor** transverse product \(H=(x-x_i)(y_i-w)\) already determines the row up to \(4\tau(|H|)\) possibilities at fixed native level. Choose its two signed divisors \(\delta,\eta\). Then \(x_i=x-\delta\) and \(y_i=w+\eta\), and the fixed exact level is a nonconstant quadratic in \(x\), with quadratic leading coefficient \(3A\delta\ne0\). Thus one need not fix the gap \(x-w\) or the other actual chord gap, and no zero-norm exception intervenes. In particular \(L\) true shared-endpoint rows leave \(LM^{-o(1)}\) distinct values of this two-factor product in each anchored horizontal face; a small **exact** transverse-product menu is not forced by being in a fan.

[Exact regression](../experiments/check_support_shared_root_rational_gaps.js) gives a nondegenerate actual affine forecast row and two simultaneous quadratic-factor predictors with six distinct original roots, and checks their integer moduli and scores. It illustrates the algebraic hypotheses, rather than supplying a forecast mechanism or the unrestricted scalar bound.
