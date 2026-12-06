# A separating finite-boundary function prices true matching edges in full

This is a conditional extension of [the rational native matching score receiver](https://github.com/Su-long-ai/math/blob/24dbedc9135016ea032844ee4a8f01cd23b57eb3/notes/original-rational-matching-score-energy.md), rather than a substitute for its genuine matching-energy inverse. In the actual matching write
\[
 h=x+y,\quad q=x^2-xy+y^2+\kappa,\quad S=f(x)+f(y)=hq\ne0 .
\]
Let \(H\) be either of the actual integral factors \(h,q\). Thus every true matching point satisfies the **exact** physical condition \(H\mid S\), not a relation inferred from a modulo-\(D\) surrogate.

### Matching boundary receiver

On a geometrically integral plane curve \(C(H,S)\) of bounded degree with both \((0,0)\) and \((0,A_*)\) for some nonzero rational \(A_*\), suppose there are bounded-degree integral \(U,V\) of polynomial coefficient height and nonzero fixed integer \(c\) of polynomial height with
\[
        U V=c H^r\quad\text{on }C,\qquad V(0,0)U(0,A_*)\ne0 ,
\]
where \(r\ge1\) is fixed. Then there are at most \(M^{o(1)}\) actual matching edges on this chart, regardless of its genus. This is stronger on this branch than a quadratic score-energy bound.

Outside primes dividing the fixed nonzero integer \(c V(0,0)\), if \(p\mid H\) then the actual divisibility \(H\mid S\) forces reduction to \((0,0)\). Thus \(V\) is a unit, \(v_p(U)=r v_p(H)\). If \(p\nmid H\) both are units. Consequently \(U/H^r\) is an \(S\)-unit on a single fixed prime support and has polynomial height on the genuine input. By the elementary uniform divisor/support count of [the positive-genus product-score boundary note](https://github.com/Su-long-ai/math/blob/52ba683d/notes/original-boundary-unit-product-score.md), there are only \(L=M^{o(1)}\) possible values. The rational function \(U/H^r\) is **not** constant on the curve, because it has a pole at \((0,A_*)\). Each fixed value therefore cuts \(O(1)\) actual projected points. Given one true \((H,S)\), recover the other factor from \(S/H\), and then the two raw roots up to order by \(3(x-y)^2=4(q-\kappa)-h^2\). A subpower menu of such projections hence cannot carry the actual superquadratic matching, even by its point count. No assertion of such a menu or of a principal boundary on general matching data is made.

### Explicit smooth elliptic branch with no supplied height witness

Consider the actual projected shape
\[
       S^2+A S=H(BH^2+CH+D),\qquad A B\ne0 ,
\]
with a smooth elliptic projectivization and polynomial-height rational coefficients. Let \(O_\infty\) be its unique infinity, and \(P_0=(0,0),P_1=(0,-A)\). Their divisor relation is \(P_1=-P_0\), since \(\operatorname{div}(H)=P_0+P_1-2O_\infty\). If \(P_0\) is rational torsion then its order \(r\le12\) by [Mazur's theorem, III (5.1)–(5.2)](https://www.numdam.org/item/PMIHES_1977__47__33_0.pdf#page=125). Apply the finite Taylor/minor construction of [the quartic projection torsion note](support-quartic-product-score-projection-torsion.md) with \(H,S\) in place of \(Z,g\) and \(-A\) in place of \(t\). In full: the basis \(H^i\) with \(2i\le r\) and \(H^i S\) with \(2i+3\le r\) is \(L(rO_\infty)\) by the distinct pole orders. The Taylor conditions at \(P_0,P_1\) use the nonzero derivatives \(A,-A\); the fixed-size linear kernels give polynomial-height integral \(U,V\) with divisors \(r(P_0-O_\infty),r(P_1-O_\infty)\). Their product is a fixed polynomial-height scalar times \(H^r\); clear its denominator. Thus the above certificate is available without asking for a low-height torsion function in advance.

If \(A=0\) and the cubic is smooth, \(D\ne0\). Substitution \(S=H\cdot(S/H)\) instead gives \(H\mid L_0 D\) with a fixed nonzero denominator \(L_0\); for each fixed \(H\) the curve has at most two \(S\)'s. This also gives \(L\) edges. For a two-infinity elliptic shape the bounded mixed boundary relation of [the degree-five note](support-quintic-product-score-two-infinity.md) similarly gives the needed \(U,V\), with \(H,S\) in place of \(Z,g\). Polynomial height for a genuinely rich externally supplied curve of this shape can be recovered from its actual projected points by the standard bounded evaluation kernel; a bounded number of points is already paid.

A real simple example for pure cubes uses the two disjoint true matching pairs \((1,2),(3,4)\), yielding \((h,S)=(3,9),(7,91)\) on
\[
         (S-H)(S-4704/5+H)=-(1032/5)\,H^3 .
\]
It has a smooth cubic reduction at 13, and its two finite marked points are genuine tangent triple contacts. Both \(H\) factors divide the exact physical \(S\); the two score sums are in the same true class \(9\bmod41\), with actual ambient injective cubic scores modulo 41 and distinct raw endpoints. [Exact check](../experiments/check_support_matching_boundary_unit.js) verifies these physical facts and smooth reduction. This is a finite support example, not a claim of large matching energy. Infinite-order finite boundary with no separating cert remains unpriced. The unconditional scalar eighth moment remains open.
