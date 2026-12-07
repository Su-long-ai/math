# True ordinary--quadratic--score moment lines at a nonzero original cubic level

**Unrestricted scalar theorem OPEN.** For the new triple of literal raw-row coordinates
\[
 (h,u,G)=\bigl(x-y-X+Y,\ x^2-y^2-X^2+Y^2,\ f(x)-f(y)\bigr)
\]
at exact \(C=f(x)-f(y)-f(X)+f(Y)\ne0\), every real affine line contains \(O(LM^{1/4})\) actual private rows, with \(L=M^{o(1)}\) and fixed depressed cubic \(f(z)=z^3+\kappa z\). The raw coordinates have height \(O(M)\), even though the moment coordinates have different degrees. This is enough for an exact rank-three area price at critical height, and does not assert that an arbitrary original positive graph has a short menu. The core is the explicit omission of raw affine lines and one-pole conics and the complete degree-three check, not an application of a planar curve bound at the moment-coordinate height.

## 1. Actual bounded-degree fibers and the rational boundary points

As usual \(j=x-y,\ r=X-Y,\ m=x+y,\ n=X+Y\), so \(h=j-r,\ u=jm-rn\). Use the actual chart \(jr(x-X)(y-Y)\ne0\), nonzero upper and lower chord scores, and the already paid fixed-gap norm gate. These ordinary private-row deletions are applied before new signs; no conditional replacement by raw ambient weights is used. The [Brandes--Wooley four-variable factor](https://arxiv.org/pdf/2602.02911), their cubic affine-diagonal identity from Theorem 1.1, reads in these coordinates
\[
                  12jr(x-X)(y-Y)=h^4+4\kappa h^2+3u^2-4Ch.                   \tag{1}
\]
This follows by their substitution \(x_1=x,x_2=Y,y_1=y,y_2=X\), with signed second moment \(u\) and cubic moment \(C-\kappa h\). No new moment equation is presumed to hold.

For fixed scalar parameters \((h,u,G)\), write the following polynomials in the unknown \(j\):
\[
 A(j)=\frac{j(4G-j^3-4\kappa j)}3=(jm)^2,\qquad
 D(j)=\frac{(j-h)(4(G-C)-(j-h)^3-4\kappa(j-h))}3=(rn)^2 .
\]
Then \((A-D)^2-2u^2(A+D)+u^4=0\). The polynomial is nonzero: degrees and leading coefficients are respectively
\[
   6,\ 16h^2/9 \quad(h\ne0);\qquad
   4,\ 4u^2/3 \quad(h=0,u\ne0);\qquad
   2,\ 16C^2/9 \quad(h=u=0).
\]
Nonzero gaps then bound the two midpoint choices geometrically. Thus the raw map to \((h,u,G)\) has bounded finite fibers, already over the algebraic closure. In particular the pullback of an affine line is a bounded-degree raw curve plus possibly isolated points. A real line with enough physical data for counting is rational with polynomial-height coefficients (two distinct integer moment points suffice); one-point lines have bounded fiber. Every geometric component contributing more than \(O(1)\) rational points is defined over \(\mathbb Q\), since otherwise such points lie in the intersection with a distinct conjugate component.

If \(G\) is constant along the line, the ordinary two binary score fibers give \(L\) actual rows. If \(G\) varies but both \(h,u\) are constant, (1) makes \(jr\) divide a fixed nonzero polynomial-height quantity; fixed gap pairs with true \(C\) again give \(L\). Otherwise write \(h,u\) as affine functions of \(G\) on the line. The right side \(Q(G)\) of (1) is a bounded-degree polynomial and \(j\mid G,\ r\mid G-C\). Clearing the forecast denominators, \(j\mid Q(0)\) and \(r\mid Q(C)\). If either fixed number is nonzero, a gap has a subpower menu, and the opposing gap is a linear polynomial in \(G\) dividing its shifted score. A nonzero intercept at that shifted origin gives another divisor bound; a constant gap uses the ordinary fixed-gap receiver, and a proportional gap fixes its cofactor and uses the positive quadratic norm of that chord. Thus all such lines cost \(L\). The only exceptional lines satisfy \(Q(0)=Q(C)=0\), i.e. both boundary points sit on the familiar single-chord moment quartic. The geometric bound below also covers those lines.

## 2. All raw components of degree at most three are paid

Use \(G\) nonconstant on the component; any component where it is constant lies in one finite fiber because \(h,u\) are affine in \(G\).

* **Affine lines and parabolic conics.** An affine line has polynomial raw coordinates of degree at most one; an absolutely irreducible conic with only one geometric infinity point has polynomial raw coordinates of degree at most two on its normalization. In a pair of real nonidentical polynomial raw coordinates \(p,q\),
\[
                  f(p)-f(q)=(p-q)(p^2+pq+q^2+\kappa)
\]
has degree \(2\max(\deg p,\deg q)+\deg(p-q)\) whenever the maximum is positive: the leading quadratic form is positive definite over the reals. Neither chord can be identical, since both its scores are nonconstant on the component. If \(h\) varies on the moment line then \(G\) is affine in the raw linear sum \(h\). A genuine affine raw line could not have \(G\) of degree one, and a parabolic conic would force both chords to have coordinates of degree at most one, contradicting its raw degree two. If \(h\) is constant and \(u\) varies, \(G\) is affine in the raw quadratic \(u\). For an affine line, degree at most two for \(G\) forces both chord gaps constant, which makes \(u\) at most linear and again forbids nonconstant \(G\). For a parabola, degree at most four forces any degree-two chord coordinates to have constant gap to meet that bound. One such pair exists, and then the other pair must have the same degree in its score \(G-C\), hence both gaps are constant. Thus \(u=jm-rn\) has degree at most two, contrary to the required degree four.

* **Other conics.** They have two geometric infinity directions. The raw plane is rational (three actual noncollinear points suffice), and projection to two suitable actual raw coordinates is linear and injective there. A smooth integral conic in that plane with at least five actual points has polynomial-height equation by interpolation; fewer is trivial. Its affine quadratic part has rank two, so completing the square gives a nondegenerate binary quadratic norm with polynomial-height coefficients and nonzero right side. The nonzero norm is essential (otherwise the conic is geometrically reducible). Use the fixed-degree ideal divisor and bounded-height unit count to obtain \(L\) integral raw points, including the indefinite case. This argument does not require a small fundamental unit.

* **Planar cubics.** Work on the actual raw affine plane and an absolutely irreducible plane cubic. The relation \(G=\alpha h+\beta\) when \(h\) varies, or \(G=\alpha u+\beta\) when \(h\) is constant and \(u\) varies, gives one cubic equation; the same relation with \(G-C\) gives the other, from the lower chord. If one leading binary cubic is zero, then either its two endpoint linear parts are equal (so the chord gap is constant) or both are zero. For varying \(h\), such a degree-at-most-two constraint cannot vanish on an irreducible cubic unless identically, but the score of a nonconstant affine chord with constant nonzero gap is genuinely quadratic, not affine. For constant \(h\), both gaps are constant if one is constant; hence \(u\) is affine on the whole plane and the same argument applies. Thus the two leading binary cubics are nonzero, and since their cubic equations vanish along the same integral plane cubic they are proportional. If \(x,y\) have dependent linear parts the upper leading binary cubic is a cube of one form; then the lower pair must also have dependent leading parts in precisely this direction (independent parts would give three distinct cube-root directions), contrary to the raw plane having rank two. Take \(x,y\) themselves as affine coordinates. The real projective symmetries of the three roots of \(x^3-y^3\) are the identity and the swap of \(x,y\): a real symmetry fixes the sole real root and permutes the conjugate pair, and three projective points determine it. Therefore the lower linear parts are a common scalar times \((x,y)\) or \((y,x)\). If \(h\) varies, the upper cubic has no quadratic term since its subtraction is affine; proportionality kills both lower affine translations by their two independent quadratic coefficients. The raw gaps are proportional and \(G\) is affine in \(j\). The nonzero-intercept divisor argument or the fixed-cofactor norm pays \(L\) rows. If \(h\) is constant, its actual identity holds on the whole plane, hence the lower leading gap equals the upper. In either of the two possibilities for the linear parts the leading cubic proportionality factor is now 1 (in the swap case the scalar is \(-1\), and \(f\) is odd). Subtract the two identical defining polynomials up to this factor: the original equation \(C\) holds identically on the full plane. Its quadratic coefficients kill both lower translations, and oddness now forces \(C=0\), excluded.

* **Nonplanar cubics.** A nonplanar geometrically integral degree-three curve is a rational normal cubic in its projective span. To read a polynomial-height rational parameter without assumptions on a normalization model, take two distinct actual rational points and use a small rational pencil of hyperplanes through their true secant. Its common divisor on the curve is these two points, so the residual pencil has degree one. Actual parameter pairs are the two values of its forms, of polynomial height. Each raw coordinate is a rational function of parameter with numerators and denominators of degree at most three. With seven actual distinct parameter points, recover it with polynomial-height coefficients by homogeneous rational interpolation; otherwise there is nothing to count. If there are at least two geometric poles among the raw coordinates, integrality makes the evaluated homogeneous denominator of each coordinate divide its fixed resultant at primitive parameter inputs. Pick two distinct polar linear factors across these denominators. Their integral evaluations have only \(L\) possibilities by the [bounded-degree ideal-divisor and unit count](https://github.com/Su-long-ai/math/blob/4b560cf8d14f386f0032a64e0ac406ccc39319e5/notes/support-exact-rainbow-joint-holonomy-curve-pricing.md), and together they read the exact primitive parameter. Hence this case costs \(L\). If there is one geometric pole it is rational; put it at infinity so the raw coordinates are real polynomials of degree at most three, and at least one has degree three to realize a degree-three curve. When \(h\) varies, \(G\) has degree at most three, incompatible with a cubic chord evaluated on any coordinate of degree at least two. When \(h\) is constant, \(G\) has degree at most six; the degree-three raw coordinate forces degree exactly six of \(G\) or \(G-C\), and hence both chord gaps are constant by the same real leading-form argument. Thus \(u\) has degree at most three, contradiction.

The remaining components have degree at least four. Apply [Castryck--Cluckers--Dittmann--Nguyen, Theorem 3](https://arxiv.org/pdf/1904.13109#page=4) directly to their genuinely integral affine raw curves, with original integer raw height \(O(M)\), to get \(O(LM^{1/4})\). This proves the asserted line cap, including the exceptional boundary secants of §1. The [symbolic regression](https://github.com/Su-long-ai/math/blob/6d773d1164e1faa91a6cd17d2610dd5b64d5bb4c/experiments/check_support_true_moment_space_line_bound.py) independently checks (1), all three raw fiber leading coefficients, and the planar cubic translation terms in both orientations.

## 3. Rank-three area and source-pair menu

Use the complete literal \(V=(h,u,G)\) on the original \(C\)-square. Every actual point has bounded fiber; every affine line now has cap \(K=LM^{1/4}\). For a nonsingular real bilinear form on these three coordinates, apply the [exact direction argument](https://github.com/Su-long-ai/math/blob/33a77ea81b322ce9f70e3674419371d9abe43662/notes/support-genuine-rank-three-gap-score-area-pricing.md). Nonzero projective difference directions have total mass \(\le m_C^2\) and maximum load \(Km_C\) before weighting. Weighted planar point--line incidence in the projective direction space gives zero-area count
\[
                          \ll LK^{2/3}m_C^{10/3};
\]
the zero-displacement terms have weight only \(O(m_C^3)\). The same result holds with original fractional row weights by Bernoulli sampling after the fixed menu assumption. The conditional shifted-area inequality on each fixed two-source pair is unchanged. Hence if every marked rectangle of that pair has its area in a menu of at most \(J\) exact real numbers chosen from that pair, the original positive edge weight satisfies
\[
    W\ll Ln^4+L J^{1/4} n^{2/3} M^{1/24}T^{5/6},\qquad
                  T=\sum_C m_C^2,\quad \sum_Cm_C\le n^4.
\]
The fourth Haar signed upper has the same bound with \(J=1\) for a common additive area mode and arbitrary fixed bounded old masks and separated gauges; the same shifted argument handles sufficiently high common integer grids. At \(M\asymp n^2\), the relative factor is \(n^{-1/12-\delta/6+o(1)}\) for \(T\ge n^{5+\delta}\); menus \(J\le n^{1/3+2\delta/3-\epsilon}\) are impossible on a fixed positive share. This is a new receiver involving **actual quadratic raw defect**, not an assertion that the original signed \(H'\) or canonical Mellin mode supplies such an exact menu. No frequency changing with the individual edge was included in the area estimate.


## 4. All exact affine planes and lower-rank moment projections

Every real affine plane in \((h,u,G)\) contains at most \(Ln\) actual rows on this exact \(C\) chart. Rational polynomial-height coefficients suffice: three noncollinear actual points read the plane, and if there are not three, the line bound applies; when \(M^{1/4}>n\), use the following refinement for a line or any lower-dimensional actual set: embed it in a rational polynomial-height plane extending its two actual rational points, then apply the same plane proof. There is no use of an assumed \(M^{1/4}\le n\) in this plane result. If the \(u\) coefficient is zero, use the [exact gap--score plane receiver](https://github.com/Su-long-ai/math/blob/33a77ea81b322ce9f70e3674419371d9abe43662/notes/support-genuine-rank-three-gap-score-area-pricing.md) with \(h=j-r\). Otherwise write
\[
                              u=\lambda h+\mu G+\nu .
\]
Freeze the actual first head \(x\) and put \(G_x(j)=f(x)-f(x-j)\); then \(m=2x-j\). The displayed plane reads
\[
    r(n-\lambda)=K_x(j),\quad K_x(j)=j(2x-j-\lambda)-\mu G_x(j)-\nu .
\]
Since \(r\mid G_x(j)-C\), the true \(r\) divides (after clearing fixed coefficients) each of
\[
             P_x(j)=G_x(j)-C,\qquad Q_x(j)=j(2x-j-\lambda)-\mu C-\nu.
\]
It thus divides their fixed-in-\(j\) resultant. The resultant is nonzero except at boundedly many \(x\): if they have a common geometric root, \(j=0\) is impossible because \(C\ne0\). Put \(a=\mu C+\nu\). Their common root satisfies \(m=\lambda+a/j\), hence
\[
               j^4+(3\lambda^2+4\kappa)j^2+(6\lambda a-4C)j+3a^2=0.
\]
This monic quartic permits at most four \((j,m)\) and therefore only boundedly many geometric exceptional heads. The leading coefficients in \(j\) of the two defining polynomials are nonzero constants, so there is no extra root-at-infinity condition. For every other true \(x\), \(r\) is divisor-thin. At fixed nonzero \(r\), substitute \(n=\lambda+K_x(j)/r\) into the lower cubic score equation; its leading term in \(j\) has degree six if \(\mu\ne0\) and degree four otherwise, above the degree of \(G_x(j)\). Thus \(j\) and every actual root have boundedly many possibilities. For the exceptional \(x\)'s choose the true \(y\) in \(n\) ways; solving the same lower score with the already fixed \(K_x(j)\) is a monic quartic in \(r\), so again only boundedly many possibilities. This completes the \(Ln\) true affine-plane price.

For any early fixed rank-two bilinear form in \(V=(h,u,G)\), the projected planar atom cap on each side is \(K=LM^{1/4}\) from the line bound, and the projected line cap is \(Ln\) from the plane bound. The two projections can differ. To avoid powering the atom cap four times, dyad the true point masses. In an unweighted physical sample with \(m\) true rows, the projected lines carrying mass at least \(d\) satisfy the weighted Szemerédi--Trotter bound
\[
                  \ll L(Km^2/d^3+m/d)
\]
for \(d\) larger than a constant times \(K\): on one of the point-weight dyads of size \(a\le K\) the line must contain \(\gg d/(aL)\) points, and there are only \(m/a\) available at that dyad. For \(d\le K\) (or the logarithmic transition) apply this count only to lines generated by two projected **distinct** points and with at least two points in a dyad, or use the following direct light-direction bound: the weighted pair mass on an entire line of load \(\le O(K)\) is at most \(O(K)\) times its point mass; parallel lines are disjoint, so each direction receives at most \(O(Km)\) light pairs, and their sum over all directions is \(\le m^2\). Their directional square sum is therefore \(O(Km^3)\). For the remaining dyadic line masses, each direction has at most \(m/d\) parallel lines of mass \(d\); Cauchy across lines in one direction gives square sum \(L(Km^3+m^2d^2)\). A more explicit weighted rich-line justification for the intermediate case with only one point per dyad is to subtract at most \(K\) times the number of dyads from the mass on each line, counting these masses with the preceding light-direction argument. All logarithms are harmless. Since \(d\le Ln\), the total directional square sum is \(\ll L(Km^3+n^2m^2)\). Projected zero displacements also cost at most \(Km^3\). Cauchy between the two directions gives that same rank-two zero-area bound. Bernoulli sampling and the earlier conditional shifted-area Cauchy restore all original weights. Accordingly a genuine source-pair rectangle menu of size \(J\) now obeys
\[
                   W\ll Ln^4+L J^{1/4}
                          \bigl(M^{1/16}nT^{3/4}+n^{5/2}\sqrt T\bigr).
\]
For the **specific literal \((h,u)\) projection**, the actual atom cap is \(L\), not \(M^{1/4}\): at fixed \(h,u\), nonzero (1) makes \(jr\) divisor-thin and the true fixed-gap screen pays. The same sharper atom cap applies to any rank-two projection whose kernel lies in the constant-\(G\) plane, since a projected fiber line then fixes \(G\). Either specialization on both sides yields the old-sized sharper upper \(W\ll Ln^4+LJ^{1/4}n^{5/2}\sqrt T\) for these completely different original moment areas. At rank one both genuine projection fibers are planes with the \(Ln\) cap; the old rank-one count gives \(W\ll Ln^4+LJ^{1/4}n^{5/4}T^{3/4}\). These are positive or common-frequency consequences only, not a claim of same-mode forcing.
