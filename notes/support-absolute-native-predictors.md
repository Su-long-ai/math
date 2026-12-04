# A short proof of the absolute native mixed fibre, including score-adapted rational profiles

**Status: physical \(O(M^{o(1)}n)\) adjacency for a single complete first record, and an eight-slot two-bank exactification where the first joint comparison is genuinely supplied.** On the original superlinear \(p\)-bank, after a complete original first quartet is fixed, allow bounded-degree polynomial-height rational forecasts for both its literal mixed labels as functions of the second quartet's **one actual upper chord score**. The graph of positive original pairs meeting these forecasts has degree \(O(M^{o(1)}n)\) at each first quartet. This is an absolute-label proof (not the two-reference relative graph), with a short simultaneous zero of the multiplicative label at the same first-endpoint divisor. It neither supplies those forecasts from the scalar nor proves the main theorem.

## 1. Original labels and fixed true first record

Use the physical chart of the [five-root checkerboard](support-original-five-root-b04-b09-checkerboard-eliminant.md) and the [superlinear true original bank](https://github.com/Su-long-ai/math/blob/34314a53fce3256bc24a99aa155f8f4c632b3c79/notes/original-superlinear-two-axis-ambient-exactification.md). Write \(f(x)=x^3+\kappa x\), \(E=(a,b)\), \(F=(c,d)\) for the two true four-root records. Their exact common shift \(t\ne0\) is known from \(E\), with \(p\mid t\). At that prime \(a,b\) have the same native score \(g\), and \(c,d\) the same native score \(h\). All true retained gap, score, denominator and phase flags remain live. In particular \(g,j,k,\varphi(a,b)\) are units and \(j^2\ne k^2\), where \(j,k\) are the first record's gaps; the latter follows from the numerator \(\Delta(a,b)=g(j/k-k/j)\). Write \(r,s\) for the second record's gaps. Its upper chord score \(h_{\mathbb Z}\) is an actual signed integer, whose residue is \(h\).

The two literal labels on this native chart are
\[
 H=(g-h)\frac{jk-rs}{(j-r)(k-s)},\qquad
 \nu=\frac{\varphi(a,c)\varphi(b,d)}
           {\varphi(a,b)\varphi(c,d)} .
\]
Forecast \(H=H_0(h),\ \nu=V_0(h)\), with \(H_0,V_0\) rational in \(h\) of fixed bounded degree and \(V_0\ne0\) as a function. Coefficients may be chosen after the **whole actual** \(E\) and \(p,t\) are known, but not after learning additional target slots. Initially work directly over the large field, where the forecasts are defined and the Mellin target is a unit; integer/rational lift height enters only in §4.

We may discard first records whose \(a\)-head \(x\) has a critical cubic value: \(f(X)-f(x)\) has a repeated geometric root. This excludes only a fixed finite native head menu, hence at most \(O(Ln)\) records in a fixed \((p,t)\) block by fixing the other head endpoint and lifting the known exact opposite chord. For the bank construction one may instead screen bad primes for each retained actual \(x\) by the fixed-degree discriminant at \(f(x)\) (except its exact integer zeros, a bounded forbidden raw-root list affordable on the original corpus). In particular all three roots \(\alpha\) of \(f(\alpha)=f(x)\) are distinct and \(f'(x)\ne0\) on our chart.

## 2. No dimension-two component dominating the target score

For generic \(h\), the additive forecast solves for the second gap:
\[
 s=k\,\frac{H_0(h)(j-r)-j(g-h)}
              {H_0(h)(j-r)-r(g-h)} .                       \tag{1}
\]
If the displayed denominator vanishes on the live locus with \(h\ne g,r\ne j\), the numerator cannot also vanish. The genuine upper target score cubic in \(c\) is geometrically integral: in gap and midpoint-sum variables the square on its function field has a simple pole at the zero gap. For any generic \(c\), (1) determines \(s\), and the coordinates of \(d\) with that gap and score \(h\) form a monic quadratic cover. In the total two-dimensional base with raw variables \(c_{\rm head},c_{\rm tail}\), every live component of this cover projects dominantly; we can clear rational denominators only on the indicated open chart.

On this total surface test the divisor \(c=(\alpha,v)\) with \(f(\alpha)=f(x)\), letting \(v\) tend formally to infinity. Then
\[
 h=f(x)-f(v)\sim-v^3,\qquad r=\alpha-v\sim-v .
\]
The head-difference factor of \(\varphi(a,c)\) is zero exactly. Its own denominator is nonzero here: for \(\alpha=x\) it is \(-(v-a_{\rm tail}) f'(x)\), and for \(\alpha\ne x\) it has nonzero top term \((\alpha-x)v^2\).

Write \(b=(X,Y)\), \(d=(z,z-s)\). To make \(\nu\) zero at this test point after clearing live factors, it suffices that \(B_{b,d}\ne0\) and the numerator of \(\varphi(c,d)\) is nonzero. A pole of \(\varphi(c,d)\) does not hurt: \(B_{c,d}\) is in the numerator of \(\nu\). The two factors of the numerator of \(\varphi(c,d)\) are
\[
                 f(z)-f(\alpha),\qquad h(r/s-s/r).
\]

### A. \(H_0(h)\) bounded at infinity, or growing faster than linearly, or slope not one

If \(H_0\) is bounded at infinity, (1) gives \(s\sim-jk/v\), and \(z\) has order \(v^2\) on both signs of the quadratic. If \(H_0\) grows faster than linearly, \(s\to k\); if \(H_0/h\to a_*\ne0,1\), then \(s\to k a_* /(a_*-1)\). In both latter cases \(z\) grows as a unit times \(v^{3/2}\). This is valuation notation (allow ramification), not a square-root assumption in the native field. In each case \(f(z)-f(\alpha)\) grows, \(h(r/s-s/r)\) does not vanish, and
\[
 B_{b,d}=-(2k+s)z^2+O(z)
\]
with coefficients bounded as \(v\to\infty\) because \(s\) is bounded.

The single apparent leading cancellation is \(a_*=2/3\). Using
\[
 \frac{s}{k}=\frac{H_0-j(H_0-(g-h))/r}
                   {H_0+(g-h)-jH_0/r},
\]
expansion then gives \(s=-2k+9jk/r+O(r^{-2})\). The \(z^2/r\) term has order \(v^2\), strictly larger than \(O(z)\), so \(B_{b,d}\ne0\) here as well. These arguments work with \(\alpha=x\) and both covering signs. Thus \(\nu=0\) at the test valuation, actually by exact specialization at \(c_{\rm head}=\alpha\), not inferred from a merely small leading coefficient.

### B. \(H_0(h)=h+O(1)\)

Put \(b_0=k/j\), so \(b_0^2\ne1\). Formula (1) now yields
\[
                       s=b_0v+2k-b_0\alpha+O(1/v).
\]
Let the two target ends \(d\) have leading coefficients \(z/v\to\lambda,\ (z-s)/v\to\rho\). Then \(\lambda-\rho=b_0,\ \lambda^3-\rho^3=-1\). The determinant \(h(r/s-s/r)\) has nonzero leading term since \(b_0^2\ne1\).

If \(b_0^3\ne-1\), both \(\lambda,\rho\) are nonzero: \(f(z)-f(\alpha)\) has a pole and \(B_{b,d}\) has leading coefficient \(-b_0\lambda\rho\) at order \(v^3\). In the remaining case \(b_0^3=-1\), the two leading branches are \((\lambda,\rho)=(0,-b_0),(b_0,0)\). Write \(s_0=2k-b_0\alpha\). The small end tends respectively to \(z=s_0\) or \(z-s=-s_0\). Indeed the constant correction to the growing end must be zero by comparing the \(v^2\) coefficient of the actual prescribed cubic score.

For the branch with small tail, \(f(z)-f(\alpha)\) has a pole and \(B_{b,d}\) has a nonzero leading \(v^2\) term except possibly at \(-s_0=Y\), which excludes at most one possible \(\alpha\). For the branch with small head, the same denominator leading test excludes at most one \(\alpha\), namely \(s_0=X\). If \(f(z)-f(\alpha)\) were identically zero on one of these small-head specialization curves, \(z\) would be a constant root of \(f(X)-f(\alpha)\). The other end \(w=z-s\) is then a rational function of \(v\) obeying \(f(w)=f(v)\). It has no finite poles, hence is an affine polynomial, and comparison gives \(w=-b_0v\) and \(\kappa=0\) (the unit \(-b_0\ne1\) is a primitive cube root). Necessarily \(z=s_0\) and \(s_0^3=\alpha^3=x^3\). There is at most one such \(\alpha\): multiplication by \(-b_0\) permutes the three roots of \(z^3=x^3\), and a nonzero translate by \(2k\) intersects this three-root set in at most one point. A second shared point would repeat a nonzero ordered difference; with only three mean-zero roots that would put one at the midpoint of the others and force it to be zero in characteristic different from three. Thus for this branch at most two distinct \(\alpha\)'s are disallowed, leaving a valid one.

Here one can choose \(\alpha\) separately for each component: to justify the covering sign when the quadratic splits, start with \(c_{\rm head}=A\) transcendental and put \(u=1/v\), \(Z=u z\). The coefficients of the normalized quadratic in \(Z\) are power series in \(u\) with polynomial coefficients in \(A\), since the leading unit after clearing and dividing the denominator of (1) is a nonzero constant. The two leading roots \(0,b_0\) are simple; their two formal branches are obtained in \(\bar k[A][[u]]\) by the usual recursive division by a constant unit. Every irreducible component of the full cover contains at least one such generic branch. Every polynomial identity on that component vanishes on its series, so continues to vanish after setting \(A=\alpha\) for that branch. This gives the claimed branch-specific specialization even on a split cover. For an integral cover it is enough to use either of the available generic branches. Choosing the good \(\alpha\) as above realizes \(\nu=0\) on each component without any presupposed rational chart.

In all cases \(V_0(h)\) is a nonzero rational **function** on this varying-\(h\) test curve. Consequently a component of the full live forecast equations cannot dominate \(h\) with dimension two: it would be an entire component of the additive surface, whereas we exhibited a specialization where the multiplicative identity \(\nu=V_0(h)\) fails. Degree bounds are uniform in the forecast coefficients.

## 3. Physical sparse adjacency on the original bank

The remaining varying-\(h\) components are boundedly many bounded-degree points and curves. On a curve some **actual raw target endpoint** is a nonconstant coordinate, and each of its at most \(n\) permitted residue values has bounded intersection degree. Raw injection gives \(O(n)\) true targets. No factor \(p\) is used for these components. The boundedly many constant-\(h\) exceptional values can be paid using the first-bank ambient chord cap \(L(1+n^2/P)\) on the occupied native \(p\)-score class: choose the upper **true chord** with this native score, read its actual integer score, then read the remaining chord by its actual fixed nonzero binary score with divisor ambiguity. These exceptions cost \(Ln\) as well.

In particular any one such predeclared profile per complete \(E\), or a bounded list, already has total \(Ln^5\) positive mass over all original nonzero \(t\): each actual record has only divisor-many original \(p\) marks. This quantitative fact must not be described as a broad source forecast. Full joint labels, not either projection individually, are used in the proof.

## 4. Actual same-predicate full eight-slot exactification

Take the same forecasts as polynomial-height rational functions \(H_0(E;h_{\mathbb Z}),V_0(E;h_{\mathbb Z})\), preassigned for the complete first original row \(E\), before observing \(Q\) or any actual second-row roots. Any permitted \(p\) dependence must likewise use these actual known data before \(Q\). Allow only height-bounded actual integer evaluations and the live reductions stipulated above. The previous theorem says that each fixed \((p,E)\) has at most \(Ln\) actual opposite candidates satisfying both forecasts natively at \(p\). Before the second-bank Cauchy, discard every prime \(Q\) dividing any nonzero **full exact discrepancy numerator** for either of the two rational label forecasts among this entire p-compatible candidate list. At most \(Ln\) primes are deleted per row, negligible at \(Q\asymp U n^{-\eta}\gg n^{1+c}\). Exact rational poles or values not units at the measuring fields are not tested.

Here the integer discrepancies use the literal four-leg \(H\) and \(\nu\), not the specialized \(p\)-formula substituted at a nonnative prime. On the genuine transpose of the identical original eight-root rectangle the literal expressions transform as \(H\mapsto-H,\ \nu\mapsto\nu^{-1}\) over \(\mathbb Q\). Thus when the actual p-joint profile and **either** same literal transformed discrepancy at \(Q\) are really supplied, that discrepancy lifts to exact zero. This route handles full eight slots by making the p-native *joint* candidate set thin before the transverse prime selection, rather than applying a four-raw-root ambient numerator test outside its scope.

It remains a narrow detector, not proof that either principal comparison is forced on positive scalar excess, or that two independent-outer CP20 paths are the original eight-root transpose. [The algebraic replay](../experiments/support_absolute_native_predictors.js) checks the live same-head zero condition in four finite fields, additive elimination with varying forecasts including slope one, leading denominator coefficients, and the distinct sixth-root triangle exception count.
