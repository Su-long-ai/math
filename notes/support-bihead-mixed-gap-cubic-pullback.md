# Cubic reciprocal guard curves: a rational section is paid, plus a quantitative boundary slope

**Unrestricted scalar eighth moment remains open.** This is a supplement to the [actual mixed gap guard](https://github.com/Su-long-ai/math/blob/d64f8be76951b89d91a71e2d058c4906b16cb8d0/notes/support-bihead-mixed-gap-guard-curves.md). Work only with an exact shared plane curve already supplied on the genuine two-head board. The small-slope result below is conditional on its *primitive ordinary rational* slope, not on the size of its residues. No new signed lower is claimed.

Notation is unchanged: on the source fixed head \(a\), \(G_a(j)=f(a)-f(a-j)\), \(\rho=r/j\), with \(j\mid G\), \(r\mid G-C\), \(\gcd(j,r)\mid C\ne0\). On the target fixed head \(b\) the label is \((G,\rho)=(G_b(k),k/s)\). The actual true lower score and all physical gaps are nonzero. On both sides retain polynomial height and the original exact binary completion bounds. Write \(L=n^{o(1)}\).

## 1. A rational section pays an actual shore, or the opposite one

Suppose a component of the true raw gap pullback of a rational irreducible exact plane curve is a rational section \(r=R(j)\in\mathbf Q(j)\). Coefficients have polynomial height: after multiplying \(P(G_a(j),r/j)\) by a power of \(j\), the linear-in-\(r\) factor defining the section has polynomial height by the fixed-degree integer factor bound, and reducing its two coefficient polynomials preserves it.

Write \(R=A/B\) in coprime integer polynomials. If \(B\) is nonconstant, the actual integrality \(B(j)\mid A(j)\) makes the nonzero value \(B(j)\) divide the fixed resultant, leaving \(L\) true \(j\)'s. If \(R\) is a polynomial, write \(R=A/d\) with fixed integer \(d\ne0\); then \(A(j)\mid d(G_a(j)-C)\). If \(A\) does not divide \(G_a(j)-C\) in \(\mathbf Q[j]\), cancel their common polynomial factor. The remaining nonconstant factor of \(A\) and the remaining part of \(G_a(j)-C\) have a nonzero resultant. At actual points where the common factor is nonzero (the others have \(r=0\) or \(G=C\)), the remaining first factor evaluated at \(j\) divides a fixed integer multiple of that resultant. This again gives \(L\) true \(j\)'s and \(L\) completed physical rows. Constants arising from integer polynomial contents are polynomial-height and independent of the unknown mate.

In the only remaining case \(R\mid G_a(j)-C\) as polynomials. The irreducible curve is the closure of the parametrized image \((G_a(j),R(j)/j)\). This closure misses \((G,\rho)=(0,0)\): at a finite zero of \(G_a(j)\), \(R(j)\ne0\) since \(C\ne0\); when \(j=0\) the ratio has a pole; and \(j=\infty\) maps to \(G=\infty\). Use the morphism to \(\mathbf P^1\times\mathbf P^1\) to include every boundary point. The opposite true upper gap \(k\) is therefore in the divisor menu of §2 of the previous note, and the other fixed-head shore has \(L\) rows. The target section \(s=R(k)\) has the same conclusion by inversion: the remaining section image \(\rho=k/R(k)\) misses \((0,\infty)\).

## 2. A reducible cubic pullback cannot hide on the other purported factor

Assume \(\deg_\rho P=3\), and on one true fixed head \(a\) the polynomial \(P(G_a(j),\rho)\) is reducible over \(\mathbf Q(j)\). It has a rational root \(\rho=T(j)\). Since \(P\) is irreducible over \(\mathbf Q(G)\) of degree three, \(\mathbf Q(G,T(j))=\mathbf Q(j)\): the natural degree is three, equal to that of the true cubic map \(G_a(j)\). Thus the image curve has a rational inverse returning a **virtual** \(j_*\) from \((G,\rho)\). Outside a bounded exceptional set of singular or chart-boundary points, every actual rational point on that curve gives a rational \(j_*\). It cannot be replaced by the physical \(j\) until the score aliases are checked.

That check is uniform for any primitive integral cubic \(f(x)=A x^3+B x^2+D x+E\), \(A\ne0\). If the actual integer \(u=a-j\) and the virtual rational \(u_*=a-j_*\) differ, then
\[
       f(u)=f(u_*),\quad
       A(u^2+uu_*+u_*^2)+B(u+u_*)+D=0 .
\]
The rational root theorem gives \(\operatorname{den}(u_*)\mid A\), so \(x=3Au+B,\ y=3Au_*+B\) are integers. They satisfy the fixed Eisenstein norm equation
\[
              x^2+xy+y^2=3(B^2-3AD).
\]
If the right side is zero there is at most one pair, and if negative none. For positive polynomial-height norm, there are divisor-level many pairs in the fixed imaginary quadratic norm form. Hence at most \(L\) genuine upper mates use a distinct virtual mate, uniformly even when the coefficients vary with polynomial height. Each such exact upper score has only \(L\) possible complementary raw pairs in the true stock. At all other points the actual row is on the rational section \(r=jT(j)\); the previous section applies. The target-oriented argument is identical.

Thus every exact irreducible cubic-in-ratio curve whose pullback is reducible over either actual first-head field is paid. We do not assume a rational point on the exact plane curve determines a virtual mate unless this rational-section argument applies. In particular a curve irreducible over both fixed-head mate fields is not paid just by this argument.

## 3. A quantitative terminal for a sole finite nonzero boundary slope

Suppose \(f(x)=x^3\), the original pure least-example cap \(\gcd(a,u)\le n^\epsilon\) is available on the two actual roots, and
\[
       P(0,\rho)=c\rho^d(\alpha+\beta\rho),\qquad
       \alpha\beta\ne0,\quad \gcd(\alpha,\beta)=1
\]
with integers chosen after clearing contents. The finite nonzero *ordinary* boundary slope is \(-\alpha/\beta\); put \(B_*=\max(|\alpha|,|\beta|)\). In particular this describes the previously remaining cubic-in-ratio case once both \(\rho\)-end coefficients vanish at \(G=0\) and the other two do not. Work on actual dyads \(X\asymp\max(|a|,|u|)\) and \(W\asymp |j|+|r|\). The upper cofactor
\[
                  Q_a(j)=G_a(j)/j=j^2-3aj+3a^2\asymp X^2
\]
is a true positive definite raw form. Split it into the whole supported part \(D_{\rm bad}\) on the primes of the fixed nonzero coefficient \(c\alpha\beta\), the true \(C\), \(3\), and \(a\), and its complementary factor \(D_{\rm good}\). This is an arithmetic split of the source's upper cofactor, **not** of the fresh lag packet. If the fixed head \(a=0\), the actual raw gcd cap itself forces \(|u|\le n^\epsilon\), already the required small menu. Otherwise the support product is polynomial-height and gives \(L\) choices of \(D_{\rm bad}\).

At every prime power \(p^e\parallel D_{\rm good}\), \(j\) is a unit because \(Q_a(j)\equiv3a^2\bmod j\), and \(r\) is a unit because \(r\mid G-C\) and \(p\nmid C\). Since \(G\equiv0\bmod p^e\), the exact equation reduces to the given boundary and its unit factors can be canceled. Therefore
\[
                     D_{\rm good}\mid \alpha j+\beta r.
\]
If \(D_{\rm good}>O(B_*W)\), this integer is zero, so \(\rho=-\alpha/\beta\) exactly. Then \(\gcd(j,r)\mid C\) gives a divisor menu of upper gaps and \(L\) true rows. Otherwise
\[
                     D_{\rm bad}\gg X^2/(B_*W).
\]

For completeness, a fixed \(D\mid Q_a(j)\) restricts the actual \(j\)'s to \(L\) CRT classes of pitch at least \(D/n^\epsilon\) on the raw-gcd screen. At \(p^e\parallel D\), tag the actual \(b=\min(v_p(a),v_p(j))=v_p(\gcd(a,u))\), using only divisor-many possible tag vectors from the fixed nonzero \(a\). If \(e\le2b\), \(j\equiv0\bmod p^b\) gives at least pitch \(p^{e-b}\). Otherwise divide out \(p^{2b}\); \(a/p^b\) must be a unit to have any root (if it is not, \(j/p^b\) is a unit and the form is a unit). For \(p>3\) the reduced discriminant \(-3(a/p^b)^2\) is a unit and there are at most two Hensel classes of raw pitch \(p^{e-b}\). At \(2\) there is no primitive root when the reduced head is odd. At \(3\) a primitive root has \(j/p^b\equiv0\bmod3\) and reduced cofactor valuation exactly one; the raw pitch \(3^{b+1}\) is at least \(3^{e-b}\). The product of the losses \(p^b\) divides the actual \(\gcd(a,u)\). This proves the claimed integer pitch, with no unverified assumption about split primes.

The true \(j\)-width on the \(X\)-dyad is \(O(X)\). With the \(L\) values of \(D_{\rm bad}\) and true divisor completion, the number of rows is at most
\[
                    L\left(1+B_*\,\frac{W}{X}\,n^\epsilon\right).     \tag{*}
\]
There is the identical target estimate after reciprocal substitution. This can genuinely price a cubic boundary of small primitive slope height on balanced raw scales. On a fixed pure cubic,
\(\lvert r\rvert^3\ll\lvert G-C\rvert\), so \(W\ll X\) if the same true level satisfies \(|C|\ll X^3\). No such scale balance, small slope height, or derivative stipulation is assumed on an arbitrary fitted curve. In particular the determinant's mere polynomial-height bound is not enough for (*), and the whole large-slope and geometrically integral cubic branch remains open.

The [exact regression](../experiments/check_mixed_guard_rational_pullback_and_pitch.js) checks the local factor \(p^{e-b}\) on the pure quadratic cofactor, including ramification at \(3\), and the integer norm identity/coefficient convention for genuine distinct rational score aliases.
