# The actual graph-edge factor of a two-port word is not a vertex gauge

A single live native B04/B09 leg from source chord \(c=(x,y)\) to target chord \(d=(a,v)\) uses the true graph edge \(x\leftrightarrow a\). Define
\[
 Q(u,w)=u^2+uw+w^2+\kappa,\qquad
 \mathfrak c(u,w)=\frac{P(u)-P(w)}{(u-w)^2}=\frac{Q(u,w)}{u-w}.
\]
The exact bracket in the original absolute phase is
\[
 (a-x)Q(v,y)-(v-y)Q(a,x)
  =(a-x)(v-y)\bigl(\mathfrak c(v,y)-\mathfrak c(a,x)\bigr).
\]
Likewise with \(j=x-y,\ r=a-v,\ G=P(x)-P(y)\),
\[
 \nu(c,d)=\frac{jr}{G}\frac{a-x}{v-y}\,
 \mathfrak c(a,x)
 \frac{\mathfrak c(a,v)-\mathfrak c(x,y)}
      {\mathfrak c(v,y)-\mathfrak c(a,x)}.
 \tag{1}
\]
This is not a new projector. In a true common-boundary four-edge word with two distinct physical centers \(x,x'\) and two outer graph endpoints \(a,b\), the displayed graph-edge factor contributes (up to overall inversion from the existing orientation)
\[
 \mathcal G(a,b;x,x')=
 \frac{\mathfrak c(a,x)\mathfrak c(b,x')}
      {\mathfrak c(b,x)\mathfrak c(a,x')}.
 \tag{2}
\]
The remaining terms of (1) still depend on the actual corresponding leg. In particular, (2) is not itself the old full \(Q\) phase and does not allow multiplication of two spectral norm estimates.

## Single free endpoint and common translations

Fix the other three raw roots. As a function of the remaining root, (2) is a nonconstant rational map of degree at most three on the native live chart. For instance as a function of \(a\) it is a nonzero scalar times \(\mathfrak c(a,x)/\mathfrak c(a,x')\), which has a true simple pole at \(a=x\) if \(P'(x)\ne0\), \(Q(x,x')\ne0\) and \(x\ne x'\). The other three variables follow by swaps, and the same unary and score-unit masks apply. Consequently a preassigned menu of \(J\) outputs allows at most \(3J\) possible residues of whichever old physical graph endpoint is free. On native root-private banks this is an actual weighted conditional upper: if the other three records are fixed and every original eligible atom is at most \(w_*\), the mass of this menu is at most \(3Jw_*\), times the existing bounded root-to-record multiplicity. No Cartesian assumption is needed for this upper; comparison to the old positive mass needs a separate original lower on the same shelves.

Write \(e_1,e_2\) for the elementary symmetric polynomials in \(a,b,x,x'\). Exactly
\[
 Q(a,x)Q(b,x')-Q(b,x)Q(a,x')
 =-(a-b)(x-x')(e_2-\kappa).
 \tag{3}
\]
In particular the quotient \(Q(a,x)Q(b,x')/[Q(b,x)Q(a,x')]\) is nonconstant under a common translation \(T\) of all four true graph roots: the correction numerator in (3) becomes \((a-b)(x-x')\) times \(-(6T^2+3e_1T+e_2-\kappa)\), while the denominator has leading coefficient \(9\) in degree four. The raw gap part of (2) is invariant under common translation. Therefore any prescribed \(\mathcal G\) permits at most four translations on a specified true common-translation family, and the raw-gap limiting value permits at most two. Do not assume the original CP20 support supplies such a family.

For exact real ordered ranges one also has a strict test: when the source and target ranges are disjoint and all graph roots are positive and sufficiently large relative to fixed \(\kappa\), then
\[
 \partial_a\partial_x\log|\mathfrak c(a,x)|
 =\frac{\kappa-a^2-4ax-x^2}{Q(a,x)^2}-\frac{1}{(a-x)^2}<0.
\]
Integration over the four corners shows \(|\mathcal G|\ne1\) for distinct sources and distinct targets in those ranges.

## The unit graph curl on an equal true graph-pair score

Suppose the **two graph shores themselves** have equal cubic pair score
\[
 C=P(a)+P(b)=P(x)+P(x').
 \tag{4}
\]
For the modular statement only actual equality modulo the measuring prime is needed. This is not implied merely by the original four-root records sharing their exact level: their omitted companion roots are not present in (4).

Put \(A=a+b,\ X=x+x',\ B=ab,\ Y=xx'\), and assume \(AX\ne0\) in the field used. On the live chart the numerator of \(\mathcal G-1\) after clearing its displayed four factors is \(-(a-b)(x-x')F\), with
\[
 \begin{split}
 F={}&-A^2Y+A^2\kappa+ABX+AXY+AX\kappa+2B^2-BX^2\\
     &+5BY-3B\kappa+X^2\kappa+2Y^2-3Y\kappa+\kappa^2.
 \end{split}
\]
Now \(B=(A^2+\kappa-C/A)/3,\ Y=(X^2+\kappa-C/X)/3\). Substituting and completing the square gives the exact factorization
\[
 F=\frac{(A+2X)(2A+X)}{36}
   \left[\left(\frac{2C}{AX}-A-X\right)^2+
         3(A-X)^2+12\kappa\right].
 \tag{5}
\]

- At an inert prime with pure cubes, the bracket vanishes only when \(A=X,\ C=A^3\), since \(-3\) is not a square. This would give \(B=Y=0\bmod q\), excluded on a live unit graph-root chart. Thus the unit physical graph factor on (4) requires one of the two literal native linear ordinary-sum slopes \(A=-2X,\ X=-2A\). For fixed three raw graph roots each slope predicts one residue of the fourth.
- For nonpure cubics modulo \(q\) the additional component is exactly the conic \(\bigl(2C/(AX)-A-X\bigr)^2+3(A-X)^2=-12\kappa\); no sparse incidence of arbitrary input on this conic is asserted.
- For positive exact integer roots, the two linear factors are positive. If \(\kappa\ge0\), no exact unit graph curl occurs under (4): the putative pure equality would give \(B=Y=0\). If \(\kappa<0\), the exact unit curl requires \(|A-X|\le 2\sqrt{-\kappa}\), a fixed finite menu of ordinary graph defects.

For a genuine exact upper score \(C\) and lower graph score \(C-H\) (fixed notation here rather than a phase label), the right side of (5) changes by the exact correction
\[
 \frac{H(2A^3X+3A^2X^2-4AC+4AX^3-5CX)+2AH^2}{9AX^2}.
 \tag{6}
\]
If all four positive graph roots occupy a fixed comparable macro range \([R,CR]\), (6) is \(O_{P,C}(R|H|+H^2/R^2)\). The physically possible \(|H|\ll_{P,C}R^3\) makes the second term \(O_{P,C}(R|H|)\). Thus exact graph curl \(1\) forces both
\[
 |A-X|,\quad \left|\frac{2C}{AX}-A-X\right|
 \ll_{P,C} 1+\sqrt{|H|/R}.
\]
This near-score corollary is an exact real statement, not an implication for mere congruence of the curl. Equations (1)–(6) describe the graph-edge factor on the old genuine roots, while preserving the distinction between a supplied graph-score restriction and the old untagged CP20 operator.

[Symbolic checks and actual nontrivial equal-score regression](https://github.com/Su-long-ai/math/blob/cb8b7a6f21e3bed57a6abcf2a51de56ccbaecfd5/experiments/check_native_graph_curl_equal_score.py).
