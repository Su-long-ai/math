# Fixed cusp at cube/twice-cube level, and two further moving cusp cuts

This is a successor to the [three pure ramification cuts](https://github.com/Su-long-ai/math/blob/d7e5c64b282632ddbc41895bab8931004422424b/notes/support-nonpure-d9-r6-index2-pure-ramification-three-cuts.md) inside the [D9 index-two geometric-square frontier](https://github.com/Su-long-ai/math/blob/daad71a45af16fb9b094d0cd16da5eb4d0de3e24/notes/support-nonpure-d9-r6-index2-square-cuspidal-defect.md). We use its true pure score, involution fixed point, and rational coefficient normalization. These are exact exclusions or routing to already-paid charts. Neither an unrestricted integral-point theorem nor a signed lower is implied.

## 1. The fixed cusp is excluded at cube level and paid at twice-cube level

In the original chart \(v=1\), the involution fixed point has \(J=K\), hence \(2J^3+Z(d)^3=l\). If \(l=2w^3\) with \(w\in\mathbb Q^\times\), [Monsky's Corollary 2](https://arxiv.org/pdf/2309.00162#page=7) rules out \(Z(d)\ne0\), by rewriting as \((2w/Z(d))^3+(-2J/Z(d))^3=4\). Thus a fixed-point derivative defect is already in \(\Delta=0\) by the prior \(Z(d)=Q(d)=0\) result.

If \(l=w^3\), Monsky's same corollary (divide by \(J^3\) when \(J\ne0\)) applied to \(w^3-Z(d)^3=2J^3\) gives \((J,Z(d))=(0,w)\) or \((w,-w)\). The former has \(r(d)=0\) and was excluded. In the latter \(r(d)=2w\); scale the shifted \(s\) by \(-1/2\) so that the new \(r(0)=Z(0)\) and the coefficient is \(v=-8\). Since \(X^3-l\) has distinct roots and \(Z\bmod r\) takes all of them, the three roots of \(r\) are Galois-equivariantly in one-to-one correspondence with the three cube roots. There is exactly one rational root \(\alpha\ne0\), and the other two are nonreal in \(\mathbb Q(\sqrt{-3})\). Change \(s\) once more by \(\alpha\), calling the new coordinate \(x\) and writing \(g=1/\alpha\). Thus
\[
 r=(x-1)((x-B)^2+3C^2),\quad R_0=-B^2-3C^2,\quad
 Z(0)=gR_0,\quad l=-g^3R_0^3,\quad v=-8g^3.
\]
Here \(B,C\in\mathbb Q\), \(C\ne0\), and either choice of the two conjugate orientations is accounted for by the sign of \(C\). Let
\[
 L(x)=\tfrac12 R_0-\frac{R_0(x-B)}{2C},\qquad
 U=L+\frac{-R_0-L(1)}{(1-B)^2+3C^2}((x-B)^2+3C^2),\quad
 A=U+(1-U(0)/R_0)r .
\]
The norm values and the value at zero give exactly \(Z=-3xr+gA\), where \(A(0)=R_0\). Indeed at the rational root \(1\) one has \(Z(1)=-gR_0\), and at \(B\pm\sqrt{-3}C\) the interpolation gives the specified conjugate values. All initial denominators are nonzero over \(\mathbb R\) for \(C\ne0\).

If \(Q(0)=0\), then \(4(l-Z^3)-v r^3\) has order at least three at zero. Its first derivative gives \(Z'(0)=2g r'(0)\), hence
\[
 g=3R_0/(A'(0)-2r'(0)),
\]
with nonzero denominator. Writing subscripts for polynomial coefficients, its second derivative gives \(Z_2=g(2r_2-2r_1^2/R_0)\). The remaining square is \(Q^2=[4(l-Z^3)-v r^3]/(108rx)\). Compute the unique monic \(Q\) matching the top four non-leading coefficients. In the exact \((B,C)\) system use the second derivative condition and, separately, \(Q(0)\) or the first remaining square coefficient. After stripping only the known nonzero factors \(C,\ R_0,\ (1-B)^2+3C^2,\ A'(0)-2r'(0)\) from their numerators, the two \(B\)-resultants have degrees 78 and 92 in \(C\); their gcd is a nonzero constant times \(C^{31}(12C^2+1)^6\). There is no live real center in this rational Galois type. This covers the cube class; it does not assert that all pure scores belong to that class.

## 2. Moving nonzero rational critical point: \(r(d)\ne0\) is forced

Use the prior normalization \(s_0=1\), so \(p=-3,\ q=u+u^{-1}\),
\[
 B=3(u-1)^2/(u+2),\quad C=B/u,\quad
 l=-27(u-1)^9(u+1)^3/[u^5(u+2)^3]
\]
with \(u\ne0,\pm1,-2\). In this section if \(r(d)=0\), choose the actual root's parameter \(a\) with \(u=a^3,\ d=-a-a^{-1}\). This is always possible over an algebraic closure (the three choices of \(a\) give the three distinct roots). No rationality of \(a\) is needed for the exclusion. The pure identity at \(d\) forces \(Z'(d)=0\): its right side \(r[108(s-d)Q^2+v r^2]\) has order at least two there and \(Z(d)\ne0\). Write \(Z=Z_0-hr/4\); thus \(h=4Z_0'(d)/r'(d)\) with \(r'(d)\ne0\).

Recover the monic \(Q\) from the upper square coefficients, then write \(F_i\) for the five remaining coefficients of \([4(l-Z^3)-v r^3]/(108r)-(s-d)Q^2\). The exact \(F_4\) is linear in \(v\). The numerator gcd in \(a\) of its two coefficients is \(a^2+a+1\), impossible here; if its \(v\)-coefficient vanishes there is no solution. Otherwise substitute the resulting \(v\). The four remaining numerator gcd is \((a^3-1)^5\), also excluded. Denominators in this argument are from the original allowed scale and pivots. No unaudited completion via a different \(s_0\) was introduced.

## 3. The extra moving derivative pivot \(\Delta=24s_0\) is empty

At \(s_0=1\), the actual derivative condition is \(E=Q(1)+2(1-d)Q'(1)=0\), since the odd coordinate is \(tQ(d+t^2)\). Its \(v\) coefficient is \((12d+h-24)/1728\), a true pivot in the normalized equations. On \(h=24-12d\) use the original equations instead of dividing by that pivot. Then \(E\) has degree two in \(d\), is independent of \(v\), and \(F_4=a(d)v+b(d)\) with indicated \(d\) degrees two and three. The numerator gcd in \(u\) of \(\operatorname{Res}_d(E,a)\) and \(\operatorname{Res}_d(E,b)\) is one. On the remaining \(a\ne0\) chart, substitute \(v=-b/a\), clear with \(a^{\deg_v F_i}\), reduce modulo \(E\) over \(\mathbb Q(u)\), and take the \(d\)-resultants against \(E\). The numerator gcd for \(i=3,2\) is one. The leading \(d^2\) coefficient of \(E\) is the constant \(-3/2\). Thus reducing by \(E\) creates no extra exceptional \(u\); the denominators used are units on \(u\ne0,\pm1,-2\). This proves emptiness even allowing nonzero complex scales.

The remaining rational pure endpoints are: fixed cusp at a class neither cube nor twice cube, with \(r(d)Z(d)\ne0\); and moving cusp with rational \(s_0\ne0,\ r(d)\ne0\) and \(\Delta\notin\{0,24s_0\}\). These are only residual models; no existence or global estimate is asserted for either.
