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

## 4. A transverse ratio forecast or two adjacent zero norms

If two zero norm relations among the four chord positions share a chord, all such codes number \(M^{o(1)}n^3\) with no forecast. The three involved chords have the same actual invariant \(x s^2\). For a nonzero invariant, fix the common chord in \(n^2\) ways and recover both others at divisor cost as in §1. For zero invariant all three are reflection pairs, each determined by one physical root, giving at most \(n^3\). The fourth mark is fixed by the rectangular alternating identity. In a single score half-space the reflected-pair sector is absent, giving \(M^{o(1)}n^2\).

Suppose at least one longitudinal half-arc has zero norm and a short menu forecasts the **transverse ratio** \(x'/x\) of the two first raw gaps from the true \(g\) and its actual two raw anchors. In the nonzero transverse norm case fix \(g\) and the promised ratio; \(h\mid4g\) and (4) give divisor-many first chord pairs. The longitudinal zero norm recovers the adjacent third chord at divisor cost unless its first midpoint-sum vanishes, in which case the two reflection chords leave one additional root of \(A\) to choose. The fourth mark is fixed. In the zero transverse norm case the argument of the preceding paragraph applies. These codes therefore number \(M^{o(1)}n^3\), or \(M^{o(1)}n^2\) on one score half-space. On that half-space the same proof allows a true transverse ratio menu of size \(n\) (e.g. projective raw gap ratio height at most \(\sqrt n\)) and still reaches \(n^{3+o(1)}\). Neither longitudinal ratio has to be forecast here.

## 5. Literal normalized cofactor forecasts: no zero norm tail

For a true oriented chord let \(C_i=d_i/r_i^2=a_i/b_i\in\mathbf Q^\times\) in lowest terms, with \(b_i>0\), and \(Q_i=d_i/r_i\in\mathbf Z\) its integral quadratic cofactor. Then \(b_i\mid r_i\), so
\[
 d_i=a_i b_i z_i^2,\qquad z_i=r_i/b_i\in\mathbf Z\setminus\{0\}.
 \tag{5}
\]
At fixed actual nonzero \(\sigma=d_0-d_1\), a prescribed \(C_1/C_0=a/b\) gives \(M^{o(1)}\) completions. Write \(r_0=h x,r_1=h y\) with coprime \(x,y\), and \(B=hC_0\). The integers \(Q_0=Bx,\ Q_1=(a/b)By\) imply \(K=aB\in\mathbf Z\). Now
\[
 ab\sigma=Kh(bx^2-ay^2)
\]
is a product of nonzero integer factors: choose those factors at divisor cost, solve the nonzero binary norm in \(x,y\), and recover both true scores and real chord lifts. This ratio is not the raw gap ratio of §§1–4.

The same subpower count holds for an actual multiplicative relation \(C_0^j C_1^k=D\), where \(j,k\) are nonzero integers and \(D\in\mathbf Q^\times\) has polynomial height. Any prime of \(a_0b_0\) outside the support of \(D\) divides \(a_1b_1\) as well by the valuation identity, hence divides \(\sigma\) by (5). The entire prime support of \(a_0b_0\) therefore belongs to the fixed polynomial-height nonzero integer \(|\sigma\,{\rm num}(D)\,{\rm den}(D)|\). There are \(O(\log M/\log\log M)\) available primes (the product of \(m\) distinct primes is at least \(m!\)); the exponent sum in a polynomial-height integer is \(O(\log M)\). Stars and bars gives \(M^{o(1)}\) possible \(|a_0b_0|\) and the signs/factorizations cost only subpower more. Each \(C_0\) fixes \(C_1\) up to at most two real roots. Now (5) gives a nonzero binary quadratic norm at the exact \(\sigma\); again there is no zero norm exception.

This argument extends to a bounded-degree polynomial-height Laurent relation \(F(C_0,C_1)=0\) whose lowest and highest coefficients as a Laurent polynomial in \(C_0\) are each a **single nonzero Laurent monomial** in \(C_1\). Assume also that the specialization \(F(C_0,Z)\) is never identically zero for the admissible rational \(C_0\)'s (exclude genuinely vertical components). Indeed, outside primes of the two extreme coefficients' numerators and denominators, if \(C_0\) has positive valuation while \(C_1\) is a unit then the term at the lowest \(C_0\) exponent has unique lowest valuation, impossible. For negative valuation use the highest exponent. This is precisely the same support transfer; the nonidentically-zero specialization then gives boundedly many \(C_1\)'s. A nonmonomial extremal face or vertical component cannot be inserted without a further argument.

A genuinely short menu of any of these exact forecasts, even if read from the entire opposite real \(\sigma\)-arc, costs \(M^{o(1)}\sum_{\sigma\in V}R_\sigma\ll M^{o(1)}n^4\) for the original code (no new \(t\)-sum). If both sides have such short menus fixed for the true \(\sigma\) before the other side is read, their joint code count is \(M^{o(1)}n^2\). The same applies to short menus of the exact relative signed score squareclass \(\operatorname{sf}(d_0d_1)\), by the distinct [fixed-prefix squareclass argument](support-c4-fixed-transition-principal-squareclass.md). To meet \(n^3\), one may use a short cofactor/squareclass menu at the true \(\sigma\) for the first side, followed by a short exact *ordinary raw subtotal* menu for the other side, allowed to depend on the complete first arc: with score and ordinary subtotal fixed, freeze one true root and recover the other three from their signed raw sum and cube sum at divisor cost. The product \(3(\alpha+\beta)(\alpha+\gamma)(\beta+\gamma)\) is nonzero on the single-sign or fully reflection-private cut. This last side has \(nM^{o(1)}\) choices. None of these menu hypotheses are supplied by the old modular principal equations.

A final distinct forecast uses \(Q_1/Q_0=a/b\) for the **integral** quadratic cofactors. Write \(Q_0=bK,Q_1=aK\); the exact score difference implies \(K\mid\sigma\). With \(Q_i\) fixed the actual chord roots solve fixed binary positive norms \(u_i^2+u_iv_i+v_i^2=Q_i-\kappa\), hence each arc is subpower at the true \(\sigma\). This forecast also has no zero norm tail.
