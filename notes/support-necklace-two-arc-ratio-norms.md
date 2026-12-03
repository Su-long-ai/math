# Original private C4: exact half-arc gap ratios and the double-zero arithmetic

**A target-scale conditional C4 upper on the true code.** If the native raw gap ratios of two opposite genuine two-edge arcs are given by bounded-degree rational functions of their common true score secant, all these original rectangle codes are within \(M^{o(1)}n^3\) at critical height \(M\le n^{2+o(1)}\). In the double-zero norm sector the forecasts can even be chosen adaptively from the transverse true secant and both of its actual anchor roots. One forecast rather than two gives the weaker \(M^{o(1)}n^4\) upper, also with a short function menu read from the entire opposite real arc. The scale \(\sigma\) in these statements is a represented actual anchor secant, not the ancestor scalar \(t\). No result here implies that a general private C4 supplies a forecast.

## 1. Exact true half-arcs and the zero norm dictionary

Use the full integer cubic \(P(z)=z^3+\kappa z\) in the integral depressed coordinate. With whole-code orientations fixed as in [the original witness arc note](support-induced-necklace-witness-half-moment-transfer.md), write
\[
 (d_0,d_1,d_2,d_3)
  =(d(X_0,Y_0),d(X_1,Y_0),d(X_1,Y_1),d(X_0,Y_1)).
\]
Then \(\sigma=d_0-d_1=d_3-d_2=P(X_1)-P(X_0)\ne0\), and \(g=d_3-d_0=P(Y_1)-P(Y_0)\ne0\). Here \(X_i,Y_j\) now mean the real roots, not their scores. Both actual secants belong to the full \(V\). A complementary witness \((u,v)\) gives actual gap \(x=u-v\ne0\) and midpoint-sum \(s=u+v\), with \(4d=x(x^2+3s^2+4\kappa)\).

Consider the first two-edge arc ordered as \((d_0,d_1)\); the other is ordered \((d_3,d_2)\). If its raw gaps have ratio \(x_1/x_0=a/b\), where \(b>0,\ \gcd(a,b)=1\), write \(x_0=bh,\ x_1=ah,\ h\ne0\). The exact relation is
\[
 h\mid 4\sigma,\qquad
 3b\,s_0^2-3a\,s_1^2
  = K,\quad K=4\sigma/h-(b^3-a^3)h^2-4\kappa(b-a).
 \tag{1}
\]
For fixed actual \(\sigma\) and one specific ratio, the part with \(K\ne0\) gives \(M^{o(1)}\) arc choices. Choose \(h\) by nonzero divisors, and solve the nonzero binary quadratic norm in the true \(s_i\). Uniformity for polynomial-height signed coefficients follows by completing the norm and using the elementary quadratic ideal/unit proof in [the exact adjacent defect note](support-necklace-exact-adjacent-defect-forecast.md). All actual ratios here are polynomial height because the individual gaps are nonzero and \(O(M)\).

There are only \(M^{o(1)}n^2\) true **zero norm** half-arcs across all ratios and all nonzero \(\sigma\). This is an absolute count before imposing any other arc or ratio forecast. Indeed \(K=0\) says \(b s_0^2=a s_1^2\), or \(x_0s_0^2=x_1s_1^2\). With \(s_0\ne0\), choose the actual first pair \((u_0,v_0)\) in at most \(n^2\) ways. Then \(b\mid x_0\) and \(a\mid b s_0^2\) give divisor-many ratios. Its second gap and its second midpoint-sum up to sign are determined. If \(s_0=0\), then \(s_1=0\), and both chord pairs are true physical reflections determined by one raw root each, hence at most \(n^2\) altogether. These counts do not assume pure cubes or a single signed half-space.

For one nonzero-norm arc whose ratio is in a short menu determined by the entire opposite genuine arc and its real \(\sigma\), simply count that opposite arc and apply (1). If the constrained arc has zero norm, count its global \(M^{o(1)}n^2\) members and use \(R_\sigma\ll M^{o(1)}n^2\) for the unconstrained arc. Thus one such adaptive short ratio menu gives \(M^{o(1)}n^4\) codes, which reaches \(nU^2\) at \(U\ge n^{3/2}\). The full four-mark stream recovers the code as before; no further \(t\)-sum is involved.

## 2. A rational function sanity check: no affine section over the linear score field

For every fixed \(\kappa\in\mathbf Q\), the smooth generic plane cubic
\[
 C/\mathbf Q(T):\
 (x-y)(x^2+xy+y^2+4\kappa Z^2)=4T Z^3
 \tag{2}
\]
has no affine \(\mathbf Q(T)\)-points. This elementary pencil calculation includes the pure case. Let \(F\) denote the left homogeneous form and resolve the pencil \([F:Z^3]\) over \(\overline{\mathbf Q}\). The three simple points on \(Z=0\) are \(P_0=[1:1:0]\), \(P_1=[1:\omega:0]\), \(P_2=[1:\omega^2:0]\). At each \((F,Z)\) is a regular local coordinate system; the base ideal is \((F,Z^3)\). Three successive point blowups following \(F=0\) resolve the base ideal, since in the successive charts \(F=Z F_1\), \(F_1=Z F_2\), \(F_2=Z F_3\) the pencil becomes \(F_1/Z^2,F_2/Z,F_3\). The first two strict exceptional curves are vertical over infinity and the last exceptional curve \(S_i\) is a true section. The strict transform of \(Z=0\) contains only the first base point at each chain: its tangent direction \(Z=0\) differs from the direction \(F=0\) of the next base point. The rational line \(x=y\) follows all three base points in the \(P_0\) chain (where \(F=0\) defines that line locally), and its strict transform is vertical over \(T=0\).

Use the pullback line class \(H_{\rm lin}\) and the nine total-transform exceptional classes \(E_{i,j}\), \(0\le i\le2,\ 1\le j\le3\), a free basis of the geometric Picard group of the blown-up plane. Restriction to the generic fibre gives \(E_{i,j}\mapsto S_i\) for every \(j\) because the two successive class differences are vertical. The vertical strict transform of \(Z=0\) gives \(H_{\rm lin}\mapsto S_0+S_1+S_2\). The vertical strict transform of \(x=y\) gives \(H_{\rm lin}\mapsto 3S_0\), so \(S_1+S_2\sim2S_0\) there. Galois fixes \(H_{\rm lin}\) and \(E_{0,j}\) and permutes the other two chains; its invariant classes are generated integrally by these fixed basis classes and \(E_{1,j}+E_{2,j}\). The entire invariant lattice restricts to integral multiples of the single degree-one point class \(S_0\).

A \(\mathbf Q(T)\)-point has a \(\mathbf Q\)-defined closure on this pencil surface, so its degree-one generic fibre class must be \(S_0\). A degree-one point class on the smooth genus-one curve determines the point uniquely (a nonconstant function of degree one would make the curve rational). Thus the only rational point is \(S_0\), at infinity in (2). This argument does not assume a rank computation, lack of torsion, or separation of the two nonrational points over an additional field.

## 3. Double-zero arc ratios, including an exact transverse adaptive choice

In the both-zero norm sector write \(x,x'\) for the actual first raw gap of each of the two ordered arcs and \(s,s'\) for their own first midpoint-sums. At the common exact \(\sigma\), suppose the two ratios are \(A(\sigma),B(\sigma)\) respectively, where \(A,B\in\mathbf Q(T)\) have bounded degrees and polynomial heights. Zero norm in each arc gives the two equations
\[
\begin{split}
 (1-A(\sigma)^3)x^3+4\kappa(1-A(\sigma))x &=4\sigma,\\
 (1-B(\sigma)^3)x'^3+4\kappa(1-B(\sigma))x' &=4\sigma .
\end{split}
 \tag{3}
\]
The true first-gap nonzero and rational denominator conditions are understood. Any finite fibre where a leading coefficient vanishes is harmless for actual integer \(\sigma\): the only rational cube root of one is one, and ratio one in a zero norm violates \(\sigma\ne0\). One can directly restrict the algebraic parameters to the open where both leading coefficients and both denominators are units.

Allow \(A,B\) to be chosen after fixing the **real transverse secant \(g\) and both of its actual raw anchor endpoints**. These have only \(L\) lifts per \(g\in V\). There may also be a subpower menu of such pairs of functions attached to these endpoints. They must be fixed before varying the original \(\sigma\) or any of its actual anchor roots, and must not depend arbitrarily on the unfrozen ancestor \(t\). Freeze \(g\) and this menu choice for the following argument.

After clearing denominators, (3) defines a fixed-degree constructible family of dimension at most one (finite nonempty fibres over the live \(\sigma\)-line). Its projection onto \((x,x')\) is contained in a bounded-degree union of plane curves and finitely many points, by bounded-degree elimination; each component in its closure contains a dense actual constructible subimage over the algebraic closure. Conversely for fixed \(x\ne0\) the first equation has at most boundedly many \(\sigma\): if it held identically, \(P_{4\kappa}(xA(T))=P_{4\kappa}(x)-4T\) would equate a rational composition of degree divisible by three (or a constant) to one of degree one. Here \(P_{4\kappa}(z)=z^3+4\kappa z\). The same argument applies to \(x'\ne0\). In particular no active curve is a vertical or horizontal line with a live nonzero raw gap. A component defined only over an extension of \(\mathbf Q\) either is invariant and defined over \(\mathbf Q\), or its rational points lie in its intersection with another bounded-degree conjugate component and are boundedly many. This also applies to geometric line components.

Every actual rational line component has \(x'=c x+b_0\) with \(c\ne0\); in fact \(b_0=0\). On a live component over that line the \(\sigma\) coordinate is nonconstant and the first polynomial in \(x\) from (3) is irreducible over \(\mathbf Q(\sigma)\). Otherwise it has a rational root \(x(\sigma)\), and the rational pair \((x(\sigma),A(\sigma)x(\sigma))\) is a forbidden affine section in (2). Substitute \(x'=c x+b_0\) into the second polynomial of (3). Over \(\mathbf Q(\sigma)\) these two degree-three polynomials share the actual generic root and therefore are proportional. The first has zero quadratic coefficient; the second's \(x^2\) coefficient is \(3(1-B^3)c^2b_0\). Thus \(b_0=0\).

The old transverse secant provides the **third**, independent real equation
\[
 3x's'^2-3xs^2=4g-(x'^3-x^3)-4\kappa(x'-x).
 \tag{4}
\]
When its right side is nonzero, each \((x,x')\) leaves only divisor-many true \((s,s')\) by the same nonzero quadratic norm argument as in (1). On an absolutely irreducible component of degree at least two, the [uniform Bombieri–Pila affine bound, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) gives \(M^{1/2+o(1)}\) candidates \((x,x')\) at height \(O(M)\). For a rational line through zero, write \(x=a_0h,\ x'=b_1h\) with a coprime pair of nonzero integer directions (factor rational slope and allow signed \(h\)). Equation (4) then gives the true \(h\mid4g\). This costs only divisor-many points per such line at that fixed nonzero \(g\). Once gaps and both first midpoint-sums are known, there are boundedly many \(\sigma\) by (3), boundedly many other midpoint-sum signs from the two arc zero norms, and divisor-many original transverse raw pair lifts if those were not already frozen. Summing over the at most \(n^2\) real \(g\)'s gives \(M^{o(1)}n^2 M^{1/2}\) codes in this nonzero transverse norm part.

When the right side of (4) is zero, the whole sector has only \(M^{o(1)}n^2\) codes. Count the first two genuine chord records from opposite arcs directly by the zero norm invariant \(x s^2=x' s'^2\), exactly as in §1; there are \(M^{o(1)}n^2\) such pairs across all raw ratios and all \(g\). The pair supplies its actual \(g\), so the actual transverse raw lifts and both forecast functions can now be fixed with their prior subpower cost. Then the first equation of (3) determines boundedly many actual \(\sigma\); it is nonidentical for that fixed \(x\) as proved above. The remaining two chord pairs are determined at bounded cost from the original zero norm arcs. This handles the special case of a fully zero transverse norm without summing a new raw parameter.

Thus the double-zero sector has
\[
 \mathcal I_{2,\mathrm{double\ zero}}(U)
 \ll M^{o(1)}n^2(1+M^{1/2})
\]
even with the specified transverse-adaptive forecasts. At \(M\le n^{2+o(1)}\) this is \(n^{3+o(1)}\), within every hard dyad's \(nU^2\) budget. If the two rational-function menus are fixed globally for the dyad (not chosen from \(g\)), their remaining sectors are also within budget: for both nonzero arc norms sum over at most \(n^2\) exact \(\sigma\)'s with subpower completions per half; for exactly one zero arc norm use its global \(n^{2+o(1)}\) count from §1 and the subpower opposite half count at its true \(\sigma\). With transverse-adaptive functions **and** some nonzero longitudinal norm, the same reasoning only gives \(M^{o(1)}n^4\) (fix \(g,\sigma\) in the both-nonzero case; fix the real zero arc and \(g\) in the mixed case). The \(n^3\) claim is not made for those two adaptive sectors.

[Exact regression](../experiments/check_support_necklace_two_arc_ratio_norms.py) (commit bb8f6cb4b88881f7997e75bc5186a9023f8d42a4): a pure-cube rectangle on twelve distinct actual positive roots has both \(\sigma\)-arc norms zero at ratio \(4/9\), the transverse norm genuinely nonzero, and all full witness pools private; the real collinearity coefficient used above is also tested symbolically.
