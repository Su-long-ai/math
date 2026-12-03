# A true rational binary-pair carrier is sparse in the exact low-difference strip

**Result.** Let \(\mathscr S\) be the actual injective exact score set in one synchronized strip, with \(D=|\mathscr S-\mathscr S|\). Suppose one original binary pair at a fixed score offset is supplied on one fixed bounded-degree polynomial-height rational parametrization \(X(t),Y(t)\in\mathbf Q(t)\), for actual \(t\in\mathbf P^1(\mathbf Q)\). This sector occupies \(O_\epsilon(M^\epsilon \sqrt D)\) strip leaves, also for multi-pole curves and non-pure cubics. It is a true thin-carrier payment on the original exact scores, not a theorem that such a carrier must exist. The argument does not assume the parameter integral or bounded-denominator in the initial chart.

## 1. A cubic two-root score has no nonconstant degree-one rational parametrization

After the usual affine depression, replace the original exact score by its injective affine normalization and use \(f(X)=X^3+\kappa X\), \(\kappa\in\mathbf Q\) fixed. Suppose \(S=f(X(t))+f(Y(t))\) is a degree-one rational function of \(t\) over \(\mathbf Q\). Reparametrizing by \(S\) gives finite affine coordinates \(X,Y\in\mathbf Q(S)\) with \(f(X)+f(Y)=S\).

Here \(U=X+Y\ne0\), \(V=X-Y\), and \(4S=U(U^2+3V^2+4\kappa)\). The birational coordinates
\[
 x=12S/U,\qquad y=3Vx
\]
give the elliptic curve
\[
 E_\kappa:\quad y^2=x^3-12\kappa x^2-432S^2
 \qquad\text{over }\mathbf Q(S).
\tag{1}
\]
The affine pair would give a point with finite \(x\ne0\). In fact \(E_\kappa(\mathbf Q(S))\) has only the zero section.

If \(\kappa=0\), base change \(S=w^3\), \(x=w^2x_0,\ y=w^3y_0\) gives the constant elliptic curve \(y_0^2=x_0^3-432\). Any rational map from \(\mathbf P^1\) to this smooth genus-one curve is constant. Invariance under \(w\mapsto\omega w\) with \(\omega^3=1,\ \omega\ne1\) forces \(x_0=0\) for any non-infinite descending point. Its \(y_0=\pm12\sqrt{-3}\) does not give rational \(y\) over \(\mathbf Q(S)\).

If \(\kappa\ne0\), the surface in (1) is rational over \(\overline{\mathbf Q}\), already visible from the original affine graph \(S=f(X)+f(Y)\). The discriminant is a nonzero constant times
\[
 S^2(16\kappa^3+27S^2),
\]
and \(c_4\) is a nonzero constant. Thus the finite reducible fibre is \(I_2\) at zero, the other two finite fibres are \(I_1\), and at infinity the minimal chart \(u=1/S,\ x=u^{-2}x_\infty,\ y=u^{-3}y_\infty\) has \(v(\Delta)=8,\ v(c_4)=4\), hence a fibre \(IV^*\). At infinity the term \(-432u^4\) makes further Weierstrass scaling impossible. In the original [Oguiso–Shioda classification, Table 49](https://www.researchgate.net/profile/Tetsuji-Shioda/publication/240320684_The_Mordell-Weil_lattice_of_a_rational_elliptic_surface/links/5704b7fe08ae44d70ee06790/The-Mordell-Weil-lattice-of-a-rational-elliptic-surface.pdf#page=3), fibre root lattice \(E_6\oplus A_1\) has geometric Mordell–Weil rank one and trivial torsion. Equivalently rank is \(10-2-6-1=1\) by Shioda–Tate; nonzero torsion is impossible by the height formula since even the maximal total nonidentity fibre correction is \(4/3+1/2<2\). The point \((0,12\sqrt{-3}\,S)\) is nonzero and therefore spans the rationalized rank-one group. The automorphism of constants changing the sign of \(\sqrt{-3}\) sends it to its negative, so it acts by \(-1\) on the whole rank-one lattice. No nonzero point can be fixed by all automorphisms of constants. This proves the assertion for every fixed rational \(\kappa\).

Thus on an actual rational pair chart the score function is either constant, accounting for at most one exact strip leaf, or has rational degree at least two.

## 2. Integral score values on a fixed rational line

Write a nonconstant score function of degree \(d\ge2\) in coprime homogeneous form
\[
 R(a/b)=F(a,b)/G(a,b),\qquad F,G\in\mathbf Z[a,b],
\]
of common degree \(d=O(1)\), after clearing scale. The coefficients are of polynomial height. The appearing rational parameters also have polynomial height: one original coordinate \(X(t)\) or \(Y(t)\) must be nonconstant, and at a genuine integral root the equation for its parameter has bounded degree and polynomial-height coefficients. The rational root theorem (after removing a possible factor \(t^j\)) bounds numerator and denominator of every rational parameter of a finite original point. The possible \(\infty\) parameter costs one.

For primitive \((a,b)\), \(R(a/b)\in\mathbf Z\) implies \(G(a,b)\mid F(a,b)\). Since \(F,G\) have no common projective zero, homogeneous Bézout identities for the two affine charts give a fixed nonzero polynomial-height integer \(L\) and fixed powers with \(L a^N,L b^N\in(F,G)\). For example use the two univariate resultant identities and homogenize them to equal degrees. Consequently \(G(a,b)\mid L\) at every such parameter (and \(G(a,b)\ne0\)). This is an exact divisor condition even when the original parameter denominator itself has no short menu.

Factor \(G\) over \(\mathbf Q\) into primitive integer binary forms with multiplicities. Each factor then takes one of \(M^{o(1)}\) possible nonzero values, as its value divides \(L\).

* If \(G\) has a factor of degree \(r\ge3\) irreducible over \(\mathbf Q\), the resulting Thue equation on coprime parameters has \(M^{o(1)}\) solutions. This is the shape-uniform primitive estimate of [Stewart, *On the number of solutions of polynomial congruences and Thue equations*, Theorem 1 and the conclusion with \(g=|h|\), pp. 795–796](https://uwaterloo.ca/pure-mathematics/sites/default/files/uploads/documents/s0894-0347-1991-1119199-x_0.pdf#page=3): after dividing the content, the binary form has nonzero discriminant and the bound is \(2800r^{1+\omega(h)}\) for nonzero right-hand side \(h\). At bounded degree and polynomial height this is subpower, as is the number of allowed \(h\)'s. It is not necessary to assume that \(h\) is prime or coprime to the discriminant.
* An irreducible quadratic factor gives the same subpower bound in the polynomial-height parameter range. Completing the square converts \(A a^2+B ab+C b^2=h\) into \((2Aa+Bb)^2-\Delta b^2=4Ah\), with nonsquare nonzero \(\Delta=B^2-4AC\). In the quadratic field, the principal ideal of the corresponding algebraic integer divides the fixed \(4Ah\) ideal. There are subpower-many such ideals by rational prime ideal factorization (at most two primes over each rational prime). For one principal ideal two generators differ by a unit; imaginary units are finite and the real fundamental unit has absolute logarithm bounded below by an absolute positive constant. Both embeddings of the generator are bounded above by a polynomial and below by its nonzero norm divided by that upper bound. Thus each ideal gives \(O(\log M)\) choices, uniformly in the quadratic field, and the completion is injective in \((a,b)\).
* If all factors are rational linear and at least two are not proportional, the fixed divisor values of two independent linear forms determine \(a,b\). Again the total is subpower.

This leaves only a single rational pole: \(G\) is a constant times a single linear form to the \(d\)-th power. A polynomial-height rational Möbius transformation moves that pole to infinity. In the new parameter \(s\) the actual integer score is a polynomial of degree \(d\ge2\) with rational polynomial-height coefficients. After clearing a common denominator of those coefficients, the rational root theorem applied to the polynomial minus the actual integer score shows that the denominator of the primitive \(s\) divides one fixed leading coefficient. Thus there are subpower-many denominator classes, despite arbitrarily varying denominators in the original chart.

## 3. Exact low-difference count in the one-pole case

In each fixed denominator class, rescale the parameter and clear the fixed score multiplier. This gives an integer polynomial \(Q(r)\) of degree at least two, with polynomial-height coefficients at integer parameter \(r\) of polynomial height. For two distinct scores a fixed nonzero score difference gives
\[
 Q(r)-Q(r')=N\ne0 .
\]
Then \(r-r'\) is one of the divisors of \(N\), and each nonzero difference gives a nonconstant polynomial equation of degree \(d-1\) in the other parameter. Thus there are \(M^{o(1)}\) ordered pairs of distinct scores for every nonzero difference, and the occupied exact strip scores in each denominator class number \(O(M^\epsilon\sqrt{D})\). The subpower factor for the denominator classes is absorbed by first using a smaller \(\epsilon\). An actual fixed offset \(S+c_i\) instead of \(S\) leaves exactly the same score difference set.

Combining the cases proves the stated bound on the original strip leaves. It applies to any prescribed finite menu of such rational charts with the corresponding linear menu factor. A rational parametrization may have several real branches or poles; nothing requires its integral points to come from integral values of the original \(t\). An arbitrary geometrically genus-zero equation without a verified polynomial-height rational parametrization is not being silently assumed to meet the chart hypothesis, nor is an arbitrary positive-genus terminal carrier covered by this proof.

A direct [arithmetic regression](../experiments/check_support_native_rational_binary_score_carrier.js) checks the Weierstrass change, discriminant formula, and examples of an irreducible quadratic denominator and a rational one-pole chart whose original parameter denominators move. Termination of the unrestricted heavy derivative still requires a genuine carrier supplier, not just this payment.
