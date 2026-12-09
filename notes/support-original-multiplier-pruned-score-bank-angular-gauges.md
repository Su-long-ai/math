# A power saving on the complete native multiplier, conditional on the real signed score, matched residue and both actual directions

**The unrestricted theorem remains open.** All observations use the real \((C,p,g)\) bins of the original bank, including their actual pruned true targets. Earlier [six-line Fourier](support-full-native-multiplier-six-line-spectrum-and-c-cut.md) treats all scores together at a fixed lag. The result below is different: first permit a distinct pair of maximally adaptive directional forecasts after inspecting every part of each original \((C,p,g)\) block, then sum over those blocks *on the original bank*. Even the whole \(I\), not just one factor, escapes these predictions by a fixed power there.

### Local determinant and bounded-multiplicity receiver

On the true \((C,p,g)\) group use the notation of the preceding link: \(G(E)=f(a)-f(y)=g\bmod p\), \(G(E)-C=f(A)-f(Y)=g-C\bmod p\); similarly for \(F\). The actual gaps are \(j,r,k,s\), and \(u=j/r,\ v=s/k\). The old multiplier is
\[
 I=A_E B_F(u-v),\qquad A_E=C(u-1)r^2,\qquad B_F=v(1-v)k^4 .
\]
All four gaps, \(C,j-r,k-s\) are nonzero on the true unit stock; if \(u=v\) the multiplier is zero, outside this claim. The identity identifies \(I\) with the determinant of the two vectors \(A_E(u,1)\) and \(B_F(v,1)\). No independence of the two coordinates is used. Fix the genuine two common modular scores and assume the actual group's residue-injective palette. Recovering \(j,r\) determines at most four real \(E\)'s: on each chord the cubic score and nonzero gap give a nonconstant quadratic in one endpoint, and modular roots identify raw roots. The same holds for \(k,s\) and \(F\).

Throughout each block there are at most \(N\) physical quartets on each shore (not necessarily distinct direction values); set \(N\) to the larger shore size. Choose arbitrary functions \(\alpha(u),\beta(v)\) to nonzero field elements, separately for each block after seeing its entire stock. To count
\[
                           I=h\,\alpha(u)\beta(v),\qquad h\in\mathbb F_p^\times ,
\]
put \(a=\alpha(u)/A_E,\ b=\beta(v)/B_F\). The equation is the incidence between the line \(Y=u-haX\) and the point \((b,v)\). A line gives \(u\) and \(a\) (since \(h\ne0\)); these give at most two choices of \(r\), then \(j=ur\). A point gives \(v,b\), at most four choices of \(k\), then \(s=vk\). Thus line and point multiplicities are at most 8 and 16 respectively, *even if all native readings of the direction agree*. Neither a bound on same-direction aliases nor a rational curve model for the palette is necessary.

A more general version allows numbers \(\alpha(u,r),\beta(v,k)\) chosen at will through arbitrary rational functions of the indicated radial variable of fixed degree \(D\), whose entire coefficients may depend arbitrarily on the block and that particular direction. On live cells impose that \(\alpha(u,r)/r^2\) is a nonconstant rational function in \(r\) for this \(u\), and \(\beta(v,k)/k^4\) is nonconstant in \(k\) for this \(v\). Exclude poles/zero forecasts. A reading of either function has \(O_D(1)\) preimages over the field, so the same proof applies. The degree choice is fixed; excluding exactly radially constant normalized functions is essential to the inversion, and this is not an estimate for arbitrary radial factors.

By two distinct lines intersecting at most once and Cauchy, the physical count is \(O_D(N^{3/2}+N)\) over any field. At the actual original small-block sizes \(N^{11}\ll p^{15}\),
\[
                        \#\{\text{hits in this block}\}\ll_D 1+N^{22/15}.       \tag{1}
\]
Use [S. Stevens and F. de Zeeuw, Theorem 3](https://arxiv.org/pdf/1609.06284): enlarge the underlying sets of distinct points and lines to equal sizes \(N\) with arbitrary additional points and lines if necessary; bounded multiplicities have already been removed. At \(m=n=N>1\), their size-comparability and positive characteristic hypotheses read \(N^{7/8}<N<N^{8/7}\), \(N^{11}\ll p^{15}\). There is room to pad in the plane since \(N\ll p^{15/11}\), and all small cases are absolute. The bound is uniform over \(h\), so one may maximize \(h\) independently after the directional gauges in every genuine bin. Finite menus cost their length. For an arbitrarily masked graph these are upper counts against the complete underlying physical rectangle, not discrepancy relative to the mask's own density.

### Sum on the actual published marked dyad

Use the [published original prime assignment, §§1–2](../checkpoints/original-one-index-pooled-native-primes-and-empirical-null.md). The starting cardinal/weight dyad has \(\asymp U\) true rows per participating exact \(C\) of common order of weight \(w_0\), and \(T_0\asymp w_0^2 \sum_C U_C^2\), \(U_C\asymp U\). The cap \(N\le R=L_0 U/P\) came from actual modular-score pruning, not from counting cubic roots of arbitrary numbers. Here \(U/P=n^e\) and \(0<e<\delta/8\) with \(P>n^{1+c}\), so \(R\ll p\). Reversals or an orientation chosen from the published bounded set change at most constants. Summing the larger shore counts over \(g\) for any \((C,p)\) costs \(\le2U_C\); even including every bank prime costs \(\ll P\sum_C U_C\). Therefore, counting each edge on its retained actual prime and with its original dyadic weight,
\[
 \sum_{\mathcal B=(C,p,g)}
          \max_{h\ne0}\sum_{E,F\in\mathcal B} w_Ew_F
                \mathbf 1[I=h\,\alpha(E)\beta(F)]
 \ \ll_D\ w_0^2 R^{7/15}\,P\sum_C U_C
 \ \ll_D L (P/U)^{8/15} T_0.                                      \tag{2}
\]
The counts can instead be restricted to any later retained old edge stock (extend its weights by zero elsewhere). In particular third-party or auxiliary primes are unnecessary. Since the actual bank has weight \(W\ge T_0/L\), the fraction is power-small even after the existing losses. This is stronger than knowing an exact integer \(I\) has few lifts: \(h,\alpha,\beta\) above are freshly chosen **numerical field values** in every original bin and direction. It also differs from a full-lag gauge theorem, since knowing \(C\) gives information spanning the two lag shores.

### Same preweighted eight-slot Mellin spectrum

For all actual edges attach any fixed complex weights \(b_e\) (allowed to include the old \(Q\), a selected gauge, the true \(e_p(hH')\) at preassigned reading, and all original prime/mask restrictions). Let \(V_e=I_e/(\alpha_E\beta_F)\ne0\) for any of the above gauges fixed before the test; the unaltered full native \(I\) itself is the choice \(\alpha=\beta=1\). On the underlying stock define the unweighted version \(A_*=\sum_\mathcal B\max_v\#\{e\in\mathcal B:V_e=v\}\), computed after all positive gates. For \(J=\{1,\ldots,\lfloor P/2\rfloor\}\) and primitive \(\psi_p\) chosen once per original field,
\[
 \frac1{|J|}\sum_{m\in J}
   \left(\sum_\mathcal B\left|\sum_{e\in\mathcal B}b_e\psi_p(V_e)^m\right|\right)^2
                 \ll A_*\sum_e |b_e|^2.                                \tag{3}
\]
These are single ordinary nonprincipal indices across the whole bank. On one block, full Mellin orthogonality and positivity of squares bound the average over \(J\) of the squared coefficient by \(((p-1)/|J|)\max_v\#\{V_e=v\}\sum_e|b_e|^2\). Weighted Cauchy across the blocks with their individual maxima gives (3). For original bounded dyadic weights \(|b_e|\ll w_0^2\), with \(W_{\rm abs}=\sum_e|b_e|\), (2) and (3) give
\[
 \operatorname{RMS}_{m\in J}\sum_\mathcal B |\cdots|
             \ll_D L(P/U)^{4/15}\sqrt{T_0 W_{\rm abs}} .
\]
When \(W_{\rm abs}\asymp T_0/L\) up to subpower factors this is a power saving against total absolute original weight. The absolute here is per matched score bin; it is not per individual source (a stronger operation), nor evidence that any particular quadratic old signed coefficient is large. A source gauge can be frozen first inside \(b_e\). Numerical spread does not say that half the values are squares.

**Limit:** completely arbitrary separate four-root forecasters can cancel the exact radial powers \(r^2,k^4\). The coupled determinant then becomes only the directional difference \(u-v\); the present local incidence multiplicity argument cannot control that setting. The scalar excess is not removed merely by exhibiting numerical spread or by thinning after seeing the tested sign.
