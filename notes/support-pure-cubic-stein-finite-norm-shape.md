# Pure level six: exact finite-place restrictions on the rational cubic Stein score

**Unrestricted scalar E8 OPEN.** This is a subtraction from the *supplied* pure genus-three (3,6) carrier, not a supply of such a carrier. In the still-active independent Kummer branch, assume the first actual native Stein extension has degree three and that its smooth proper base \(Y\) is geometrically rational. The other two actual recuts have rational bases by [the crossed Stein result](https://github.com/Su-long-ai/math/blob/b17695775d01ffd6f74331c3b7714c2aef3dbf01/notes/support-pure-level-six-crossed-stein-rationality.md), which by itself does not imply this extra hypothesis on the first base. We retain the true common level \(C\ne0\), raw scores \(a=x^3-y^3,\ b=z^3-w^3=a-C\), and the same actual root set \(A\) of cardinality \(n\) and height \(M\).

## 1. Both finite special score fibres are the same pure cubic field

Let \(K\) be the fixed constants from [the level-six torsor and pole calculation](https://github.com/Su-long-ai/math/blob/024eb77d2189dba72e93124416b28c17f9f2dd95/notes/support-full-glue-quadratic-stein-descent.md#5-the-level-six-pole-restriction-when-the-stein-degree-is-divisible-by-three), including \(\mu_3\). It does not grow with \(C\) or the support surface. Because every pole of \(a\) has order divisible by three, the degree-three map \(Y\to{\mathbb P}^1_a\) has one geometric pole of order three. It is defined over \(\mathbb Q\), so \(Y\) is rational over \(\mathbb Q\). Write \(a=P(T)\) and \(b=Q(T)=P(T)-C\) for degree-three rational-coefficient polynomials in an actual rational coordinate \(T\) at that pole. The fixed-level torsor has an actual \(K(T)\)-point:
\[
       a^\epsilon R^3-b^{-\epsilon}S^3=1,\qquad
       R,S\in K(T),\quad \epsilon=\pm1 .
\]
The finite-place conclusion below is independent of this orientation.

Let \(q\) be a finite closed place of \({\mathbb P}^1_K\) at which \(a\) has multiplicity \(e=1\) or \(2\) (so \(b\) is a unit). If \(\epsilon=1\), the left valuations of the two terms are \(e+3v_q(R)\) and \(3v_q(S)\) and cannot coincide. As the right hand side is a unit, \(R,S\) are regular, \(S\) is a unit, and reduction gives \(\overline S^3=C\) in the residue field. If \(\epsilon=-1\), they are \(-e+3v_q(R)\) and \(3v_q(S)\) and again cannot coincide; \(v_q(R)\ge1\), \(S\) is a unit, and reduction gives \(\overline S^3=1/C\). The same argument at a finite root of \(b\) of multiplicity 1 or 2 gives respectively \(\overline R^3=1/C\) or \(C\). There is no substitution into a pole.

If \(C\in K^{\times 3}\), there are only finitely many rational cube classes of \(C\), by ramification outside the fixed number field discriminant and 3, so the [global finite-cube-class \(Ln^5\) price](https://github.com/Su-long-ai/math/blob/024eb77d2189dba72e93124416b28c17f9f2dd95/notes/support-full-glue-quadratic-stein-descent.md#3-level-six-the-twist-has-index-one-over-the-original-rational-score-field) applies, with \(L=M^{o(1)}\). Otherwise \([K(\sqrt[3]C):K]=3\), so each of the above closed points has degree at least three. Neither \(P\) nor \(Q\) can have a unique triple root: over algebraically closed constants that would make its class a cube, a [previously paid dependent case](https://github.com/Su-long-ai/math/blob/675ae3a2f4b8dd219ef1752d5ff9a57ed7bf65ea/notes/original-small-genus-native-surface-fibres.md#3-from-a-geometric-cube-relation-to-a-true-integer-price). A root of multiplicity 1 or 2 therefore exists for each polynomial. Total degree three forces both polynomials to be irreducible and separable over \(K\), and their two root fields to be the very same cyclic extension \(K(\sqrt[3]C)\). In particular a repeated finite critical value among the literal special scores 0 and \(C\), or a proper factor of either finite level polynomial over the fixed \(K\), is already priced. Nothing here asserts that the two arbitrary critical values of \(P\) themselves are always 0 or \(C\).

## 2. Literal depressed coefficient form and an actual unpaid case

Shift \(T\) rationally to remove the quadratic coefficient, which is the same shift for \(P\) and \(Q\). If \(U^3=C\), write a root of each depressed cubic as
\(\alpha=rU+sU^2,\ \beta=r'U+s'U^2\), with \(r,s,r',s'\in K\); the constant part vanishes because both traces vanish. For the actual leading coefficient \(c_3\), the identities are
\[
\begin{aligned}
 P(T)&=c_3\bigl(T^3-3Crs\,T-Cr^3-C^2s^3\bigr),\\
 Q(T)&=c_3\bigl(T^3-3Cr's'\,T-Cr'^3-C^2s'^3\bigr),\\
 rs&=r's',\qquad c_3\bigl(r'^3-r^3+C(s'^3-s^3)\bigr)=1 .
\end{aligned}
\]
The norm formula follows by multiplying the three conjugates of \(T-rU-sU^2\); it is not a claim about the signs of any rational prime in the norm. For \(rs\ne0\), set \(\lambda=r'/r\); then
\[
 c_3^{-1}=(\lambda^3-1)(r^3-C s^3/\lambda^3).
\]
The necessary finite-place condition is consistent with nonzero linear coefficient. For example \(C=2,\ (r,s)=(1,1),\ (r',s')=(2,1/2)\) gives \(P=(4T^3-24T-24)/21,\ Q=(4T^3-24T-66)/21\). The two cubics are separable and share root field \(K(\sqrt[3]2)\) whenever \(2\) is not a cube in \(K\). This is a check of the coefficient conditions, **not** a witness to a split torsor, a supplied raw genus-three surface, or an original excess.

At any unramified finite prime \(\mathfrak p\) of the fixed \(K\) where \(C\) is a nonzero noncube in the residue field, and outside the leading/coefficient denominator/discriminant exceptions, the reductions of both \(P,Q\) have no residue roots. Indeed their roots lie in the nontrivial unramified cubic extension, with Frobenius a 3-cycle on each exact simple root set. At any genuinely integral score \(P(T)\) the physical \(T\) is \(\mathfrak p\)-integral (a pole would give \(P(T)\) valuation \(3v_{\mathfrak p}(T)<0\) by the good leading coefficient). Therefore no such good prime can divide either actual \(a\) or actual \(b\). This gives a condition on any *already existing* ordinary prime divisor of a literal score; it provides neither inert primes of a prescribed size in this moving field nor a positive supply of them dividing those same scores.

## 3. The zero-linear (pure translate) case costs only \(Ln\) physical rows

Suppose the depressed linear coefficient is zero. This branch, independently of the preceding relative-field restriction, is paid at the original weights. By the [bounded-height one-pole coordinate lemma](https://github.com/Su-long-ai/math/blob/758e3da7a0a67984319f9f39fa4b26be362c589b/notes/support-single-pole-rational-stein-score-price.md), choose the coordinate of polynomial height and write \(P(T)=(lT^3+m)/d\) with integers of polynomial height and \(d>0,l\ne0\). The rational depression preserves height. For a smooth genuine row with \(T=u/v\) in lowest terms, \(P(T)\in\mathbb Z\) implies \(v^3\mid l\). The integer \(u\) then has polynomial height from the equation and the score bound, so there are \(L\) denominator choices and all following quantities are of polynomial height. Singular rows have already been removed at \(L n\) per level by the bounded-degree curve projection bound.

Fix a true \(x\in A\) and one denominator \(v\). The literal remaining upper root obeys
\[
 l u^3+d v^3 y^3=(d x^3-m)v^3=N.
\]
If \(N\ne0\), this has \(L\) solutions of the stated height uniformly in the coefficients. Indeed let \(\theta^3=d v^3 l^2\). If \(\theta\) is not rational, the algebraic integer \(lu+\theta y\) has norm \(l^2N\) in a cubic field. There are \(L\) possible principal ideals: for a nonzero rational integer norm \(N'\), even with a moving degree-three field the number is at most \(\prod_{p\mid N'}(v_p(N')+1)^3\). For each ideal the quotients of two generators are units, with all conjugate absolute values between polynomial inverse-height and polynomial height, because all conjugates of every norm element have polynomial upper bound and its integer norm is nonzero. Their logarithmic vectors lie in \(O(\log M)\) boxes of fixed dimension and are uniformly separated up to roots of unity: in bounded degree all non-torsion algebraic integers of sufficiently small positive height are separated from height zero by Northcott. Packing gives \(O((1+\log M)^3)\) units. Each resulting element fixes \(u,y\) because \(1,\theta\) are independent. If \(\theta\) is rational it is an integer, and the nonzero factor \(lu+\theta y\) divides \(l^2N\); fixing the factor gives a quadratic equation in \(y\) and costs \(L\) as well. No fixed-field assertion is needed for this divisor argument.

There is at most one real integer head \(x\) with \(N=0\). For it choose the actual \(y\) in \(n\) ways; choosing any root of a predicted score is not used on the other heads. Once \(x,y\) are known, the other literal directed score is \(b=x^3-y^3-C\), which is nonzero on the genuine private chart. Its binary cubic divisor estimate gives \(L\) choices of \(z,w\). Therefore this whole surface contributes \(L n\) original rows (per true \(C\)), which is the intended per-carrier price. This is not a product over independent recut populations.

**Remaining.** An actual geometrically rational first Stein of degree three must, after the paid exceptions, have the two irreducible equal-field fibres with nonzero depressed coefficient. The genus-positive first Stein and the original diffuse alternative are separate. The norm shape, the no-divisor condition and this exact branch price give no unconditional global fifth-power count.