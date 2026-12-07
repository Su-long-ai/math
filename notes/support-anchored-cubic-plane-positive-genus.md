# Positive-genus planar receivers in the actual anchored three-cubic score surface

**Unrestricted scalar eighth moment OPEN.** This extends the [anchored geometric-genus-zero receiver](https://github.com/Su-long-ai/math/commit/14bb0cb9d5996bd2f91268e9f8227e4001718105) to several genuinely elliptic planar sections. It is a receiver for curves supplied on the **same exact** score, not a claim that any such curve captures the positive weight or that every elliptic section is payable.

Take the same real four-root crossed identity at a fixed nonzero score \(C\), expose one true head \(x\), and put the other three actual signed roots in the equation
\[
                  f(z_1)+f(z_2)+f(z_3)=K=f(x)-C,\qquad f(Z)=Z^3+\kappa Z.
 \tag{1}
\]
An initial global overall sign may replace \(C\) by \(-C\); no modulus marks or replacement variables occur. Write \(L=M^{o(1)}\); \(\kappa\) is fixed. All roots have height at most \(M\); the signed palette may include both \(A\) and \(-A\).

**Anchor exception paid once.** Those true heads with \(K=f(r)\) for a rational \(r\) have \(r\in\mathbb Z\) by monicity. Since \(f(x)-f(r)=C\ne0\), the nonzero gap \(x-r\) divides \(C\), and each such gap leaves at most two solutions to the resulting quadratic equation. So there are \(L\) exceptional \(x\). For each, choose one real root in (1); the remaining nonzero binary score is a sum of two odd cubics with the fixed-binary divisor bound. A zero score occurs for at most three choices of the chosen root, and itself costs \(O(n)\), since a cubic takes any value at most three times. This pays **all** exceptional-head triples by \(Ln\), not per plane. It includes \(K=0\).

## 1. Any central plane, pure cubes

For \(\kappa=0\), let an arbitrary rational plane through the origin be supplied. If its contained valid raw roots span only a line through the origin, its cubic scale equation has at most one root since \(K\ne0\). Otherwise two actual points determine its rational plane, with a primitive coefficient vector \((a,b,c)\) of polynomial height; permute coordinates so \(c\ne0\). Eliminate \(z_3\) to get
\[
         F(z_1,z_2)=Kc^3,\qquad F(X,Y)=c^3(X^3+Y^3)-(aX+bY)^3.
\]
This is an integer homogeneous binary cubic with nonzero polynomial-height right side. For irreducible \(F\), use [Evertse, Theorem 6](https://ir.cwi.nl/pub/2463/2463D.pdf) in the uniform Thue–Mahler bound on primitive pairs, with primes restricted to those dividing the nonzero right side (or change its sign for the positive normalization); any common divisor of a pair has its cube dividing that right side. The resulting bound depends exponentially only on the number of distinct primes and is \(L\), not on an uncontrolled field discriminant. A reducible \(F\) with at least two distinct rational linear factors is paid by their signed divisor values and a linear solve. With a single linear factor and an irreducible quadratic factor, fix the signed linear-factor value (a divisor) and the quadratic value; the quadratic is nonconstant on that affine line since the rational direction cannot be its zero. These statements include nonprimitive content by clearing it first.

The remaining possible \(F\) proportional to one linear cube is an already paid anchor exception: if \(ab\ne0\) comparison of the mixed coefficients forces the cube to be exactly \(-(aX+bY)^3\), impossible since \(c\ne0\). If \(a=0\) or \(b=0\), the only way one diagonal coefficient vanishes gives the exact coordinate cancellation and \(K=z_i^3\). Thus any such supplied central plane costs \(L\) off the fixed anchor exception, including its smooth genus-one sections.

## 2. Affine planes with a simple rational infinity point, any fixed deformation

At infinity the plane section intersects the smooth projective Fermat cubic \(z_1^3+z_2^3+z_3^3=0\). Its rational points are the three permutations of \((1:-1:0)\), by the classical exponent-three Fermat theorem. Thus a simple rational infinity point forces, after permutation, plane equation
\[
                         a(z_1+z_2)+c z_3=d,\qquad c\ne0 .
\]
Indeed its normal has the first two coefficients equal, and if \(c=0\) the line at infinity is the tangent flex \(z_1+z_2=0\), meeting in order three, not one. If \(a=0\) the plane fixes \(z_3\), giving the binary receipt already used for (1). If \(ac\ne0\), put \(s=z_1+z_2\). The exact identities are
\[
 3s z_1z_2=s^3+z_3^3+\kappa(s+z_3)-K,\qquad z_3=(d-as)/c .
\]
Each \(s\ne0\) divides \(d^3+\kappa d c^2-Kc^3\) by reduction of the cleared identity modulo \(s\). The latter is nonzero off the globally paid anchor exception \(K=f(d/c)\). A given \(s\) fixes \(z_3,s z_1 z_2\), hence the pair up to two orders. If the supplied plane height was not bounded, any two distinct actual pairs \((s,z_3)\) determine its primitive triple \((a,c,d)\) with coefficients of polynomial height by a cross product. If there is only one pair, there are at most two actual ordered triples off the exception. A possible \(s=0\) also forces that exception. This is an \(L\) bound for **any** menu plane with simple rational infinity point, even when the other two infinity branches are a nonrational conjugate pair.

## 3. Same-sign flex planes, including all squarefree named sums

Now take the unsolved single-infinity geometry in the rational flex direction, \(z_1+z_2=s\) with \(s\ne0\) an actual named integer. Here assume \(z_1,z_2\) have the same weak sign, as for the two genuine negative-score roles after a positive original head on the usual positive tail. For an opposite-sign pair this interval argument is not available. Then any possible last root \(z\) is in the real condition
\[
                      |f(z)-K|\le |s|^3+|\kappa s| .
\]
The whole such set has diameter \(O_\kappa(|s|)\): for two real values at separation \(h\), the cubic terms differ by at least \(h^3/4\), while the linear terms differ by at most \(|\kappa|h\). All actual \(z\) also satisfy \(f(z)\equiv K\pmod{|s|}\) by the same product identity above. One residue class therefore gives only \(O_\kappa(1)\) such integers, without any hypothesis relating \(|s|\) to \(M\).

Let \(\Delta=-4\kappa^3-27K^2\). Apart from \(\Delta=0\), a finite list of \(K\)'s giving only \(O_\kappa(1)\) possible actual heads at fixed \(C\), the resulting per-plane upper is
\[
 L\prod_{\substack{p\mid\Delta,\ p^e\parallel |s|\\ e\ge2}}
       p^{\min(e-1,\ 2v_p(\Delta))}.
 \tag{2}
\]
Indeed at most three roots are possible mod \(p\). At \(p\nmid\Delta\), each root is simple and lifts uniquely to every depth. For the second bound at \(p\mid\Delta\), put \(d_p=v_p(\Delta)\). If \(e\le2d_p\) trivial counting gives at most \(p^{2d_p}\); otherwise the resultant identity between \(f(Z)-K\) and its derivative gives \(v_p(f'(z))\le d_p\) at every root mod \(p^e\). Quantitative simple-root Hensel gives a \(p\)-adic root at distance at most \(p^{-(e-d_p)}\); there are at most three such roots and at most \(p^{d_p}\) residues within each distance. Combining this bound with the at most \(3p^{e-1}\) trivial lifts proves (2). A given \(z\) gives at most two ordered pairs by the product identity. Thus **all squarefree \(s\)** are paid, not only \(s\) coprime to the discriminant, and likewise every \(s\) whose bad deep factor in (2) is subpower. If \(\kappa=0\), at a pure \(p^e\) chart with \(v_p(K)\ge e\) the exact root count is \(p^{e-\lceil e/3\rceil}\); otherwise it is zero unless \(v_p(K)=3m<e\), then it is \(p^{2m}\) times the unit cube-root count at depth \(e-3m\). This confirms a genuine potentially large residue ambiguity not removed by the short real interval alone.

For pure cubes with \(s\ne0\) set \(z=z_3\) and \(B=432s^3(4K-s^3)\). There is also the exact bounded-height Mordell model
\[
                   Y^2=X^3+B,\qquad X=-12sz,\quad Y=36s^2(z_1-z_2).
\]
Exclude \(B=0\), when this is a geometric-genus-zero section handled by the prior theorem. If the squareclass of \(B\) or the cube class of \(-B\) comes from a **fixed** finite family of rational classes independent of \(M\), then respectively a fixed quadratic or cubic field contains the nonzero rational 3- or 2-torsion point of this model. For 3-torsion, the tangent at \((0,\sqrt B)\) is horizontal and triples the intersection; for 2-torsion take \((\sqrt[3]{-B},0)\). [Dujella, Theorem 1.1](https://arxiv.org/html/2312.03655) is a fixed-number-field bound for bounded canonical height in the presence of such torsion; apply it with polynomial \(M\) height dominating both the equation and the actual points. This is \(L\) per actual plane. It is not valid with an uncontrolled moving torsion field: the constant is allowed to depend on that field.

For a simultaneous menu of \(J\) such supplied planes at each actual head, the total per-score mass bounded by these receivers is \(L(J+1)n\). The exceptional-head cost is only once. They do **not** resolve general noncentral irreducible-infinity affine sections, opposite-sign flex short intervals, or the deep \(p\)-power flex tails without an additional torsion class or other arithmetic input. The [regression](../experiments/check_support_anchored_cubic_plane_terminals.js) checks the exact affine divisor, central elimination, flex interval and precise prime-power root identities.
