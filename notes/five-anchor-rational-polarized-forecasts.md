# Arbitrary rational forecasts in the polarized five-anchor chart

**A relative marked cut at the original affine record, not an inverse forcing a forecast.** After fixing four actual source roots and one actual negative partner root \(c\), the [implicit-conic theorem](five-anchor-implicit-conic-forecasts.md#3-equivalent-affine-line-chart-for-the-partner-triple) uses the actual labels
\[
                 V=a+b+2e+2c,\qquad W=e(a+b)-(a-b)^2+4c^2.
\]
We now cut every bounded-degree supplied rational graph \(W=w(V)\) in this chart. The result applies to the polynomial-height primitive odd cubic \(P(w)=\alpha w^3+\beta w\), \(\alpha\ne0,\ \gcd(\alpha,\beta)=1\), including \(\beta=0\). The new exceptional graph is removed by a real-root congruence-cone estimate and a matching archimedean/p-adic width, not by a false pointwise uniform integral-point theorem for an arbitrary curve.

Use the [original affine record](extremal-affine-long-primitive-reduction.md) with \(T\ge n^{5+\delta}\), \(n\ge M^{\sigma_0}\), actual normalized roots \(w=\rho x+\sigma\) with \(\gcd(\rho,\sigma)=1\), and the local height gain \(\epsilon_0>0\). As in the [rational square forecast](five-anchor-rational-square-forecasts.md), use a common positive \(w\) piece (negate the normalized coordinate if needed). Score signs themselves are unrestricted. All counts below keep the actual roots, and no large-root assumption is needed for the new exceptional graph.

## 1. Exact classification of the rational graphs

Use \(H,Q,U,D,L_c,R,k,d_0\) as in the conic note:
\[
 U=a+b,\quad k=\beta/\alpha,\quad d_0=d/\alpha,\quad
 D(H)=d_0-H^3-3cH^2-(3c^2+k)H,\quad R=Q-L_c,\quad RU=2D(H)/3 .
\]
Discard reducible \(D\) at the usual global \(O(M^\eta n^5)\) cost. Thus \(D\) has no rational root; fixed \(H\) permits divisor-many \(R\), and each fixed nonzero \(R,d,c\) completes the genuine triple divisorially. In particular fixed \(V\) is thin: \(R=2D(H)/(V+2H)\), and its linear denominator is coprime to \(D\) by evaluation at \(-V/2\).

Put \(A_2(V)=V^2-4cV+4(3c^2+k)\). The actual chart identity is
\[
      (V+2H)W=H A_2(V)+cV^2-4d_0,\qquad
      V A_2(V)/2-cV^2+4d_0=4D(-V/2).                    \tag{1}
\]
The conic computation with \(B=C=0\) gives the first identity, or it follows by expanding \(W=3(H+c)U-2(Q+L_c)\) using \(3U=V+2H\) and \(RU=2D/3\).

For a supplied rational \(W=w(V)\) its coordinates satisfy
\[
 H=\frac{cV^2-4d_0-Vw(V)}{2w(V)-A_2(V)} .
\]
The denominator cannot vanish at an actual \(V\), by the second identity in (1) and irreducibility. Poles of a supplied rational graph are excluded, or may be treated as finitely many fixed \(V\)'s. A nonconstant reduced denominator in \(H(V)\) is thin by the integer resultant argument. So is a nonconstant reduced denominator in \(R(V)=2D(H(V))/(3U(V))\), where \(U=(V+2H)/3\). We are left with \(H,U,R\) polynomials. If \(U\) is constant, use the exact constant-sum branch of the [rational square forecast](five-anchor-rational-square-forecasts.md#2-the-constant-sum-branch-precise-effective-modulus). Otherwise \(U\mid D(H(V))\) identically, so \(U\mid D(-V/2)\) because \(2H+V=3U\). Irreducibility implies \(U=\kappa D(-V/2)\) for a nonzero rational constant \(\kappa\).

Thus the only new branch is
\[
                          W=A_2(V)/2-C,\qquad C=4/(3\kappa)\ne0 .
\]
Put \(X=V-2c=U+2e\), \(S=a-b\), \(L=d+P(c)\). A direct subtraction of \(W=eU-S^2+4c^2\) shows
\[
 \begin{split}
 N&=2\alpha C=\alpha(2S^2+U^2-UX+X^2)+4\beta\ne0,\\
 3NU&=\alpha X^3+4\beta X+8L .                              \tag{2}
 \end{split}
\]
The second line also follows from \(3CU=4 D(-V/2)\). The supplied \(N\) must be an integer at an actual solution; otherwise there are none. The case \(L=0\) costs \(O(M^\eta n^5)\) globally: at fixed outer block it pins \(P(c)=-d\) and hence a bounded list of actual \(c\)'s; choose one further root and use the binary difference or, at a zero score, its fixed nonzero definite norm on distinct roots.

## 2. The finite-prime width controlled by one true gcd

Let \(G=\gcd(|N|,|\beta|,|L|)\). The actual integer \(X\) in (2) obeys \(F(X)=\alpha X^3+4\beta X+8L\equiv0\bmod |N|\). Its modular roots lie in \(M^\eta\) progressions with common pitch \(\gg\sqrt{|N|/G}\), with an **absolute** constant loss from 2 and 3. This holds for moving polynomial-height \(k=\beta/\alpha\).

Indeed fix \(\ell^j\parallel |N|\), and write \(g_0=\min(j,v_\ell(\beta),v_\ell(L))\), with infinity allowed in a valuation. If \(g_0=j\), the desired local pitch is one and there is nothing to prove. If \(\ell\nmid\alpha\), take the three integral algebraic roots \(r_i\) of the monic \(f=F/\alpha\) over \(\overline{\mathbb Q_\ell}\), and for an actual root of the congruence \(x\) put \(u=\min_i v_\ell(x-r_i)\ge0\). The coefficients of \(Y^2,Y,Y^0\) in \(f(x+Y)\) have respective valuations at least \(u,2u,3u\), by elementary symmetric functions in \(x-r_i\). Writing \(c_2=v_\ell(2), c_3=v_\ell(3)\), the actual coefficients give
\[
 v_\ell(x)\ge u-c_3,\quad
 v_\ell(\beta)\ge2u-c_3-2c_2,\quad
 v_\ell(L)\ge3u-3c_3-3c_2 .
\]
The third inequality uses \(8L/\alpha=f(x)-x^3-(4\beta/\alpha)x\); the others use \(3x\) and \(3x^2+4\beta/\alpha\). Since \(g_0<j\), \(u\le(g_0+3c_2+3c_3)/2\). Some algebraic root is then at distance valuation at least \((j-u)/2\), since \(\sum_i v_\ell(x-r_i)\ge j\). Each set of integer \(x\)'s that close to a given algebraic root lies in one ordinary residue class of pitch at least \(\ell^{(j-g_0)/2-O(c_2+c_3)}\).

If \(\ell\mid\alpha\) and \(\ell\ne2\), then \(\beta\) is a unit and reduction is unit-linear with unit derivative, giving one full class. If \(\ell=2\mid\alpha\), \(\beta\) is odd. For \(v_2(\alpha)\ge3\), divide by 4 and use unit-linear \(F/4\), costing at most two digits. For \(v_2(\alpha)=1,2\), divide by \(2^{v_2(\alpha)}\) and pass to monic unit leading coefficient. The new linear coefficient has valuation at most one; the same shifted coefficient calculation gives \(u\le1/2\), and the lost initial digits are bounded. Thus the stated local pitch holds. CRT gives the claim with divisor-many classes and an absolute bounded factor.

## 3. A real triple cone removes large \(G\) at record scale

On the exceptional data (2), \(G\mid X^3\) and \(G\mid D_*:=2S^2+U^2-UX+X^2\), since \(\alpha\) is a unit at every prime of \(G\). We prove an intrinsic relative deletion for \(G\ge M^\gamma\) for any fixed \(\gamma>0\), independently of how the graph chose \(N\). In fact the divisor \(G\) can be formed from any actual triple \((a,b;e)\) using \(N=\alpha D_*+4\beta\), \(L=P(a)+P(b)-P(e)\); identity (2) holds for this native \(N\) by expansion whether a graph has been imposed or not.

First suppose the odd part \(G_{\rm odd}\ge M^{\gamma/2}\). Put \(g_1=\prod_{\ell\mid G_{\rm odd}}\ell^{\lceil v_\ell(G)/3\rceil}\), so \(g_1\mid X,D_*,\beta\). Because \(U=X-2e\) and \(S=2a-U\), we have
\[
 a+b+2e\equiv0,\qquad 2a^2+4ae+3e^2\equiv0\pmod{g_1}.
\]
At \(\ell^r\parallel g_1\) reduce to \(\ell^{\lceil r/2\rceil}\). Where \(-2\) is a nonsquare, the definite binary form is anisotropic modulo \(\ell\), so both \(a,e\), and then \(b\), vanish modulo the reduced pitch. Where \(-2\) is a square, factor the quadratic as \(2(a-\lambda e)(a-\lambda'e)\) with the two distinct \(\ell\)-adic slopes satisfying \(\lambda+\lambda'=-2,\lambda\lambda'=3/2\). One factor has at least the reduced valuation; with the appropriate order, \(a\equiv\lambda e,\ b\equiv\lambda'e\). The slopes are units except at \(\ell=3\), where one slope has valuation exactly one by their unit sum and product. Thus the two maps from the allowable \(e\)-rows to \(a\)- and \(b\)-rows have fibre at most three. CRT produces a modulus \(g\gg M^{\gamma/12}\), with \(g\mid\beta\), and divisor-many such templates per \(g\). In the split components \(\lambda^3+(\lambda')^3=1\), so the signed triple score is \(0\bmod g\) on every tuple of the template, as also in the inert zero components.

If instead \(2^j\parallel G\) has \(2^j\ge M^{\gamma/2}\), set \(r=\lceil j/3\rceil\). We have \(2^r\mid X,D_*\), so \(2S^2+4e^2\equiv0\bmod2^r\). Since \(v_2(S^2+2e^2)=\min(2v_2(S),1+2v_2(e))\), all three \(a,b,e\) are divisible by \(2^{\max(0,\lfloor r/2\rfloor-2)}\). Use this as \(g\gg M^{\gamma/12}\), with the single all-zero residue template. Both modulus cases use actual root congruences. Whenever a template contains actual roots, \(g\mid X=\rho(x_a+x_b+2x_e)+4\sigma\). In the odd case \((g,\rho)=1\); in the even case actual roots divisible by 2 already force \(\rho\) odd. Thus every actual \(w\)-row used below has progression pitch \(g\) in original root coordinates.

**Weighted cone estimate.** In each template any two actual positions determine the modulus \(g\) up to divisors of a nonzero polynomial-height definite form. For \((a,e)\) and \((b,e)\) use \(2a^2+4ae+3e^2\) and its counterpart; for \((a,b)\) use \(2(a-b)^2+(a+b)^2\), eliminating \(e\) via \(X\equiv0\). The forms are nonzero on the positive actual piece, also when two actual positions coincide in an enlargement. For any fixed \(g\) and slope template, each actual row is used at most three times. Thus the sum over all labels and template rows of the product of the actual populations in *any two roles* is \(O(M^\eta n^2)\). This is an actual pair-divisor budget, not a finite-field population model.

For completeness partition by a fixed order of the three sizes and dyadic sizes \(K\ge B\ge J\) of the largest, middle and smallest populations. Ignore empty rows. Let \(V_g\) be the phase of the three actual row sums with signs \(+,+,-\), summed over the indicated templates and rows, and \(V=\sum_g V_g\). We count its nonzero-score part; subtract its constant coefficient, since the original \(L=0\) tuples have already been removed. For light \(J\le n^{3/10}\), raw mass is \(O(M^\eta Jn^2)\). At any fixed nonzero exact triple score \(L_0\), \(g\mid L_0\) supplies divisor-many labels and templates, then one actual root \(e\) in \(n\) ways and a binary sum for \(a,b\). This is divisor-many even at zero binary score, since \(a+b>0\) leaves the fixed definite quadratic norm. Thus the nonzero Fourier coefficients are \(O(M^\eta n)\); interpolation gives \(\|V-\widehat V(0)\|_{8/3}\ll M^\eta J^{5/8} n^{13/8}\). After Hölder against five actual phases, this is a fixed power gain relative to \(T\).

For heavy \(J> n^{3/10}\) let
\[
                Z=\sum |F_K|^2,\qquad W_0=\sum |F_B F_J|^2,
\]
where sums are over the actual row products and labels. Pointwise \(|V|^2\le ZW_0\). The constant coefficient of \(Z\) is \(O(M^\eta n^2/B)\) by the largest/middle pair budget (each exact value of \(P\) has at most three actual preimages). Its nonzero coefficients are dominated by those of \(|F_A|^2\) times divisor loss: a true pair's nonzero score difference supplies \(g\), and each row/template has bounded or divisor multiplicity. Hence \(\|Z\|_4\ll M^\eta(n^2/B+T^{1/4})\).

The constant coefficient of \(W_0\) is \(O(M^\eta n^2)\), by the binary sum bound applied to the middle/small pair and its divisor budget. At nonzero frequency, each summand's modulus \(g\) divides that frequency, so Cauchy in genuine divisor labels controls the squared \(L^2\) norm by the sum of squared norms for fixed \(g\) and fixed template. Put \(b_g=\sum m_B m_J\) on such a template; \(b_g\ll nJ\). By the actual local eighth-height estimate on each row of pitch \(g\), with \(G_0\asymp M^{\gamma/12}\), the relevant sum of squared norms is at most
\[
 \begin{split}
 &M^\eta (T/n^5)G_0^{-\epsilon_0}
             \sum_{g,\mathrm{template}}\Big(\sum (m_Bm_J)^{5/4}\Big)^2\\
 &\hspace{10mm}\ll
 M^\eta T G_0^{-\epsilon_0}B^{1/2}J^{3/2}/n^2 .
 \end{split}
\]
Indeed \((\sum (m_Bm_J)^{5/4})^2\ll (BJ)^{1/2}b_g^2\ll n B^{1/2}J^{3/2}b_g\), and \(\sum b_g\ll M^\eta n^2\). Thus
\(\|W_0\|_2\ll M^\eta(n^2+\sqrt T (B/n)G_0^{-\epsilon_0/2})\), since \(J\le B\). Use \(\|V-\widehat V(0)\|_{8/3}\le2\|V\|_{8/3}\) and Hölder. The squared relative bounds, up to divisor loss, are
\[
 n^{1/4-3\delta/4}/B,\quad nT^{-1/4}G_0^{-\epsilon_0/2},
 \quad n^2T^{-1/2},\quad (B/n)G_0^{-\epsilon_0/2}.
\]
They give a fixed power saving. This proves the intrinsic \(O(T M^{-c})\) deletion of the exceptional large-gcd triples at the original relative scale. The shape proof treats split and inert components and prime powers; it does not replace split cone triples with coincident absolute root residues.

## 4. Match the real width to the modular pitch

On the common positive coordinate piece, \(0<U\le X\). On each dyadic interval \(X\in[Y,2Y]\), equation (2) gives \(|F(X)|\le6|N|Y\), and \(|F''(X)|\ge6|\alpha|Y\) with constant sign. The real sublevel set is a union of at most two intervals of total length \(O(\sqrt{|N|/|\alpha|})\): on each component convexity bounds the squared width by the height range divided by the lower curvature (use the midpoint inequality; negate \(F\) if needed). Combined with the modular pitch \(\gg\sqrt{|N|/G}\), this gives only \(O(M^\eta(1+\sqrt G))\) actual normalized integer \(X\)'s, including all dyadic intervals, independently of cancellation in \(N\). Each fixed \(X\) fixes \(V\) and gives divisor-many true triple completions as in §1.

After the intrinsic deletion choose \(G\le M^\gamma\), with \(\gamma>0\) sufficiently small for the excess margin. The exceptional graph now costs \(O(M^{\eta+\gamma/2})\) per five anchors and supplied graph. Combining the general rational graph cases and the prior constant-sum cut, a list of \(J_0\le n^{\delta-\xi}\) such forecasts is negligible at the original affine-record scale with fixed margin \(\xi>0\); the intrinsic errors are paid once. No smaller locked-scale error or automatic forecast is asserted.

[Exact symbolic and congruence checks](../experiments/five_anchor_rational_polarized_checks.py) verify the exceptional identities, the three pair-divisor forms, and the local root-cover bound at small prime powers.
