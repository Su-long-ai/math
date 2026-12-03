# Non-pure cubic rainbow: genuine old quartic \(j\) and discriminant holonomies

**Proved.** For a fixed depressed cubic \(f(X)=X^3+\kappa X\) with \(\kappa\ne0\), the original transverse binary quartic has an exact rational-field lift whose Jacobian \(j\) and discriminant classes reduce to the actual labeled large prime \(q\) on the original edge. A fixed exact \(j\) has subpower true targets; a subcritical menu of \(j\) values at the old \(q\) can be erased from the thick positive graph. Moreover the genuine weighted small-\(R\) rainbow can keep **two independent exact square holonomies**, those of \(j\) and of its Jacobian discriminant, on each of the upper and lower binary sides. The pure case of constant \(j=1728\) is the separate [CM case](support-native-rainbow-binary-fixed-cm-palette.md).

A general fixed integer cubic \(aX^3+bX^2+cX+d\) can use this formulation after the affine integer root coordinate \(X'=3aX+b\), a fixed scalar multiplier and a constant shift: the depressed coefficient is \(9ac-3b^2\). Exclude the bounded primes dividing the fixed coordinate/scalar denominators or \(\kappa\). Use the original positive carrier construction with its signed masks on this normalized score from the start; a previously frozen signed mask on an unshifted score is not automatically a mask for its translate. The true difference scores, pad normalization and binary score divisor lifts are as before under the fixed affine change.

## 1. Exact invariants of the actual quartet

For the upper (or lower) true binary edge \((x,u;a,b)\) keep the integer data
\[
 L=x+u-a-b,\quad U=x^2+u^2-a^2-b^2,\quad
 h=f(x)+f(u)-f(a)-f(b),\quad K=(x-a)(x-b)(u-a)(u-b).
\]
Define
\[
 K^\dagger=K+hL/3,\qquad
 \Lambda_\kappa=(L^2+2\kappa)^2+3U^2=12K^\dagger+4\kappa^2.
\]
This comes from \(12K=L^4+3U^2-4L(h-\kappa L)\). The exact real point \((L,3U)\) lies on
\[
 y^2=-3l^4-12\kappa l^2+36K^\dagger .
\]
The quartic reduces to the native binary quartic at the original marked \(q\mid h\), since \(K^\dagger=K\) there. No vanishing of exact \(h\) was imposed. The two roles of \(q\) and of the eventual small \(R\) remain separate.

For the usual binary invariants and Jacobian normalization use [Fisher, *On binary quartics and the Cassels–Tate pairing*, §2, equations (1)–(2)](https://link.springer.com/article/10.1007/s40993-022-00376-z). Substitution gives
\[
 I=144(\kappa^2-9K^\dagger),\qquad
 J=3456\kappa(\kappa^2+27K^\dagger),\qquad
 j=1728\frac{4I^3}{4I^3-J^2}
  =\frac{64(3\Lambda_\kappa-16\kappa^2)^3}
         {\Lambda_\kappa^2(\Lambda_\kappa-4\kappa^2)} .
\]
In fact \(4I^3-J^2=-2^8 3^9\Lambda_\kappa^2(\Lambda_\kappa-4\kappa^2)\). The exact quartic, and its Jacobian, are smooth precisely when the factors in that denominator are nonzero. The real quartet supplies a genuine point on it. For the Jacobian \(Z^2=X^3-27IX-27J\), the cubic factors exactly as
\[
 (X-72\kappa)\big[X^2+72\kappa X+1296(\kappa^2+27K^\dagger)\big].
\]
The discriminant squareclass, whether computing the quartic discriminant or the displayed Jacobian discriminant, is
\[
 [\Delta]=[-(\Lambda_\kappa-4\kappa^2)].
\]
Equivalently the second factor's discriminant class is \([-3K^\dagger]\). At the marked \(q\) of good reduction the Jacobian has the same rational 2-torsion point, and its other two 2-torsion points are rational exactly when \(\left(\frac{-3K}{q}\right)=1\). This uses the literal \(K\) from the actual four roots. It identifies an observable of the genuine original \(q\)-elliptic model, not its total group order.

## 2. Original-weight exact and \(q\) fibre cuts

At fixed exact \(\Lambda_\kappa\) the true pairs \((L,U)\) are subpowerly bounded, by the Eisenstein norm of \(L^2+2\kappa+\sqrt{-3}U\); the zero norm gives only the same bounded set of ordinary moments. For a fixed real source, the linear sum and square sum then give at most two target pair lifts, and the exact other score at fixed \(t\) gives the usual divisor bound. For \(\kappa\ne0\), the rational \(j\)-map above has degree three, so fixing its exact value costs only three such norm fibres. The finitely many exact small \(\Lambda_\kappa\)'s, including all real cases \(\Lambda_\kappa\le 16\kappa^2/3\), have fifth-scale or smaller total cost in the original \((p,q)\) graph (choose both physical source pairs freely, use the norm fibres on the target, and attach \(p,q\) to the original nonzero \(t,h\)). We may trim these so that all squareclass representatives used below are positive after removing known fixed signs.

The bad \(q\) modes can be removed on the true *thick* graph too, by a different bound. Fix a source record and a real eligible \(q\). The target upper binary score \(C\) in \(\mathbf F_q\) is the source's upper binary score and is nonzero by signed score privacy. Its actual target sum \(s\) is nonzero and its target square sum is
\[
 T=\frac{s^2-2\kappa+2C/s}{3}.
\]
Then for any fixed \(\lambda\bmod q\), multiplying \(((S-s)^2+2\kappa)^2+3(A-T)^2-\lambda\) by \(s^2\) gives a degree-six polynomial in \(s\) with nonzero leading coefficient \(4/3\) (\(q>3\)). It has at most six roots and each target sum/score gives at most two ordered target residue pairs. The actual globally root-injective old \(q\)-mask and the exact opposite score give \(O(D)\) true record lifts per \(\lambda\), with the same bound on the lower side. Thus \(\Lambda_\kappa\bmod q\) in \(\{0,4\kappa^2,16\kappa^2/3\}\) costs \(n^{o(1)}\) targets per old source and that \(q\), and at most \(n^{1+o(1)}\) over the whole old prime bank. This is power-small on old dense \(N_t\ge n^{1+\eta}\) cells; select smoothness and nonzero \(j\) on the positive graph before doing the same signed test. It is not an unproved global fifth-scale bound on \(q\)-singularity. A menu of \(J_0\) \(q\)-values of \(j\) similarly costs \(\ll J_0 D\) per source and prime, because the rational \(j\)-map has three-to-one maximum fibre away from the poles. In particular subcritical-size \(J_0\ll n^{\eta-\varepsilon_0}\) such menus are paid on those thick cells.

## 3. Distinct actual branch polynomials for two squareclass channels

The exact squareclasses \([j]\), \([\Delta]\) and their product may be represented, after harmless fixed signs that cancel in every holonomy, by
\[
 F_i^{(1)}=(3\Lambda_i-16\kappa^2)(\Lambda_i-4\kappa^2),\qquad
 F_i^{(2)}=\Lambda_i-4\kappa^2,\qquad
 F_i^{(3)}=3\Lambda_i-16\kappa^2.
\]
Here \(\Lambda_i\) means the actual \(\Lambda_\kappa\) against source pair \(i\), viewed as a polynomial in the two unknown target roots. For any one of the three families, branches for all distinct source pairs are pairwise disjoint after a generic true target-coordinate specialization. Here is the needed geometry, including why subtracting the constants does not introduce a shared component.

In target moment coordinates \(s=a+b,\ T=a^2+b^2\), each shifted norm \(\Lambda_i-c\) with \(c\in\{4\kappa^2,16\kappa^2/3\}\) is
\[
 3(T-A_i)^2+\big((s-S_i)^2+2\kappa\big)^2-c .
\]
It is geometrically irreducible: as a quadratic polynomial in \(T-A_i\), the other quartic factor is not a square in \(\overline{\mathbf Q}(s)\), having simple roots from at least one of its two different quadratics \((s-S_i)^2+2\kappa\pm\sqrt c\). Even if one constant is zero, the other quadratic has two simple roots. Distinct source moments or different constants give different curves (compare \(T^2,T,s^3\) and then the constant). The raw map \((a,b)\mapsto(s,T)\) is finite of degree two, étale off \(a=b\), with branch \(2T=s^2\) in the moment plane. No shifted norm curve is this branch divisor. Therefore their pullbacks are reduced and pairwise coprime: at the generic point of each pulled component the finite map is unramified, and a common component would map to a common divisor of distinct moment curves. Their leading coefficients as polynomials in \(b\) are nonzero constants, so a pulled component cannot be vertical. After fixing the true \(a\), the distinct pulled factors remain squarefree and pairwise disjoint outside \(O_k(1)\) actual specializations, by their nonzero discriminants and resultants.

## 4. Apply the original trace count to both channels at once

For each of these three separate families run the [square-holonomy argument](support-native-rainbow-square-holonomy-many-source-cut.md). The \(k-1\) independent relative class equations at fixed true first target root still give a connected \(2^{k-1}\)-sheet Kummer curve. The largest tag has degree at most eight and height \(O(M^8)\), twice the original norm. In the same primitive-plane construction \(d=k-1\), projective degree is between \(2^d\) and \(8\cdot2^d\), and the true rational point height is \(O_k(M^{8d+1})\). Binyamini–Cluckers–Kato Theorem 1 from that note therefore gives exponent \((16d+2)/2^d\) before polylogarithms and the true exact-score lift, which can again be made arbitrarily small by choosing fixed \(k\). Nothing in this BCK application treats a whole record as a one-dimensional algebraic curve: one actual binary target root is exposed, and only its physical mate \(b\) is counted by Kummer; the other true pair is charged by the native exact score.

Fix two actual targets and bucket common source neighbors by their relative squareclass for the chosen family. The same first-moment \(N^3\), higher-moment \(N^{k+1}nM^\varepsilon\), and Hölder calculation bounds the class-trivial old four squares by \(N^4(nM^\varepsilon/N)^{1/(k-1)}\). A menu depending on those two exposed targets costs its size. Use exact old weights \(n^{-12+o(1)}\), old density and test scale \(R\), with \(C_0\varepsilon\ll\eta\) and \(4\theta<\eta/(2(k-1))\) as in the predecessor. The union of the three exceptional holonomies, on either actual binary side, is still a power-small absolute deletion from the original signed fourth trace. Thus on the retained true private four-distinct-\(q\) squares both \(\mathcal H_j\) and \(\mathcal H_\Delta\) are nontrivial **and their product is nontrivial**. In other words these two exact rational squareclasses are linearly independent on each binary side. This conclusion does not compare the upper-side holonomies to the lower-side ones.

[Exact regression](../experiments/check_support_rainbow_nonpure_j_disc_holonomy.js) uses \(f=X^3-X,\ p=101,\ t=1999800\) and the actual private rows
\[
 (202,1019;1021,2),\ (217,1169;1171,17),\
 (233,1329;1331,33),\ (779,6789;6791,579).
\]
The four genuine transverse marks are \((1093,3691,877,1229)\). The script verifies the old masks and original/recut ports, both invariant formulas, reduction at each actual \(q\), and exact \(q\) 2-torsion splitting. Upper holonomy independence is witnessed by valuation parities \((1,1)\) at \(23\), \((1,0)\) at \(73\); lower by \((1,0)\) at \(7\), \((0,1)\) at \(67\). These witnesses avoid any ambiguity from the fixed quadratic field as well.

**Limits.** The exact \(j,\Delta\) holonomies are not the old rational \(H,Q\) phases; this is a higher-order restriction on the same real support, not an upper for arbitrary exact squareclasses or a new lower for a random extra edge twist. Distinct exact \(j\)'s can coincide modulo different primes. The scalar eighth target remains open.
