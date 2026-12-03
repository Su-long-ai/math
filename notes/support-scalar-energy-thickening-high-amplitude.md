# Energy-weighted transverse thickening: the sparse 2D input and its obstruction

Status: proved transfer and obstruction; the arbitrary-set scalar eighth-moment theorem remains open. This supplements B05's two-dimensional line-slice note. It does not import the unpublished Maldague estimates.

## 1. Energy-weighted transfer on the actual shell

Write \(e(t)=e^{2\pi it}\). Fix an integer cubic \(P\), \(A\subset [1,M]\cap\mathbf Z\), \(n=|A|\), \(|u_x|\le 1\), and
\[
 G(\alpha,\beta)=\sum_{x\in A}u_x e(\alpha P(x)+\beta x),\qquad
 E=\int_{\mathbf T}\left|\sum_{x\in A}e(\alpha P(x))\right|^8d\alpha .
\]
Let \(Z=\{\alpha\in\Omega:V\le |G(\alpha,\beta_0)|<2V\}\) for any fixed measurable \(\Omega\subset\mathbf T\), and put \(J=\int_Z|G(\alpha,\beta_0)|^8d\alpha\). Write \(H_\Omega(W)=\int_{\Omega\times\mathbf T}1_{|G|\ge W}|G|^8\).

For every \(b,c\in\mathbf R\), set \(B=1+\max_{x\in A}|x-b-cP(x)|\). Then
\[
 J\ll \big(B H_{\Omega'}(V/2)\big)^{8/9} E^{1/9},
 \qquad \Omega'=\Omega+[-|c|\theta,|c|\theta]\pmod1,\quad
 \theta=c_0 B^{-1}(J/E)^{1/8}.
 \tag{1}
\]
Here \(c_0>0\) is a small absolute constant. Take \(c=0\) when \(\Omega\) cannot be enlarged, so \(B\le1+\operatorname{diam}(A)\). If \(g=\gcd\{x-y:x,y\in A\}\ne0\), the same formula holds with the transverse coordinate \((x-x_*)/g\) in place of \(x\); the full Haar measure in that coordinate is unchanged because multiplication by \(g\) on \(\mathbf T\) preserves it. In the local restriction \(\Omega'\), the shear \(c\) must be computed in the selected coordinate. A singleton is trivial.

Indeed, set \(G_\delta^*(\alpha)=e(-b\delta)G(\alpha-c\delta,\beta_0+\delta)\). The coefficients of \(G_\delta^*(\alpha)-G(\alpha,\beta_0)\), at the actual frequencies \(P(x)\), have modulus \(\le2\pi B|\delta|\). Exact scalar orthogonality and absolute values on the actual eight-root solutions give
\[
 \int_{\mathbf T}|G_\delta^*-G(\cdot,\beta_0)|^8\le (2\pi B|\delta|)^8 E .
\]
For \(|\delta|\le\theta\), choose \(c_0\) so the set in \(Z\) where the difference exceeds \(V/2\) has measure at most \(J/(2(2V)^8)\). Its deleted eighth mass is at most \(J/2\); on the remainder \(|G_\delta^*|\ge V/2\) and \(|G_\delta^*|^8\ge2^{-8}|G(\alpha,\beta_0)|^8\). Integrate \(\delta\); \((\alpha,\delta)\mapsto(\alpha-c\delta,\beta_0+\delta)\) has unit Jacobian and is injective on this strip modulo the torus. This gives \(H_{\Omega'}(V/2)\gg J\theta\) and proves (1). The pointwise sup-derivative factor \(n/V\) has disappeared on every band carrying a subpower fraction of \(E\). For a location-specific example, \(A\subset[X,X+L]\), \(1\le L\lesssim X\), and \(X\) beyond the finitely many critical roots of the fixed \(P\), selecting \(c=1/P'(X)\) and \(b=X-cP(X)\) gives \(B\ll_P1+L^2/X\). This width alone is not a new scalar endpoint for every such cluster.

The relation to pure two-dimensional restriction is exact including negative depressed roots. For \(P(x)=ax^3+bx^2+cx+d\), set \(Q=27a^2,D=3a,z=Dx+b,\lambda=9ac-3b^2,\mu=2b^3-9abc+27a^2d\). Then \(QP(x)=z^3+\lambda z+\mu\) and the genuine cubic sum \(S(t,\eta)=\sum u_x e(tz^3+\eta z)\) satisfies
\[
 |S(t,\eta)|=|G(Qt,D(\eta-\lambda t))|.
\]
The right-side integer torus map has nonzero determinant and preserves normalized Haar measure. Thus the high-amplitude moments of the two sums are **equal**, also with the mask \(Qt\bmod1\in\Omega\) in the pure coordinates. No artificial dense support or constant coefficient operator is substituted.

## 2. Exact low cutoff and an adaptive all-band width

The scalar fourth moment is \(\ll_{P,\epsilon}M^\epsilon n^2\) for every \(\beta\). For each nonzero \(m=P(x)-P(y)\) the gap \(x-y\) is a nonzero divisor of \(m\); for each such gap a nonconstant quadratic in \(y\) has at most two solutions. The zero difference has at most \(3n\) pairs, and \(|m|\ll_PM^3\). Orthogonality with coefficient moduli \(\le1\) gives the result. In particular, the eighth mass at \(|G(\alpha,\beta)|\le n^{3/4}\) is already \(\ll M^\epsilon n^5\), uniformly in \(\beta\). There is no need to stop the old q=1 low-amplitude route at \(n^{2/3}\).

For \(u_x=1,\beta_0=0\), suppose the scalar major set \(\Omega^c\) has already been paid at \(M^\epsilon n^5\) and \(E\) otherwise has a fixed-power excess. A dyadic shell in \(\Omega\) then has \(V\ge n^{3/4}\) and \(J\gg E/\log(2n)\). Taking \(c=0\) in (1), it suffices to prove \(H_\Omega(n^{3/4}/2)\ll M^\epsilon n^5/B\) (with harmless changes to logarithms and epsilon). At critical \(M\asymp n^2\) and macroscopic \(B\asymp M\), this is \(M^\epsilon n^3\). It is a **restricted two-dimensional high-amplitude** claim, not a bound on all of \(\mathbf T^2\).

There is a second, all-band, intrinsic width for nonnegative real coefficients \(\le1\). Let \(R(d)\) be the actual weighted number of scalar eight-root collisions whose additional linear imbalance is \(d=\sum_{i\le4}x_i-\sum_{i>4}x_i\). Put \(E_u=\sum_dR(d)\). If the nonzero support is nonempty let \(g_{\mathrm{col}}=\gcd\{|d|:d\ne0,R(d)>0\}\) and \(D_{\mathrm{col}}^2=E_u^{-1}\sum_d(d/g_{\mathrm{col}})^2R(d)\). If there are no nonzero \(d\), set \(D_{\mathrm{col}}=0\). Orthogonality gives the exact identity \(J_{\rm all}(\beta)=\int |G(\alpha,\beta)|^8d\alpha=\sum_dR(d)e(\beta d)\). This is real by \(R(-d)=R(d)\). Since \(\cos v\ge1-v^2/2\), across a set of transverse measure \(\gg(1+D_{\mathrm{col}})^{-1}\) near the periods of this function, \(J_{\rm all}(\beta)\ge3E_u/4\). Subtract the uniform low-amplitude fourth-moment bound above. If \(E_u\) has fixed-power excess, this gives
\[
 H_{\mathbf T}(n^{3/4})\gg E_u/(1+D_{\mathrm{col}}).
\]
This is not a localized-shell version: it uses full scalar orthogonality in \(\alpha\). In particular one cannot transfer its improved width to a prescribed \(\Omega\) without separate information.

## 3. A genuine sparse obstruction, also on conventional minor arcs

For a pure cubic and \(A=d[1,n]\), \(d\asymp n\) prime, \(M=dn\), the exact identity \(S_A(t,\beta)=S_{[1,n]}(d^3 t,d\beta)\) preserves torus distributions. On \(|t'|\le c n^{-3},|\beta'|\le c n^{-1}\) the dense sum has modulus \(\ge0.9n\). This gives \(H_{\mathbf T}(0.8n)\gg n^4\), so the unrestricted \(M^\epsilon n^3\) input is false. Adding the one true root \(1\) changes amplitude by at most 1 and makes the support globally primitive, with the same obstruction.

This persists outside the conventional major arcs
\[
 \mathfrak M_M(Q)=\bigcup_{\substack{q\le Q\\(a,q)=1}}\{|qt-a|\le Q M^{-3}\},\qquad Q\le M .
\]
For a unit \(a\bmod d^3\), \(t=(a+t')/d^3\) gives \(|qt-b|\ge(1-q|t'|)/d^3\) for all integers \(b\) and \(1\le q\le M<d^3\). Thus \(|t'|\le c n^{-3}\) already lies outside the displayed arcs for large \(n\); the units contribute a fixed positive fraction of the transferred mass.

The obstruction is not just the near-maximum band. Fix any \(3/4<v<1\), put \(V=n^v\), \(t'=sV^{-3}\), \(\beta'=rV^{-1}\). For \(s\) near any fixed \(s_*>0\) and \(r\) near 0 the integrals \(\int_0^\infty e(sy^3+ry)\,dy\) are uniformly bounded above and away from zero. The tails converge uniformly by integration by parts, and at \(r=0\) the substitution \(w=2\pi s y^3\) gives \(e^{i\pi/6}\Gamma(1/3)/(3(2\pi s)^{1/3})\) (or obtain it by Abel damping and integration by parts). Sum-integral comparison on \([0,n]\) has absolute error \(O(1+(n/V)^3+n/V)=o(V)\) by integrating the absolute derivative on unit intervals. Hence the true sum has modulus \(\asymp V\) on an open box of area \(\asymp V^{-4}\), and eighth mass \(\gg V^4\) there. The same unit-\(a\) transfer stays on \(\mathfrak m_M(Q)\) since \(q|t'|\ll M V^{-3}=o(1)\). A finite number of dyadic bands meets \([cV,CV]\), so at least one true middle shell there has mass \(\gg V^4\gg n^3\). The outlier \(1\) preserves this as well. These are counterexamples to the two-dimensional **input**, not counterexamples to the scalar conjecture; pure dilations themselves have a dense scalar estimate by exact rescaling.

## 4. Published scope and the remaining input

* [Hughes–Wooley, Theorems 1.2, 3.1, 4.1](https://arxiv.org/pdf/1911.12262): for a genuine sparse support with \(n\) coefficients of modulus \(\le1\) and ambient \(N\asymp_P M\), the two-dimensional sixth moment is \(\ll M^\epsilon n^3\) and the tenth \(\ll M^{1+\epsilon}n^5\). Interpolation gives \(H(W)\ll M^{1/2+\epsilon}n^4\); the tenth-moment tail gives \(H(W)\ll M^{1+\epsilon}n^5/W^2\). At \(M\asymp n^2, W\le n\), neither is at the new \(n^3\) scale. Their Theorem 4.1 is the actual univariate fourth/eighth estimate, not a sparse two-dimensional high-tail result.
* [Wooley, Theorems 1.1 and 1.2](https://www.math.purdue.edu/~twooley/publ/cublin.pdf) gives its ninth moment and minor-arc estimates for the full constant-coefficient interval. Neither a non-even moment nor a minor-arc weighted integral is transferred to an arbitrary sparse support by scalar orthogonality. Even the full-interval eighth bound loses ambient rather than support powers. Section 3 exhibits why the needed weighted minor-arc version, on these conventional arcs, cannot have the desired \(n^3\) right side.
* The author's [Stanford abstract](https://mrc.stanford.edu/events/cubic-weyl-sums-2-d-fourier-restriction-perspective) explicitly identifies \((k,k^3)\); the [Princeton abstract](https://www.math.princeton.edu/events/cubic-weyl-sums-fourier-analysis-and-circle-method-2026-11-09t200000) describes the \(L^9\) and mixed-norm high-amplitude work as in preparation. It gives neither thresholds nor exponent formulae sufficient for a theorem import. The public multidimensional small-cap papers do not make this missing two-dimensional weighted claim.

A viable next analytic target must restrict the original scalar alpha region using its **verified support-adaptive conductor cuts**, or separate actual high-energy dilated subblocks before using a two-dimensional estimate. Merely imposing primitive support, excluding only a band very close to \(n\), deleting only conventional minor/major arcs in the usual way, or replacing the known mixed norm by an ambient \(L^9\) estimate is insufficient. The tests above use real sparse roots and their exact scalar/torus maps.


Finite regression: `node experiments/verify_support_scalar_energy_thickening.js` checks the exact scalar collision imbalance table and its RMS/Fourier formula, arbitrary-complex-coefficient sheared L8 inequality, both signs of the depressed-cubic transform, and true primitive/mid-amplitude witnesses including exact minor-arc margin. The regression is not used to prove the asymptotics.
