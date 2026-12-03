# Sparse moving-source Mellin moments of the actual B09 quotient

This strengthens the [fixed directed score moments](support-actual-b09-moment-witness-graph.md) in a different direction. The source now has **arbitrary moving nonzero raw scores**. On each fixed genuine target score \(D\), the original nonprincipal Mellin quotient (or a nonzero additive test of the literal quotient) has the same weighted high-moment bounds once a small, explicitly priced exceptional incidence is removed. The two actual alternate vertical factors on the **same target pair** also admit simultaneous Mellin tests. No independent different-chord target, new scalar lower, or first-to-second-prime coupling is inferred.

## 1. Two private denominator pivots off bounded score menus

Retain the literal [score-curve formulas](support-actual-b09-quotient-fixed-score-curves.md), with \(f(X)=X^3+\kappa X\), \(p>9\), \(e=x-y,\ s=(x+y)/2,\ G=f(x)-f(y)\ne0\), \(r=a-b,\ D=f(a)-f(b)\ne0\), and
\[
 \begin{aligned}
 B&=(a-x)R(b,y)-(b-y)R(a,x),&
 R(X,Y)&=X^2+XY+Y^2+\kappa,\\
 N&=D/r-(G/e^2)r,&
 Z_1&=(G-D)r/(e-r),\qquad Z_2=(G-D)(a-x)/(e-r),\\
 \theta_1&=(e/G)(f(a)-f(x))N/B,&
 \theta_2&=(e/G)(f(b)-f(y))N/B .
 \end{aligned}
\]
Fixed separable unit factors on whole matrix entries may be absorbed in the test vectors; a row-dependent Mellin exponent applied to a new column function, or a multiplicative change to the literal additive \(\theta_j\) argument, is not such a factor and is not asserted here.

Exclude critical physical source roots \(f'(x)f'(y)=0\). With \(X=a-x,\ Y=b-y\), the denominator curve is
\[
 B=XY(Y-X-3e)+f'(y)X-f'(x)Y.
\]
It is geometrically irreducible: a linear factor must have at infinity one of the directions \(X=0,Y=0,Y=X\). In the first two cases its translate would make one of \(f'(x),f'(y)\) vanish, while \(Y-X=c\) forces \(c=3e\) and then \(c f'(x)=0\), impossible. The same dual proof for fixed noncritical \(a,b\), \(a\ne b\), gives geometric irreducibility of the source denominator cubic. In the original \(x,y\) coordinates its common top term is \(x^2y-xy^2\), and its quadratic terms are \(a y^2-b x^2+(a-b)xy\). Thus distinct regular target points give distinct source cubics and their intersection consists of at most nine points. This yields **two exact target pivot labels with bounded source readback**, with no restriction that the source scores agree.

On the denominator curve, the map to \(f(a)-f(b)\) is nonconstant (its top form is not that of any denominator component), of degree at most nine, hence separable here. Its normalization has genus at most one. The finitely many ramification values, source-denominator singular intersections, or values where \(f'(a)f'(b)=0\), cost \(O(1)\) target scores per physical source. The latter intersections are with a fixed bounded number of lines and cannot contain the cubic. Exclude also \(D=0,G\). Call these the bad \(D\)'s of this source.

For any remaining \(D\), all affine zeros of \(B\) on the normalized actual target \(E_D:f(a)-f(b)=D\) are simple and have noncritical roots. There are eight: at the two infinity branches \(b/a\to\zeta\ne1\), \(\zeta^3=1\), the pole order of \(B\) is three, while at \(b/a\to1\) it is two with leading coefficient \(-2e\). No vertical numerator can vanish at these zeros when \(D\ne G\). For example if \(a=x\), \(B=-(b-y)f'(x)\), and if \(a\ne x\) but \(f(a)=f(x)\), \(B=(a-x)R(b,y)\); either zero would force \(f(b)=f(y)\) and \(D=G\). Exchange the two roles for the other vertical. At most four of the zeros also have \(N=0\), since \(r^2=D e^2/G\) has at most two gap options, each with at most two target midpoints. Finally at \(r=e\) the exact score identity gives \(B=G-D\ne0\), so the two additive voltages are regular at all eight denominator zeros. Thus each quotient has at least four finite simple poles shared with the alternate vertical and uncontaminated by its own additive voltages.

**Dual bad-menu price.** For each fixed \(D\ne0\) the bad source locus also has \(O(p)\) points over the field. Indeed above the regular target \(E_D\) the source denominator fibres are the geometrically irreducible cubics just proved. The main incidence is geometrically integral of dimension two and generically finite over the source plane: every normal source denominator has bounded intersection with the score curve, as their leading forms differ. The source projection dominates by dimension, and its generic degree at most nine is separable; hence the generic affine intersection is transverse. Ramification or boundary images lie in a proper bounded-degree algebraic subset of source space (fixed-degree elimination). The finitely many target singular/critical points add only their own source denominator curves; \(D=G\) and the critical source masks likewise cost \(O(p)\). For any original nonnegative source/target weights with masses \(W_S,W_T\), source point cap \(B_S\), and target score masses \(W_{T,D}\), it follows that the discarded absolute bilinear weight is at most
\[
 O\!\left(\min\{W_S\max_D W_{T,D},\ p B_S W_T\}\right).                 \tag{1}
\]
This prices the bad incidence on the actual row weights, not the cardinality of an unweighted substitute bank.

## 2. Product correlations with changing source score

On a good physical \((s,D)\), allow either the mixed phase
\[
 \rho_s(\theta_j)\psi(\lambda_s\theta_j+\xi_s Z_1+\eta_s Z_2),
 \qquad \rho_s\ne1\ \text{or}\ \lambda_s\ne0 ,
\]
for the actual chosen \(j=1\) or \(2\), or an arbitrary **Mellin pair** \(\rho_{1,s}(\theta_1)\rho_{2,s}(\theta_2)\) not both principal, with the two additive voltages. Purely \(Z\)-active rows with moving \(G\) are not covered.

For the first phase choose two finite simple poles as section 1 supplies. If \(\lambda_s\ne0\), the additive inertia is wild at either pivot; otherwise the nonprincipal Mellin has nontrivial tame inertia there. In a paired row the same pivots work if \(\rho_{1,s}\rho_{2,s}\ne1\). In the remaining paired rows the ratio of the two literal quotients on \(E_D\) is
\[
 \frac{f(a)-f(x)}{f(a)-f(y)-D}.
\]
Choose one simple pivot at each of the two distinct score values \(f(a)=f(x)\) and \(f(a)=f(y)+D\). Specifically choose \(a=x\) in the first and \(b=y\) in the second; after omitting the \(O(1)\) additional critical shift scores \(f(x)-D\) or \(f(y)+D\), there are three possible opposite roots in each case, at most two of which have \(N=0\). The denominator and own \(Z\)-gate are regular at these choices by \(D\ne G\). These two pivots read \(f(x),f(y)\) and at most nine actual sources. The extra critical conditions have both bounds in (1), from fixing a source or from a bounded collection of raw score values at fixed \(D\).

For each source make a bounded list of potential spoiler points on \(E_D\), including its own chosen pivots and all finite zeros/poles of the multiplicative factors and poles of the additive factors. Standard bounded-degree live-chart punctures are permitted; arbitrary edge-dependent deletions are not part of the complete signed operator. With \(2k\) ordered rows and the last \(k\) conjugated, an own pivot not shared with a different position has nontrivial geometric inertia in the product. Then mixed-character Weil gives \(O_k(\sqrt p)\) for the complete target sum. The genus and all conductors are bounded, including when the individual Mellin orders vary with the rows.

For the remaining tuples record, for each of the two chosen pivots in every row position, a different position and its spoiler-list slot with the same point. There are \(O_k(1)\) equality patterns. Collapse prescribed equalities into variables for the actual geometric points; every such variable occurs in at least two row positions. For a row position let \(F_i\) be the function of its participating labels obtained by summing \(|u_s|\) over physical sources inducing that ordered label tuple. The row's own two labels are among its participating labels and recover it with multiplicity at most nine, so \(\|F_i\|_2\le3\|u\|_2\). For the prescribed equality pattern,
\[
  \sum_{\rm label\ variables}\prod_{i=1}^{2k} F_i
  \le \prod_{i=1}^{2k}\|F_i\|_2 .
\]
This discrete label-cover Hölder inequality can be obtained by eliminating one variable at a time: among its incident factors choose Hölder exponents at least two with reciprocals summing to one, then use monotonicity of counting-space \(L^q\) and take the \(L^2\) norm in that variable. The remaining incidences are unchanged and each factor keeps its full \(L^2\) norm. The label set is finite for the finite collection of input rows, although the chosen witnesses need not themselves be rational over \(\mathbf F_p\). Thus the bad tuple weight is \(O_k(\|u\|_2^{2k})\), with no bounded-outdegree assumption for single-pole coincidences.

## 3. Precise sparse weighted scope

If \(K(s,t)\) is either of the specified actual kernels, zero on the bad incidence, then for each \(D\)
\[
 \sum_{t\in E_D(\mathbf F_p)}
     \left|\sum_s u_s K(s,t)\right|^{2k}
  \ll_k p\,\|u\|_2^{2k}+\sqrt p\,\|u\|_1^{2k}.                          \tag{2}
\]
If the physical target uses \(J\) such directed score rows, sum (2) over those rows. For true point-mass caps \(B_S,B_T\) and total masses \(W_S,W_T\), Hölder gives a relative good-incidence bound at the scale
\[
 O_k\!\left(
       \sqrt{\frac{B_S}{W_S}}
              \left(\frac{Jp B_T}{W_T}\right)^{1/(2k)}
       +\left(\frac{J\sqrt p B_T}{W_T}\right)^{1/(2k)}
      \right).
\]
This handles source effective mass \(W_S/B_S\ge p^\varepsilon\) horizontally **even with every source on a different old directed-score row**, as long as target effective mass per supplied score exceeds \(p^{1/2+\varepsilon}\) and the actual exceptional price (1) is small. The latter can follow separately from source effective mass above \(p\) with a power, or from diffuseness of actual target score masses. If a bounded number of physical records share a raw ordered pair, retain that readback multiplicity in \(\|F_i\|_2\) and the cap. There is no estimate by this argument on very thin target score rows, or on an arbitrary exact-\(t\) matching substituted for the genuine Cartesian leaves. The original positive scalar supplier is still needed.

[Finite geometry replay](../experiments/verify_support_native_quotient_finite_poles.js) checks 160,208 actual denominator zeros, 110,272 simple regular fibres, and 32,196 chosen actual rational ratio pivots when the opposite cubic splits. The largest observed two-target source codegree was six (the uniform geometric bound is nine).
