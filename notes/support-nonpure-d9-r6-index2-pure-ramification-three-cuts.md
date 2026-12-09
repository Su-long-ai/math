# Three further exact cuts on the D9 pure ramification frontier

**Scope.** Supplement to the [fixed-shape square-pole reduction](https://github.com/Su-long-ai/math/blob/daad71a45af16fb9b094d0cd16da5eb4d0de3e24/notes/support-nonpure-d9-r6-index2-square-cuspidal-defect.md), not a theorem for all pure or nonpure curves. We cut several conceivable finite nonzero \(m\) pure cusp centers required by its unresolved geometric-square branch. Previously charged charts (including \(\Delta=0\)) remain charged; the unrestricted cubic theorem is open. The two companion scripts use exact polynomial arithmetic.

Use the pure shape notation
\[
 r=s^3+ps+q,\quad Z=(-3r+B)s+C(s^2+2p/3)-hr/4,\quad
 (s-d)Q^2=\frac{4(l-Z^3)-v r^3}{108r},\qquad s=d+t^2 .
\]
Here \(v=1\) in the unscaled chart; after an independent nonzero scale \(s\mapsto us\) and the monic normalization \(r\mapsto u^{-3}r,\ Z\mapsto u^{-4}Z\), the coefficient changes by \(u^{-3}\). Below we may allow arbitrary nonzero \(v\) when proving impossibility. The norm of \(X-Z\bmod r\) is \(X^3-l\), with \(l\ne0\); in particular \(r\) is separable and \(Z\) takes the three distinct cube roots of \(l\) on its roots. In the original rational chart \(v=1\), at the involution-fixed center the two swapped scores coincide, so \(2J^3+Z(d)^3=l\) with \(J\in\mathbb Q\).

## 1. The cusp at the fixed point cannot have \(r(d)=0\)

This cut is geometric. If \(Q(d)=0=r(d)\), put \(w=Z(d)\ne0\). The polynomial identity gives \(\operatorname{ord}_d(Z-w)\ge3\) since \(r\) is simple at \(d\) and \(Z^3-l\) has the same order as \(Z-w\). Translate \(d\) to zero, rescale one other root of \(r\) to \(1\), and call the last \(x\ne0,1\). Label \(\omega^2+\omega+1=0\) so that \(Z(1)=w\omega^2,\ Z(x)=w\omega\). Put
\[
 r=tR,\quad R=(t-1)(t-x),\qquad
 Z=w+t^2U,\quad U=-3t^2+Ht+K,\qquad w=W x^2(x-1).
\]
Here \(t\) in this section is the translated/scaled **\(s\)** coordinate, not the degree-two source coordinate. The two norm values give
\[
 H=3(x+1)+W[(\omega-1)-x^2(\omega^2-1)],\quad
 K=-3x+W[x^3(\omega^2-1)-(\omega-1)].
\]
The order-three condition gives \(K=0\). Hence \(W=3x/D_x\) with \(D_x=(\omega^2-1)(x^3+\omega)\ne0\). Also \(W\ne0\). The square identity after canceling \(t^2\) is
\[
 Q^2=-\frac{U(Z^2+wZ+w^2)}{27R}-\frac{v t R^2}{108}.
\]
Write \(v=W^2L\). Recover the unique monic candidate \(Q\) by matching the top four non-leading slots, and impose \(Q(0)=0\) and the remaining coefficients. After substituting \(W\), the three resultants in \(L\) of \(Q(0)\) against the first three remainders have gcd \(x(x^3+\omega)\) over \(\mathbb Q(\omega)\). The script divides only the known nonzero factors \(W,x,x-1,D_x\). The gcd excludes every live solution, allowing all nonzero complex scales, without presupposing \(l\) a rational cube.

## 2. The cusp at the fixed point with \(Z(d)=0\) is in the old \(\Delta=0\) chart

If \(Z(d)=Q(d)=0\), then \(r(d)\ne0\) since \(l\ne0\). Both the \(Z^3\) term and the \((s-d)Q^2 r\) term have order at least three, so \(r^3-r(d)^3\) has order at least three. Therefore \(d=p=0\). In the resulting formula \(Z(0)=-hq/4=0\), \(q=r(d)\ne0\), so \(h=0\) and \(\Delta=12d+h=0\). This is a routing to a charged chart, not an exclusion of all its points.

## 3. At a moving cusp, the critical \(s\) cannot be irrational or zero

A moving cusp has \(t\ne0\) in the genuine source coordinate, so \(r_s=Z_s=0\) at \(s=s_0\). At a critical point of \(r\),
\[
 s_0^2=-p/3,\qquad Z_s(s_0)=2(C-p)s_0+B-3q.
\]

**Irrational \(s_0\) in a rational center.** Then \(C=p,\ B=3q\). The zero linear coefficient of the score norm, \(pB^2+3qBC-p^2C^2/3=0\), gives \(p^3=54q^2\). Thus \(u=3q/p\in\mathbb Q^\times\), \(p=6u^2,q=2u^3\), and the norm has \(l=11664u^{12}=2(18u^4)^3\). Set \(w=18u^4\). At the involution-fixed center, if \(Z(d)\ne0\) then
\[
 (2w/Z(d))^3+(-2J/Z(d))^3=4,
\]
which is impossible over \(\mathbb Q\) by [Monsky, Corollary 2](https://arxiv.org/pdf/2309.00162#page=7). Hence \(Z(d)=0\) and \(r(d)\ne0\). Divide the normalized shape by the \(u\)-scale, giving \(p=C=6,q=2,B=6,l=11664\). Now \(Z(d)=0\) fixes \(h\), and evaluation at \(d\) fixes \(v=4l/r(d)^3\). The five univariate residual numerators obtained after recovering the monic \(Q\) have exact gcd one, as checked by the companion script.

**Zero \(s_0\).** Here \(p=0\), \(B=3q\), and the zero linear norm coefficient gives \(C=0\) as \(q\ne0\); the norm level is \(l=-27q^4\). In the nonzero \(\Delta\) chart normalize \(\Delta=1\), \(d=(1-h)/12\). The highest remaining square coefficient \(F_4\) is linear in \(q\) with nonzero coefficient unless \(h=1/4\). On the first chart substitute the unique \(q\), clear denominators, and take the resultants in \(v\) of \(F_3\) with \(F_0,F_1,F_2\). Their gcd is a nonzero constant times \((4h-1)^2\), impossible there. On \(h=1/4\) the original \(F_4=0\) gives \(v=1/16\); the other four residuals have gcd one in \(q\). This treats the exceptional pivot in the original equations rather than forgetting it in the division.

## Remaining scope

A rational geometric-square survivor on the uncharged chart must now have at its one rational pure endpoint either:

- \(Q(d)=0\) with **both** \(r(d),Z(d)\ne0\). The fixed pure class menu is not a claim that \(l\) is always a cube;
- a genuinely moving cusp with **nonzero rational** \(s_0\), hence \(r_s=Z_s=0\), and the last actual derivative condition. Scaling \(s_0=1\) gives \(p=-3,\ q=u+u^{-1}\), \(u\ne0,\pm1,-2\), and after allowing the reciprocal parameter choice,
\[
 B=\frac{3(u-1)^2}{u+2},\qquad C=B/u,\qquad
 l=-\frac{27(u-1)^9(u+1)^3}{u^5(u+2)^3}.
\]
The finite solution at \(q=-5/2\) uses \(u=-1/2\), which is **not** excluded. These identities follow by substituting \(B=3q-2(C+3)\) in the zero linear norm coefficient; the resulting quadratic in \(C\) has discriminant \(9(q-2)^3(q+2)\). When its quadratic coefficient vanishes use the original linear equation. No global price for these two cases is asserted here.
