# Exact five-root Cayley receiver for the literal raw ternary word

This is on the original integer scalar records, but is a **conditional receiver**, not a supplier of any exact forecast from scalar excess. The observable is the product of the three **signed raw-value** fractions at one literal offset. It is not the calibrated chord-score word, not the calibrated raw-**score** word, and not a B09 phase. Given five physical raw slots one could obtain this observable by dividing the full eight raw-value word by its five known factors.

Let \(f(x)=x^3+\kappa x\) on the original one-sign injective integer root stock \(A\), \(n=|A|\), with real raw inputs of absolute size at most \(M\), fixed \(\kappa\) (or polynomial height), and \(L=M^{o(1)}\). Only actual scalar records with eight distinct physical roots are counted. Fix five actual roots in any of the 56 layouts, put the original scalar signs into the remaining three raw roots \(X,Y,Z\), and write
\[
  S=f(X)+f(Y)+f(Z),\quad u=X+Y+Z,\quad v=XY+YZ+ZX,\quad
  g(u)=f(u)-S .
\]
The exact signed score \(S\) is read by that physical prefix. The ternary divisor identity reads \(g(u)=3(X+Y)(Y+Z)(Z+X)\ne0\). In particular for fixed \(u\) there are only \(L\) actual triples. The number of genuine prefix completions is always at most \(Ln\).

## 1. Exact projective normalization, including its poles

Fix one nonzero integer \(K\) of polynomial height, and work on \(K\pm X,K\pm Y,K\pm Z\ne0\). Define
\[
 W_K=\prod_{\xi\in\{X,Y,Z\}}\frac{K+\xi}{K-\xi},\qquad
 J_K=K\frac{W_K-1}{W_K+1}.
\]
Newton's identities give \(XYZ=uv-g(u)/3\), so the literally measured numerator and denominator are
\[
 P_\pm=(K\pm u)(K^2+v)\mp g(u)/3,\qquad
 J_K=u-\frac{g(u)}{3(K^2+v)}.                                      \tag{1}
\]
This includes that \(W_K=-1\) if and only if \(K^2+v=0\); that chart is treated in §4. \(W_K=1\) is allowed when \(J_K=0\). Errors from true offset zero factors are not hidden in (1). At fixed \(K\) they fix one true missing root and hence give at most \(L\) missing triples on any five-prefix. An isolated \(K=0\) is not an independent offset.

We can take out, **globally on the original octets**, the sector \(S=f(w)\) for some rational \(w\): monic integrality gives \(w\in\mathbb Z\). Choose two actual signed roots in the three-slot side (\(O(n^2)\)); their nonzero binary score is \(f(w)-f(\xi)\) for the remaining true signed root \(\xi\). The exact binary divisor bound gives \(L\) pairs \((w,\xi)\); this counting does not require \(w\in A\). At that literal \(S\), the opposite actual five-slot side has at most \(Ln^3\) possibilities, by exposing three raw roots and paying the last binary score. The all-distinct one-sign chart ensures the fixed binary score in each step is nonzero whenever there is a true record. Summing finitely many layouts costs \(Ln^5\) in total. Thus in the remaining sector \(g(T)\) is irreducible over \(\mathbb Q\).

## 2. Nonexceptional exact rational forecasts are subpower

Let \(J_K=P(u)/Q(u)\) be an exact rational forecast, degree at most a fixed \(D\), \(Q(u)\ne0\), with \(P,Q\) coprime over \(\mathbb Q\). This can depend on the complete genuine five-prefix. There is no coefficient-height condition if there are enough hits: with at most \(2D\) different ordinary sums the divisor price is already \(L\). Otherwise use \(2d+1\) of the distinct true pairs \((u,J_K)\), with \(d=\max(\deg P,\deg Q)\). All ordinates have polynomial height, directly by (1). Clear the ordinate denominators in the \(2d+1\) linear homogeneous conditions for the \(2d+2\) coefficients. If there were two distinct rational representations of this degree satisfying the conditions, their cross difference, degree at most \(2d\), would vanish at \(2d+1\) points. Even zeros of both polynomials at a sample point make the cross difference zero. Coprimality and the exact maximal degree then make the other coefficient vector proportional. Thus minors read a primitive integral pair \(P,Q\) of polynomial height, with exponent depending on \(D\) and the ambient height bound. This argument does not fit a rational equation of growing degree for free.

Set \(B(T)=TQ(T)-P(T)\), which is nonzero if there are any hits on the unit chart. Let \(G=g\) if \(g\mid B\), and \(G=1\) otherwise. Monicity and division in \(\mathbb Z[T]\) give \(B_1=B/G\in\mathbb Z[T]\). Equation (1) yields
\[
 3(K^2+v)B_1(u)=(g/G)(u)Q(u).                                      \tag{2}
\]
If \(B_1\) is nonconstant, it is coprime to \((g/G)Q\). Indeed \(\gcd(B,Q)=1\); the only possible \(g\) factor has been removed from the right, whether or not \(B\) has more copies. The nonzero integral resultant of these two polynomials has polynomial height and, by the integer Bézout identity from the Sylvester matrix, is divisible by the nonzero integer \(B_1(u)\). If the right polynomial in (2) is constant, divisibility by that constant yields the same conclusion. The signed divisor count and the degree of \(B_1\) give only \(L\) true sums \(u\), and then \(L\) true triples.

**In particular, for any exact Möbius forecast (degree at most one in numerator and denominator), every graph is subpower except \(J_K=u-h\) for a fixed nonzero rational \(h\).** Here \(\deg B\le2\), so \(g\nmid B\). A constant \(B\ne0\) forces \(Q\) constant, hence exactly the claimed affine slope. This also treats any fixed exact value of \(J_K\), and therefore any fixed exact \(W_K\ne-1\). For arbitrary fixed degree the only unpaid forecasts at this step instead give a polynomial prescription \(v=(g/G)Q/(3B_1)-K^2\). There is no general subpower assertion for all those polynomial prescriptions.

## 3. The exceptional affine slope gives a uniform degree-nine true raw curve

The slope \(J_K=u-h,\ h\ne0\), exactly gives \(v=\Phi(u)=g(u)/(3h)-K^2\). Consider the ordered raw triple variety with \(f(X)+f(Y)+f(Z)=S\) and \(XY+YZ+ZX=\Phi(X+Y+Z)\), over \(\overline{\mathbb Q}\). Over the \(u\)-line the actual three variables are the three roots of
\[
             H(T)=(T-u)(T^2+\Phi(u))+g(u)/3.                         \tag{3}
\]
This polynomial is absolutely irreducible over \(\overline{\mathbb Q}(u)\). Any root over that field must be a polynomial in \(u\), since (3) is monic. If \(T-u\) has positive degree, the product in (3) has degree at least four: \(\deg(T^2+\Phi)=\max(2\deg T,3)\), with no degree equality. If \(T-u\) is constant \(r\), the leading cubic coefficient forces \(r=-h\), and then the residual term is \(r(T^2-K^2)\not\equiv0\). The constant \(r=0\) is manifestly impossible.

The monic cubic discriminant has exact degree nine in \(u\): its leading term is \(-4\Phi(u)^3\), since \(XYZ=u\Phi-g/3\) has degree four and every other discriminant term has degree at most eight. It is therefore not a square in \(\overline{\mathbb Q}(u)\), so the geometric group is \(S_3\). The six orderings make one geometric field extension. In particular the generic ordered root scheme is reduced and irreducible. Fibres at finite \(u\) are finite (elementary symmetric functions are all prescribed). In \(\mathbb P^3\), the two raw cubics have no common curve at infinity: there \(u^3=0\) and \(X^3+Y^3+Z^3=0\), giving just three points on \(u=0\). The projective complete intersection is pure one-dimensional; the unique curve component dominates the \(u\)-line, and it is generically reduced. Bézout gives degree nine for this curve, in the **true raw coordinates**.

The [affine curve theorem of Castryck, Cluckers, Dittmann and Nguyen, Theorem 3](https://arxiv.org/pdf/1904.13109#page=4) gives \(O(M^{1/9}\log(2M))\) actual missing ordered triples, uniformly in the coefficients and in the fixed nonzero rational \(h\). Its hypotheses are an integral affine curve of given degree in fixed dimension and integer coordinates in the \(M\)-box; the displayed calculation gives absolute integrality of the reduced curve and degree exactly nine. This does not bound the number of possible \(h\)'s. At \(M\asymp n^2\), one nominated such exact line costs \(n^{2/9+o(1)}\) per five-prefix, not subpower. For example it is a strict deletion in a genuinely stronger \(n^{5+\delta}\) count only when \(\delta>2/9\) with a fixed margin (for a constant menu, ignoring the other paid sectors).

## 4. The true \(W_K=-1\) chart is a degree-six receiver

Here \(\Phi=-K^2\) and \(S\ne0\), since \(S=0=f(0)\) was taken out globally. A possible polynomial root of (3) must have degree one, \(T=a u+b\). Its leading coefficient forces \(3(a-1)a^2+1=0\). The coefficient of \(u^2\) is \(b(3a^2-2a)\), forcing \(b=0\) since neither \(a=0\) nor \(a=2/3\) passes the leading equation. But the constant term \(-S/3\) does not vanish. Thus (3) is irreducible over \(\overline{\mathbb Q}(u)\).

For clarity, with \(B=K^2\), \(\lambda=\kappa+3B\), the cubic discriminant times three is
\[
 -5u^6+(-14\lambda+18B)u^4+14Su^3
 +(3B^2-9\lambda^2+18B\lambda)u^2+18S(\lambda-B)u+12B^3-9S^2.
\]
If a square over \(\overline{\mathbb Q}\), it equals \(-5(u^3+b u+c)^2\) (the \(u^5\) coefficient vanishes). The next coefficients give \(b=(7\lambda-9B)/5,\ c=-7S/5\). As \(S\ne0\), the \(u\)-coefficient forces \(\lambda=9B/2\) and \(b=9B/2\), but then the \(u^2\)-coefficient differs from the required one by \(3B^2\ne0\). So its geometric group is \(S_3\), as before. At infinity \(XY+YZ+ZX=0\) gives a smooth plane conic, not a component of the smooth Fermat plane cubic \(X^3+Y^3+Z^3=0\). Its intersection is finite. The same reduced generic fibre and Bézout argument, now for degrees \(2,3\), gives a single absolute degree-six true raw curve and \(O(M^{1/6}\log(2M))\) true completions. This chart is absent if \(K^2>3M^2\). It is not licensed to describe \(W_K=-1\bmod q\) as an exact pole.

## 5. Two actual raw offsets: a conditional inverse and a modular limit

If two true exact Möbius forecasts \(J_{K_i}=P_i(u)/Q_i(u)\) are supplied, and \(K_1^2\ne K_2^2\), any nonexceptional chart in §2 pays the overlap. If both are on the exceptional finite slopes \(J_{K_i}=u-h_i\), comparison of the two \(\Phi_i\)'s either contradicts the distinct offsets or determines \(g(u)\) exactly and leaves at most three \(u\)'s. If one chart is the exact pole \(K_1^2+v=0\), it fixes \(v\); the other pole is impossible, a nonexceptional forecast pays as above, and an exceptional finite slope again fixes \(g(u)\). There is no agreement assumed between coefficient menus across different prefixes.

There is also a raw-only finite-field inverse. With \(K_i,K_1^2-K_2^2,g,K_i^2+v\), the \(K_i\pm X_j\) and all raw root differences units at \(q>3\), *given* both \(J_i\bmod q\) gives \(J_1-J_2\ne0\bmod q\) by (1). Subtract the two equations \((u-J_i)(v+K_i^2)=g/3\) to get \(v\) affine in \(u\), then solve one genuine degree-three equation for \(u\) and recover six possible raw orderings for each. For prime-power lifting the actual Jacobian is
\[
 \det\frac{\partial(J_1,J_2)}{\partial(u,v)}
 =\frac{g(K_1^2-K_2^2)\,[3(K_1^2+K_2^2-X^2-Y^2-Z^2)-\kappa]}
       {9(K_1^2+v)^2(K_2^2+v)^2}.
\]
Thus an extra true quadratic unit gate gives a unique Hensel lift on each admitted branch, with the raw cubic roots also simple. This is different from the [two chord-score offset receiver](https://github.com/Su-long-ai/math/commit/c44d09d458b8143884f8bd43f40dd67bd4337a2d), which already works on its own score-private chart; neither inverse supplies the necessary two exact phase values, or their over-height product with the original mass.

The [exact regression](../experiments/support_true_ternary_cayley_receiver.js) verifies 86,400 exact signed ternary identities including 306 live projective poles and the discriminant expansion. It gives a strictly positive physical five-prefix \((+2,+20,-5,-11,-16)\) with two disjoint true missing triples \((+9,+12,-17)\), \((+1,+15,-18)\) for the pure cubic, \(S=-2456\), and \(K=33\). Both really have \(J_K=u-1\) (the \(u\)'s are \(4,-2\)); the exceptional slope is not vacuous. A third disjoint physical triple \((+184,+248,-278)\) at exactly the same signed score has \(J_K\equiv u-1\bmod641\) but not over \(\mathbb Q\), with all the physical raw and signed score values isolated and the needed denominators units at \(641\). This is an exact distinction between a prime-bin match and the paid exact receiver, not a counterexample to the scalar target.


## 6. A selectable far offset pays every exact Möbius graph

If \(K\) can be chosen polynomially far, the two finite-size caveats in §§3–4 can in fact be bypassed. Write \(H_g=\max_{|w|\le 3M}|f(w)-S|\), uniformly of polynomial height. At any two hits of the same exact slope \(J_K=u-h\), (1) gives
\[
                 g(u)-g(u')=3h(v-v'),\qquad
                 |3h|\le H_g/(K^2-3M^2).
\]
Since \(|v-v'|\le6M^2\), taking \(K^2>3M^2+6M^2 H_g\) makes the left integer difference zero. At most three exact \(u\)'s have that same value of \(g\); the ordinary ternary divisor bound then gives \(L\) true triples. The pole is absent. Thus at one such fixed far offset, **every** exact rational Möbius forecast can be selected after the real five-prefix, at total cost \(Ln^5\) (or \(L J_0 n^5\) for \(J_0\) forecasts per prefix). In particular this is not restricted to a small real slope or bounded-degree point count.

There is a useful fixed-degree extension of this far choice. In the unpaid branch of (2), \(B_1=c\ne0\) is an integer. If \(G=1\), the fixed polynomial \(\Phi=v=gQ/(3c)-K^2\) has degree at most \(D+3\). Should there be \(D+4\) distinct true \(u\)'s, Lagrange interpolation from integer abscissas and \(|v|\le3M^2\) bounds \(|\Phi(\alpha)|\le M^{O_D(1)}\) at any complex root \(\alpha\) of monic \(g\) (Cauchy's bound gives polynomial height for its complex absolute value). This bound is independent of \(K\) and of the forecast coefficients: all nonzero interpolation denominators are nonzero integers of absolute value at least one. But \(\Phi(\alpha)=-K^2\), impossible for \(K\) far enough with its fixed power chosen in terms of \(D\) and the coefficient-height class of \(f\). Thus there were only boundedly many distinct sums. If \(G=g\), the only remaining prescriptions are instead the arbitrary polynomial graphs \(v=Q/(3c)-K^2\), the latter possibly constant. They are not the signed square difference of the older three-plus-three polarized selector, since \(u^2-2v=X^2+Y^2+Z^2\) has **three positive** square coefficients.

One further exact menu can be eliminated on this last chart if its primitive coefficient height is pre-bounded by \(H\) independently of the chosen offset: \(Q(u)=3c(K^2+v)\) with \(|c|\ge1\), while \(|Q(u)|\le O_D(H (1+3M)^D)\). Choose the far \(K\) above this scale as well. No such height restriction is claimed for an arbitrary menu synthesized after \(K\). Picking larger actual offsets is compatible with preserving their previously prescribed residues at a fixed bounded number of polynomial-size primes; it is not a way to make one or two of those residue matches exact.

**Remaining high-payoff question:** identify obligatory exact forecasts or genuine uniformly priced higher digits of these raw phases *before reading the three missing roots*. Single-prime calibration, order/colors, or any one of the known true switch stars does not establish such supply. The unrestricted scalar theorem remains **OPEN**.
