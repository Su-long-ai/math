# Literal one-port theta as a monic quadratic quotient

Support only. This uses the actual four-root literal port, not a substitute score phase. A second port or an edge-dependent mask cannot be dropped from a genuine original lower. All integer inputs below are on the project's fixed positive injective tail, all stated finite-field matrices are complete only in their declared target variables.

## 1. Exact reduction of the actual port

Write \(P(X)=X^3+\kappa X\), \(Q(i,j)=i^2+ij+j^2+\kappa\) and \(c(i,j)=(P(i)-P(j))/(i-j)^2=Q(i,j)/(i-j)\). For an actual source chord \((x,y)\), target chord \((a,b)\), put \(j=x-y,\ q=a-b,\ G=P(x)-P(y)\), \(C=c(x,y), E=c(a,x)\). On the original nonzero chart the literal port identity is
\[
 \theta=\frac{jq}{G}\frac{a-x}{b-y}\,c(a,x)
              \frac{c(a,b)-c(x,y)}{c(b,y)-c(a,x)}.
\]
Keeping all four physical coordinates and multiplying out only the existing gaps gives
\[
 \theta=\frac{j\,Q(a,x)}G\frac{A(b)}{B(b)},\qquad
 A(b)=b^2+(a+C)b+a^2+\kappa-aC,\quad
 B(b)=b^2+(y-E)b+y^2+\kappa+yE. \tag{1}
\]
Thus \(\theta\) is a degree-at-most-two rational function in the actual free target tail \(b\), for the **same** three other true roots, with finite nonzero limiting value at infinity on the live chart. The scalar in front is fixed in this tail. This rewriting does not make that scalar a unary row characteristic if \(a\) varies. It also does not justify treating the other true port as independent.

The monic polynomials \(A,B\) cannot coincide on a true chart of positive distinct \(a,y\). Equality would give \(E=-2a-y\) and \(C=a+2y\); using the two exact definitions of \(c\) and subtracting their resulting quadratics in \(x\) gives \(3(a^2-y^2)=0\), contrary to those physical roots. One cancellation yields a nonconstant degree-one rational function with the same finite nonzero value at infinity.

## 2. Elementary exact multiplicative energy and its special value

Let \(f=P_1/Q_1,g=P_2/Q_2\) be any two nonconstant rational functions of degree at most two, of polynomial height and with finite nonzero values at infinity. After exact gcd cancellation, their numerators and denominators respectively have the same positive degree (one or two). For a true exact nonzero ratio \(r\), the comparison \(f(X)=r g(Y)\) has \(L=M^{o(1)}\) actual pairs of integer tails, **unless \(r=f(\infty)/g(\infty)\)**. To see this, clear the coefficient denominators. At every rational prime outside the support of the two nonzero numerator/denominator resultants and of \(r\), the denominator valuations in the comparison agree. Thus \(\lambda=Q_1(X)/Q_2(Y)\) is a rational unit supported on a fixed polynomial-height integer, and has polynomial height by the actual input. This leaves \(L\) values of \(\lambda\) by the divisor/Rankin bound on bounded-height integers supported on a fixed polynomial-height integer. One elementary proof is to bound the count of positive integers of size \(\le M^C\) supported on primes of the mask by \(M^{C\epsilon}\prod_{\ell\mid\mathrm{mask}}(1-\ell^{-\epsilon})^{-1}\); for fixed \(\epsilon>0\) the product is \(M^{o(1)}\) by splitting primes at a small power of \(\log M\). Apply this independently to numerator and denominator.

For fixed \(\lambda\), if both denominators are quadratic then \(Q_1(X)=\lambda Q_2(Y)\) completes to a binary norm. Nonzero completed constant gives \(L\) actual integer points by the bounded-height quadratic ideal divisor and unit bound (the split case is the ordinary integer divisor bound). If the completed constant is zero, it either forces both centred coordinates to vanish or lies in at most two affine lines over the quadratic extension. Any line with a nontrivial rational pair is rational. Substitute that affine relation in \(P_1(X)=r\lambda P_2(Y)\). A nonidentity costs a bounded number of roots; an identity has \(r=f(\infty)/g(\infty)\) since both coordinates go to infinity along the nonconstant affine line. If either denominator is linear, the denominator comparison directly makes one coordinate a nonconstant polynomial of degree at most two in the other. The same substitution and limit give the same conclusion. No discriminant restriction is imposed on these denominator polynomials.

The one exceptional ratio has at most twice the smaller actual root count. Hence the exact cross multiplicative energy of any two such tail functions is \(L n_1 n_2\), and for the normalized monic \(A/B\) in (1) only \(r=1\) can have a large atom. For more general degree-two maps that may have zero or pole at infinity, see the independent quadratic-pencil bound [with simple fibres](support-quadratic-curvature-ratio-energy.md). The exact count yields a genuine superlinear prime screen if the three chart roots are fixed before that prime, but a dynamic target head chosen only after reading the old prime is not such an input.

## 3. Literal fixed-character unrefined tail Gram

The next calculation is separate from the exact energy. Let \(p>3\), and use the actual formula (1) on the stated good unit chart. Fix a target head \(a\). For fixed \(x,a\) with \(a\ne x\), only \(O(1)\) source \(y\bmod p\) make either quadratic multiple or make them share a root. Indeed
\[
 \operatorname{disc}A=(C+3a)^2-4P'(a),\qquad
 \operatorname{disc}B=(E-3y)^2-4P'(y),
\]
are nonzero bounded-degree tests in \(y\), using that \(C\) is nonconstant of bounded degree and the second polynomial has leading coefficient \(-3\). As \(y\to\infty\), \(C=-y-2x+O(1/y)\); writing \(b=zy\), the two leading forms are \(z^2-z\) and \(z^2+z+1\), of nonzero resultant \(3\). Thus the cancellation test is also nonzero. Conversely if \(x,y\) are fixed and \(a\) varies, \(A\)'s discriminant has degree two with leading coefficient \(-3\), \(B\)'s is nonzero since \(E\) is a nonconstant rational function of \(a\), and \(a\to\infty,\ b=za\) swaps the same two leading forms. This gives \(O(1)\) source-specific bad target heads. The original injective raw dictionary turns a residue exception into at most one actual old root in its slot.

For simple/disjoint \(A_R,B_R\) at fixed \(a\), let \(R=(x,y,a)\) index actual rows. For quadratic \(\chi\), the ratio of two row functions is a square only if \(A_RB_R=A_{R'}B_{R'}\); there are at most six monic root partitions. For higher-order nonprincipal \(\chi\), its ratio can be an order-th power only if the original rational quotients coincide, since all orders are in \(\{-2,-1,0,1,2\}\). Each fixed pair of monic polynomials recovers \(O(1)\) row triples: the linear and constant coefficients of \(A\) give \(2a^2-A_1a+\kappa-A_0=0\); those of \(B\) give \(2y^2-B_1 y+\kappa-B_0=0\); then \(c(a,x)=E\) has degree two. The scalar outside \(A/B\) in (1) does not affect the Kummer nonpower. Weil gives \(O(\sqrt p)\) for every other complete \(b\)-Gram between those rows, versus \(O(p)\) on the bounded exceptions. Omitting the finitely many actual poles, zeros and undefined formal gaps per row changes only this bounded-error term. Thus the full-tail matrix has squared operator norm
\[
 \ll p+\sqrt p\,N
\]
on any actual \(N\)-row support of this good fixed-head chart. Independent unary weights may be arbitrary; an arbitrary additional edge deletion need not preserve the upper. For flat product weights the normalized complete-tail gain is nontrivial once the actual tail width is above \(\sqrt p\) and the product width is above \(p\).

One can also complete the target head \(a\), with the rows now actual ordered source chords \(R=(x,y)\), keeping \(P'(x)\ne0\). For two distinct source chords the product \(A_R(a,b)B_R(a,b)\) cannot equal \(A_{R'}(a,b)B_{R'}(a,b)\) identically in \(a,b\): as a polynomial in \(b\) with rational \(a\)-coefficients it has a unique pole at \(a=x\), whose nonzero residue is proportional to \((y-b)A_R(x,b)\), forcing \(x=x'\) if equal. Then its coefficient of \(b^3\) is \(C+y-2x-P'(x)/(a-x)\), and \(C+y=-2x+P'(x)/(x-y)\) determines \(y\). Hence for any two distinct actual source chords their bad target-head coincidences in the previous Gram occupy \(O(1)\) residues. Summing complete \(b\)-Gram over \(a\) yields \(O(p^{3/2})\) off diagonal and \(O(p^2)\) on the diagonal, and \(\|K\|^2\ll p^2+p^{3/2}N\) for this single port. This is **not** the native two-port product, and untagged completion of two independent literal ports plus their exact cubic carry can cost another ambient factor.
