# A fixed small Kummer pencil: rational two-torsion reads its primitive ratio, even after removing two-root prime support

**Unrestricted scalar eighth moment OPEN.** The [absolute and high-calibration decoder](https://github.com/Su-long-ai/math/blob/9f7ac30fd850fbbc99ec69db808c75b257c74845/notes/original-complementary-pell-content-and-primitive-height.md) does not require a large calibration for its divided-difference norm, but used large calibrations for base expansion and its projective decoder. Here the numerator and denominator can instead be **two fixed tiny translates, e.g. 2 and 3 from the outset**. This avoids building a height statement by padding the observable with arbitrarily large external labels.

Let \(s\ne0,\ X=N_E/s,\ Y=N_F/s,\ M\le n^C,\ L=M^{o(1)}\) be the original physical data. Use
\[
 F_{X,Y}(t)=(X-Y)^2t^2-2(X+Y)(XY-1)t+(XY+1)^2,\qquad
 R=K_t/K_u=F_{X,Y}(t)/F_{X,Y}(u).
\]
Fix distinct positive polynomial-height integers \(t,u>1\), including the literal fixed pair \(2,3\). On the usual live chart, one supplied *reduced rational* \(R\), without its removed content or a lag, has at most \(L\) possible ordered \((X,Y)\), outside a bounded list of exceptional global ratios of total original weight \(LW\), \(W=\sum_s U_s\le n^4\). With one actual nonzero chord, \(R\) therefore reads the full original octet up to \(L\). The possible exceptional ratios are paid once, not assumed to have finite fibres.

## Rational two-torsion, with an explicit map

Write \(r=R\), with \(r\ne0,\infty\), and
\[
 A=r(t-u)^2,\qquad B=4(-t+ur)(-t^2+u^2r-r+1).
\]
The discriminant in \(Y\) of the quadratic \(F_{X,Y}(t)-rF_{X,Y}(u)=aY^2+bY+c\), divided by 4, equals
\[
               A(X^2+1)^2+B X(X^2-1).
\]
For every rational solution the right side equals \(W_0^2=(aY+b/2)^2\), including the linear case. Set \(z=X-1/X,\ v=X+1/X,\ w=W_0/X\), valid on \(X\ne0\), so
\[
                v^2=z^2+4,\qquad w^2=A(z^2+4)+Bz .
\]
Since \(X\) is rational and nonzero, \(v\ne0\). Write \(h=w/v,\ k=2(A-h^2)z+B\). The quadratic in \(z\) gives \(k^2=B^2-16(A-h^2)^2\). Consequently
\[
 P=-16h^2,\quad V=-16hk,\qquad V^2=P\{P^2+32A P-16(B^2-16 A^2)\}.
\]
If \(B(B^2-16A^2)\ne0\), this is a nonsingular monic elliptic curve with rational nonzero 2-torsion \((0,0)\) (the quadratic discriminant is \(64B^2\)). The coefficients, \(P,V\) and \(r\) have fixed polynomial naive heights uniformly over the original rows. [Naccarato, Theorem 1.1, arXiv:2105.04032v1](https://arxiv.org/pdf/2105.04032#page=2) gives at most \(L\) rational points up to that height: take the point-height cutoff to be a sufficiently large fixed power of \(M\) so it also dominates the theorem's curve-height threshold. No assumption about general elliptic ranks or GRH is being used.

For each \(P\), recover \(h^2\), solve \((A-h^2)z^2+Bz+4(A-h^2)=0\), then \(X^2-zX-1=0\), then the original quadratic in \(Y\), each at bounded cost. The pencil cannot vanish identically in \(Y\) at a nonsingular value of \(X\): simultaneous zeros of its three coefficients would give a multiple root of the displayed discriminant quartic. That quartic is squarefree under the same gates: its roots correspond to the two distinct roots of \(Az^2+Bz+4A\) under \(z=X-1/X\), and the branch points \(z=\pm2i\) are not roots when \(B\ne0\). This deals with a possible vertical component, not merely the generic map degree.

There are \(O(1)\) exceptional rational \(r\)'s: \(0,\infty\) and roots of the three nonzero degree-at-most-two polynomials \(B,\ B-4A,\ B+4A\). Their leading coefficients are nonzero for \(u>1\). Each exceptional pencil is a nonzero bivariate polynomial (the two distinct \(F(t),F(u)\) are not proportional, e.g. specialize \(X=0\)). Thus only boundedly many vertical \(X\)'s occur. At a fixed true \(s\), each such \(X\) has \(\le L\) original upper shores; every remaining upper shore forces at most two opposite \(Y\)'s, likewise with \(\le L\) physical rows. Summing costs \(LW\). The ordinary bypass \(X,Y=0,\pm1\) uses the actual \((s,N)\) receiver; \(X=Y\) is likewise cheap. Finally [the true chord reader, §2](https://github.com/Su-long-ai/math/blob/ae600fc0f8207bda036c2d79201d4d06122a9c36/notes/support-cm-abel-trace-price.md) restores \(s\) from \(X\) and one given nonzero-score chord, and \(sY\) restores the other shore, up to \(L\). A fixed finite orientation choice suffices since \(s\ne0\).

## An unconditional cutoff on the *coprime* numerator and denominator, not on arbitrary padded integers

In lowest terms write \(R=i/j\) with \(i\ne0,\ j>0\). Let an observer of only the two actual roots of the given true chord nominate any nonzero polynomial-height integer \(P_{\rm early}\) (or \(L\) choices). Do this in any predetermined manner, even dependent on the whole dictionary \(A_{\rm raw}\). For an integer \(m\ne0\), let \(m_{\rm out}\) be the absolute value remaining after stripping **all powers** of primes dividing \(P_{\rm early}\). For any \(1\le H\le M^{O(1)}\), the original mass with
\[
                      i_{\rm out}j_{\rm out}\le H
\]
is \(\ll L(n^4+n^2 H)\), including exceptional charts. Indeed for each of \(O(n^2)\) true chord choices and each early support, there are \(O(H(1+\log H))\) choices of the two positive outside parts. Each inside part has polynomial height supported on \(\operatorname{rad}(P_{\rm early})\), hence \(L\) possibilities uniformly: for fixed \(0<e<1\), Rankin bounds their count up to \(M^C\) by \(M^{Ce}\prod_{p\mid P_{\rm early}}(1-p^{-e})^{-1}=M^{Ce+o(1)}\), then take \(e\) arbitrarily small. Restore the sign and apply the preceding true chord plus ratio receiver. The claim is an upper on actual records, so any pre-existing pair selection may be inserted without PSD assumptions.

**Squarefree upgrade (no payment for multiplicities).** In fact the **same** upper \(L(n^4+n^2 H)\) holds for the substantially weaker gate
\[
                         \operatorname{rad}(i_{\rm out}j_{\rm out})\le H .
\]
For each true chord supply its early support and one integer \(1\le d\le H\): use the actual outside radical as \(d\). The *entire* polynomial-height integers \(|i|,j\) are now supported on \(dP_{\rm early}\), which has polynomial height. The same uniform Rankin argument lists each in \(L\) ways, regardless of multiplicities or which prime went to which sign of the valuation. There is no need to nominate prime powers or a denominator. More generally this remains true for early sets of primes of cardinality \((\log M)^{1+o(1)}\): order their union with the prime divisors of \(d\) by size and bound the finite Euler product logarithm by \(O_e((\log M)^{1-e+o(1)})=o(\log M)\). In particular one can discard all primes \(\le(\log M)^{1+o(1)}\) if desired.

Thus \(T\ge n^{5+\delta}\) forces
\(\operatorname{rad}(i_{\rm out}j_{\rm out})>n^{3+\delta-\eta}\)
on all but \(O(n^{-\eta+o(1)}+n^{-1-\delta+o(1)})\) of its mass for every fixed \(\eta>0\), even at **fixed \(t=2,u=3\)**. Their larger outside radical is \(>n^{(3+\delta-\eta)/2}\) since \(i,j\) are coprime. On any marked stock of mass \(Tn^{-\theta}/L\) subtract \(\theta\) in the exponent. This does not say a single prime exceeds this threshold.

There is a useful distinction between these fixed low labels and the already calibrated actual private prime marks. Apply this theorem **to the very same** \(t,u\) selected in the complementary supplier (allowed by the uniform polynomial-height conclusion), on its true marked mass \(Tn^{-\beta}/L\). The coprime parts are \(i=\pm K_t/g,\ j=|K_u|/g\). After stripping *both* of the supplied disjoint exclusive products \(R_1,R_2<n^{1+\delta}\) **and** any two-input early set as above, the remaining distinct prime support on the two coprime parts has product
\[
                         >n^{1-\delta-\beta-\eta}
\]
on all but a power-small relative mass, when the exponent is positive. Indeed the earlier outside radical exceeds \(n^{3+\delta-\beta-\eta}\), and stripping those two actual products can lose at most \(n^{2+2\delta}\). This is after the entire common content has already been divided out; there really are further primes, not higher powers of the earlier two packets. It does not assert a new polynomial-window packet or specify which side contains it. Do not transfer the calibrated prime events to the small fixed pair \((2,3)\). The common proof is a genuine one-chord conditional arithmetic support bound on the correct measure. A larger family of potential counterexamples has been screened out; there is still no all-record \(n^5\) upper.

[Exact regression](https://github.com/Su-long-ai/math/blob/ad88b3f57a5a655036d5b85f5bd04ba91a19f8bf/experiments/original-fixed-calibration-primitive-elliptic.py) first checks the quartic pencil identity symbolically, then verifies 1,350 actual eight-root rational reductions to the displayed 2-torsion model across pure and nonpure cubics, including the fixed \(2,3\) pair.
