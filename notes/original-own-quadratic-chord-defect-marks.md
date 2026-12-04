# Own-prime quadratic projections of both original quartets; removing a prime-scale restriction

For the original scalar count on a strict positive cubic tail write \(f(x)=x^3+\kappa x,\ |A|=n\), height \(M\le n^C\), \(L=M^{o(1)}\) (allow constants depending on the fixed exponents). A row is the ordered quartet \((a,v;b,u)\) from chords \((a,b),(u,v)\). Put
\[
 t=f(a)+f(v)-f(b)-f(u),\quad d=a+v-b-u,\quad Q=a^2+v^2-b^2-u^2.
\]
Write \(T=\sum_t r_t^2\) for the positive count of original row pairs with that exact \(t\), up to the usual \(O(Ln^5)\) paid diagonals. Suppose \(T\ge n^{5+\delta-o(1)}\), with fixed \(0<\delta<1\). For every fixed integer \(\lambda\ge0\) of polynomial height let \(m=Q+\lambda d\). Choose \(\beta>0,\ \sigma>0,\ \beta+\sigma<\delta\). There is original positive stock \(\gg T/L\) with
\[
 p\mid m(R)\ne0,\quad p'\mid m(R')\ne0,\quad p,p'\asymp n^{1+\beta},
 \qquad \ell\mid t\ne0,\quad\ell\asymp n^\sigma .
\]
Each native prime is attached to its own four mutually private roots, signed raw/cubic-score isolated there against all of \(A\). The two native primes are not assumed equal. Constants are uniform for \(\lambda\) in a fixed polynomial-height range. No \(2\beta<\delta\) restriction. A transverse large prime can optionally be added on the hard band as in the [ordinary supplier](original-both-ordinary-marks-and-shared-cubic-axis.md); its name is not part of either quadratic input.

### 1. Exact integer arms (also gives a rational-ratio terminal)

For any four integers, Newton's two-root identity gives
\[
4t=d^3+4\kappa d-3d(2a-d)(2v-d)+6(b+u)Q.
\]
If \(Q=0,\ t\ne0\), then \(d\mid 2t\) and \(d\ne0\): explicitly \(2t=d(3(a^2+v^2)+2\kappa-(s^2+sz+z^2))\), \(s=a+v,z=b+u\).
For fixed \(d\), the product
\(3d(2a-d)(2v-d)=d^3+4\kappa d-4t\) is nonzero for positive roots. If \(d=2a\), the opposite roots would have sum \(v-a\) and product \(-av\), i.e. multiset \(\{v,-a\}\); likewise on swapping \(a,v\). This also excludes the case for arbitrary signed shifted roots if the physical endpoints are required distinct, since one opposite root then equals a source root. Factor the nonzero product to read the ordered \(a,v\), then the remaining sum and sum of squares recover \(b,u\) with at most two orders. Thus each fixed nonzero level supports at most \(L\) such full rows.
For \(Q+\lambda d=0\), use \(X=2x+\lambda\): the shifted difference of squares vanishes and the shifted cubic \(X^3+(3\lambda^2+4\kappa)X\) has difference \(8t\). The same argument applies. Over *all* levels the zero-arm first moment is at most \(L n^2\), since each fixed true positive pair-sum of squares has at most \(4\tau(s)\) signed ordered representations. The [peer release, fixed version, two-square reuse section](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/03_Public_Lean_Reuse.md) explicitly distinguishes the elementary \(r_2\) input from its formal divisor-growth machinery. Here it applies to the *same* shifted roots; no claim that the new assertion has been formalized. The multiplicity-weighted costs off \(t=0\) are therefore
\[
  \sum r_{t,m=0}\,r_t\le L n^4,\qquad \sum r_{t,m=0}^2\le L n^2.
\]

More generally fix *any* rational \(\rho\) of polynomial height, of either sign. On private integer rows, fixing \(t\ne0\) and \(Q/d=\rho\), \(d\ne0\), costs at most \(L\) full completions, **without first revealing a physical root**. Write \(-\rho=l/D\) in lowest terms, \(D>0\), \(X=2Dx+l\). Then \(\Delta X^2=0,\ \Delta(X^3+(3l^2+4\kappa D^2)X)=8D^3t\), same nonzero product argument for signed shifted roots. Private endpoints exclude a vanished product, as above; \(\tau\) bounds are uniform at polynomial height. In particular all pairs at the same \(t\) and equal rational \(\rho\), even varying \(\rho\), cost at most \(Ln^4\) by first choosing one complete row.

### 2. Original positive weights and exact-zero marks

Use the original scalar Fourier band and equalized actual ambient chord masks of the [two-own-mark proof, §2](original-both-ordinary-marks-and-shared-cubic-axis.md). The only changed partition of each actual chord \((x,y)\) is by
\((x^2+\lambda x-y^2-\lambda y\bmod p,\ f(x)-f(y)\bmod\ell)\).
There are still at most \(p\ell\) classes. At band amplitude \(\theta n\), pointwise bank Cauchy yields \(\gg \theta^4n^4/L\) in expectation, with \(\theta^4\ge n^{-1+\delta-o(1)}\). Freeze the masks after integrating on the band. In each bank pair the \(t=0\) Fourier coefficient costs at most \(Ln^2\) by the usual nonzero-chord difference divisor bound. In total this subtraction costs \(L n^{3+\beta+\sigma}\), strictly smaller than \(n^{3+\delta-o(1)}\). Square the integrated lower, use Parseval, then split the \(\ell\)-sum outside the square at cost \(L\) since \(\ell\mid t\ne0\). The two actual rows choose their \(p,p'\) independently inside it. One exact-zero arm costs \(L n^{1+\beta}n^4=o(T)\); two cost \(L n^{2+2\beta}n^2=o(T)\), by §1 and \(\beta<\delta<1\). This last estimate improves the old ordinary-projection loss by an entire \(n\). All remaining marks are true divisors of nonzero integers, hence total multiplicity \(L\) per original pair. Remove original repeated endpoints and exact bad binary score cases at cost \(Ln^5\) *after* unweighting. On dyadizing as in the linked proof, a genuinely occurring hard band \(U\ge n^{1+\delta-o(1)}\) permits an additional transverse bank \(Q_0\asymp U n^{-\eta}\), \(0<\eta<\delta\).

### 3. Usable receiver at the row's own mark

Let \(A_1=2a+\lambda,\ V=2v+\lambda,\ B=2b+\lambda,\ U=2u+\lambda,\ d'=2d,\ K=3\lambda^2+4\kappa\). Then at every retained \(p>3\)
\[
   3d'(2A_1-d')(2V-d')\equiv d'^3+4Kd'-32t\pmod p .
\]
All three left factors are units: \(d'=0\) together with equal shifted-square sums forces the two shifted pairs equal as multisets modulo \(p\); \(2A_1=d'\) forces \(\{B,U\}=\{V,-A_1\}\bmod p\), hence one opposite endpoint has the residue of the physical \(v\); similarly for \(V\). Both contradict actual root privacy and ambient raw isolation. Therefore \((p,t,d\bmod p,a)\) reads the *physical* \(v\) uniquely by lookup; the remaining true binary cubic sum has divisor-many completions on the strict tail (after the standard zero-sum exceptions). No raw \(d\) is assumed to have been supplied by a scalar-frequency estimate.

[Integer regression](../experiments/original-own-quadratic-chord-defect-marks.js) checks 2,518,569 original identities, 3,276 nonzero-level exact-zero decodings, and a two-row actual fixture at \(t=11339\) with all eight roots signed raw/score isolated at each of six own prime marks. For the same three projection slopes \(1,6,12\) those names are \(71,137,131\) on one row and \(107,113,263\) on the other. Numerical prime values illustrate the arithmetic, not asymptotic frequency. The arbitrary-input main bound remains open.