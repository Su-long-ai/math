# The literal higher-digit mixed operator on the true native score co-bin

This is the original native \(G\equiv S\bmod p\) population, where the first digit of its horizontal \(H\) is zero (not a regularized pole). It extends [the full prime-power mixed operator](support-original-full-prime-power-jet.md) with a **dimension-zero all-parameter failure bound** at fixed true source outside finitely many chord residues per score. The error is small relative to the original \(1/p\) score-co-bin supply under the ordinary \(p^{-7/4}\) two-slot caps. It is not a signed lower at precision \(p^2\), nor a claim that an atom cap at \(p\) extends to \(p^2\).

## 1. Actual fixed-score bases and the first two pencil coefficients

Retain the true exact \(t\), original horizontal \(H\), and actual full checkerboard \(V\). Write \(G,S\) for the two upper scores, \(j,k,r,s\) for the corresponding directed gaps. In the base field alone impose \(G=S\), with this nonzero common score \(g\); the common lower score is \(d=g-t\ne0\). The two fixed-score curves are \(C_b:f(x)-f(y)=b\), \(b=g,d\). Keep nonsingular scores (\(27b^2+16\kappa^3\ne0\)), and assume \(d\ne-g\). In particular the latter restriction holds automatically at an old \(p\mid t\) on the unit-score chart. The nonsingular-score and \(d=-g\) exclusions are finite score values per \(t\). All raw midpoints used as analytic coordinates must be units.

At \(G=S\) in the base field, with \(j-r,k-s\) units, put
\[
 a=\frac{r}{(j-r)^2},\quad c=\frac{j}{(j-r)^2},\qquad
 b=\frac{s}{(k-s)^2},\quad d_0=\frac{k}{(k-s)^2}.
\]
Then the bare horizontal mixed Hessian in the true gap/score coordinates is
\[
 H_{\mathbf x\mathbf y}=
 \begin{pmatrix}0&0&a\\0&0&b\\c&d_0&0\end{pmatrix}.
\]
It has rank two regardless of whether the horizontal slope \(H/(G-S)\) itself is zero in the field. In particular **do not impose an unnecessary nonzero-slope mask** here. With the upper and lower original \(\log\phi\) mixed derivatives denoted \(u_i,l_i\), the full mixed Hessian pencil is
\[
 \begin{pmatrix}
 \lambda u_1&0&a+\lambda u_2\\
 0&\lambda l_1&b+\lambda l_2\\
 c+\lambda u_3&d_0+\lambda l_3&\lambda(u_4+l_4)
 \end{pmatrix}.
 \tag{1}
\]
Here \((u_1,u_2,u_3,u_4)=(\partial_j\partial_r,\partial_j\partial_S,\partial_G\partial_r,\partial_G\partial_S)\log\phi_{\rm upper}\) computed from the literal rational word **before** specializing the scores. The lower counterparts use their physical lower scores \(G-t,S-t\). Whole-row vertical terms are unary under mixed differentiation.

On each port define the two rational functions of its actual target chord on its own fixed-score curve,
\[
 U=\frac{(j-r)^4}{jr}\,u_1,\qquad
 T=\frac{(j-r)^2}{r}\,u_2+\frac{(j-r)^2}{j}\,u_3              \tag{2}
\]
(and the corresponding functions on the lower port). If the determinant of (1) is the zero polynomial in \(\lambda\), its first two coefficients imply
\[
 U_{\rm up}+U_{\rm low}=0,\qquad
        U_{\rm up}=0\ \ \text{or}\ \ T_{\rm up}=T_{\rm low}. \tag{3}
\]
This follows by expanding its linear and quadratic coefficients, or dividing by \(abcd_0\) and writing the latter as
\(-U_{\rm low}T_{\rm up}-U_{\rm up}T_{\rm low}\). The two-port nature of (3) is essential; a single proper equation in the output surface would not pay the co-bin at its own \(1/p\) scale.

## 2. One distinguished direction and the possible opposing pole directions

Here is the detailed one-port comparison, with \(b=f(x)-f(y)=f(X)-f(Y)\ne0\) denoting its **own fixed score**, and \(j=x-y,\ r=X-Y,\ M=x+y,\ N=X+Y\). Cut the finitely many exceptional source chords per \(b\) as needed in the following calculations, with degrees independent of \(p\). All claims about poles are on the normalized complete curve, over the algebraic closure. They do not require their boundary witnesses to be in the original integer bank.

**Distinguished pole.** At \(r=-j\), the literal \(\phi\) numerator cofactor is proportional to
\[
                        F=Sj^2-Gr^2 .
\]
It is a simple zero on either target midpoint branch for a generic source; both other horizontal factors are nonzero there. Indeed the denominator at that ratio is \(j(N-M)^2/2\), nonzero at nonzero score. A head-score alias cannot hold identically: as the source tends to its equal-root infinity \(j\to0\), both source raw endpoints tend to infinity, while at \(r=-j\) the target midpoint is asymptotic to \(\pm i M\), where \(i^2=-1\); the two head cubic values do not agree to leading order. Midpoint-zero or other intersections remove only finitely many source residues. For the leading double pole of the mixed log of a vanishing factor \(F\),
\[
 \frac TU = \frac{j}{(j-r)^2}\frac{F_S}{F_r}
                   +\frac{r}{(j-r)^2}\frac{F_G}{F_j}.                 \tag{4}
\]
At \(r=-j\) the two ratios are \(j/(2b),-j/(2b)\), giving \(T/U=1/(4b)\). Thus \(U\) is nonconstant and the upper image \((U,T)\) has the actual projective direction \([1:1/(4g):0]\).

**All other relevant pole types.** The equal-score identity is the literal cancellation
\[
 \phi((x,y),(X,Y))
       =-\frac{b(j+r)(X-x)(Y-y)}{jr(N-M)}
\]
on the equal-score curves, as recorded in [the original same-score Mellin note, §7](https://github.com/Su-long-ai/math/blob/27a71f5c19a281cfa459aed233027372ddbefa0a/notes/support-b09-fixed-cubic-score-mellin.md). The function \(U\) differentiates in \(j,r\), i.e. tangent to this same-score family, so its allowed pole list from this identity consists of the displayed zero/pole factors, the target gap coordinate branch \(N=0\), and the ends \(r=0,\infty\). At \(r=j\) the fourth-power normalization in \(U\) removes the putative pole for a generic source (the local chart is unramified there). The eliminated transverse-score terms in the identity may still enter \(T\); they are not discarded in calculating \(T/U\). A pole of \(T\) alone, or a pole of order greater than \(U\), cannot produce a finite direction \([1:\gamma:0]\).

For each family of potential poles of \(U\) as the source chord varies, the possible finite slope at that pole has limiting value either \(0\) or \(1/(4b)\) as the source tends to its equal-root infinity \(j\to0\) on \(C_b\). The calculation is as follows.

1. At the genuine head/tail poles \(X=x\), \(Y\ne y\), or \(Y=y\), \(X\ne x\), the literal head-score factor \(f(X)-f(x)\) has a simple divisor for generic source; the denominator is a nonzero derivative times the other nonzero raw difference. Formula (4) gives the slope
\[
       -\frac{j/f'(Y)+r/f'(y)}{(j-r)^2}.
\]
As \(j\to0\) one target endpoint stays in the original cube branch and the other is in a different cube branch; thus \(r\) grows like \(M\), both tail derivatives grow like \(M^2\), and the slope tends to zero. A case where both endpoints move to alternate branches contributes no new pole of \(U\) unless another displayed factor already does, by the equal-score identity.
2. At a nontrivial midpoint pole \(N=M\), \(r\ne j\), use the full, off-score identity for the literal denominator
\[
 B_{\rm lit}= S-G-\tfrac12(N-M)[r(2N+M)+j(N+2M)] .
\]
Here \(r^2+rj+j^2+3M^2+4\kappa=0\) and \(b=-jr(j+r)/4\). Let \(g_j=(3M^2+3j^2+4\kappa)/4\), \(s_r=(3M^2+3r^2+4\kappa)/4\), the same-midpoint partial derivatives of their native scores. At the pole the four **gap/score-coordinate** derivatives of \(B_{\rm lit}\) are
\[
 B_j=-(j+r)g_j/j,\quad B_r=(j+r)s_r/r,\quad
 B_G=r/j,\quad B_S=-j/r .
\]
Since \(g_j=(j-r)(2j+r)/4,\ s_r=(r-j)(2r+j)/4\), (4) yields
\[
        b\,T/U=
        -\frac{jr(2r^2+3jr+2j^2)}
           {(j-r)^2(2r+j)(2j+r)} .
\]
As the source tends to its equal-root infinity, \(r/j\to\infty\) at these two poles, so this slope tends to zero.
3. At a finite target midpoint branch \(N=0\), only the singular coordinate derivatives of \(N\) need be considered for \(U\). For source \(M\to\infty\) at fixed \(b\) and finite target \(r,N\), direct expansion of the literal \(N,B_{\rm lit}\) and head factor gives
\[
                \log\phi=3\log M+\text{constant}-N/M+O(M^{-2})
\]
in log derivatives (only derivatives of the displayed terms are used). Indeed the \(N\) cofactor is proportional to \(r M^2(1+O(M^{-2}))\), the literal denominator starts \(r M^2(1+N/M+O(M^{-2}))/2\), and the head factor has no target term of relative degree \(1/M\). The ratio \(u_2/u_1\) is bounded at this branch from the respective \(N_S,N_r\) coefficients; \(u_3/u_1=O(M^{-2})=O(j)\) by differentiating the indicated coefficient in the source \(G\) or \(j\) coordinate. For a nonsingular fixed score the \(N_r\) leading coefficient does not vanish. Since the multipliers in (4), equivalently \(c(u_2/u_1)+a(u_3/u_1)\), have sizes \(O(j),O(1)\) here, the limiting slope is zero.
4. At target \(r\to0\), exchange the source and target in the preceding elementary expansion: the first mixed term is \(-M/N\) with \(N\) growing like \(r^{-1/2}\). For generic source \(M_j\ne0\), \(u_2/u_1=O(r)\), \(u_3/u_1=O(1)\) and the multipliers are \(O(1),O(r)\). Its slope is zero. At a primitive target infinity \(r\to\infty\), write \(N/r\to\theta\), \(\theta^2=-1/3\). Directly in the original denominator, leading terms are \(r^3/3+\theta(M-j\theta)r^2/2\); the head factor and numerator cofactor have no source-dependent relative \(1/r\) term. Thus
\[
 \log\phi=\log r+\log(G/j)+\text{constant}
                   -\frac{3\theta(M-j\theta)}{2r}+O(r^{-2}).
\]
When \(M_j\ne\theta\), \(u_1\) has nonzero order \(r^{-2}\) leading term, while \(u_2,u_3=O(r^{-2})\), and the slope tends to zero. Both exceptional equations on \(M_j\) remove only finitely many source chords per score, since \(M_j\) grows at the source equal-root infinity. Every sign choice at the indicated infinity branches obeys the same limiting assertions.

These are all the pole families of \(U\). Degenerate intersections, non-étale source coordinates and vanishing generic leading coefficients remove finite-degree source exceptions; each condition is nonidentical by the displayed expansions. For a fixed pair of scores \(g,d\) with \(d\ne-g\), no dominating lower-source pole family can have slope identically \(-1/(4g)\): at its source infinity the limit would be \(0\) or \(1/(4d)\), neither of which matches. Consequently only \(O(1)\) lower source chords per score pair can have **any** pole with this unwanted direction. This follows from the fixed degrees of the pole-cover equations and the nonconstant-slope test on each component dominating the source curve; non-dominating components give only finitely many source points. This counting does not depend on the height or realization of an integer chord.

## 3. Dimension zero and the actual positive unit score co-bin

For a fixed good source, the image of the upper target curve by \((U,T)\) cannot coincide with the image of the lower curve by \((-U,T)\). The former has projective point \([1:1/(4g):0]\) and the latter does not, by §2. A point in the lower projective image would be attained from its normalized complete curve; a point with that direction must have a pole of \(U\) and finite indicated slope. The two irreducible plane image curves of bounded degrees thus have only finitely many intersection points. The \(U\)-maps are nonconstant, so their actual preimages are also bounded. The alternative \(U_{\rm up}=U_{\rm low}=0\) in (3) is likewise finite. We have \(O(1)\), not \(O(p)\), actual target raw residue tuples per good fixed source on which the determinant pencil vanishes identically. The result remains true after any further target unit cuts.

Now use an actual symmetric same-level product roster, or two comparable copies of the same roster, normalized by the original square of its weight. Its original upper-score co-bin \(G=S\bmod p\) has probability at least \(1/p\) by Cauchy–Schwarz for identical weights (and a fixed multiple for comparable copies). Use the same original absolute two-raw-slot caps \(\epsilon\) on this roster, before conditioning. A given native upper or lower chord score has \(O(p)\) raw chord states, so the largest score atom is \(O(p\epsilon)\). All the finitely many exceptional source chord types per score, and the finite excluded score values in §1, use \(O(p)\) actual chord atoms over all scores. Thus their contribution **paired with a score match** is \(O((p\epsilon)^2)\), not the larger unconditional error \(O(p\epsilon)\). The good-source all-parameter target exception has weight \(O(\epsilon)\) by its uniform finite cardinality.

Within the actual score co-bin the *horizontal crossing* unit holes cost \(O(\epsilon)\) on these same weights. For each fixed upper source chord and its prescribed equal score, a comparison head alias, gap alias, or literal \(N,B\) failure has \(O(1)\) target chord residues. They give bounded-degree rows and columns on the same absolute upper raw chord margins, implying \(O(\epsilon)\) by the maximum atom or Schur; the lower proof is identical. A specified cross-raw alias from the upper source to the lower target is also bounded-degree between the two chord margins in that score bin, since the shared one root and the two actual score values read each mate up to degree three. These are not arbitrary extra pair masks. Verticals are whole-row unary gates: this argument uses a genuine roster where their required unit chart was supplied, or a separate actual-prime unary deletion, not an assumption that all vertical failures have small co-bin probability without paying them. Nonunit midpoint chart cuts separately use finite-per-score chord states when needed.

After these retained original cuts, the all-parameter error is \(O(\epsilon+(p\epsilon)^2)\), strictly smaller than \(1/p\) for \(\epsilon\le p^{-7/4+o(1)}\). The surviving determinant has at most three bad parameters per pair and can be averaged against the **actual** retained co-bin law. The original *exact* equality \(G=S\) can be removed separately: at fixed true \((t,G)\) both complete binary scores are fixed and nonzero, hence there are \(M^{o(1)}\) actual rows and the exact diagonal aggregate costs \(M^{o(1)}n^4\). This pays any one bank of \(p\)'s where the original \(T/p\) supply dominates this amount per prime. No modulus mark is manufactured from that exact diagonal. On the remaining actual positive pairs \(p\mid D=G-S\ne0\), the genuine primitive \(p^2\) additive factor is \(e_p(a(D/p)c)\), since \(H=Dc\); the Mellin factor remains the full original \(V\) at whatever old precision is chosen.

Only a genuine higher-digit character with a nonzero permitted logarithmic parameter can repair the rank-two axis; a conductor too low to see the top digits has parameter zero, which stays singular here.

Therefore the original physical score-co-bin can satisfy the hypotheses of the true higher-digit mixed-Hessian **chart** theorem with no polynomial loss beyond its native \(1/p\) co-bin cost. Neither the genuine old signed lower against the correct conditional digit null, nor the required high-digit atom for a power-saving original weighted upper, follows from this result.


[Exact regression](../experiments/support-original-full-prime-power-jet.js) checks 1,214 actual mod-\(p\) equal-score unit target states on true fixed \(t\) source fibers (seven all-parameter failures in those finite samples), the arrow-matrix and first-two-coefficient constraints, and four midpoint-divisor and six opposite-gap pole-direction formulas. This is arithmetic validation of the formulas and finite exceptional distinctions, not a numerical claim about asymptotic source weights.
