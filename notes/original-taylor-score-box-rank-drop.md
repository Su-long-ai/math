# Local Taylor rank-drop on genuinely occupied cubic score boxes

**PROVED as a receiver; the unrestricted scalar eighth moment remains OPEN.**
Suppose actual roots \(X\subset[N,N+H]\cap\mathbb Z\), where \(1\le H\le N\), have their scores for one fixed integral cubic \(f\) in the supplied integer box
\[
 f(x)=a+\sum_{i=1}^r w_i z_i(x),\qquad 0\le z_i(x)<L_i,\quad
 W=\prod_{i=1}^r L_i,\qquad
 K=\max_j \frac{|w_j|}{\prod_{i\ne j}L_i}.
\]
Write \(U=\max_{j}\prod_{i\ne j}L_i=W/\min_i L_i\). Fix \(r\ge 2\), \(M\ge N+H\), and suppose \(W\le (2M+1)^3\), the only range relevant to the cube-scale application. A score may be assigned any coordinate lift; neither properness nor regularity of the actual positions is assumed. When \(K>0\), define
\[
 R_*=\max\left\{\frac K{N^2},\ \left(\frac K N\right)^{1/3},\ K^{1/6}\right\}.
\]
Choose raw bins of length \(R=c_{r,f}R_*\) with the constant sufficiently small. Let \(J\) be the number of genuinely occupied bins; if \(R<1\), use singleton bins. Then
\[
 |X|\ll_{r,f,\varepsilon} M^\varepsilon J\,U^{(r-1)/(2r-1)} .
\]
In particular one can take \(J\ll_{r,f}1+H/R_*\), with the \(R_*<1\) range already trivial. If every interval is placed independently, the useful per-interval condition is \(N^{2-d}R^{(d+1)(d+2)/2}\ll_{r,f}K\) for *any* \(d\in\{0,1,2\}\). The degree-two option does not pay a factor \(N\), and the degree-one and -two options do not require repeating any raw gap. The interval alternative may be combined with the [same-gap high-tilt bound](https://github.com/Su-long-ai/math/blob/60352335b321af890ab5a0fdc04b8b6ff518f601/notes/support-rank-two-cubic-adjacent-gap-high-tilt-upper.md), which has a different \(\sqrt H\) barrier and can be stronger in its own range.

## The actual integer determinant

Restrict to one bin and put \(h=x-x_0\) with \(x_0\) an integer nearest its left endpoint. The matrix on all selected actual rows has columns
\[
 1,h,\ldots,h^d,z_1,\ldots,z_r.
\]
For any \(s=d+r+1\) chosen rows, let \(D\) be the square determinant. Pick \(j\) maximizing \(K\). Exact column elimination replaces \(w_j z_j\) by \(f(x)-a\), then subtracts its Taylor polynomial in \(h\) through degree \(d\). This is exact, including the constant terms; if \(d=2\) the replaced column is exactly \(\operatorname{lc}(f)\,h^3\). Since its entries in general have absolute value \(O_f(N^{2-d}R^{d+1})\), for bins of length at least one,
\[
 |w_jD|\le O_{r,f}\!\left(\prod_{i\ne j}L_i\right)
      N^{2-d}R^{1+\cdots+d+d+1}.
\]
Thus \(D=0\) whenever the stated inequalities have sufficient fixed slack. This is an *integer rank loss*, not a small real determinant merely suggesting an auxiliary curve. The case of fewer than \(s\) rows is either already bounded by an absolute constant or also has column dependence.

If there are \(d+1\) distinct roots, the first \(d+1\) columns are independent; otherwise there are \(O_r(1)\) roots. Hence some dependence has a nonzero coordinate part, and clearing denominators yields
\[
 \sum_{i=1}^r \gamma_i z_i=Q(h),\qquad \deg Q\le d.
\]
The integers \(\gamma_i\) and the coefficients of \(Q\) can be chosen of size \(M^{O_r(1)}\) (select independent columns and a nonzero square minor, then use signed minors; the side lengths have polynomial size). Crucially this holds on every original row in the bin, not just on the minor used to construct the relation.

## Removing a coordinate without replacing the original roots

If the entire roster of coordinate vectors has affine rank less than \(r\), take a global relation with \(d=0\) and small coefficients. A cleaner height reduction in that case is to express the actual score as a polynomial-height *rational* affine functional of a maximal independent coordinate subset: select an independent rational row minor and solve for the true scores (all of height \(O_f(M^3)\)). Clearing its polynomial-size denominator gives an integral cubic on those same roots and a supplied lower-rank box of volume at most \(U\). If the roster does have affine rank \(r\), the true given \(w_i\) and \(a\) are themselves of polynomial height by Cramer's rule on \(r+1\) affinely independent rows. So no uniformity in arbitrary exponentially large stride coefficients is being assumed. Constant-score and zero-rank rosters contain at most three roots.

In the full-affine-rank case pick an index \(i\) with \(\gamma_i\ne0\), preferably maximizing \(L_i\) among available indices. Then the exact polynomial
\[
 g(x)=\gamma_i f(x)-w_i Q(x-x_0)
\]
has nonzero cubic term. The same actual roots satisfy
\[
 g(x)=\gamma_i a+\sum_{j\ne i}(\gamma_i w_j-w_i\gamma_j) z_j.
\]
This displays an integer rank-\((r-1)\) box with volume \(W/L_i\le U\), and all coefficients of \(g\) are of polynomial height. It is not a claim that \(Q\) agrees between bins, that \(g\) and \(f\) have the same scalar equalities, or that the removed coordinate is the largest axis. Missing/zero strides can be dropped.

For clarity, [the existing fixed-rank quotient theorem](../checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) is coefficient-uniform in this polynomial-height range. In its proof omit primes making the cubic constant modulo \(p\); each divides the nonzero leading coefficient, so there are \(O_r(\log M)\). If the number of roots is \(M^{o(1)}\) at the chosen small exponent the bound is immediate; otherwise this omission is negligible in the polynomial-sized prime dyad. Its exact same-raw-residue quotient proof writes \(s=jH_1\), where \(H_1=(g(x)-g(y))/(x-y)\), and fixes the Eisenstein norm \(U_1^2+U_1V_1+V_1^2=9a_3H_1+3a_2^2-9a_3a_1\) with \(U_1=3a_3x+a_2\), \(V_1=3a_3y+a_2\). Every nonzero true quotient and every fixed norm remains of polynomial height. The integer divisor bound (also for zero norm, with at most the origin) therefore gives the same \(M^\varepsilon\) loss after choosing a sufficiently small intermediate exponent. We obtain the claimed local \(M^\varepsilon(W/L_i)^{(r-1)/(2r-1)}\) and sum over genuinely occupied bins.


## Rank two: genuine overlapping short relations can be chained

On a dyadic positive monotone and strictly convex (or concave) tail, take the same \(d\in\{0,1,2\}\) and one fixed admissible short width \(R\). Sort the actual roots and split **only** where successive raw gaps exceed \(R/(d+2)\). Every consecutive \(d+3\) roots in any one resulting chain have span at most \(R\), so their \([1,x,\ldots,x^d,u,v]\) determinant vanishes. Every \(d+2\) distinct rows of that matrix are independent: the column span contains \(1,x,\ldots,x^d,f(x)\) by the given score equation, and the restrictions of these columns to those rows have rank \(d+2\). For \(d=2\) this is the ordinary cubic Vandermonde (the cubic coefficient is nonzero). For \(d=1\) it is strict convexity/concavity at three points, and for \(d=0\) it is the injectivity of the fixed cubic on that tail. Distinct tails and the fixed finite head are separated.

The one-dimensional nullspaces of consecutive short windows are therefore equal, since the windows share \(d+2\) independent **actual** rows. Induct along the real chain to get *one and the same* relation \(\gamma_1u+\gamma_2v=Q(x)\) on its entire length. The absence of overlap between some original bins is not addressed by this argument. A chain with at most \(d+2\) rows already costs a constant. Now pay one rank-one cubic receiver per chain, not per occupied ordinary bin. Thus with \(C=1+\#\{\text{adjacent raw gaps}>R/(d+2)\}\),
\[
 |X|\ll_{f,\varepsilon}M^\varepsilon \min(J,C)\max(L_1,L_2)^{1/3},
\]
where \(J\) is the previous one-bin price. A slightly stronger practical variant cuts only at windows of \(d+3\) consecutive roots of span \(>R\) (covering them by individual cuts); the gap formulation suffices. Under a true compact score box of volume \(W\le m^{3-\delta}\), a multi-scale upper on the number or cost of broken chains is still needed. This chaining proves more than agreement of two fitted quadrics at one root, which would be insufficient. No claim of propagation is made for the higher-degree projection curves below.

## Consequences and exact limitations

* For \(r=2\) the local bound is a cube-root bound in the *one remaining side length*. For \(r=3,4\), the uniform local exponents in a balanced box \(L_i\asymp W^{1/r}\) are \(4/15\) and \(9/28\), respectively. Therefore one can afford \(J\ll W^{1/3-4/15}\) and \(J\ll W^{1/3-9/28}\) for those ranks, respectively, to get \(M^\varepsilon W^{1/3}\), regardless of the shapes of the relations in distinct bins. At \(r\ge5\) the quoted general balanced-face exponent is already larger than \(1/3\) and by itself does not reach the target.
* In balanced rank two, for example, a supplied stride size with \(K\gtrsim N^2H/W^{1/6}\) is sufficient by \(d=0\). In the nominal regime \(H\asymp N\asymp W^{7/10}\) this is \(K\gtrsim W^{29/15}\). The earlier \(\sqrt H\) and uniform \(2/5\) bounds are both weaker than \(W^{1/3}\) there. Another example is \(H=W^{4/5+o(1)}\), \(N=W^{2+o(1)}\) and \(K\ge W^{19/5+o(1)}\) with subpower uniformity of the inequalities: \(d=2\) gives radius \(W^{19/30+o(1)}\), enough to pay \(W^{1/6+o(1)}\) bins. These are ranges of **conditional bounds** on the given real shape, not assertions that the sparse excess supplies such a shape. In particular \(K\gtrsim N^2H/W\) from actual score span alone is too weak.
* The proposed theorem is an occupancy upper, not a converse Fourier-energy estimate for every \(X\) in a large box. It excludes a supplied high-tilt box of volume \(W\le n^{3-\delta}\) containing a constant fraction of actual roots of a hypothetical high-amplitude excess **only** if the quantitative \(J\) bound gives the \(1/3\) exponent. It does not manufacture a box, cover the middle-amplitude case, or solve arbitrary generators with no tilt or raw-bin restriction.

The independent integer regression `experiments/original-taylor-box-rank-drop.py` tests actual root grids with genuine quadratic (not affine-linear) dependencies in ranks 2, 3, and 4, and a small formal counter-test in which no stride slack is present. Its status is finite arithmetic verification only, not a substitute for the proof above.

**Next falsifiable test.** In the critical two-axis setting, look for a way to use a common lower-degree relation across *separated* original bins without positing overlapping rows, or to derive the required \(J\) cutoff from the actual eighth-moment mass. A near-optimal score-box occupancy alone does not justify either.
