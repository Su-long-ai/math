# Elementary weighted old-edge cube after genuine line pricing

Support only. This removes the real-analytic input from the old pair-masked weighted cube bound. It does not supply a lower for raw-shift energy from scalar excess. All rows are true ordered integer roots on the strictly positive/injective tail, and all weights, levels and marks are the original ones. Work in signed depressed-cubic coordinates as in [parallel-line edge pricing](support-native-parallel-line-edge-trim.md); rational affine denominator clearing is fixed and harmless.

Let \(c(x,y)\ge0\) be a static original comparison weight supported on edges with eight distinct physical roots on \(S_t\), \(t\ne0\), and delete the \(L n^4\) genuine rich-parallel-line pair edges across all original \((p,t)\) as in that note. Thus every old shift \(u=y-x\) has four nonzero coordinates. Put
\[
 r(u)=\sum_x c(x,x+u),\qquad
 g(u,v)=\sum_x c(x,x+u)c(x+v,x+u+v),\qquad
 E=\sum_u r(u)^2,\quad \beta=\max c.
\]
The auxiliary shift \(v\), read from actual bases of two old edges in the same displacement cell, is **not** assumed full. We prove directly
\[
 \sum_{u,v}g(u,v)^2\ll L\beta^2 E. \tag{1}
\]
Then the [weighted cube marginal lower](support-full-level-weighted-raw-cube.md), which is a positive Cauchy inequality retaining the same old static mask, gives \(E\ll L\beta^{2/3}(W A_0B_0)^{2/3}\) whenever \(c(x,y)\le a(x)b(y)\), \(W=\sum c\), \(A_0=\sum a\), \(B_0=\sum b\). No surface-energy theorem enters the proof here.

## 1. Two and three auxiliary slots are genuine, not an unverified cap

Use the centered coordinate and equations (1) of [the arithmetic rectangle calculation](support-native-parallel-line-edge-trim.md#3-a-pointwise-arithmetic-proof-on-two-independent-full-exact-shifts). Write \(H:\sum_i u_iv_i y_i=0\), with even quadrics \(Q_u,Q_v\) and odd scalar condition \(C(y)=t\). A line component of these conditions corresponds to a true line of bases and its \(u\)-translate at the same \(t\), so has at most one actual surviving base by the original edge trim.

**Four auxiliary slots.** If \(u,v\) are independent and \(v\) is full, the arithmetic rectangle calculation proves the \(L\) base cap uniformly. In particular shared planes were checked there, not treated as a generic exception.

**Three auxiliary slots.** Relabel so \(v_4=0\), all first three entries nonzero. The hyperplane is \(H_3\times\mathbb A^1_{y_4}\). The quadrics have no common factor: \(Q_v\) has no \(y_4\) dependence but every affine plane defined by one of its factors would be free in \(y_4\); \(Q_u\) has nonzero coefficient \(3u_4\) on \(y_4^2\). They cannot be proportional either. The projective intersection is degree four, and central reflection pairs each nonzero constant-\(C\) component with a distinct one as before; only lines and conics remain. For a conic, the pencil has a member \(\lambda Q_u+\mu Q_v\) whose homogeneous restriction to \(H\) has rank one (product of its conjugate-reflected affine planes).

If \(\lambda\ne0\), the rank-one \(y_4\) summand forces the other three diagonal coefficients to restrict to zero on \(H_3\), hence to be zero. This last claim follows because with at most two nonzero coefficients \(H_3\) projects surjectively onto their positions, and with rank three restriction to codimension one has rank at least one. Thus \(v_i/u_i\) is common for the first three slots, the conic fixes the fourth coordinate, and the binary quadratic on \(H_3\) is nondegenerate by FLT3 exactly as in the full-shift argument.

If \(\lambda=0\), the leading form of \(Q_v\) on \(H_3\) has rank one, precisely when \(\sum_{i\le3}u_i^2v_i=0\); its radical is spanned by \(u_{[3]}\) because \(H_3\) is the orthogonal complement of that vector under the nondegenerate ambient three-coordinate diagonal form \(\operatorname{diag}(v_i)\). The affine zeros of \(Q_v\) are at most two parallel planes, along \(u_{[3]}\) and the free fourth axis. On either plane the leading binary form of \(Q_u\), in these directions, has diagonal entries proportional to \(\sum_{i\le3}u_i^3\) and \(u_4\); both are nonzero by FLT3 and fullness. If a plane supports any actual point, its offset is rational of polynomial height by reading it at that actual point using the rational rank-one form. The nonparabolic conic then costs \(L\) by the same uniform binary norm argument. Reducible pieces are lines and already paid. This proves the \(L\) cap for all such independent pairs.

**Two auxiliary slots.** Relabel so only \(v_1,v_2\ne0\). Within \(H\), \(y_2=-u_1v_1 y_1/(u_2v_2)\). The quadratic coefficient of \(Q_v\) vanishes exactly when \(u_1^2v_1+u_2^2v_2=0\). Otherwise there are at most two actual choices for \(y_1,y_2\), and fixing both real original base roots leaves a fixed binary scalar sum/difference, nonzero by the strict tail and row privacy. The integer binary cubic factorization gives \(L\) actual remaining pairs. If the coefficient vanishes, the constant must vanish as well; after the mixed \(u^2v\) sum disappears, this forces
\[
 (v_1+v_2)(4\kappa+v_1^2-v_1v_2+v_2^2)=0.
\]
When \(v_1+v_2\ne0\), the other factor gives only \(O_\kappa(1)\) actual integral \(v\)'s (the binary norm is positive definite), uniformly in \(u,t\). When \(v_2=-v_1\), the original relation forces \(u_2=\pm u_1\). If opposite, \(y_2=-y_1\) and the two actual signed base coordinates are opposite, violating privacy or the sign slots. If equal, \(y_2=y_1\), necessarily same-sign slots, and the change \(x\mapsto x+v\) is literally the transposition of those two physical slots. For given base \(x\) there are at most six such \(v\)'s, no matter how many old compared rows exist.

**One auxiliary slot.** Impossible since two distinct true row vertices of the same \(t\) cannot differ in just one coordinate of an injective scalar cubic.

**Parallel shifts.** The cases \(v=0,u,-u\) contribute at most three exceptional \(v\)'s for fixed \(u\). All other collinear \(v\)'s give four distinct points on a line contained in the cubic (since a polynomial of degree at most three has four roots). The \(u\)-edge on that line was deleted.

## 2. Summation on the original weights

Always \(g(u,v)\le\beta r(u)\) and \(\sum_{u,v} g(u,v)=\sum_u r(u)^2=E\). On the generic sectors just proved, \(g(u,v)\le L\beta^2\) pointwise, so their squares total at most \(L\beta^2 E\). The fixed-\(\kappa\) exceptional finite shift list and the three collinear exceptions each cost \(O_\kappa(\beta^2 E)\) by the first bound. On the actual transposition sector, for each true \(x\) at most six shifts \(v\) can contribute, so \(\sum_{v\ {\rm swap}}g(u,v)\le6\beta r(u)\). Its squares cost \(6\beta^2E\) by the same max bound. These are actual comparisons or the two constituent true edges of a term; no zero coordinate of a raw shift was interpreted as an extra supplier or free mark. This proves (1) and the weighted old-pair receiver.

The missing forward direction remains exactly a sufficiently large \(E\), or stronger collision term, on the same true old mass. This theorem is not such a supplier.
