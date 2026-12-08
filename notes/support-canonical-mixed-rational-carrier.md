# A common rational carrier of the *single canonical* gap factor is paid

**The unrestricted eighth moment remains open.** The exact carrier in the [mixed canonical guard](https://github.com/Su-long-ai/math/blob/d64f8be76951b89d91a71e2d058c4906b16cb8d0/notes/support-bihead-mixed-gap-guard-curves.md) can now be discharged whenever its normalization has geometric genus zero, at **every fixed degree**. Neither an extra literal factor at the same prime nor reducibility over either cubic-mate field is required. This is an exact carrier receiver, not an a priori density bound for every fresh mark of the single factor, and not evidence that the needed carriers are all rational.

## Actual rows and assertion

Keep fixed distinct true upper heads \(a,b\), exact common level \(C\ne0\), all nonzero actual chord scores, and the original notation
\[
 (G,\rho)_E=(f(a)-f(a-j),r/j),\qquad
 (G,\rho)_F=(f(b)-f(b-k),k/s),\qquad
 j\mid G,\ r\mid G-C,\ k\mid G,\ s\mid G-C.
\]
Thus it is the **reciprocal**, not the direct angular equality, that is recorded by the literal \(jk-rs\). A fresh live mark is coprime to all four gaps and divides the true nonzero \(G_F-G_E\) and \(jk-rs\). The old assigned prime and all physical weights are unchanged. In a monotone sector \(f(a)\ne f(b)\); more generally assume this true nonzero score difference explicitly. Constants, all roots and scores are \(n^{O(1)}\); fixed degree and this fixed height exponent are permitted in \(L=n^{o(1)}\).

Let the two actual stripes meet one common irreducible algebraic plane curve \(\mathcal C\) over \(\mathbf Q\), of fixed degree and polynomial coefficient height. If its geometric genus is zero, at least **one entire fixed-head shore has at most \(L\) true rows** on \(\mathcal C\). In fact both shores are thin if \(G\) has at least two geometric poles on the smooth normalization. A vertical component is already a fixed score, and a constant ordinary \(\rho\) is paid on both shores by \(\gcd(j,r),\gcd(k,s)\mid C\). A geometrically reducible rational irreducible equation contains only boundedly many rational plane points (geometric components are conjugate and all rational points are in their intersections). Singular plane points, zero/undefined ratios, and fixed chart-boundary points may also be removed first; boundedly many fixed exact \(G\)'s each have \(L\) physical rows. Thus it suffices to treat a smooth rational place on a geometrically integral nonvertical/nonhorizontal carrier.

## Polynomial height of a rational normalization

A smooth genuine rational point lifts to a rational place. A genus-zero smooth curve with this place is \(\mathbf P^1_{\mathbf Q}\) by Riemann--Roch (see also the rational-place algorithm in [van Hoeij, *Rational Parametrizations of Algebraic Curves using a Canonical Divisor*](https://doi.org/10.1006/jsco.1996.0084)). If there are fewer than three smooth true plane points the claim is already trivial. Otherwise select three distinct genuine points and normalize their parameters to \(0,1,\infty\). The coordinate maps \(G(z),\rho(z)\) then have bounded degrees and polynomial height, uniformly even when the carrier and the three points vary.

Here is an elimination justification of the height statement, avoiding any uniformity assumption about a chosen parametrization. Prescribe the two **exact** map degrees of \(G,\rho\) on the normalization, and write each as a pair of binary homogeneous forms of its respective degree, normalized by one nonzero coefficient. Require both pairwise resultants nonzero, via reciprocals as additional variables. Require the curve equation to hold identically after substitution and clearing origins of denominators; require the prescribed three evaluations. All equations have bounded degree, a bounded number of variables, and polynomial-height coefficients. Any solution gives a nonconstant map dominating \(\mathcal C\); since the two map degrees were those on the normalization, the degree of its induced map to the normalization is one. The three distinct smooth places make that isomorphism unique. Consequently the solution in each occupied affine coefficient chart is isolated, indeed unique. For clarity, a degree-compatible Buchberger computation on such a fixed-size bounded-degree system has a bounded worst-case sequence of additions: after \(i\) additions degrees are bounded in terms of \(i\) and initial degree, and the leading monomial of each new reduced remainder is divisible by none previously installed. Dickson's lemma and finite branching give a uniform bound on the length of this controlled sequence. Each polynomial reduction uses boundedly many arithmetic operations at bounded degrees. Over \(\mathbf Q\) this gives polynomial-height coefficients in the Gröbner basis; multiplication by an affine variable in its zero-dimensional quotient has the same polynomial-height bound. The resulting characteristic polynomial or rational root theorem bounds the coordinates. This supplies the fixed-degree polynomial-height assertion without prescribing their actual numerical values or claiming an efficient growing-degree algorithm.

All parameter values of true points also have polynomial height: at a true integer \(G\), solve the bounded-degree polynomial obtained from \(G(z)=G\) and apply the rational-root height bound. An exceptional parameter \(\infty\) is a single point. If there is one geometric pole of \(G\), it is rational by Galois invariance; its rational coordinate has polynomial height by the same argument on the denominator. A bounded-height Möbius change sending this pole to \(\infty\) therefore makes \(G(z)\) an ordinary polynomial of bounded degree and polynomial height.

## Two or more poles: an integer norm terminal

Write \(z=u/v\) primitive and \(G(z)=F(u,v)/B(u,v)\) with coprime binary forms of the same fixed degree and polynomial height. For \(G\in\mathbf Z\), \(B(u,v)\mid F(u,v)\); the standard two homogeneous Sylvester identities and \(\gcd(u,v)=1\) imply
\[
                    B(u,v)\mid \operatorname{Res}(F,B)\ne0.
\]
The sign of the divisor is harmless. A single pole-free parameter at projective infinity can be removed. If \(B\) has at least two distinct geometric roots, factor it into linear forms over its bounded-degree splitting field, using algebraic integer coefficients of polynomial height after clearing a fixed scalar (for example move all roots off infinity by a bounded integer projective transform first and use leading-coefficient times each root). At a true primitive \((u,v)\) each evaluated factor is a nonzero algebraic integer and its principal ideal divides the ideal of a fixed polynomial-height nonzero integer, after the fixed scalar is cleared. There are \(L\) such ideals uniformly over bounded-degree fields: over each rational prime there are boundedly many places and all available exponents are bounded by the valuation of that integer times the field degree. Among generators of a fixed ideal with polynomial height there are only \(L\) unit translates. Indeed their quotient has logarithmic height \(O(\log n)\), and the logarithmic unit vectors in bounded degree are uniformly separated away from torsion by Northcott and height comparison with their Euclidean norms. Packing in a fixed-dimensional hyperplane gives \(O((1+\log n)^{O(1)})\) possibilities, with bounded torsion. Two nonproportional evaluated linear forms recover \(u,v\). This yields only \(L\) actual parameters, including when all geometric denominator roots form one Galois orbit. A finite parameter set reads \(G\) and then the true row to divisor order. No assertion of finite uniform *constant* count is made for the Pell-type case.

## One pole: the two true cubic polynomials cannot both identify

Write \(G(z)=P(z)/d_0\) polynomial and \(\rho(z)=A(z)/B(z)\) in coprime integer polynomials. The ratio is nonconstant (constant ratios were disposed of above); all three polynomials and \(d_0\) are of polynomial height. For \(z=u/v\) primitive, \(G(z)\in\mathbf Z\) forces \(v\) to divide the nonzero leading coefficient of \(P\), by the rational root theorem applied to \(P(z)-d_0G\). Thus there are \(L\) possible denominators \(v\).

Fix such a \(v\), and clear both ratio denominators with the **same** \(v^D\), \(D=\max(\deg A,\deg B)\), to form the two coprime-in-\(\mathbf Q[u]\) integer polynomials
\[
                   A_v(u)=v^D A(u/v),\qquad B_v(u)=v^D B(u/v).
\]
At a live point their values are nonzero. Their positive gcd \(d_1\) divides the nonzero integer resultant, by Bézout with integer coefficients. Hence \(d_1\) has \(L\) available values. Since \(h_E=\gcd(j,r)\) and \(h_F=\gcd(k,s)\) each divide \(C\), the exact ratio and sign give
\[
 \begin{array}{ll}
 j=\lambda B(z),& r=\lambda A(z),\\
 k=\mu A(z),& s=\mu B(z),
 \end{array}
 \qquad
 \lambda=\pm h_E v^D/d_1,\quad \mu=\pm h_F v^D/d_1 .
\]
For the two shores the menu entries may be **different**; each is small independently. Once an entry is chosen, the physically first chord gives the one-variable polynomial equality
\[
 G(z)=f(a)-f(a-\lambda B(z))\quad\hbox{or}\quad
 G(z)=f(b)-f(b-\mu A(z)),
\]
respectively, with both entries nonzero. A nonidentity costs boundedly many parameters per entry, hence \(L\) actual rows. If one side has an identity and the other side also has one for some independently chosen entry, their difference would give
\[
 f\big(a-\lambda B(z)\big)-f\big(b-\mu A(z)\big)=f(a)-f(b)\ne0.
\]
Both internal polynomials necessarily are nonconstant as \(G\) is nonconstant. The equality is impossible in \(\mathbf Q[z]\). Indeed \(f(U)-f(V)=(U-V)Q_f(U,V)\); a nonzero constant forces \(U-V\) to be a nonzero constant. The two equal-leading nonconstant polynomials then give nonconstant \(Q_f(U,V)\) with leading coefficient three times the cubic leading coefficient times their common leading coefficient squared. This contradiction is coefficient-uniform, including nonpure cubics; it makes no fixed-nonpure affine descent assumption. Therefore one shore has no identity under **any** of its \(L\) entries; that whole shore is paid. No rational virtual mate of the other stripe was assumed before this exact menu argument.

## Actual weight and precise remaining gap

This result applies when the original mixed-guard determinant and its rank anchors have supplied a common rational factor. Freeze the original head/box tag and the finitely many actual rank anchors before opening another physical row. There are boundedly many candidate irreducible factors of the bounded-degree anchor polynomial; the branch above has at most \(L\) options on one of the two original stripes. As in the original board law, after removing short true stripes, an unexposed draw there has mass at most \(L/m_0\), where \(m_0=Un^{-1-\gamma}\); edge factors normalized by the same \(D_0\asymp w_0^2\) are bounded by one. Bounded unions over anchor positions, genuine factor colors and which shore is thin preserve the power saving. This is not an unconditional claim that a given near-native name is private on a fresh board, or that the determinant always lands on a genus-zero factor. To apply it on a normalized stock use the original hypotheses: the genuine private moduli at the chosen edges are large, pairwise coprime and divide both the true lag and the **single** \(jk-rs\), and there are enough actual compatible vertices left after the bounded anchor exposure. The genuine positive-genus common factor, and absence of that single-factor mark on a given edge, remain separate issues.

[Exact experiment](../experiments/check_mixed_guard_rational_normalization.js) at 8718f86d checks four physical rows of the prior \(C=56\) witness (genuine fresh \(17\) vs native \(167\)), the physical scale menus on a one-pole rational curve, 76,095 primitive pairs for a two-conjugate-pole Pell gate, and 29,160 equal-degree cubic composition identity checks. It does not certify prevalence of any branch.
