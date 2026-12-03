# Concurrent true pure-cubic lines: ordinary-sum Kummer cuts in both orientations

This is a conditional cut on **one supplied literal three-root center** and exact nonzero offset, not a supply theorem. The orthogonal data must be the *same ordinary sums* across the actual lines (or the same actual lines for a family of ordinary sums). Lists that vary freely with each fan are not fixed data here. All heights are at most a fixed power of \(M\ge2\). All \(M^\epsilon\) bounds are uniform in this polynomial-height data, for each fixed number of sections.

## 1. The discriminant of true directions and a projective sieve

Fix a true center \((X,Y,z)\) with nonzero integer entries distinct in absolute value and
\[
 C_0=X^3-Y^3-z^3\ne0 .
\]
For a direction \([a:b]\) use the binary cubic
\[
 F_{a,b}(s,t)=(as+Xt)^3-(bs+Yt)^3-C_0 t^3
\]
and its degree-six binary discriminant in \((a,b)\), denoted \(D(a,b)\). It is the homogeneous form verified in [the quadratic torsion note](support-pure-single-line-quadratic-torsion.md#5-dual-field-fibre-parallel-lines-at-one-exact-shift). In the direction plane, \(D\) is geometrically squarefree, including at infinity.

Indeed, project the smooth Fermat cubic \(U^3-V^3=C_0T^3\) from \((X:Y:1)\), which is not on the curve because \(z\ne0\). Its degree-three projection ramifies at the tangencies of lines through this center. The flexes lie on \(UVT=0\) by the Hessian computation, and their tangents are \(U=\zeta V\) for \(\zeta^3=1\), \(U=\gamma T\) for \(\gamma^3=C_0\), and \(V=\theta T\) for \(\theta^3=-C_0\). A true center on any such line would give respectively \(X=Y\) (since \(X,Y\in\mathbb Q^*\)), \(Y=-z\), or \(X=z\). The actual distinctness hypothesis forbids all three. Thus all ramification indices are two, and Riemann–Hurwitz gives six ramification points. Their directions are distinct: a bitangent would have intersection multiplicity at least four on a cubic. Each branch direction zeros the homogeneous discriminant, so its six roots are distinct. Also the direction \([1:-1]\) is not a branch root: the boundary curve in the fixed sum \(S_0=X+Y\) is the cubic in the gap \(w\),
\[
 w^3+3S_0^2w-4C_0=0 ,
\]
whose discriminant is \(-108(S_0^6+4C_0^2)\ne0\).

Suppose the projective directions have primitive integer representatives of height at most \(H\) and a supplied signed squarefree class \(\delta\) of their nonzero \(D(a,b)\). Further suppose that their nonzero pairwise determinants \(a_i b_j-a_j b_i\) are divisible by the same \(m\ge1\) of polynomial height (for example, a supplied common primitive direction modulo \(m\)). The number of such directions is at most
\[
 \ll_\epsilon M^\epsilon(1+H/\sqrt m).
\]
In fact the \(M^\epsilon\) factor here can be polylogarithmic. At every good auxiliary prime \(p\) the genus-two cover with equation \(v^2=D(a,b)/\delta\) over the projective slope is smooth, and the Hasse–Weil bound gives at most \(p/2+O(\sqrt p)\) possible directions: every nonbranch direction in the image has two points. Primes of bad reduction or dividing \(m\) can be put in the support of a fixed nonzero integer of polynomial height. Their contribution to \(\sum (\log p)/p\) is \(O(\log\log M)\): split at \((\log(2M))^2\) and bound the tail by the logarithmic height of this integer divided by the splitting point. On the remaining primes \(p\le Q\), the sum of \((\log p)/\nu(p)\), for \(\nu(p)\) the upper bound on possible projective directions, is at least \(2\log Q-O(\log\log M)\) by Mertens and convergence of \(\sum_p(\log p)p^{-3/2}\). For \(N\) distinct projective integer directions, pairwise Cauchy gives at least \(N^2/\nu(p)-N\) ordered congruent pairs with different directions. On the other hand, after dividing determinants by \(m\) each fixed pair contributes at most \(\log(2H^2/m)\) in prime weights. If \(m>2H^2\) there is at most one direction. Otherwise choose \(Q=(1+H/\sqrt m)(\log(2M))^{O(1)}\) to make the denominator in this larger-sieve inequality bounded below by a positive constant, and use \(\sum_{p\le Q}\log p\ll Q\).

## 2. Forward: supplied ordinary sums constrain moving true lines

Fix distinct integers \(S_i\ne S_0=X+Y\) (\(1\le i\le r\)), called the ordinary sums. For each candidate line through the fixed center, require a genuine lower triple \((X_i,Y_i,z_i)\) on that line at each \(S_i\), satisfying
\[
 X_i+Y_i=S_i,\qquad X_i^3-Y_i^3-z_i^3=C_0 .
\]
Put \(d_i=S_i-S_0\) and write \(X_i=X+d_i u,\ Y_i=Y+d_i(1-u)\), where the same \(u\) is used for all \(i\). Set \(k=X_1-X\), an integer, so \(u=k/d_1\); no extra integrality of the rational line parameter is presumed. With \(q_i(u)= (X+d_i u)^3-(Y+d_i(1-u))^3-C_0\), we have \(z_i^3=q_i(u)\). These cubics are squarefree with precisely one real root because in the gap variable \(g=X-Y+d_i(2u-1)\) their zero condition is \(g^3+3S_i^2g-4C_0=0\).

The exceptional *integer* sums \(S_i\) at which \(q_i\) is reducible over \(\mathbb Q\) belong to a uniformly divisor-small menu. A rational root of the monic gap cubic is an integer \(g\ne0\) dividing \(4C_0\), and each \(g\) fixes \(S_i^2\). Outside that menu the \(q_i\) are pairwise coprime over \(\overline{\mathbb Q}\): a common root of two irreducible rational cubics would force proportionality, but in \(2u-1\) their normalized quadratic coefficients are \(3(X-Y)/d_i\), all distinct. Thus their classes are geometrically independent modulo cubes.

A version without any deletion has Kummer rank at least \(\lceil r/2\rceil\), and for \(r=2\) the rank is two. To see the first assertion, the complex conjugate root pair of each \(q_i\) is shared by at most two of these cubics. If a nonreal \(u\) were common to three of them, then the three distinct rational \(d_i\) would be roots of \((X+ud)^3-(Y+(1-u)d)^3-C_0\) as a polynomial in \(d\). Its constant term is \(z^3\ne0\), so its leading coefficient and hence all coefficients would be rational. The coefficient of \(d\) is \(3[(X^2+Y^2)u-Y^2]\), forcing \(u\) rational. Select one cubic from each distinct nonreal pair; their classes are independent by unique nonreal roots in the selected set. For two cubics the distinct normalized quadratic coefficients forbid proportionality, hence their two squarefree root sets differ. The two indicator vectors of the root sets are therefore independent over \(\mathbb F_3\).

If \(r_0\) independent cubics are retained and the possible \(k\) lie in an interval of length \(W\ge1\), the number of genuine candidates is
\[
 \ll_{\epsilon,r} M^\epsilon(1+W^{1/3^{r_0}}).
\]
If the literal discriminant class \(\delta\) is supplied as well, the bound improves to \(M^\epsilon(1+W^{1/(2\cdot3^{r_0})})\). In this latter case the actual equation is \(v^2=D(k,d_1-k)/\delta\). Here \(v\) is an integer: the homogeneous degree-six scaling from the primitive direction affects \(D\) by a square. Since \(\delta\) is signed squarefree, even a rational square root of \(D(k,d_1-k)/\delta\) is integral. The substituted discriminant is a squarefree sextic (the omitted direction is \([1:-1]\)), so this is an independent quadratic extension of the \(3\)-power Kummer extension.

For rigor, over \(\overline{\mathbb Q}(k)\) the indicated classes give a Galois Kummer extension of degree \(e=3^{r_0}\), or \(e=2\cdot3^{r_0}\) with the quadratic. Choose a bounded integer linear form \(L\) in the cube roots and optional square root which separates all generic Galois conjugates. Each nonidentity element forbids a proper linear subspace of choices; the search can use \((1,T,\ldots,T^r)\), for which every nontrivial forbidden polynomial has at most \(r\) roots. The minimal equation in \((k,L)\) is absolutely irreducible, has fixed degree in both coordinates, and contains \(L^e\). The coefficients belong to \(\mathbb Q[k]\) before clearing denominators: the coordinates are integral over \(\mathbb Q[k]\), and the geometric generic degree \(e\) already matches the maximum possible arithmetic degree \(e\). Translate the true interval of \(k\) to a box of size \(1+W\); this preserves \(L^e\). The genuine \(L\) is integral and of polynomial height. Apply [Chow–Dietmann, Theorem 2.2](https://pure.royalholloway.ac.uk/ws/files/46856877/TowardsVanDerWaerden.pdf#page=6), where the monomial \(L^e\) gives the saving \(W^{1/e}\). True cube roots are unique over \(\mathbb R\); choose the nonnegative square root when it is present. The counted \(k\) determine the original literal line and the triple at each given sum.

## 3. Reverse: supplied true lines constrain moving shared ordinary sums

There is a uniform \(M^\epsilon\) menu of bad directions through the fixed center, outside the three excluded slope conventions (one component zero, equal slopes, or zero sum slope). A non-tangent normalized direction \(u\) gives a cubic of the new variable \(d=S-S_0\),
\[
 Q_u(d)=(X+u d)^3-(Y+(1-u)d)^3-C_0 .
\]
If it is reducible it has a rational root of polynomial height, since the direction has polynomial height and the rational root theorem applies. That root yields a rational boundary point \((U,V)\) of polynomial height on \(U^3-V^3=C_0\), and the boundary point determines the direction from the center. Include the at most six tangent directions too.

Here is why the required rational boundary menu is uniform, even though \(C_0\) varies at polynomial height. Write \(u_0=U,v_0=-V,N=C_0\), so \(u_0^3+v_0^3=N\ne0\). The classical map
\[
 \left(\frac{12N}{u_0+v_0},\frac{36N(u_0-v_0)}{u_0+v_0}\right)
 \in E_{-432N^2}(\mathbb Q)
\]
is injective on this affine locus by solving for the sum and difference. Both coordinates have logarithmic height \(O(\log M)\). After removal of the maximal sixth power, let \(b\) be the resulting Mordell parameter. Its two 3-isogeny fields are \(\mathbb Q(\sqrt{-3})\) and \(\mathbb Q\), so their class 3-ranks vanish. The local-isogeny argument and Voutier–Yabuta packing in [the quadratic torsion note](support-pure-single-line-quadratic-torsion.md#3-rank-transferred-to-actual-class-3-torsion) now give
\[
 \log\#\{\text{bounded rational points}\}
 \ll 1+\omega(6|b|)\log\left(1+C\sqrt{\frac{\log(2M)}{\log(2|b|)}}\right)
 \ll \frac{\log(2M)}{\log\log(3M)} .
\]
For the last bound, set \(A=\log(2|b|)\), \(L_0=\log(2M)\). If \(A\le\sqrt{L_0}\), the rough \(\omega(6|b|)\ll A\) already suffices. Otherwise \(\omega(6|b|)\ll A/\log L_0\) and \(A\log(1+C\sqrt{L_0/A})\ll L_0\) uniformly. Thus the number of such rational boundary points, and exceptional directions, is \(M^{o(1)}\).

For any fixed \(r\) distinct literal good directions \(u_i\) through the center, their now irreducible \(Q_{u_i}(d)\) are nonproportional: the constant term is always \(z^3\ne0\), while the linear coefficient is \(3[(X^2+Y^2)u_i-Y^2]\). Hence their complex root sets are disjoint, and the same integer projection argument bounds the common ordinary sums in any length-\(W\) true interval by
\[
 \ll_{\epsilon,r} M^\epsilon(1+W^{1/3^r}).
\]
This requires genuine cube roots in every supplied direction at the same sum. The direction fields are fixed while \(d\) moves in this orientation, so there is no further variable quadratic degree from them.

## 4. Required incidence supply

At one literal center, let \(\mathcal L\) be a supplied family of good lines and \(\mathcal S\) be the usable ordinary-sum labels after discarding the divisor-small exceptional menus. A true pair \((\ell,S)\) must have the same exact \(C_0\) and a literal lower triple on \(\ell\) at \(S\). For any fixed \(r\), the upper on one common \(r\)-tuple gives
\[
 \sum_{\ell\in\mathcal L}\binom{\deg(\ell)}r
 \ll_{\epsilon,r}
 \binom{|\mathcal S|}r M^\epsilon(1+W^{1/3^r}),
\]
when the relevant true \(k\)-windows in Section 2 have length at most \(W\); the reverse holds with the actual \(d\)-windows. If using the extra discriminant square-class degree in the first orientation, all the lines counted for that common \(r\)-tuple must share the same supplied field class. To make this a saving there must be actual synchronization or compression of the ordinary-sum alphabet. The divisor-thin true completion of one root of a fixed three-term score only bounds the *total* true triples at that level, and gives no such simultaneous synchronization by itself. Neither copy of this argument treats unrelated centers as one curve.

## 5. Translation-free ordinary-sum patterns

In a second supply model fix distinct integer offsets \(e_1=0,e_2,\ldots,e_r\) with \(r\ge2\), but allow the base ordinary sum \(S\) to move separately for each actual good line through the same center. Require a true lower triple on the line at each \(S+e_i\), with the same exact \(C_0\). Let \(d=e_2\ne0\). For its primitive direction \((a,b)\), every difference of two integral points on the line is an integral multiple of \((a,b)\). Comparing two of the actual sums shows \(a+b\mid d\); there are divisor-many nonzero possibilities for \(a+b\). This uses actual roots, not a congruence on a forecast.

At fixed \(s_*=a+b\), and with one supplied discriminant class \(\delta\) for all lines counted, the possible \(a\), \(|a|\le H\), satisfy
\[
 v^2=D(a,s_*-a)/\delta .
\]
The right side is the geometrically squarefree sextic of Section 1. The two-variable plane equation is absolutely irreducible, and its \(v^2\) monomial with polynomial height gives \(M^\epsilon(1+H^{1/2})\) directions by lopsided Bombieri–Pila. If there is also one supplied direction class modulo \(m\) with \((m,d)=1\), then \(a\) belongs to a single class modulo \(m\) at each fixed \(s_*\) (normalize the direction by the invertible sum of its entries). Replace \(H\) by \(1+H/m\) in this bound, using the affine change of \(a\) to the actual integer progression parameter. Without a supplied discriminant class one still has the trivial \(M^\epsilon(1+H/m)\) directional budget in this congruence scenario.

For each retained good direction \(u=a/(a+b)\), the \(r\) functions \(Q_u(S-S_0+e_i)\) are distinct translates of one irreducible cubic. They are still irreducible, and nonproportional because their leading coefficients agree while the normalized quadratic coefficients differ by \(3(e_i-e_j)\). Their complex root sets are therefore disjoint. Repeating the primitive projection and unequal-box determinant count of Section 2 with the *integer* \(S\) shows that at most \(M^\epsilon(1+W^{1/3^r})\) bases occur in an interval of length \(W\). Thus given the common exact \(\delta\) and the common translated shape, the number of true (line, base sum) pairs is
\[
 \ll_{\epsilon,r} M^\epsilon(1+H^{1/2})(1+W^{1/3^r}),
\]
or replace \(H\) by \(1+H/m\) as just described. This is a genuine count in which the actual base sum itself is *not* frozen.

When the physical roots have height \(O(M)\), an additional per-line richness \(K\ge M^\nu\) in unrestricted ordinary sums bounds \(H\ll_\epsilon M^{1+\epsilon}K^{-3}\): a primitive integral line parameter fits in a box of length \(O(1+M/H)\), and the smooth \(z^3=F(s)\) gives \(K\ll_\epsilon M^\epsilon(1+(M/H)^{1/3})\) by the same unequal-box estimate. For fixed \(\nu>0\), take \(r\) with \(3^{-r}\) sufficiently small; the \(\delta\)+shape count is then \(M^{1/2-c_\nu}\) at \(W=O(M)\) after choosing small \(\epsilon\). This is below the critical \(n\asymp M^{1/2}\) budget *if those exact data are supplied*. A congruence on only a freely chosen forecast or a collection of unrelated per-line patterns does not provide this supply.

## 6. Use the actual B10 switched class instead of a direction-discriminant field

The directional budget in Section 5 has a much cheaper option when a *switched product class* is supplied. Write \(D_{\rm sw}=\operatorname{sf}(-ab)\) for the class of the literal switched gap product: if the row-parameter difference is \(v\), the two switched gaps are \(av,-bv\), so the product has this precise class. This is a different label from \(\delta=\operatorname{sf} D(a,b)\).

For a given nonzero sum offset \(d\) of the translated shape one already has \(s_*=a+b\mid d\). If \(ab=D_s w^2\), with \(D_s=-D_{\rm sw}\) supplied, then
\[
 (a-b)^2+4D_s w^2=s_*^2\ne0.
\]
The right side is fixed for each of the divisor-many choices of \(s_*\). The uniform nonzero quadratic norm count (including the split case) therefore supplies only \(M^\epsilon\) directions per class, not \(H^{1/2}\). A menu of \(J\) switched classes gives a genuine total bound \(J M^\epsilon(1+W^{1/3^r})\) on (line, base sum), with no direction-discriminant field required. This charges only lines actually having the supplied switched class and the supplied translated shape. It does not justify choosing the \(J\)-menu after exposing a hidden block.

One can also use **ordinary gaps** \(G_i=X_i-Y_i\) instead of ordinary sums, aligning the offset with the exact B10 switched ordinary difference. Set \(G_0=X-Y\), \(S_0=X+Y\), \(d_i=G_i-G_0\ne0\) and use direction \([u:u-1]\). The genuine equation for the section at \(G_i\) is now
\[
 z_i^3=\tfrac14 G_i\bigl[G_i^2+3(S_0+d_i(2u-1))^2\bigr]-C_0.
\]
It is a quadratic rather than a cubic in \(u\). The literal \(G_i=0\) diagonal is excluded, and at most one \(G_i^3=4C_0\) gives a repeated root. Otherwise if reducible over \(\mathbb Q\) it yields a rational boundary point of polynomial height on \(U^3-V^3=C_0\); Section 3 pays such exceptional gap labels at subpower cost. The normalized linear coefficients in \(2u-1\) are \(2S_0/d_i\), distinct since the center has \(S_0\ne0\). Thus different good gap sections again give mutually coprime Kummer classes, exactly as in the sum orientation. In the reverse orientation the polynomial at a fixed direction in moving gap displacement \(d\) is still a cubic, with leading coefficient \(u^3-(u-1)^3\ne0\). Distinct directions have distinct linear coefficients \(3[(X^2-Y^2)u+Y^2]\); the same boundary menu and Kummer argument apply.

For a translated gap pattern use any nonzero offset \(d\) to get \(s_*=a-b\mid d\). A supplied switched class now prices directions by
\[
 (a+b)^2-4D_s w^2=s_*^2\ne0 .
\]
After the direction is fixed, the common translated-shape bound follows from coprime translates of its good cubic. In particular the known small B10 switched classes can replace the new direction-discriminant label in both versions, **once actual common offset shapes are provided**. The [existing B10 reduced denominator decoder](support-b10-fricke-reduced-denominator.md) knows \(h=(a-b)v\) on a real moving pair only after the target block is exposed, or when separately supplied from allowed data. The existence of an actual \(h\) for every pair supplies neither a short prior list of its possible shapes nor common relative offsets across independent carriers. This note neither assumes nor proves that extra supply.

[Exact regression](../experiments/check_support_concurrent_ordinary_sum_kummer.js) uses nine physically distinct positive roots per fixture: one true line at two different ordinary sums for \(C_0=-46682\), and two distinct true lines at the same second ordinary sum for \(C_0=-4122\). It checks the appropriate irreducibility certificates, the three true translated offsets of the first line, and squarefree projected sextic reductions. It does not claim a two-by-two synchronized supplier.
