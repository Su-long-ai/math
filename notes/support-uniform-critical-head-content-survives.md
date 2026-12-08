# Critical single-head cubic: the true raw congruence survives drifting affine content

**Unrestricted scalar eighth moment OPEN.** This removes the fixed-affine-content restriction in the [single-head critical screen](https://github.com/Su-long-ai/math/blob/59d4e12c08ccdb04736d6b86fc871594d9772ea8/notes/support-critical-fixed-head-paid-by-disjoint-raw-congruence.md) when working on the stronger coefficient-uniform affine-height hereditary source. It is an original-weight power excision under that source's square-function estimate (5), not a theorem obtaining the main scalar bound from a fixed nonpure cubic without the source hypothesis.

Let \(F(x)=A x^3+B x^2+C_0 x\) be primitive in its three nonconstant integer coefficients, of polynomial height, \(A\ne0\). Integral depression uses \(D=3A\) and the coordinate \(Dx+B\); up to a constant and common score multiplier it gives
\[
 f(T)=T^3+\kappa T,\qquad \kappa=3(3A C_0-B^2).
\]
On the critical rational chart \(\kappa=-3 a^2\ne0\), necessarily \(a^2=B^2-D C_0\) with integer \(a\ne0\). Keep three genuine signed normalized slots \(J,K,Z\) of the actual quartet, where \(Z=\varepsilon(Dz+B)\) for a true raw root \(z\) and a fixed sign. For \(r=J+K,\ W=J-K,\ Y=u/b\) reduced, the exact critical chart has
\[
        r\ne0,\qquad Z+2a=-3rY^2/4,\qquad W=(Z-a)Y .
\tag{1}
\]
The values \(Z=a,-2a\) are two single-root cases, cut by the original \(T^{7/8}\) bound; assume neither. Then \(W,Y\ne0\).

## 1. Use the primitive true selector, not the normalized content

Set
\[
 g_0=\gcd(D,\varepsilon B-a),\qquad
 G(z)=(Z-a)/g_0.
\tag{2}
\]
This is a primitive nonconstant integer linear function of the **one actual raw root**. Its coefficients have polynomial height; no varying exact layer \(S\) or lag prime is needed to specify it. Ignore the 2,3 part of its value. For each \(p\ge5\) with \(q=v_p(G(z))>0\), one can spend all \(q\) units of valuation between two real congruences on the other two slots, corresponding to \(r,W\), as follows.

* If \(p\nmid D\), then \(q=v_p(Z-a)\). Since \(W=(Z-a)u/b\) is integral, \(b\mid Z-a\). Since \(4(Z+2a)b^2=-3r u^2\), \(b^2\mid 3r\), and thus \(b\mid r\). The p-depths \(v_p b\) and \(q-v_p b\) attach respectively to \(r,W\). These are genuine congruences modulo those powers on the actual two raw roots: \(D\) is a unit, and the fixed affine shift of each signed sum/difference just gives its fixed residue.
* If \(p\mid D\), let \(e=v_p D\). Primitivity of \(G\) and \(p\mid G(z)\) force \(v_p g_0=e\): otherwise the slope has positive valuation and its constant is a unit. Hence \(a\equiv\varepsilon B\pmod{p^e}\), \(v_p(Z-a)=e+q\). Put \(\beta=v_pB\), with \(+\infty\) allowed at \(B=0\). We have \(\beta<e\): otherwise \(a,B\) both have valuation at least \(e\), and \(B^2-a^2=D C_0\) gives \(v_p C_0\ge e\), contrary to primitivity. Thus \(v_p a=\beta\), so \(v_p(Z+2a)=v_p((Z-a)+3a)=\beta\).
  
  Exactly one of \(r,W\) is a signed shifted raw sum with constant term \(\pm 2B\); its valuation is \(\beta\). The other is \(\pm D(x-y)\), the **ordinary raw difference** of the two actual corresponding slots. By (1),
  \[
                  rW^2=-\tfrac43(Z+2a)(Z-a)^2 .
  \]
  If \(r\) is the shifted sum, this gives \(v_p W=e+q\); if \(W\) is the shifted sum, it gives \(v_p r=2(e+q)-\beta\ge e+q\). In both cases the actual ordinary \(x-y\) has valuation at least \(q\). The full \(p^q\) therefore survives removal of the affine \(D\), with residue zero.

Combine these depths by CRT into two integer moduli \(m_r,m_W\), each a divisor of the prime-to-6 part \(G_{\rm good}\) of \(|G(z)|\), with \(m_r m_W\ge G_{\rm good}\). Each modulus imposes the corresponding signed sum/difference condition on exactly those two other genuine raw slots. Its right-hand-side residue is fixed by the coefficient/sign chart and the tested modulus: solve the fixed affine shift at primes not dividing \(D\), and use zero at the primes dividing \(D\), which occur only on that orientation's ordinary-gap case. No per-record extra residue depending on \(z\) is being introduced. Thus at least one of the two genuine congruences sees a modulus \(\ge\sqrt{G_{\rm good}}\). This statement is on the original raw lattice, not the normalized one.

## 2. Pay the actual occurrences and keep the original signed board

Take a small fixed \(\eta>0\). If \(G_{\rm good}\ge n^{2\eta}\), the subpower divisor menu of (2) allows the [arbitrary-sign raw-congruence square-function cut](https://github.com/Su-long-ai/math/blob/59d4e12c08ccdb04736d6b86fc871594d9772ea8/notes/support-critical-fixed-head-paid-by-disjoint-raw-congruence.md#1-the-raw-modular-relation-need-not-match-the-e8-signs) on these two actual slots and the one disjoint actual \(z\). It costs \(T n^{-c}\) for fixed \(c>0\), by (5) on the **original primitive** \(F\). If \(G_{\rm good}<n^{2\eta}\), there are \(O(n^{2\eta}(\log M)^2)\) possible nonzero values of \(G(z)\): its height is polynomial, so the free powers of 2 and 3 cost only the displayed polylogarithm. Each value determines at most one actual raw \(z\). The original one-root bound \(T^{7/8}\) per value pays this branch at a fixed power when \(\eta\) is small. The cut is unary on each physical quartet and independent of the late assigned prime and of the exact opposite score row.

In particular this makes the [single-head critical chart](https://github.com/Su-long-ai/math/blob/24d698a1e46ace47b620cd99bf3a6ac272262942/notes/support-prime-late-fixed-head-rational-degree-gate.md) removable uniformly in the stronger affine-height hereditary source; no artificial power of the original leading coefficient is lost in the modulus. Together with the now [coefficient-uniform Picard and degree-six gates](https://github.com/Su-long-ai/math/blob/109f7bb38339b954d82b6d52ca95c83117570579/notes/support-uniform-coefficient-head-picard-quadratic-twists.md), all supplied nonpure genus-zero raw curves through degree eight are paid with just one genuine head on that source. The old signed bank and fixed-size bihead checkerboard retain such power-small cuts since \(Q\) is chosen late and the genuine original positive normalization is \(\gg T/(LQ)\). Applying this to someone else's fixed nonhomogeneous cubic without the strong uniform source or an independent square-function estimate would not be valid.

[Exact integer regression](../experiments/check_support_uniform_critical_head_content.js): 60 cases where the \(r\)-orientation carries the original modulus and 36 cases where the \(W\)-orientation carries it, with primes \(5,7,11,17,23\), drifting leading-coefficient powers, and balanced private true integer terminals in the actual physical lattice. It checks the original affine scale and that at least every primitive-selector prime-power unit survives. It does not replace the algebraic valuation argument, supply a rational menu, or prove any native above-self signed lower.
