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
