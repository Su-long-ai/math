# Two actual five-root cofactor cubics cannot share a raw carrier

**Result:** two independently supplied implicit degree-at-most-three cofactor-plane forecasts, using the same true opposite quartet and the same actual fifth head but the two different negative-slot recuts, have total hit count
\[
                      L\bigl(n^5+n^{5/2}\sqrt T\bigr).
\]
The second term is an explicit fixed-gap flex and is negligible on any fixed-power excess. This proves a joint receiver on the original stock, not that a general excess supplies the two forecasts. In particular it removes the single-recut non-torsion obstruction whenever such a second cubic is available, without needing a genus or torsion hypothesis for either plane curve.

Fix an integral cubic \(F(x)=a x^3+b x^2+c x+d\), \(a\ne0\), a true \(n\)-point integer alphabet of polynomial ambient height, \(L=H^{o(1)}\), and the actual full eighth moment \(T\). Name the opposite physical quartet and a fifth physical head \(h\). Its remaining raw points are \(z,u,v\), with exact nonzero directed level
\[
 S=F(h)-F(z)+F(u)-F(v).
\]
The two genuine physical forecasts concern respectively
\[
        (X,Y)=(Q(h,z),Q(u,v)),\qquad
        (X',Y')=(Q(h,v),Q(u,z)),\qquad
        Q(x,y)=a(x^2+xy+y^2)+b(x+y)+c.
\]
Each polynomial may be chosen arbitrarily at this prefix, and may be reducible. This is not a claim about modular fits, dependent measures, or forecasts allowed to read any of the three hidden raw roots. Work on the original chart of nonzero scores and cofactors in both recuts; the usual zero costs are \(L(n^4+n^2\sqrt T)\) by the binary divisor count. Alternatively, state the bound just on that chart.

## 1. The actual first boundary and the three wrong-slot points

We use the notation and exact factorization of the [second cubic boundary note](https://github.com/Su-long-ai/math/blob/be4e1873842cdc40d12368b00dcf09274b93acc3/notes/support-cofactor-boundary-second-factor.md):
\[
 K_h(Q(h,z))=J_h(z)B_h(z),\qquad
 J_h(z)=S-(h-z)Q(h,z)=(u-v)Y.
\]
Off \(L\) actual heads per given opposite quartet, \(J_h,B_h,K_h\) are irreducible rational cubics and \(J_h,B_h\) are coprime. The exceptional heads cost \(Ln\) completions per quartet. An irreducible first plane component with nonzero constant \(Y\)-slice \(P(X,0)\) not divisible by \(K_h\) is already priced by the direct resultant: \(Y\) divides both \(P(Q(h,z),0)\) and \(J_h(z)\), whose polynomial resultant in \(z\) is nonzero. A literal \(Y\) factor is discarded on the nonzero chart. Thus an unpaid first component of degree at most three is a cubic with
\[
                               P(X,0)=c_0 K_h(X),\quad c_0\ne0.      \tag{1}
\]
It can be assumed geometrically integral, since otherwise rational points lie in boundedly many intersections of conjugate geometric components. For the arithmetic steps, if necessary choose the same cubic with polynomial-height coefficients by interpolation through more than nine true projected hits; at most nine are already paid by the exact cofactor norm and the cubic score. This retains (1) since the interpolated cubic is a scalar multiple of the original. Components of degree below three cannot satisfy (1).

Let \(C\) be the projective normalization of that curve, of genus zero or one. Over each of the three simple affine points \(Y=0, K_h(X)=0\), the upper equation \(Q(h,z)=X\) has two distinct \(z\)'s in that point's residue cubic field: the \(J_h=0\) root \(z_J=h-S/X\) and the \(B_h=0\) root \(z_B=-h-b/a-z_J\). The base points are smooth and transverse to \(Y=0\), because \(P_X(X,0)=c_0 K'_h(X)\ne0\). The quadratic upper cover is split unramified at each of the three locations over its residue field. On the wrong (\(z_B\)) lift, the genuine lower gap \(g=J_h(z)/Y\) has a simple pole, while \(h,z\) are finite.

If the upper cover is geometrically integral, all three wrong points occur on it as one cubic Galois orbit. This always holds when \(C\) has genus one: a geometric splitting would give a nonconstant rational \(z\) on \(C\) with \(Q(h,z)=X\), so \(\deg(X)=2\deg(z)\le3\) and \(z\) would have degree one, impossible. If the cover splits geometrically over a genus-zero \(C\), an actual rational nonbranch hit selects a rational component (otherwise there are no such hits). On a rational component the three wrong points occur either all together or not at all, by their cubic Galois orbit. If none occur, the original [rational cofactor-plane pricing](https://github.com/Su-long-ai/math/blob/899f69ad98e2b4b256e01d8821c541cd98190eb9/notes/support-tied-rational-cofactor-cubic-punctures.md) applies: two or more geometric infinity places on \(C\) directly pay its true integral plane points, and one infinity place makes \(z\) affine in the parameter and \(g=J_h(z)/Y\) a constant. The latter is its actual fixed-gap flex, of total weight \(Ln^{5/2}\sqrt T\); it is paid by the exact shared-head/shared-gap second moment, not by claiming a uniform Mordell bound. Finite exceptional places in these projections give boundedly many \((X,Y)\) and hence \(L\) true completions per prefix.

Consequently it remains to consider a geometrically integral upper component with three wrong points, each of residue degree three and with the true \(g\) of pole order one.

## 2. The six genuine raw places and their two complex directions

Add the actual lower midpoint \(M=3a(u+v)+2b\), using
\[
    M^2=12aY-3a^2g^2+4b^2-12ac,\qquad u-v=g.                       \tag{2}
\]
The resulting raw function field gives the actual four-root curve with \(h\) fixed. At each wrong upper point the radicand in (2) has a pole of order exactly two and has leading residue
\[
                      (M/g)^2=-3a^2
\]
in its cubic residue field. In particular the midpoint extension is unramified and has two distinct geometric points there. If (2) were geometrically split, a true rational row with \(M\ne0\) would select a unique geometric component and force that component to be rational: after taking the actual smooth upper normalization, the point is on only one of the two branches away from \(M=0\). This would give a rational-function square root on the upper component; its regular unit ratio with \(g\) at a wrong point would place a square root of \(-3a^2\) in a cubic field, impossible. Thus as soon as there are such physical rows, the raw cover in the unpaid case is geometrically integral. The case \(M=0\) itself gives only boundedly many points because the radicand is a nonzero rational function of bounded degree and has the exhibited poles.

There are now six different geometric points of the smooth projective raw curve, two over each wrong upper point. At each both \(u\) and \(v\) have simple poles: their leading terms cannot cancel when \(M/g=\pm a\sqrt{-3}\), since solving (2) for the two leading raw terms would require \(M/g=\pm3a\) for either cancellation. The true equality \(F(u)-F(v)=J_h(z)\) has no pole of order three there, so the leading ratio \(u/v\) is a cube root of unity. It is not \(1\), since \(u-v=g\) has a genuine simple pole. Therefore the two ratios are \(\omega,\omega^2\). The midpoint involution interchanges them, either directly from (2), or by the exact transformation
\[
             (u,v)\longmapsto(-v-2b/(3a),\,-u-2b/(3a)).
\]

In the **actual swapped recut** both \(X'=Q(h,v)\) and \(Y'=Q(u,z)\) have pole order exactly two at each of these six raw points, because \(h,z\) are finite and \(a\ne0\). Their leading ratio is \(v^2/u^2\), hence the raw projection to projective \((X',Y')\) sends three distinct geometric points to each direction
\[
                \Omega_+=[\omega:1:0],\qquad \Omega_-=[\omega^2:1:0]. \tag{3}
\]
This uses two genuinely swapped slots, not the same recut with an unrelated normalization.

## 3. A degree-four map cannot have those six ramification receipts

Suppose an irreducible second plane polynomial of degree at most three contained the swapped plane image of the first raw component. It would contain both points in (3). The line at infinity intersects its actual (not the full supplied reducible) image component in total degree at most three. Thus at least one of the two different points has intersection multiplicity one. It is a smooth transverse infinity point of that plane image, so \(Y'\) has a simple pole on the image normalization there. But each of the **three** distinct raw points above it has \(Y'\) of pole order two. Each therefore has ramification index two in the finite function-field map to the image normalization. This forces degree at least six.

On the other hand that function-field degree is at most four. Given the generic target coordinates \(X',Y'\), solve the known quadratic \(Q(h,v)=X'\) for the first hidden root \(v\) (at most two choices). From the exact level then read \(u-z=(S-F(h)+F(v))/Y'\). Its cofactor \(Q(u,z)=Y'\) is a genuine quadratic in the remaining midpoint (at most two choices). Here \(Y'\) is not identically zero, as certified by the poles above. This contradiction proves that no full raw component of the first unpaid cubic is contained in the second forecast. It even shows that its swapped plane image has degree \(\ge4\), with no condition on the geometric genus of that image.

Each raw locus in the three hidden coordinates is cut out by the exact cubic level and a polynomial of degree at most six. On the nonzero chart it is at most a curve: the cofactor plane projection of the raw level surface is dominant, by first choosing the upper hidden root then varying the nonconstant complementary cofactor along its nonzero score curve. Thus its component degrees are bounded by \(18\), and the two supplied forecasts have only boundedly many common raw points when no component is shared, by Bézout. Count these over the \(n^4\) actual opposite quartets and \(n\) actual fifth heads. Combine the already paid arithmetic branches in §1 to obtain the stated \(L(n^5+n^{5/2}\sqrt T)\). No prime, curve label, or hidden endpoint was inserted at an earlier stage. The condition “both forecasts on the same true fifth head” is essential to this proof.

## 4. A reproducible high-genus diagnostic (not needed for the count)

The real non-torsion eight-root example from the [one-plane note](https://github.com/Su-long-ai/math/blob/899f69ad98e2b4b256e01d8821c541cd98190eb9/notes/support-tied-rational-cofactor-cubic-punctures.md) satisfies the full six-place geometry. In its upper elliptic normalization the first midpoint ramification numerator is \(N_0+N_1z\) with
\[
      N_0=4Y^3-X^3-88X-1936,\qquad N_1=3X^2+88X .
\]
Its norm over the actual \(z\)-cover is \(N_0^2-N_0N_1+(1-X)N_1^2\). Dividing by \(Y^2\), the known cancellations at the active three points, gives a degree-twelve polynomial squarefree and coprime to \(Y\) already modulo \(13\), and also in nine other tested characteristics. The midpoint radicand has pole orders two at the three wrong points and order six at upper infinity (its leading term would cancel only if \(X_{\rm lead}^3=4Y_{\rm lead}^3\), impossible over the rationals), hence twelve simple zeros here. The full raw normalization has genus seven by Riemann–Hurwitz. [Exact finite-polynomial regression](https://github.com/Su-long-ai/math/blob/c206384e231dc0f05ca74cbfce3c7de640d327e1/experiments/check-native-double-recut-midpoint-genus.js). The proof above is the pole-order proof, not a large-genus premise or an inference of asymptotic density from this fixture.
