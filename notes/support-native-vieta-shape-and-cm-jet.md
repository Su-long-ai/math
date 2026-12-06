# The actual Vieta shape receiver and the two-digit CM secant cancellation

This follows the [exact Vieta quadratic partners](support-native-vieta-quadratic-partners.md) and the [literal old native matching](support-native-matching-pair-quotient-energy.md). The first result holds for any fixed depressed integral cubic. The second uses pure cubes; it computes a p-adic jet on the **same four true physical roots** and the **same old prime dividing their actual score lag**, with no auxiliary calibration curve. Neither statement supplies a short phase-name menu or closes the scalar eighth moment.

## 1. Exact projective direction of the Vieta point suffices at fixed \(t\)

Write \(P=(x,y)\), \(Q=(x',y')\), \(u=x-x'=gp\), \(v=y-y'=gq\) with \(g>0\), \((p,q)=1\), \(h=p+q\), \(V=p^3+q^3\ne0\). Write \(X=x+x'\), \(Y=y+y'\) and \(t=f(x)+f(y)-f(x')-f(y')\ne0\). The actual rational Vieta point \(R\) has
\[
 2V R_x=(V-3p^3)X-3p q^2Y,\qquad
 2V R_y=-3p^2qX+(V-3q^3)Y.
\]
Suppose its exact rational projective direction \([R_x:R_y]=[a:b]\) is specified in primitive integer coordinates. For \(a+b=0\) (or if \(R=(0,0)\)) use the already proved fixed-\(t\) zero-\(\ell\) receiver; this special case is not omitted. If \(a+b\ne0\), put
\[
 d=bp-aq,\qquad U=bV-3p^2d,\qquad Z=-aV-3q^2d .
\]
The condition on the two ordinary midpoints is \(UX+ZY=0\). The homogeneous binary forms \(U,Z\) have no common geometric projective zero: when \(V\ne0\) the matrix of the Vieta map has determinant \(-2V^2\), whereas with \(V=0\) both forms can vanish only if \(d=0\), which would force the rational ratio \([a:b]\) to satisfy \(a^3+b^3=0\). Therefore \(G=\gcd(U,Z)>0\) divides the product of the two fixed nonzero resultants on the two affine charts. To see the valuation claim, for each prime one of the primitive coordinates \(p,q\) is a unit and its chart's ordinary resultant bounds the valuation of the common divisor; the product works for all primes. The two resultants have polynomial height in a prescribed shape of polynomial height.

Write \(X=(Z/G)J,\ Y=-(U/G)J\) for an integer \(J\ne0\), noting \(X,Y>0\). Direct expansion gives
\[
 pZ^2+qU^2=V F,\qquad
 F=V(pa^2+qb^2)+3pqd^2,\qquad
 4G^2(t/g-\kappa h)=V(g^2G^2+3J^2F).                       \tag{1}
\]
Choose \(g\mid t\), choose \(G\) from the fixed resultant divisor list, then choose \(h\mid 4G^2t/g\) (use \(h\mid V\)). If \(t/g-\kappa h\ne0\), (1) reads \(V\) by divisors, then \(p,q\) from \(V/h=p^2-pq+q^2\) and \(p+q=h\). When the residual is zero, \(J^2\mid g^2G^2\), hence \(J\) comes from a divisor list, and \(F\) is specified by (1). After \(q=h-p\), \(F\) is a quartic in \(p\) with coefficient \(-3(a+b)^2\) at degree four, so there are at most four choices. In either case \(F=0\) is precisely the already paid zero midpoint-norm locus (\(pX^2+qY^2=0\)); otherwise the last equation reads \(J^2\) and both actual pairs. This pays any prescribed menu of actual projective Vieta shapes at the true fixed-\(t\) fibre scale. It does not identify a projective congruence with a rational shape.

For pure cubes in particular, a **specified exact cubic class of the Vieta point's own score** \(S=f(R_x)+f(R_y)\ne0\) also leaves only \(M^{o(1)}\) actual lags at fixed \(t\). Indeed write \(S=d_0z^3\) with a cube-free positive \(d_0\) and a signed rational \(z\). Its height and the heights of \(R\) and \(z\) are polynomial. Then \((R_x/z,R_y/z)\) lies on the genuine rational Fermat twist \(X^3+Y^3=d_0\). The [uniform CM twist packing](support-native-matching-kummer-group.md#2-a-fixed-cubic-class-has-only-a-subpower-of-actual-scores-uniformly), including the height lower bounds in [Voutier–Yabuta](https://arxiv.org/pdf/1305.6560), bounds its polynomial-height rational points by \(M^{o(1)}\). Only the shape part is used here, not the integer scale uniqueness used for actual matching edges in that note. Pure \(S=0\) gives \(\ell=0\) and is already covered. As a consequence the real thick \(t\)-bin in the quadratic-partners note can also be restricted to logarithmically many independently prescribed-by-extraction (not externally named) Vieta cubic classes: at each greedy choice each class in the existing span removes only a subpower number of genuine candidates. The same actual root privacy ledger applies.

## 2. Exact p-adic order and leading digit on the genuine pure native secant

Assume \(\kappa=0\), and let \(r_0>3\) be an actual old prime \(r_0\equiv2\bmod3\) with \(r_0\mid t\), common unit residue class \(s\bmod r_0\), and on which the two actual pairs are distinct natively with disjoint head and tail roles. Write \(\nu=v_{r_0}(t)\). Then \(W=u^3+v^3\) is a unit: if \(u+v=0\bmod r_0\), the ordinary pair sum and the unit cubic score would fix the unordered native pair, and the disjoint roles would fix its order; the factor \(u^2-uv+v^2\) has no other zero in nonzero projective direction. In the notation of the quadratic-partners note use the actual line \(L(z)\), \(F_0(z)=L_x(z)^3+L_y(z)^3\) (without its prior factor \(8\)), Vieta parameter \(r\), own-level score \(S=F_0(r)\), and \(w=\sqrt{1-4t/W}\in\mathbb Q_{r_0}\) the Hensel root near \(1\). Then \(F_0(w)=F_0(-w)=S\) exactly, \(S\bmod r_0=s\), and \(\varepsilon=1-w\) has valuation \(\nu\). All these scores have a unique unit cube root in \(\mathbb Q_{r_0}\). Use these branches for the map \(\Phi(z)=[L_x(z):L_y(z):F_0(z)^{1/3}]\) into the fixed \(E_1\), near \(w,-w,r\).

Let \(C=\Phi(1)+\Phi(-1)+\Phi(r)\) in that elliptic group, with its true flex origin. The points at \(w,-w,r\) are collinear after dividing all three by the same cube root \(S^{1/3}\); tangent coincidences obey the same group equation with multiplicity. Thus
\[
 C=[\Phi(1)-\Phi(w)]+[\Phi(-1)-\Phi(-w)].
\]
Each bracket is in the formal subgroup. With the invariant differential \(\omega=dX/(3Y^2)\) on \(E_1\) in affine coordinates, differentiation gives the exact pullback
\[
 \Phi^*\omega=(\Lambda/3)F_0(z)^{-2/3}dz,\qquad
 \Lambda= L_y L'_x-L_x L'_y=(x y'-x'y)/2 .
\]
This last determinant is a unit: proportional native pairs with the same unit score must have scale whose cube is one, and hence scale one in the inert field. The hypothesis says the actual ordered reductions are distinct.

The formal logarithm with this differential equals the sum of the two integrals on the small parameter discs:
\[
 \log_\omega C={\Lambda\over3}\int_w^1
       \big(F_0(z)^{-2/3}-F_0(-z)^{-2/3}\big)\,dz.
\]
This follows by adjoining the uniquely determined local cube roots on each disc, pulling back the translation-invariant form by the respective difference into the formal subgroup and matching the zero at the basepoint. Both integrands have integral Taylor coefficients at \(w\), by the unit score and Hensel implicit series for cube roots. Their difference has zero constant. The exact odd part is
\[
 F_0(z)-F_0(-z)=Wz(z^2-w^2)/4 .
\]
Therefore the coefficient of \(z-w\) in the integrand difference is \(-W w^2/(3 S^{5/3})\), and
\[
 \log_\omega C=
 -{\Lambda W w^2\over18 S^{5/3}}\varepsilon^2
                      \pmod {r_0^{\,2\nu+1}} .
\]
The Taylor remainder terms after termwise integration have valuations at least \(3\nu\) for degree two and at least \((j+1)\nu-v_{r_0}(j+1)\ge2\nu+1\) for degree \(j\ge3\); there is no division by an uncontrolled p-adic parameter. Since \(\varepsilon=4t/[W(1+w)]\), this proves the literal jet
\[
 \boxed{\quad v_{r_0}(\log_\omega C)=2\nu,\qquad
 {\log_\omega C\over t^2}\equiv
        -{2\Lambda\over9 W\,s^{5/3}}\pmod {r_0}.\quad}         \tag{2}
\]
Here \(s^{5/3}\) denotes the fifth power of the unique native cube root. The normalized log is an isometric parameter on the formal subgroup, since \(\omega\) has a unit linear coefficient in a smooth formal coordinate and \(r_0>3\). In the short Weierstrass form \(v^2=u^3-432\) of \(E_1\), the standard local parameter \(-u/v\) has half this leading logarithm, since \(du/(2v)=\omega/2\).

This is a double-order cancellation of the *actual* normalized trio, not a chosen replacement phase. The first surviving digit is proportional to the symmetric lag function \(\Lambda/W\): reversing the lag reverses both its numerator and denominator, and its normalization only depends on the common native class \(s\). Consequently it can be inserted as one literal additive or Mellin coordinate into the [no-extra-modulus-loss primitive projection](support-native-vieta-group-raw-primitive.md#4-extra-nonprincipal-additivemellin-phases-without-an-extra-modulus-loss), using the same genuine live subproduct and incidence weights. The joint positive norm still costs \(R^{-2}n^{-o(1)}\), not an extra factor for this coordinate. That lower neither gives an upper on the same kernel nor names its frequencies in advance.

In a number field generated by the three actual real cube roots (and, if desired, \(\omega_3\)), degree at most \(54\) and all the marked points have logarithmic heights \(O(\log M)\). At these inert factors the compatible unit cube roots used above are realizable simultaneously at a place: pick a basis of their cubic classes over the rationals, map its roots to the unique local cube roots, and use the rational multiplicative relations; adjoining \(\omega_3\) does not change those relations. Equation (2) already shows the algebraic point is nonzero whenever it has one genuinely live old factor. Independent Kummer eigenspaces of the two original nontorsion endpoint scores also certify the nonzero relation in characteristic zero, without needing independence of the Vieta score from its own two endpoint scores. At a live prime the algebraic Weierstrass \(x\)-coordinate of \(C\) has valuation \(-4\nu\). This does not pay the name of a prime before the real four roots have been exposed.

[Exact regression](../experiments/check_support_native_vieta_shape_and_cm_jet.js) tests the resulting homogeneous coefficients on real integer secants and checks the actual (not first-order-simulated) elliptic group addition at several values of \(v_{r_0}(t)\).

## 3. The exact rational leading-jet label reads the physical lag

Put \(\vartheta=\Lambda/W\) as a genuine rational number, not a phase residue. The same formula makes sense for nonpure \(\kappa\); only its elliptic formal-log interpretation in §2 needed pure cubes. In the unit-old-conductor matching with inert factors, \(\vartheta=0\) is impossible between distinct edges: proportional raw pairs with the same unit native score have equal actual reductions at every factor by invertibility of the cube map, hence give the same actual edge by global isolation.

**Fixed \(t\) and exact \(\vartheta\).** This pair of parameters gives subpower actual four-root lags for any fixed \(\kappa\), without a midpoint-norm exceptional deletion. Write \(\vartheta=A/B\) with \(B>0\), and retain \(p,q,g,h,V,X,Y\) from §1. The two exact identities are
\[
 p B Y-q B X=4g^2 A V,\qquad
 4(t/g-\kappa h)=g^2 V+3(pX^2+qY^2).
\]
Because \((p,V)=1\), the linear identity implies \(V\mid B^2(pX^2+qY^2)\), hence \(V\mid4B^2(t/g-\kappa h)\). Choose \(g\mid t\) and \(h\mid4B^2t/g\). For nonzero residual this determines \(V,p,q\) by subpower divisor choices and a quadratic equation, and the two original equations then give at most two midpoints (substitute the first: the quadratic coefficient is \(V/p^2\ne0\)). The matching has \(p,q\ne0\).

For zero residual, complete the square using \(pY-qX=4g^2V\vartheta\):
\[
 (X+4g^2\vartheta q^2)^2=-g^2p^2\big(16g^2\vartheta^2 p q+1/3\big).
\]
The rational \(Z=B(X+4g^2\vartheta q^2)/(g p)\) is an integer, since \(3Z^2\in\mathbb Z\) and a rational square's reduced denominator is itself a square. Therefore
\[
 3\,[Z-2gA(p-q)]\,[Z+2gA(p-q)]
                  =-B^2-12g^2A^2h^2\ne0 .
\]
If \(A=0\) this is impossible; otherwise the fixed integer on the right reads the two factors and thus \(p,q\). The previous midpoint readout applies. All integers used as divisor targets have polynomial height for bona fide supplied labels.

**Fixed actual endpoint \(P\) and exact \(\vartheta\ne0\), without \(t\).** Now \(p y-q x=2g^2V\vartheta\), so \(V\mid B(py-qx)\). The binary cubic \(V\) and the linear form \(B(py-qx)\) have no common projective zero since \(x,y>0\) and \(x^3+y^3\ne0\). Their two chart resultants give a fixed nonzero integer divisible by \(V\), using the same local chart argument as in §1. A divisor list and \(V=(p+q)(p^2-pq+q^2)\) read \(p,q\), then the displayed identity reads \(g\); this recovers the second actual edge. A zero label may have many proportional partners outside the unit inert matching, so that exclusion matters to the endpoint version.

Thus actual equality of two calibrated jet labels in the original weighted matching exact energy costs \(L B_2^2\): at each fixed \(t\) and common *exact* \(\vartheta\) there are at most \(L\) physical lags, and Cauchy on each fibre gives this bound. Nothing identifies the equal reductions of the jet at some old primes with equal rational labels.
