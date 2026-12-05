# Two absolute labels of one native orientation, without reversing either transition

The two labels here refer to two different true reference transitions, but to **one and the same orientation** of the B09 checkerboard. They are not the forward and reversed observations of a single source. Unlike the characteristic-zero [degree-21 single-row theorem](support-b09-exact-curve-trace-packets.md), this proof uses no rational Mordell–Weil trace and works at the actual prime \(p\mid T\).

Keep the notation and live score domain of [the three-reference relative receiver](support-b09-relative-three-reference.md). Work over a field of characteristic \(0\) or \(>3\). Take two genuine reference rows \(E_i=(a_i,b_i)\), \(i=0,1\), where \(a_i=(u_i,v_i), b_i=(U_i,V_i)\). Require the four head scores \(f(u_0),f(u_1),f(U_0),f(U_1)\) pairwise distinct, and their live source gaps and scores. For any fixed \(\lambda_0,\lambda_1\ne0\), take the **literal** equations
\[
             d(e)=d(c)+T,\qquad H(E_0,F)=\lambda_0,\quad H(E_1,F)=\lambda_1 .
             \tag{1}
\]
The field value \(T\) may be zero; the actual integer readout will always keep its true nonzero exact level. The live projection of (1) to \(c=(x,y)\) is non-dominant with uniform bounded degree.

## 1. Necessary limits of one absolute label

Suppose there is a live \((x,y)\)-dominant component. Work over the algebraic closure of the \(x\)-field and at a valuation above \(y=\infty\). The score equation and the fixed-score relative nonconstancy from the [three-reference receiver](support-b09-relative-three-reference.md) give a finite cover of \(y\); no analytic Puiseux theorem is needed in the original characteristic. Put
\[
 \begin{split}
 I&=d(e)\sim-y^3,\quad k=X-Y,\quad j_i=U_i-V_i,\quad Q_i=Q(U_i,V_i),\\
 C&=\lambda_0(u_0-v_0)Q(x,u_0)/\phi(a_0;b_0),\qquad J=j_0 C .
 \end{split}
\]
The first absolute equation makes \(\phi(c;e)/\phi(b_0;e)\) tend to \(C\), a nonconstant nonzero quadratic in \(x\). The relative equation makes \(\phi(b_1;e)/\phi(b_0;e)\) have residue
\[
                       g(x)=c_* Q(x,u_0)/Q(x,u_1), \quad c_*\ne0.
                       \tag{2}
\]
In particular \(g\) is nonconstant, both numerator and denominator have degree two and are coprime, and its first normalized correction at \(x=\infty\) is \((u_0-u_1)/x\ne0\).

We need only necessary leading intercepts, not a lower bound on geometric branch count or immersion.

* If \(X,Y\) grow faster than \(y\) and \(Y/X\to\rho\ne1\), the candidate determinant starts with \(-kQ(x,y)\), of order \(r+2\) for \(r=\operatorname{ord}_\infty X>1\), while the reference order is at most \(\max(3-r,r)\). The score and switch ratios have nonzero finite leading terms. This gives a pole for the absolute ratio, impossible. If instead \(Y/X\to1\), then \(k\) has order \(3-2r<1\). The candidate determinant and switch start with \(-3yX^2\) and \(2yX^2\), respectively. The reference ones start with \(3j_0X^2\) and \(-(k+2j_0)X^2\) when the latter coefficient is live. If it vanishes to higher order the absolute ratio tends to zero. Thus \(k\) must have the finite limit \(2j_0(C-1)\) (neither zero nor \(-2j_0\) over the generic \(x\)-field).
* If both \(X/y,Y/y\) are nonzero at growth order 1, the relative ratio is already constant \(j_1/j_0\) as in the previous receiver. Otherwise the leading point is a head flex \(X=o(y),Y\sim\rho y\), or a tail flex \(Y=o(y),X\sim-\rho y\), \(\rho^3=1\).
* The small coordinate at such a flex must be bounded. Here is a valuation check that includes characteristic \(p\mid T\). At a primitive head with \(X\) unbounded of order \(0<s<1\), use
  \(Q(Y,y)=[f(X)-f(x)-T]/(Y-y)\) in the candidate switch; its leading term is \(-(Y-y)X^2\) of order \(1+2s\) (the other term has order \(4s-1\)). The candidate determinant has order 3, the candidate head-score factor order \(3s\), and the reference phase order \(2s\), so the absolute ratio poles of order \(2-s>0\). At the real head, the candidate determinant starts with \(-2Xy^2\), the switch with \(3Xy^2\), and the score factor with \(X^3\); the ratio has pole order \(s\). At a primitive tail with \(Y\) unbounded of order \(s\), the candidate determinant/switch each have order 3 with nonzero leading coefficient and the reference phase has order \(3-s\). At the real tail the determinant/switch instead have order \(2+s\) with nonzero leading coefficient proportional to \(Y\), so the candidate still has order 3 and the ratio has pole order \(s\). These checks use only \(I=f(x)-f(y)+T\); they do not assume \(T\ne0\) in the residue field.

It remains to list bounded intercepts:
1. At a tail flex put \(Y\to-\beta\). The ordinary absolute leading ratio is \(-(\beta+V_0)/j_0\). In the primitive case this holds for every finite intercept away from the reference-tail collision \(-\beta=V_0\) (there the ratio tends to zero). At the real flex the candidate switch and determinant have the additional common leading factor \(\beta-x\), so the other allowed limit is \(\beta=x\). Thus all options are \(Y\to V_0+J\) or the real \(Y\to-x\).
2. At a primitive head put \(X\to\beta\). If \(\beta\ne U_0\) and \(f(\beta)\ne f(x)\), the candidate phase has pole order two by the order-three determinant and order-one switch, while the reference phase is bounded. Thus the choices are \(\beta=U_0\) or \(f(\beta)=f(x)\). When \(\beta=U_0\), the candidate order-two pole really occurs over the generic \(x\)-field, so matching the absolute label requires a reference pole of the same order. It is not assumed whether this tuned branch exists.
3. At the real head \(Y\sim y\), if \(\beta\ne x\) the candidate phase tends to \(-2(f(\beta)-f(x))/3\); if \(\beta\ne U_0\) the reference phase tends to \(j_0Q(\beta,U_0)\). The options are \(\beta=x,U_0\), or
\[
                   f(\beta)-f(x)+(3/2)J Q(\beta,U_0)=0.              \tag{3}
\]
For (3) the roots have \(x\)-pole orders 2 or \(1/2\) as \(x\to\infty\): the leading coefficient is monic, the \(Z^2\) coefficient has order two, the constant term has order three; the Newton polygon has just these two slopes. This is a formal nonidentity argument in the \(x\)-field, not a height restriction on actual head choices.

For the leading coefficients of these assertions one can multiply out the two switches, or use the previously displayed literal expansions in [degree-five trace §1](support-b09-degree-five-conic.md). No asserted existence, trace, or small-degree exclusion from that note is needed. In particular a cancellation specific to \(T=0\) might eliminate an intercept from the list; it cannot introduce another limit with a non-live denominator masquerading as a finite phase.

## 2. The relative label excludes every allowed limit

For the parallel finite \(k\) limit, the relative residue is proportional to
\[
                 (k+2j_0)/(k+2j_1)\ \propto\
                 Q(x,u_0)/(aQ(x,u_0)+b)
\]
with \(a\ne0\); a vanishing leading coefficient for the second switch here is a nonidentity in \(x\). The regular-tail limit \(Y\to V_0+J\) gives the same form, with denominator \(Y-V_1\). Equality with (2) forces \(Q(x,u_1)\) to be a scalar multiple of \(aQ(x,u_0)+b\), impossible by the \(x^2,x\) coefficients. At the real singular tail \(Y\to-x\) the relative value is fractional linear in \(x\), impossible by degree two in (2).

At a head limit \(\beta=x\) the relative value is proportional to \(Q(x,U_1)/Q(x,U_0)\). The lower and upper denominator quadratics have no common root by the four head-score distinctness assumptions, so the pole sets differ. At a primitive \(\beta=U_0\) the second reference phase is bounded (since \(U_1\ne U_0\)), while the first has order two, giving forbidden zero. At the real \(\beta=U_0\) the first phase must tend to \(-2(f(U_0)-f(x))/(3C)\) by the live candidate leading term, and the second tends to the nonzero constant \(j_1Q(U_0,U_1)\). The relative limit is thus proportional to \(Q(x,u_0)/(f(U_0)-f(x))\), whose required equality to (2) after cancelling \(Q(x,u_0)\) compares a cubic to a quadratic. A root \(\beta\) of (3) is not identically \(U_1\) or \(U_0\), as follows by substitution and comparing degree three versus at most two in \(x\). Its relative ratio starts with \(1+(U_1-U_0)/\beta+\cdots\) up to a fixed scale. The correction has pole order \(-2\) or \(-1/2\) at \(x=\infty\), unlike the nonzero correction of order \(-1\) in (2).

The last primitive head limit has \(Q(x,\beta)=0\), hence
\[
             \beta=\zeta x-\frac{\kappa}{2\zeta+1}\frac1x+O(x^{-3}),
                    \qquad \zeta^3=1,\ \zeta\ne1 .
\]
The possible relative ratio is proportional to \(Q(\beta,U_1)/Q(\beta,U_0)\). Comparing the coefficients at \(x^{-1},x^{-2}\) with (2) forces \(U_1=\zeta u_0,\ U_0=\zeta u_1\). If \(\kappa=0\) in the field, these are forbidden equalities of cross-head scores. Otherwise use
\[
 Q(z,a)/Q(z,b)
   =1+\frac{a-b}{z}+\frac{a(a-b)}{z^2}
     -\frac{(a-b)\,[b(a+b)+\kappa]}{z^3}+O(z^{-4}).
\]
Comparing the two \(x^{-3}\) coefficients after the signed scaling gives
\[
                 \frac1{\zeta^2}-\frac1{\zeta(2\zeta+1)}=1,
\]
which by \(\zeta^2+\zeta=-1\) forces \(2=0\). Since characteristic is zero or \(>3\), this is impossible. All branches above \(y=\infty\) have now been excluded, closing non-dominance.

## 3. Readout and weighted one-edge use

Uniform degree and the true integer score-divisor readout are exactly as in the three-reference receiver. At a native \(p>3\) on a true integer \(T\)-roster with raw and score buckets at most \(B_p\), the actual common target count is \(\ll M^{o(1)}n B_p\), on the genuine level and with no auxiliary marks. At characteristic zero this also recovers \(M^{o(1)}n\) for the fully private absolute-label branch.

Let \(\mu,\nu\) be the original vertex measures of maximum atom \(L/B\) on a true \((p,T)\)-roster. An arbitrary source-dependent palette of \(\le J\) **absolute** native labels (independent of the target) captures weighted edge fraction at most \(L J\sqrt{nB_p/B}\). To see this, sample two sources independently. A bad pair failing the stated score distinctness costs \(\ll LnB_p/B\) by the true one-root exposure; pretrim self-aliases inside either source, or simply use the live, internally score-private roster. Otherwise their common target count is \(\ll L J^2 nB_p\); Jensen gives the asserted fraction. For any genuine \(F_0\), use the source-dependent preset \(\lambda_E=H(E,F_0)\) and average \(F_0\). Orthogonality now gives a native **second** row-moment (not just the previous fourth rectangle moment):
\[
 \mathbb E_{\chi\in\widehat{\mathbb F_p^\times}}
     \sum_E\mu_E\left|\sum_F\nu_F\,m(E,F)\chi(H(E,F))\right|^2
     \ll L\sqrt{nB_p/B},
\]
for static unit-bounded decorations and the same live mask. It is still an average of characters, not a same-strength lower or a bound for a predetermined old character. No positive scalar mass has been presumed to lie on short absolute-label palettes.

[Regression](../experiments/support-b09-native-two-absolute-labels.js) checks the decisive three coefficients over both split and nonsplit primes and the polynomial switch identities in the actual residue variables. It is not used as a dimension test.
