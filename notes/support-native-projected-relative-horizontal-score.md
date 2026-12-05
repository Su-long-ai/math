# Relative horizontal voltage and four-recut score ratio on genuine native projected shores

This is the relative extension of [the absolute receiver](support-native-projected-horizontal-score-fibres.md). It uses a true \(q\mid t\) with the original signed raw/score dictionaries. The relative two-phase fourth moment below is conditional on the specified physical projected rosters; it does not supply those rosters at a favorable width, nor a scalar signed lower.

Let \(E_i=(x_i,y_i,u_i,v_i)\), \(i=1,2\), be two actual sources at the same original exact nonzero \(t\); write \(j_i,k_i,G_i\) for their original two chord gaps and upper score. Fix \(\lambda\) in the native field with \(\lambda\ne1,\ 3\lambda^2\ne-1\). Require the sources to have one common prescribed \(z_{\rm source}=\rho+\lambda d\), \(d\ne0\bmod q\). Targets have another fixed native projected value \(z_{\rm target}\ne0\) (it may equal the source value) and the same true exact \(t\). Keep the literal charts for
\[
 H_i(F)=(G_i-G')\frac{j_i k_i-rs'}{(j_i-r)(k_i-s')},\qquad
 J_i(F)=\left(\frac{f(X)-f(x_i)}{f(V)-f(v_i)}\right)^2 .
\]
Here \(F=(X,Y,U,V)\) with \(r=X-Y,\ s'=U-V,\ G'=f(X)-f(Y)\); \(G'\ne G_1,G_2\) as in the usual old same-row-alias cut. The \(J_i\)'s are exactly the products of the genuine two four-recut reversal ratios on the actual old \(q\)-unit charts. The two relative labels are \(H_1-H_2,\ J_1/J_2\).

**Claim.** Relative to each fixed source \(E_1\), after a bounded-degree native curve in the actual projected \(E_2\) surface (at most \(O(n)\) actual \(E_2\)'s), every fixed pair of relative labels gives \(O(1)\) actual targets. The discarded curve does not depend on an unread target or on its relative labels. Repeating the same source is included in the discarded sector.

## 1. Relative score equation and genuine pole alternatives

Put \(\sigma=Y+U\), \(S=X+V,\ A=X^2+V^2\), and \(z=z_{\rm target}\). The true native \(t=0\) and \(d_F=S-\sigma\ne0\) give the exact residual
\[
 (1-3\lambda)\sigma^2+[(1+3\lambda)S-3z]\sigma+S^2-3A-2\kappa=0. \tag{1}
\]
This is the already saturated projection after removing the true \(\sigma=S\) component, not the unsaturated cubic. If \(\lambda=1/3\), slices where (1) vanishes identically in \(\sigma\) force \(f(X)+f(V)=0\), excluded by actual signed score isolation.

Write \(\tau=f(V)\), \(P=f(X)\), \(a_i=f(x_i), b_i=f(v_i)\). For either square-root \(K\) of a nonzero prescribed \(J_1/J_2\) the relation is
\[
 (P-a_1)(\tau-b_2)=K(P-a_2)(\tau-b_1).                          \tag{2}
\]
Both pairs of source scores \(a_1,a_2\) and \(b_1,b_2\) are distinct (a source sharing a native full head can be paid through the actual fixed-score row as \(O(Ln)\), or it is already excluded by the physical root-private source masks). Thus (2) is a nondegenerate fractional linear map \(P=L(\tau)\); it is nonaffine exactly when \(K\ne1\). When \(K=1\),
\[
 P=K_0\tau+C_0,\qquad
 K_0=(a_1-a_2)/(b_1-b_2),\quad C_0=a_1-K_0b_1 .
 \tag{3}
\]
This uses the true source scores, not an auxiliary ratio made from the opposite target. Any curve fibre on the declared chart has nonconstant \(V\), since a fixed \(V\) in (2) gives finitely many \(X\), then (1) finitely many \(\sigma,Y,U\).

Let \(\gamma=(j_1-j_2)/(k_1-k_2)\); exclude the bounded gap lines with either difference zero. At a pole with both target gaps of a common positive order, denote their leading coefficients by \(R_0,S_0\). The exact horizontal factors obey
\[
 \frac{j_i k_i-rs'}{(j_i-r)(k_i-s')}
   =-1-\frac{j_i}{r}-\frac{k_i}{s'}+\text{terms of strictly lower order}.
\]
Thus if the leading contrast \((j_1-j_2)/R_0+(k_1-k_2)/S_0\) is nonzero, the relative voltage has a pole whenever the pole order of \(G'\) exceeds that of the target gaps. We exclude precisely the source incidences needed for this contrast below.

There are three elementary pole cases.

- **A finite \(V,X\) with negative-root poles**, possible only at \(\lambda=1/3\) by (1): \(Y,U\) have equal pole order and leading cubes summing to zero. The target gaps have those same orders, and \(G'\) has triple that order. Thus only the finite menu \(\gamma^3=-1\) need be omitted for this case.
- **The nonaffine case (2)**: at infinity only one of \(X,V\) can have a pole; the other is bounded. Denote their scaled leading values by \(A_0,B_0\), one \(1\), the other \(0\), normalizing by the unbounded positive root. The possible scaled sums \(\sigma\) from (1) are the simple roots \(1,-2/(1-3\lambda)\) (only the first if \(\lambda=1/3\)). Their simplicity uses \(\lambda\ne1\). In particular \(\sigma\) differs from that leading multiple by \(O(1)\), by (1) at the place. A negative root that grows with strictly smaller positive order than the large positive root is impossible: the other negative root equals the leading multiple minus it plus \(O(1)\), and its cubic expansion would have an unmatched term of order \(2e+d\) with \(0<d<e\), where \(e\) is the large positive pole order. Thus if \(G'\) has a pole, it is cubic in scale and both \(r,s'\) have full pole order. For example when \(X\) is bounded, \(Y\) has nonzero scaled leading value; \(U/V=1\) is then incompatible with the leading score sum. The other direction uses \(G'=f(U)-f(V)\). The finitely many possible leading negatives \(y,u\) satisfy the two leading moment/score equations and (1). The menu \(\gamma=-(A_0-y)/(u-B_0)\) with both gaps nonzero is bounded and depends only on \(\lambda\), for this case.
- **The affine case (3)**: write \(X/V\to\alpha\ne0,\ \alpha^3=K_0\). As in the absolute receiver, both gaps have full nonzero leading terms except the \(\lambda=1/3,\alpha=-1\) branch. That branch uses the finite cube-ratio menu from the first case: \(C_0=f(x_1)+f(v_1)\ne0\) by the actual signed source scores, and \(\sigma,Y,U\) have larger pole order than \(V\). In the full-order case a pole of \(G'\) cannot have order merely at most that of \(V\). Indeed that would give \(Y=y V+O(V^{-1})\) and \(U=u V+O(V^{-1})\), with \(y^3=\alpha^3,\ u^3=1\); use the factorization of the cubic difference and the unit leading derivative \(3y^2\) (and \(3u^2\)). Also \(X=\alpha V+O(V^{-1})\) by (3). The leading coefficient of \(d_F\) is nonzero from (1) at \(\sigma/V=\alpha+1\). Hence \(Q_F+\lambda d_F^2\) has no term of order \(V\), whereas \(z d_F\) does, since \(z\ne0\). This contradicts the prescribed native projection. So at any pole of \(G'\) its order exceeds that of \(V\). The bad contrast is now the bounded-degree locus in \((\gamma,K_0)\) obtained by eliminating \(\alpha,y,u\) with these leading equations and \(\gamma=-(\alpha-y)/(u-1)\). For each \(\alpha\) the residual quadratic and the negative pair's sum/square sum give finitely many \(y,u\); thus the bad locus has dimension at most one.

Outside these source exceptions, constant relative \(H\) forces \(G'\) to have no poles, hence to be a nonzero constant. The finite \(V,X\) cases with \(\lambda\ne1/3\) are integral by (1). The argument includes every place on the normalization and doesn't assume one specific rational infinity branch.

## 2. Why the affine bad locus really is a source curve

The finite menus in \(\gamma\) are separately bounded gap lines in the projected source surface. For the last locus in \((\gamma,K_0)\), a dominance check is necessary; without it the pullback could be the whole actual source surface. Use the actual second source gaps \(r_2,s_2\), its \(\rho_2=z_{\rm source}-\lambda(r_2-s_2)\), and sums of the upper/lower pair
\[
 m_1=\rho_2+s_2w,\qquad m_2=\rho_2+r_2w .
\]
The native \(t=0\) condition is exactly
\[
 w^2=1+\frac{(r_2-s_2)^2+4\kappa+3\rho_2^2}{3r_2s_2}.
 \tag{4}
\]
It gives an integral double cover of the open gap plane: at \(r_2=0\) the numerator is a nonzero polynomial in \(s_2\) with quadratic coefficient \(1+3\lambda^2\ne0\), hence there is a simple pole. For a generic fixed \(\gamma\), substitute \(r_2=j_1-\gamma(k_1-s_2)\). The same simple pole occurs at \(s_2=k_1-j_1/\gamma\ne0\), avoiding a finite excluded \(\gamma\)-menu by that same polynomial. At a place over this pole, \(x_2=(\rho_2+r_2+s_2w)/2\) has a pole and \(v_2=(\rho_2-s_2+r_2w)/2\) is finite and nonconstant (its \(r_2w\) term has odd local order). Thus \(K_0=(f(x_2)-f(x_1))/(f(v_2)-f(v_1))\) is nonconstant along the generic \(\gamma\) fibre; it has a pole there. The map \((\gamma,K_0)\) is dominant. Its bad pullback, together with the other fixed finite menus, is a bounded-degree curve in the stated projected surface. Any such curve has at most \(O(n)\) real hits on an original signed-isolated raw palette: on each component one actual raw root coordinate varies, with bounded-degree finite fibres. No short menu independent of the given source \(E_1\) was presumed.

## 3. Constant upper score cannot occur on a remaining live relative fibre

In the nonaffine case of (2), the curve in \(U,V\) given by \(f(U)=f(V)+G'\) is absolutely irreducible. Indeed a reducible monic cubic in \(U\) would have a rational root over \(k(V)\), \(k=\overline{\mathbb F_q}\). The root is integral, hence polynomial; degree comparison gives \(U=aV+b\), \(a^3=1,\ b=0\), and its constant comparison gives \(G'=0\), impossible. Thus the hypothesized target fibre dominates this lower chord curve and has a place over any of its \(U/V\to\omega\ne1\) infinity places (\(\omega^3=1\)). At that place the Möbius map with \(K\ne1\) gives \(f(X)\) bounded, hence \(X,Y\) bounded. The leading term of \(Q_F=z d_F-\lambda d_F^2\) forces \(\lambda=(\omega+1)/(\omega-1)\), outside the declared chart. So the constant fibre cannot exist.

In the affine case, constant \(G'\) gives the four same cubics over \(k(\tau)\) as in §4 of the absolute receiver: \(\tau,\tau+G',K_0\tau+C_0,K_0\tau+C_0-G'\). If \(\kappa\ne0\), a unique discriminant class gives a supported \(C_3\) by the same sign-idempotent proof; in the pure case a unique finite Kummer zero gives a supported \(C_3\) by inertia. Keeping all other roots fixed, the resulting 3-cycle changes just one of \(r,s'\) through three distinct values. On the other hand at constant \(G'\), the relative horizontal equation is separated in the two gaps:
\[
 (G_1-G')\left(\frac{r}{j_1-r}+\frac{k_1}{k_1-s'}\right)
 -(G_2-G')\left(\frac{r}{j_2-r}+\frac{k_2}{k_2-s'}\right)
       =H_{\rm rel}.
\]
Each one-variable equation after freezing the other gap has degree at most two and is not an identity: its two native source poles are distinct with nonzero residues by the source contrast chart and \(G'\ne G_1,G_2\). So the supported 3-cycle is impossible. Pairing the discriminant classes or the Kummer zeros then forces the same signed aliases as in the absolute receiver, excluded on the true chart. This rules out every positive-dimensional relative fibre. Bézout bounds the remaining residue targets uniformly; actual lifting keeps the original raw dictionary.

## 4. Exact compatible fourth moment and remaining scale issue

Averages here use the **same** additive frequency and same multiplicative character on the two compared source actions. With source weight sum \(B\), target weight sum \(C_1\), maximum target atom \(b_*\), and \(U\) comparable source rows, pull back \(e_q(\xi H_i(F))\chi(J_i(F))\) on the two stated real projected rosters and their original weights. This observable can also be expressed with the four genuine native mixed orientations: the two signed reversal pairs give \(J_i\); choose their additive exponent sums to retain the horizontal \(H_i\) and cancel the vertical one. In the trace, additive orthogonality fixes the relative \(H\) and multiplicative orthogonality fixes the relative \(J\). The original-weight \(S_4^4\) bound is then
\[
    O(B^2 C_1 b_*)+O(L n/U)\,B^2 C_1^2 .
\]
The first term fixes the two actual good source rows and one actual target, then uses the finite fibre for the fourth row. The second keeps both target factors when the source pair is on the actual bounded-degree exceptional source set. Arbitrary individually retained live edges can be imposed because after the specified Haar orthogonality their remaining factors are nonnegative. This is not a pointwise estimate at a nominated fixed \(\xi,\chi\), nor an assertion that original positive collisions supply a matching Haar lower.

**Scale warning.** If one simply folds a superlinear native bank into a single \(z\)-residue, the true source projected roster can have \(U\ll n\), so the last error gives no gain there. The current step closes the literal geometric relative fibre at given two real projected shores, not that global sourcing or normalization problem.

[Exact finite regression](../experiments/support-native-projected-relative-horizontal-score.js): genuine \(q=30029,t=-43992485\) old sources with common native \(z=2594\), two true opposite rows with their own native projections, and both full four-native compounds directly evaluated. The two actual relative fibres each retain their true row and have cardinality two even on the larger complete horizontal/score unit chart. A separate \(\mu=1\) field-only affine receiver tests the \(K=1\) branch and fresh nonaffine complement (finite cell cardinality four); it is not reported as another physical integer comparison.


## 5. Thin projected shores: remove the bad-source term without a wide-roster assumption

This refinement keeps the same true old \(q\mid t\), \(H,J\) and actual weights. After removing a fixed native *single-row forecast set* at the original global \(O(Ln^5)\) comparison price, one has on any two remaining native projected shores, even thin ones,
\[
 \mathbb E_{\xi,\chi}\|M_{\xi,\chi}\|_{S_4}^4
 \ll L\left(B^2 C_1 b_*+B a_* C_1^2\right),                    \tag{5}
\]
where \(a_*,b_*\) are the two maximum original row atoms. The averaging remains that of §4, not a pointwise fixed-\(\chi\) statement or a scalar signed lower. Both \(z\)'s must be nonzero on the retained chart. This section **replaces** the coarse \(Ln/U\) bound for the bad source block, by jointly using the two real source/target pairs rather than requiring either to be typical by itself.

### 5.1. Four fixed raw forecasts and a gap-line decoder

Use (4) for the actual target with gaps \(r,s'\) and \(z\). The fixed \(\lambda\) is nonexceptional as before. In this section write \(s=s'\). Put
\[
 A_r(u)=u^2+4\kappa+3(z+\lambda u)^2,\quad
 A_s(u)=u^2+4\kappa+3(z-\lambda u)^2
\]
and set \(P_r(u)=A_r(u)[z+(\lambda-1)u]\), \(P_s(u)=A_s(u)[z+(1-\lambda)u]\). Delete the following single-row forecast zeros, always at the same actual old measuring \(q\):

1. \(z(4\kappa+3z^2)(r+s)=0\); the old units already remove \(rs(r-s)=0\).
2. \(P_s(r)P_r(s)=0\).
3. The bounded resultant forecasting that there exist \(r_0,s_0\) with \(P_s(r_0)=P_r(s_0)=0\) and \(r s_0+s r_0=r_0s_0\). For instance take the two successive univariate resultants of those equations, with leading term units checked by \(1+3\lambda^2\ne0,\lambda\ne1\).
4. The discriminant of the squared-through-origin curve below, with \(\gamma=r/s\) and powers of \(s\) cleared.

**Every supplied single gap line** now has a uniform bounded cell after also fixing any genuine relative \(J\) coming from two true sources with distinct ordered positive-score pairs. This includes the case that one native positive score is shared.

For a line \(r=\gamma s+c\) with \(\gamma,c\ne0\), its two nonzero axis intersections are \((r_0,0)\) and \((0,s_0)\), where \(r_0=c,\ s_0=-c/\gamma\). Exclusion 3 ensures at least one good contact \(P_s(r_0)\ne0\) or \(P_r(s_0)\ne0\). At a good contact \(r=0,s=s_0\) the quadratic (4) has a simple pole; on its normalization with parameter of order \(\sqrt r\) the positive root \(X=(\rho+r+sw)/2\) has a simple pole, while \(V=(\rho-s+rw)/2\) is finite with nonzero first-order variation. Its limit is \((z+(\lambda-1)s_0)/2\ne0\). It follows that the variation order of \(f(V)\) from its limit is 1 or 2, since a zero of \(f'\) there is simple; it cannot be 3. The same assertion holds with the roles reversed at a good contact \(s=0\). Thus no affine relation with nonzero slope between the two positive scores can hold, nor a nonaffine Möbius relation: a pole of a Möbius function of the bounded score has order at most two, versus pole order three of the other score. Neither positive score is constant. For a vertical or horizontal gap line the one relevant axis contact is good by exclusion 2. This proves the required nonconstancy also when the relative score relation fixes just one positive score (one shared source head). The line constructions use algebraic boundary tests, never a replacement of an actual target root.

For a through-origin line \(r=\gamma s\), put \(b=s w\), \(L_0=\lambda(\gamma-1)\), \(A_0=\gamma-L_0,\ B_0=-1-L_0\). The target positive roots have twice their values
\[
 X_2=z+A_0s+b,\qquad V_2=z+B_0s+\gamma b.
\]
Here
\[
 b^2= A_2s^2+A_1s+C_0,\quad
 A_2=\frac{(1+3\lambda^2)(\gamma-1)^2+3\gamma}{3\gamma},\quad
 A_1=-\frac{2zL_0}{\gamma},\quad C_0=\frac{4\kappa+3z^2}{3\gamma}.
\]
The conic is integral by exclusion 4, so \(1,b\) are independent over \(k(s)\). A constant affine score relation \(f(X)-K f(V)=C\) would require the coefficients of \(b\) in \(X_2^3+4\kappa X_2-K(V_2^3+4\kappa V_2)\) to vanish. Its constant coefficient in \(s\) gives
\[
             3\gamma+1=K\gamma^2(\gamma+3)
\]
since \(4\kappa+3z^2\ne0\); \(\gamma=-3\) is impossible directly. Its linear coefficient, divided by \(2z\), gives
\[
             3A_0-L_0/\gamma=K\gamma(3B_0-\gamma L_0).
\]
Substitution cancels the \(L_0\) terms, leaving \(3(\gamma+1)^3=0\), excluded by \(r+s\ne0\). For a nonaffine Möbius relation, the two conic infinity branches when \(A_2\ne0\) have \(b/s\to\pm\sqrt{A_2}\). To avoid both \(X_2,V_2\) having poles at one of these places, their leading coefficients would have to vanish at opposite places. That requires
\[
 B_0+\gamma A_0=(\gamma+1)(\gamma-1)(1-\lambda)=0,
\]
all factors nonzero. If \(A_2=0\), irreducibility gives \(A_1\ne0\) and \(s\) has twice the pole order of \(b\); both positive roots have poles, whether or not \(A_0\) or \(B_0\) is zero. Neither score is constant: a constant score forces a constant root, and either of the displayed linear formulas would make \(b\) rational in \(s\), contrary to irreducibility. This proves the same decoder on all retained through-origin lines. Bounded degrees turn all nonconstancy assertions into bounded fibre counts.

### 5.2. Price the single-row forecasts at the original \(q\mid t\)

These are nonzero bounded-degree polynomials in \(r,s,z\) after denominators are cleared, with polynomial-height coefficients for a common bounded-height integer \(\lambda\) and the fixed original cubic. For exclusion 3 at generic \(z\) the two finite nonzero axis lists produce only finitely many nonzero linear forms \(r s_0+s r_0-r_0s_0\), so their product/resultant is nonzero. For exclusion 4 the coefficient of \(z^2\) in the discriminant multiplied by \(9\gamma^2\) is \(-12[(\gamma-1)^2+3\gamma]\), which is nonzero. At small \(q\le3\) the native chart is not being used. This arithmetic is uniform before any individual target is read.

Substitute the actual \(z=(Q+\lambda d^2)/d\) and clear its denominators, retaining the original unit \(d\). Over characteristic zero the score-zero hypersurface \(f(X)+f(V)-f(Y)-f(U)=0\) is irreducible and dominates the \((r,s,z)\) plane coordinates on its live chart: (4) identifies it with the integral double cover having a simple generic \(r=0\) pole. There is no additional component contained in \(rs(r-s)=0\), as none of those three linear polynomials divides the score polynomial. Thus the fixed forecast polynomial remains nonzero on the score hypersurface. Eliminating the fourth native root between it and the native zero-score equation gives a nonzero integer polynomial in the first three real roots, of fixed degree and polynomial height.

At a nonzero value of that resultant, choose the three actual roots and only divisor-many true \(q\)'s can divide it; native score isolation at the true \(q\mid t\) reads at most a constant number of final real roots. Its integer zero slice has \(O(n^2)\) original triples, so choose the fourth real root before attaching divisor-many original \(q\)'s to the exact nonzero \(t\). Hence the exceptional physical marked rows over all original levels cost \(O(Ln^3)\). The unrestricted exact complementary row count is \(O(Ln^2)\), giving the stated \(O(Ln^5)\) original marked comparisons, not a cost times a free auxiliary bank. This deletion is made **before** any positive \(z\)-projection, not by subtracting \(n^5\) from a subselected \(T/q\) live layer. It is a raw physical payment; applying it to a different normalized scalar stream would require that stream's original comparison weights.

### 5.3. Why good/bad are symmetric without freezing unknown score ratios

Consider a genuine positive term surviving the relative character and additive orthogonality in the fourth moment. Its two relative \(J\)-ratios on the opposite shores are part of the same four corners. If one pair passes the generic receiver of §§1–3 for its actual relative value, fix that pair and the physical third row and use the bounded final fibre. A repeated ordered pair of positive score heads on either shore is already diagonal-scale: its true positive pair reads at most divisor-many rows by the original exact \(t\) complementary binary sum.

For a single shared source positive head, (2) degenerates to fixing the other target positive score (rather than a nonaffine Möbius relation). The good-pair pole proof still applies: the other target positive coordinate is the unbounded one, so the same finite nonaffine leading-slope menu suffices. If \(G'\) were constant, the irreducible chord cubic on the unbounded side (upper or lower as appropriate) gives a nonidentity leading cube-root branch and contradicts fixed \(z\) just as in §3. This single-head lane is therefore included in the same good/bad dichotomy, without paying \(n\) candidates inside a thin bin.

It remains to count the terms where both opposite pairs are bad. Fix actual \(E_1,E_2,F_1\) and count \(F_2\). Write \(R(E,F)=(f(X)-f(x))/(f(V)-f(v))\), with its true live denominator. If the **reverse** relative square value is not \(1\), a bad pair \(F_1,F_2\) can only have one of the bounded nonaffine leading contrast slopes (including vertical/horizontal), hence one of \(O(1)\) supplied gap lines through \(F_1\). Along each, the fixed forward relative \(J\) reads finitely many \(F_2\) by §5.1.

If the reverse relative square value is \(1\), then
\[
 R(E_i,F_2)=\pm R(E_i,F_1),\qquad i=1,2 .
\]
If both signs are negative, the two known score lines locate the target positive score pair at their intersection. If parallel, they are distinct: equal initial slopes put \(E_1,E_2,F_1\) on their original line with nonzero slope, so the opposite lines through the two distinct source score pairs are parallel and disjoint. Positive scores read the positive target roots; the fixed \(z\) moment and (1) give at most bounded native negative mates on the live chart. If at least one sign is positive, \(E_i,F_1,F_2\) are collinear in the true positive score plane, and the affine \(K_0\) of the reverse receiver is one of the already determined \(R(E_i,F_1)\). Its bad leading contrast menu is now of bounded size. In addition to the same nonaffine menu, this once again puts \(F_2\) in finitely many gap lines through \(F_1\). Use §5.1 with the fixed forward relative score on each. These cases do not assume that a square ratio has a fixed sign simultaneously on unrelated edges.

Thus in the double-bad sector too, fixing the two sources and one target leaves at most bounded true targets, except the already paid repeated positive-pair atoms. Summing original weights, and using the symmetric argument when the reverse rather than forward pair was good, proves (5). This is a genuine order-four upper for the earlier compound four-native relative phase on the projected shores, not yet a way to acquire a comparable representative signed lower from the unprojected scalar excess.

The extended regression above also checks the fixed raw forecast complement and the gap-line fibre sizes among **all** native target residues for the actual two relative-score cells. Across each of their roughly 60,000 residue candidates, no gap line through the actual target has more than 11 retained native tuples, including its identical-gap fibre. This is a finite check for those genuine values, not the bounded-degree proof of §5.1.


## 6. The original *unprojected* native roster needs no supplied \(z\)-colour

The full relative fourth moment does not require either shore to be selected in one projected \(z\) bin. The pointwise good/bad contrast conditions of §§1, 3 and the double-bad gap-line readout of §5.3 depend on the actual source gaps and score ratios, not on an unread \(z\) value. Source-surface dominance in §2 was used only for the now-replaced \(O(n)\) estimate on the projected bad-source set, not in defining or using the contrast conditions.

On the actual full old \(q\mid t\) roster remove the fixed forecasts of §5.2 before the original scalar selection. For a forward-good physical tuple, the target algebraic cell defined by the two relative values and the old live charts projects to the rational function \(z_F=\rho_F+\lambda d_F\) with bounded fibres **for every** allowed \(z_F\): the good-pair pole proof is uniform in its arbitrary nonzero value. Therefore the whole cell, even with \(z_F\) unprescribed, has dimension at most one. It is a bounded-degree algebraic construct after denominators are cleared/saturated; any curve component has some raw \(F\) coordinate nonconstant and hence only \(O(n)\) actual tuples on the original root palette. This is stronger than enumerating \(q\) hypothetical \(z\) values when \(q>n\). The same argument applies to a reverse-good tuple with the opposite row unread. For a tuple bad in both senses, the gap lines selected in §5.3 depend only on the **three already known physical rows** and the relative square value, not on the unread \(z\); each of their fixed-\(z\) score cells is bounded by §5.1. Thus their union with \(z\) free is also a bounded-degree curve, with \(O(n)\) original raw hits. The fixed-positive-pair/diagonal cases use the original complementary exact sum cost as before.

Consequently the **unprojected, true old-weight** bound is
\[
 \mathbb E_{\xi,\chi}\|M_{\xi,\chi}\|_{S_4}^4
     \ll Ln\left(B^2 C_1 b_*+B a_* C_1^2\right).                \tag{6}
\]
It is on the literal joint phase of horizontal \(H\) and the genuine compound \(J=W_hW_v\), with the original row weights and original old prime. No positive \(z\)-concentration or joint observation in another prime is used to obtain (6). For one comparable genuine roster of \(U\gg n^{1+\delta_0}\) it gives a power relative operator saving at the averaged fourth-moment scale, with no \(q/U\) restriction besides the actual old isolation assumptions. It is not a pointwise estimate for a single predeclared mode, is not an upper for a different unreversed \(V\) alone, and the lower for this same mixed phase is still not supplied by the scalar excess.

[Unprojected regression](../experiments/support-native-unprojected-relative-horizontal-score.js): three genuine old rows at \(t=11339,\ q=29,\lambda=0\) with three **different** native projected values \(2,3,20\), actual four-orientation words, and verified fixed forecast complements. The entire unprojected native relative fibre at their observed \((H_{\rm rel},J_{\rm rel})=(17,24)\) has two targets on the displayed chart, in **different** \(z=20,9\), including the original physical target. The \(O(n)\) native code above uses the geometric projection argument, not extrapolation of this small count.
