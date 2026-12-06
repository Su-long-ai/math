# Rational gap/cofactor/curvature graphs cannot carry the retained fixed-tail triples

This sharpens the true [fixed-tail positive-genus branch](support-vertical-triple-and-irreducible-switch.md) without assuming that the actual lifted curve is rational. Use a genuine fixed old \(t,v\), so \(S=t-f(v)\), and set
\[
 j=x-y,\qquad R=x^2+xy+y^2+\kappa,\qquad C=R/j,\qquad
 F_S(U)=S+f(U).
\]
The real fixed-tail identity is **\(jR=F_S(u)\)**. The curvature from the main convention may be \(-C\); that sign makes no difference. We count only the actual nonzero chord \(jR\). The already-paid rational-switch tails are absent, so the integer monic cubic \(F_S\) is irreducible over \(\mathbb Q\). Fixed degree and polynomial height of an individual proposed graph suffice; no assertion that a small list of such graphs is positively supplied is made.

For any fixed-degree rational function of polynomial height, each of
\[
          j=\phi(u),\qquad u=\phi(j),\qquad
          R=\phi(u),\qquad C=\phi(u)                       \tag{1}
\]
contains only \(L=M^{o(1)}\) actual triples at the given true fixed-tail level, apart from a fixed-gap vertical (already paid when rich). Here are all cases.

* If \(\phi=A/B\) is a reduced rational function giving \(j\), \(R\) or \(u\) as an integer, and \(B\) is nonconstant, integrality and \(\operatorname{Res}(A,B)\ne0\) imply \(B(\text{actual input})\) divides a fixed nonzero polynomial-height integer. Each divisor value gives boundedly many inputs; the analytic parameter bound is not needed. Provided the input and the prescribed output, \(j\) and \(u\), or \(R\) and \(u\), recover the remaining data at divisor cost (indeed the midpoint is at most quadratic).
* For \(j=\phi(u)\) or \(R=\phi(u)\) polynomial nonconstant, clear a common denominator. Its numerator evaluated at \(u\) divides that denominator times \(F_S(u)\). Any nonconstant irreducible factor different from \(F_S\) imposes the same resultant-divisor bound. The only remaining numerator is a constant multiple of a power of the cubic \(F_S\). A power \(\ge2\) again forces \(F_S(u)\) to divide a fixed nonzero integer. Power \(1\) fixes the opposite factor \(R\) or \(j\). Fixed \(j\) is precisely vertical. Fixed \(R\) is a positive definite binary norm (since \(4R=3(x+y)^2+j^2+4\kappa\)), with divisor-many actual upper chords and then boundedly many \(u\). Constant polynomial cases give the same fixed \(j\) or \(R\) terminals.
* For polynomial \(u=\phi(j)\), clear a fixed denominator \(e\) for all coefficients. The actual \(j\ne0\) divides the nonzero integer \(e^3 F_S(\phi(0))\), by substituting \(u=\phi(j)\) in the exact \(j\mid F_S(u)\) before reducing modulo \(j\). This number is nonzero by the removed rational-switch condition. The same conclusion follows even when the polynomial is constant.
* For \(C=A(u)/B(u)\) in lowest terms, the integer cofactor and gap satisfy \(R:j=A(u):B(u)\). The integer \(d_u=\gcd(A(u),B(u))\) divides the fixed nonzero resultant \(\Delta=\operatorname{Res}(A,B)\) (up to harmless primitive scaling). Write \(j=m B(u)/d_u,\ R=m A(u)/d_u\), for integer \(m\). Their product \(F_S(u)\) shows
\[
                           A(u)B(u)\mid \Delta^2 F_S(u).           \tag{2}
\]
If \(AB\) has a nonconstant irreducible factor other than the true cubic \(F_S\), that factor's values divide a fixed product of \(\Delta^2\) and its nonzero resultant with \(F_S\). Such \(u\)'s cost \(L\). Otherwise the polynomial numerator–denominator factors are constants or powers of \(F_S\), lying in at most one of \(A,B\) since they are coprime. Exponent at least two in (2) forces \(F_S(u)\mid \Delta^2\) after a bounded height content adjustment, again at divisor cost. Exactly one factor yields \(C=c_0F_S(u)\) or \(C=c_0/F_S(u)\) for a nonzero rational constant. The first gives \(j^2=1/c_0\), a fixed-gap vertical; the second gives \(R^2=c_0\), the already paid norm. Finally for constant \(C=d/e\), the actual integer roots satisfy the positive definite norm
\[
       3e^2(x+y)^2+(ej-2d)^2=4d^2-4\kappa e^2,
\]
whose polynomial-height fixed right side has at most \(L\) representations (and zero collapses to the unique zero vector). Each representation reads the raw upper chord and then the true singleton by the original cubic score.

All arithmetic uses the actual cubic score, not a modular replacement of it. With a short collection of proposed graphs on each true slice, these estimates still hold summed at the physical weights. In particular any remaining rich bounded-degree nonvertical carrier from the positive-genus inverse must have **both** projections from its \((j,u)\)-plane image of degree at least two (else it is one of the rational graphs in (1)). It cannot be a supplied rational curvature graph over the true singleton \(u\). These are new restrictions on the surviving positive-genus curves, not universal control of a genuinely two-directional genus-one plane section.

[Exact checks](../experiments/check_support_fixed_tail_rational_graphs.js) verify the true reduced rational curvature divisibilities and the constant-curvature norm on a nonpure physical triple grid.
