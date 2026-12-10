# Shortest actual pitch aperture in a nonpure cubic score-line receiver

**The unrestricted original eighth moment remains OPEN.** This addendum sharpens the conditional, source-adaptive affine-line price in [the main nonpure receiver](https://github.com/Su-long-ai/math/blob/517c6a77a771cfd1106d60ee2e6e2380d42b76b3/checkpoints/original-nonpure-affine-score-lines-and-growing-shapes.md#2-a-source-adaptive-nonpure-line-receiver-with-a-measurable-aperture). Neither the projected line nor its short leg is assumed to come for free from a positive eighth moment.

## 1. Same actual octets, but the minimum aperture

Fix \(f(X)=X^3+\kappa X\) with fixed nonzero integral \(\kappa\), and put the actual roots on a single positive dyadic shell \([N,2N]\), above a fixed \(\kappa\)-dependent threshold, so that \(f\) is injective and \(f'\asymp_\kappa N^2\). Reflect the negative shell if needed. Use \(n=|A|\), \(N\le M\) and \(L=M^{o(1)}\), with \(\ll_{\kappa,\epsilon}M^\epsilon\) in place of \(L\).

Allow the full original opposite shore (four actual roots) and one actual target head to be exposed. Once these five are fixed, the remaining signed score sum is fixed. A supplied second affine equation may depend on the exposed five, but must be independent of the first. Its intersection is an affine line in the three **ordinary** late scores. If it contains at most one actual score vector there is nothing to price. Otherwise the true integer score vectors lie on \(l_i(t)=b_i+v_it,\ t\in\mathbb Z\), where \(v\) is a primitive integral direction and \(b\) an actual score vector. Write \(B=\max_i|v_i|\) and \(R_2(m)=\prod_{p^e\parallel m}p^{\lceil e/2\rceil}\) for \(m>0\). The hypotheses here are \(v_i\ne0\) and no two \(l_i\) identically equal or opposite. A zero direction coordinate is a fixed root and can use the separate nonzero binary-score divisor receiver; in a proper shell an identically equal or opposite pair either has no octets or is already excluded. This is not a pure-cube claim.

The shortest true aperture is
\[
 D_{\min}=1+\frac N B\min_i\frac{|v_i|}{R_2(|v_i|)}.
\]
For this line and these exposed five roots, the original physical completion count is
\[
                    \boxed{\ \ll L D_{\min}^{\,1/9}\ }.                  \tag{1}
\]
Thus any one supplied line per true five-prefix with \(D_{\min}\le D\) costs \(L n^5 D^{1/9}\) in the original indicator eighth count, or \(L J n^5 D^{1/9}\) for a menu of \(J\) lines. The same count bounds any retained original nonnegative weights at most one on the original ordered octets. It does not price arbitrary edge reweighting. On \(n^{5+\delta}\) stock and \(M=n^{O(1)}\), the branch is negligible if \(D\le n^{9\delta-\zeta}\), \(\zeta>0\) fixed, for single predictions. Each old pitch aperture is \(\ll 1+N/\sqrt B\), but the improvement is the **minimum** of the three (not one of three separately averaged prices). For example, a supplied \(v_i=\pm1\) gives \(D_{\min}\le 1+N/B\).

## 2. Fixed integer pitches and bounded integer projection

Every solution on a fixed line satisfies \(f(x_i)\equiv b_i\bmod |v_i|\). For completeness the square-root pitch in the linked main proof can be chosen *common* to all its residue classes. For \(p^e\parallel |v_i|\) outside \(6\kappa\), take precisely \(p^{\lceil e/2\rceil}\). There are simple unit-derivative classes and possibly a double root mod \(p\); in a double-root class \(3x\) is a \(p\)-unit, so three distinct classes modulo that pitch would make the second divided difference \(x_1+x_2+x_3\) both a unit and divisible by \(p\). Indeed each denominator in its three-term interpolation formula has valuation at most \(2(\lceil e/2\rceil-1)<e\) and each numerator is a multiple of \(p^e\). At a fixed prime \(p\mid 6\kappa\) first split modulo \(p^{D_p}\), \(D_p>v_p(6\kappa)+4\) fixed. When \(v_p(f'(x))<D_p\), the first divided difference has that same valuation throughout the initial class, giving one class modulo \(p^{e-D_p}\) if \(e>D_p\). Otherwise \(v_p(3x)<D_p\) (use \(3x^2\equiv-\kappa\bmod p^{D_p}\)), and the second difference in the initial class gives at most two classes at pitch \(p^{\lceil(e-v_p(3x))/2\rceil}\) when the exponent is positive. In either case we may reduce to the common exponent \(\max(0,\lceil e/2\rceil-D_p)\). The CRT pitch \(Q_i\) so obtained depends only on \(|v_i|\) and \(\kappa\), satisfies \(R_2(|v_i|)/O_\kappa(1)\le Q_i\le R_2(|v_i|)\), and yields \(O_\kappa(1)O(1)^{\omega(|v_i|)}\) classes. The product number of true pitch-boxes is \(L\): two actual integer score vectors ensure \(B=O_\kappa(N^3)\), irrespective of the presentation of the supplied affine predictor.

Choose the first index \(i\) minimizing the aperture. Let \(j,k\) be the other two. For one true CRT box write \(x_s=\rho_s+Q_s u_s\) with integral \(u_s\). The line parameter has span \(O_\kappa(N^3/B)\) by the largest direction coordinate. The true \(x_s\) separately has span \(O_\kappa(N|v_s|/B)\) by the derivative lower bound, and the integral \(u_s\) lies in a translated interval of length at most \(O_\kappa(D_s)\), \(D_s=1+(N/B)|v_s|/R_2(|v_s|)\). The projection takes
\[
                     X=u_i,\qquad Z=u_j+c\,u_k,\qquad c\in\{1,-1\}.        \tag{2}
\]
The one choice of sign below works simultaneously in every CRT box for this line; in particular there are no large coefficients or coefficient-height costs.

Here is the degree and both infinity conditions. Over \(\mathbb C(x_i)\) the equations for the other raw coordinates are monic cubics \(f(x_s)=A_s f(x_i)+B_s\) with \((A_s,B_s)\) distinct up to sign and not \((\pm1,0)\). A rational root of such a cubic is a polynomial of degree one by integrality and comparison of degrees; comparing the quadratic and linear terms gives just \(\pm x_i\), excluded. The quadratic discriminant classes are distinct and nonsquare: the branch values in \(f(x_i)\) are the distinct unordered pairs \(\{(-B_s+\sigma)/A_s,(-B_s-\sigma)/A_s\}\) with \(\sigma^2=-4\kappa^3/27\ne0\); every value of \(f(x_i)\) has an odd-multiplicity inverse image. The two \(S_3\) splitting fields have trivial intersection, since their only proper nontrivial normal quotient is their different \(C_2\) quotient (intersection equal to both \(S_3\)'s would also give equal \(C_2\)'s). Independent 3-cycles imply \(u_j+c\,u_k\) has nine distinct conjugates for either nonzero \(c\): if two sums were equal while a \(j\)-coordinate differed, apply its independent 3-cycle to the identity; the resulting cyclically constant differences sum to zero, impossible. The same argument applies to a differing \(k\)-coordinate. The source curve has degree at most nine by Bézout and is geometrically irreducible, since its affine monic ring is free over \(\mathbb C[x_i]\) and its generic fibre is a field. Its nine points at infinity all have \(X\ne0\), because with \(X=0\) both leading cubics force the other two coordinates to vanish. The integral plane equation through the projected affine points, after removing scalar content, is therefore absolutely irreducible of degree nine. One may also see that its \(Z^9\) coefficient is a nonzero constant from the field degree nine over \(\mathbb C(X)\) and the degree upper bound.

At infinity relative to \(X\), the pair \((r,s)=(u_j/X,u_k/X)\) runs over the nine choices
\[
 r^3=\alpha=\frac{v_jQ_i^3}{v_iQ_j^3},\qquad
 s^3=\beta=\frac{v_kQ_i^3}{v_iQ_k^3}.
\]
Thus \(r+c s=0\) somewhere if and only if \(\alpha+c^3\beta=0\). Since \(\alpha\beta\ne0\), at least one of \(c=1,-1\) avoids this. The projection has no base point at infinity, and all its infinity images then have \(Z\ne0\). Hence the plane homogeneous leading form also contains \(X^9\) with nonzero coefficient. Equivalently, the leading form, up to scalar, is \(\prod_{r^3=\alpha,s^3=\beta}(Z-(r+c s)X)\), and its \(X^9\) coefficient is \(-(\alpha+c^3\beta)^3\). Intercept choices \(\rho_s\) do not enter these leading equations. Translating \(X,Z\) by integers to center their boxes also preserves both top monomials. Each plane point lifts to at most nine physical triples, even on a singular fibre.

## 3. The actual rectangular theorem used

The cited primary source is Browning–Heath-Brown, [*Plane curves in boxes and equal sums of two powers*, arXiv:math/0506497v1, 24 June 2005, PDF p. 2 (printed p. 2), eq. (3)](https://arxiv.org/pdf/math/0506497v1#page=2). In their notation this is the \(P_1=1\) affine estimate attributed to Heath-Brown's C.I.M.E. notes, Theorem 15. It is not the equal-sided estimate (2). For an integral absolutely irreducible ternary degree-\(d\) form, homogenizing an affine curve and taking boxes \(1\le P_2\le P_3\), its bound on primitive points is
\[
 \ll_{d,\epsilon} P_3^\epsilon\exp\left(\frac{\log P_2\log P_3}{\log T_{\rm box}}\right),\qquad
 T_{\rm box}=\max_{X^aZ^b\ {\rm occurs}}P_X^aP_Z^b .
\]
Each affine integral point appears with first homogeneous coordinate \(1\), and is automatically primitive. Use \(P_X=O_\kappa(D_{\min})\), \(P_Z=O_\kappa(D_j+D_k)\), each at least 2, permuting the two coordinate-bound names when necessary. The two pure top monomials imply \(T_{\rm box}=\max(P_X,P_Z)^9\), so the geometric factor is exactly \(\min(P_X,P_Z)^{1/9}\le P_X^{1/9}\). The constants are uniform in the polynomial coefficients, \(P_3\ll_\kappa M\), and the finite lift and pitch-box factors give (1). For a fixed number \(h\) of distinct nonconstant score functions the same argument with the independent \(\mathbb F_3\) coordinate cycles of the main receiver gives exponent \(3^{-(h-1)}\): keep the shortest coordinate, and in the sum of the rest vary one nonzero coefficient among \(3^{h-1}+1\) fixed nonzero integers to avoid one forbidden cancellation at each infinity point. No uniform growing-\(h\) bound from the rectangular theorem is asserted here.

## 4. What this does and does not supply

The gain can be audited from two *actual* completions \(x,x'\) of the same five-prefix. Put \(\Delta_s=f(x'_s)-f(x_s)\) and \(g=\gcd_s|\Delta_s|\), so \(v_s=\Delta_s/g\). The short aperture is exactly
\[
 D_{\min}=1+\frac{N g}{\max_s|\Delta_s|}\,
             \min_s q(|\Delta_s|/g),\qquad
 q(m)=m/R_2(m)=\prod_{p^e\parallel m}p^{\lfloor e/2\rfloor}.
\]
This is a receiver for a **shared line**: two actual completions identify their secant line and its aperture but do not put a previously unexposed third completion on it. Ordinary same-level triple equality or a genuine dyad convolution only gives the one signed score plane in general. A cumulative global price or a statistically forced forecast needs an additional same-stock positive statement, for example many actual completions on a line selected from independent earlier data. It cannot be obtained merely by reassigning to every original octet a line passing through that octet.

### An actual common-prefix obstruction to automatic short legs

For every fixed nonzero \(\kappa\), use the roots below multiplied by any sufficiently large positive integer \(\lambda\). The opposite shore is \((124,140,191,205)\), the exposed target head is \(142\), and the two proper ordered late completions are
\[
           (193,203,122),\qquad (154,143,221).
\]
Both triples have \((\sum x,\sum x^3)=(518,17370332)\) before scaling; both full shores have \((660,20233620)\). Thus these are two genuine cubic octets with the same actual five-prefix for every such \(\lambda\), without any approximations or new coefficients. The three fixed ordered chord pairs have \(x^2+xy+y^2=90687\), and their raw signed differences are \((-39,-60,99)\). Their genuine score differences are therefore \(\lambda(90687\lambda^2+\kappa)(-39,-60,99)\). The primitive direction is \((-13,-20,33)\), with squarepart lengths all one, so \(D_{\min}=1+N/33\) with the real shell \(N=122\lambda\). Both apertures have the same power of \(N\). This refutes an automatic subpower aperture **for a fixed genuine slot-to-slot correspondence**, even when all three chords are long.

Among the twenty three-element subsets of the six late roots, direct cubing gives only the two displayed triples with cubic sum \(17370332\). For all sufficiently large \(\lambda\) the remaining \(\kappa\)-linear term cannot convert any of the other subsets to the required score (the cubic differences are nonzero integers and the unscaled raw sums stay bounded). The five original prefix roots are forbidden from the late slots of a proper octet. The same example can have arbitrarily large \(n\) at critical height \(M\asymp n^2\), with **exactly** these two unordered completions of this one prefix: take \(\lambda\asymp n^2\) and add roots greedily inside \([122\lambda,244\lambda)\). If adding a new root would produce a new proper triple, it must be the unique root with the outstanding score for some two already chosen roots, since \(f\) is injective on this shell. At step \(j\le n\) there are at most \(\binom{j}{2}\) such forbidden roots, fewer than the available shell positions at this scale. This keeps the original scheme and coefficient unchanged.

An independent permutation of target slots can change the computed aperture; the assertion of a long aperture above is for the displayed actual matching. But in **every** permutation, a line defined from the two completions cannot forecast a third proper unordered completion in this \(A\), because there is none. The padded example has no claimed eighth-moment excess. It shows concretely why sampling genuine companion chords or simply adjoining a second completion cannot by itself be treated as a short-aperture forecast of further physical mass; a real density or incidence supplier remains necessary.
