# Pure common exact shifts of cubic polynomial degree: discriminant and original binary fibres

The [pure simply-branched larger sieve](support-pure-common-shift-middle-convolution-larger-sieve.md) does not apply to a cubic polynomial shared shift, where \(w^3=\Phi(t)+u\) generically has genus one. This note covers that boundary by a direct arithmetic argument, including its non-Morse monomial case on actual original labels. For a polynomial-height cubic \(\Phi\in\mathbb Q[t]\), the count of admissible distinct integer pure binary labels \(|u|\ll M^3\) is \(L=M^{o(1)}\) if its \(t\)-depression has a nonzero linear term. For its monomial depression, the number of **actual original** labels \(u=a^3+b^3,\ a,b\in\mathcal A,\ |\mathcal A|=n\), is \(Ln\). There is no bound on the heights or degrees of the hypothesized rational functions \(x(t),y(t)\), and no need to have them pass through the original pair. Thus neither cubic polynomial profile can serve a thick stock of \(n^{1+\delta}/L\) distinct true binary labels.

A rational translation of \(t\) writes the shared shift as \(\Phi(t)=A t^3+P t+B\), with \(A\ne0\), preserving polynomial height and common dependence. Put \(U=B+u\) and
\[
 F(t)=A t^3+P t+U,\qquad
 \Delta=-4 A P^3-27 A^2 U^2 .
\]
At most two labels have \(\Delta=0\). Exclude them below.

## 1. Covariants force one of two sextic discriminant classes

The smooth genus-one curve \(w^3=F(t)\) has a nonconstant rational morphism to
\[
                         E_\Delta:\quad Y^2=X^3-432\Delta .
\]
Indeed let
\[
 H=-3APt^2-9AUt+P^2,\quad
 J=-27A^2Ut^3+18AP^2t^2+27APUt+2P^3+27AU^2 .
\]
Expansion gives \(J^2=4H^3-27\Delta F^2\) (these are the usual binary cubic Hessian and Jacobian covariants). Set \(X=4H/w^2,\ Y=4J/w^3\). The map is not constant, since \(H\not\equiv0\) and \(H^3\) cannot be a nonzero constant times the square of the squarefree cubic \(F\). It therefore induces an isogeny of its Jacobian to \(E_\Delta\); no rational point on the domain is needed for this Jacobian map.

If a genuine rational pair \(x(t),y(t)\) solves \(x^3+y^3=F(t)\), then \((x/w,y/w)\) also gives a nonconstant rational map from that same curve to the Fermat elliptic curve \(E_0:Y^2=X^3-432\), using deck equivariance to exclude any finite constant image. Thus \(E_\Delta\) and \(E_0\) are isogenous over \(\mathbb Q\). The degree-six twist argument from [the quadratic obstruction, §3](support-exact-common-binary-shift-degree-two-obstruction.md#3-pure-quadratic-increment-ramified-over-infinity-the-two-sextic-classes) applies directly: an isomorphism over \(\overline{\mathbb Q}\) uses \(q^6=\Delta\), and comparing the given rational isogeny with it shows \(q\in\mathbb Q(\sqrt{-3})\), where all endomorphisms of \(E_0\) are defined. Multiplying by a sixth root of unity makes \(\overline q/q=\pm1\). Consequently
\[
                          \Delta\in\mathbb Q^6\ \cup\ (-27)\mathbb Q^6 .        \tag{1}
\]
This is a necessary condition; it does not assume a converse for actual passed-through pairs.

## 2. When \(P\ne0\), a fixed nonzero binary norm cuts the labels to subpower

In the positive sextic class \(\Delta=q^6\), equation (1) becomes
\[
                     (A U)^2+3(q^3/9)^2=-4AP^3/27 .
\]
In the other class \(\Delta=-27q^6\), it becomes
\[
                     (q^3-AU)(q^3+AU)=4AP^3/27 .
\]
The fixed right sides are nonzero. The denominators of \(q\) divide one fixed polynomial-height integer because \(q^6\) is a known constant multiple of a quadratic integer-polynomial reading in \(u\) after clearing the original fixed shift coefficients; there is no bound assumed on the rational raw functions. Clearing the other fixed denominators as well puts the formulas in an exact integral binary norm or divisor factorization with a nonzero polynomial-height right side. Unique ideal factorization in the fixed quadratic field \(\mathbb Q(\sqrt{-3})\) and its finite units give \(L\) solutions in the first case; the ordinary signed divisor count gives \(L\) in the second. Each determines \(u\). Thus this profile is fully paid even before requiring \(u\) arise from the genuine raw alphabet.

## 3. When \(P=0\), use the actual original pair, not an interpolation count

Then \(\Delta=-27 A^2 U^2<0\), and (1) implies \(A(B+u)=\pm q^3\). Absorb the sign into \(q\). For each true original first root \(a\in\mathcal A\), any such actual label \(u=a^3+b^3\) requires
\[
                       b^3-q^3/A=-B-a^3,\qquad b\in\mathcal A .
\]
The absolute height and fixed denominator of \(q\) are polynomial as above. If \(A\) is a rational cube, the nonzero right side is a binary divisor equation after clearing denominators. Otherwise write \(A=a_0/a_1\) in lowest terms and use the fixed pure cubic field for this shift,
\(K=\mathbb Q(\theta)\), \(\theta^3=a_1 a_0^2\), so \((\theta/a_0)^3=1/A\).
With a sufficient fixed integer \(Q\) clearing the mentioned denominators, the left side multiplied by \(Q^3a_0^3\) is the norm of the algebraic integer \(Q a_0 b-Qq\theta\). For a nonzero right side of polynomial height, there are \(L\) possible ideals of this norm by unique ideal factorization in degree three. Within each principal ideal the generators admitted at all archimedean embeddings have polynomial upper and reciprocal lower bounds; multiplying by units gives \(O(\log M)\) possibilities in this real cubic field of unit rank one. The bound is uniform in the polynomial-height field here: a unit of degree at most three with real absolute value \(>1\) has logarithm bounded away from zero by the bounded-degree height/Northcott argument, since its other two embedding magnitudes are the reciprocal square root. No class-number or regulator upper estimate is used.

A zero right side occurs for at most one actual first root \(a\), and costs at most \(n\) true \(b\)'s. Thus across the \(n\) true original first roots there are at most \(Ln\) labels. It would be incorrect to count the whole abstract shifted rational cube sequence without using the true initial \(a^3+b^3\) origin of the labels.

For a finite check of nonvacuity of the first profile, \(x=t+1,\ y=2t+3\) have binary sum \(\Phi(t)+28\) with \(\Phi(t)=9t^3+39t^2+57t\), a non-monomial cubic. Its admissible old actual base pair at \(t=0\) is \((1,3)\), and its binary-form discriminant at that label is \(-27\), as predicted. This note does not claim a common-shift upper for arbitrary non-simply-branched rational functions of degree three with several poles, or an upper on the original unrestricted eighth moment.
