# A single actual raw puncture excludes every native moment conic

**Unrestricted scalar eighth moment OPEN.** This noncontainment is for **every geometric genus and bounded raw degree**, not just a rational Stein graph. On the same original fixed first true head \(a\), consider a geometrically integral anchored curve \(\Gamma/\mathbf Q\) in the actual three remaining raw coordinates on
\[
 f(b)-f(c)-f(d)=C-f(a)=K,\qquad f(x)=x^3+\kappa x.
\]
Suppose the normalization has only one geometric point at the actual raw infinity. Exclude exact top-pair cancellation (then the remaining raw coordinate is constant, and the canceling repeated raw root is already paid). Put
\[
             G=f(a)-f(c),\quad s=a+b-c-d,\quad q=a^2+b^2-c^2-d^2.
\]
Then the six true functions \(1,s,q,s^2,sq,q^2\) are linearly independent over \(\overline{\mathbf Q}(G)\). Any genuine same-prefix nonzero score-dependent conic of bounded degree therefore meets the supplied anchored curve in only \(O_D(1)\) true targets. This complements the [noncontainment on actual no-rational-infinity planes](https://github.com/Su-long-ai/math/blob/b62cd406d557667028ee4bb252c3c7071a1d5a92/notes/support-anchored-plane-native-conic-noncontainment.md). Neither forecast nor curve is supplied by the present argument.

## 1. Genuine pole orders, including the lone resonance

The one normalized puncture is rational (geometrically unique), so its raw Laurent leading coefficients with a rational local parameter are rational. Let \(m>0\) be the largest pole order of the three raw coordinates. The leading Fermat equality and rational FLT3 force exactly two top coordinates, with the sign of their leading cancellation prescribed by the true equation. Let \(e<m\) be the remaining pole order and \(r<m\) the pole order of the nonzero sum or difference of the two large coordinates that cancels the leading terms. Since this function is regular on the whole actual affine normalization and there is only one puncture, it is either nonzero constant or has a pole, so \(r\ge0\). The divided cubic difference or sum then has pole order \(2m+r=3e\) with nonzero leading coefficient. In particular \(e>0\), \(r<e\), and \(2m/3\le e<m\).

After clearing denominators in any possible dependence, polynomials in \(G\) contribute multiples of its pole order. Thus six distinct pole orders modulo the order of \(G\), for any \(\overline{\mathbf Q}(G)\)-basis change of the displayed functions, prove independence.

* If \(c\) is the smaller \(e\)-coordinate, put \(w=b-d\). We have \(s=a+w-c,\ q=a^2-c^2+w(b+d)\). For the basis \(1,s,q+s^2,s^2,sq+G,q^2-sG\), the respective pole orders are
  \[
          0,e,3e-m,2e,4e-m,5e-m .
  \]
  In fact the leading remainders of the last three altered terms are \(w(b+d),-cw(b+d),-2c^2w(b+d)\), of strictly higher orders than the other lower-product terms. These six orders are distinct modulo \(3e\) since \(e<m\le 3e/2\).
* If \(c,d\) are the two \(m\)-coordinates, they have opposite leading coefficients. Here \(s\) has order \(e\) and \(q\) has order \(2m\) (its leading term is the negative sum of the two squares). The original six orders are \(0,e,2m,2e,e+2m,4m\), all distinct modulo \(3m\) since \(2e>m\).
* If \(b,c\) are the two \(m\)-coordinates, put \(w=b-c\). We have \(s=a+w-d,\ q=a^2-d^2+w(b+c)\). Replace \(q\) by \(q+s^2\) in the six-term basis. The orders are
  \[
          0,e,3e-m,2e,3e,4e
  \]
  modulo \(3m\). They are distinct unless \(4e=3m\), i.e. \((m,e,r)=(4v,3v,v)\) for \(v>0\).

The computations in the first two cases, and the nonresonant third, also work at just **one** actual infinity place with the stated two-coordinate leading cancellation and \(r\ge0\), regardless of how many other punctures exist.

## 2. Resonance forces an impossible actual cubic-square equation

In the resonance, the \(w\)-normalized leading coefficients satisfy
\[
       c\sim3\rho^3w^4,\qquad d\sim3\rho^2w^3,\qquad \rho\ne0 .
\]
Indeed divide the leading equation \(f(b)-f(c)=f(d)+K\) by \(w^9\) and use \(\operatorname{lc}(d/w^3)^3=3\operatorname{lc}(c/w^4)^2\). The otherwise tied monomials \(q^2,G\) are separated by the exact correction \(q^2+3G/\rho\) if its pole order lies strictly between \(9v\) and \(12v\). Suppose instead the pole order is at most \(9v\).

Write \(c=w^4C_*(w),\ d=w^3D_*(w)\) in the actual local function field. These are just Laurent expressions at the point, not a new global parameter assumption. Division by the appropriate powers of \(w\) gives
\[
 D_*^3-3C_*^2=O(w^{-3}),\qquad
 \big(-D_*^2+2C_*/w\big)^2-3C_*^3/\rho=O(w^{-3}).
\]
The second equation uses the actual \(q=a^2-d^2+2cw+w^2\) and \(G=f(a)-f(c)\). The limiting two-by-two Jacobian is nonzero at \((C_*,D_*)=(3\rho^3,3\rho^2)\). Thus the expansions through \(w^{-2}\) are uniquely read in the true completed local field (ordinary implicit formal series, also valid if \(w^{-1}\) has zero order \(v>1\)). Direct coefficient comparison gives
\[
 d=3\rho^2w^3-8\rho w^2-\tfrac83w+O(1),\qquad
 c=3\rho^3w^4-12\rho^2w^3+4\rho w^2+O(w).
\]
The first remainder is globally constant: it is regular on the actual affine curve and at its only puncture. So \(d=d_{\rm pol}(w)\) exactly and the original identity is
\[
          3(2c+w)^2=4[f(d_{\rm pol}(w))+K]/w-w^2-4\kappa .
\]
The constant term of the numerator is zero. Otherwise the original affine identity, or any finite zero of the nonconstant function \(w\), would have a pole on the right where the left is regular. Thus the right is a degree-eight polynomial in \(w\). If its divided-by-three square class is nonsquare over geometric constants, the projective normalized double cover in \(w\) is connected with two different points at \(w=\infty\), by its even degree and nonzero leading coefficient. The nonconstant map from the actual normalization to this cover would be surjective but its only possible pole place for \(w\) is the unique actual puncture. This is impossible. The degree-eight polynomial is a square, and \(c\) is a polynomial in \(w\) of degree four (choose its correct leading sign).

Now write
\[
 c=3\rho^3w^4-12\rho^2w^3+4\rho w^2+c_1w+c_0,\qquad
 d=3\rho^2w^3-8\rho w^2-\tfrac83w+d_0 .
\]
The exact degree-six, five and four coefficients of \(f(c+w)-f(c)-f(d)-K=0\) force
\[
    c_1=295/18,\qquad c_0=-8/(3\rho),\qquad d_0=16/(3\rho).
\]
Its degree-three and two coefficients then require respectively \(\kappa\rho^2=-511/12\) and \(\kappa\rho^2=-112/3\), a contradiction. This finishes the resonance for all genera.

## 3. A genuine multi-puncture scope

The same theorem holds if **every** actual infinity point maps to one of the three rational Fermat flexes of \(b^3=c^3+d^3\), and at every such place the canceling nonzero sum/difference of the two top raw coordinates is nonvanishing (pole order \(r\ge0\)). The pole comparison in §1 implies that any dependence must place every pole in the very same \(4:3:1\) resonance. In the basis of the last case of §1 its unique possible top tie is between \(1\) and \(q^2\) after multiplying their coefficients by powers of \(G\). Consequently the leading coefficient quotient of the *one* hypothetical dependence prescribes the same correction \(3/\rho\) at every place. If any corrected order were above \(9v\) at its own place, the local independence above would already contradict the dependence. The actual local expansions thus give the same \(d-d_{\rm pol}(w)\) without any pole at **any** boundary point. The function is globally constant. In the normalized cover argument, all source punctures lie over the **same** infinity point, since they share the leading ratio \((2c+w)/w^4=6\rho^3\). Surjectivity again contradicts a nonsquare. Nothing is asserted when some top-pair difference actually vanishes at a puncture; that permits different pole resonances \(r<0\).

With either boundary hypothesis, a nonzero bounded-degree conic in \((s,q)\) having polynomial \(G\)-coefficients cuts a genuine proper intersection on the anchored curve, with \(O_D(1)\) true points by Bezout. Summing over the supplied \(J\) curves after each actual five-root prefix, then the \(n\) heads and the original opposite mass \(\sum_C m_C\le n^4\), gives \(O_D(Jn^5)\) on these supplied incidences. There is no conclusion for arbitrary ramified or diffuse native stocks.

[Exact regression](../experiments/check_support_one_pole_anchored_native_conic.py) checks the pole residue layouts and the incompatible Laurent/polynomial resonance coefficients.
