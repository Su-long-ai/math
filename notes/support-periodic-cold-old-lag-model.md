# The high raw-diagonal test on actual periodic interval weights

**Unrestricted scalar eighth moment OPEN.** On a real complete interval lift of arbitrary cold periodic weights, the raw-diagonal energy has the natural scale even with the same actual additional \(m\mid t\) projector. This excludes a periodic cold-mask shortcut to a high-\(D\) example. An actual noncold weighted example shows the cold condition cannot be omitted from an alphabet inference. No claim is made for arbitrary sparse/nonperiodic weights.

Use pure cubes \(f(x)=x^3\). Let \(V\le(\log X)^{1/40}\) have only inert prime factors \(p>3,\ p\equiv2\bmod3\), allowing powers. Take true root weights \(w(x)=a(x\bmod V)\) on the whole interval \(1\le x\le X\), with \(a\ge0\) supported on units modulo \(V\). Let \(Q\mid m\mid V\) be genuine integers. Here \(D_{Q;m}\) means the [old raw-diagonal definition](support-literal-alternate-rootwise-crt-splice.md#5-exact-extra-actual-lag-projectors-and-weighted-short-windows), with actual exact scalar equality, all four matching roots congruent mod \(Q\), and actual integer \(m\mid t\). Write \(q=8/5\). If the actual periodic coefficients satisfy
\[
 \max_{r\bmod Q}\sum_{v\equiv r\bmod Q}a(v)^q
          \le \frac{B}{Q}\sum_{v\bmod V}a(v)^q,
\]
then, uniformly in these periodic coefficients,
\[
                      D_{Q;m}(w)\ll
                  \frac{B}{Q^2m}\|w\|_q^8.                \tag{1}
\]
There is no requirement that the weights or congruence supports factor across primes, or that any deeper fine coordinates inside each coarse cell be uniform.

## 1. Full scalar normalization and the same actual old division

Set \(L=V/Q\), \(J=m/Q\). In each raw coarse class \(r\bmod Q\) write the coefficients \(a_r\) on divided-score coordinates \((x^3-r^3)/Q\bmod L\), extending by zero as needed. This is an injective coordinate on the true unit residues, by the inert cube permutation; no label-dependent choice of lifts is counted. The positive weighted dictionary of matched raw-pair divided score differences is
\[
             B_0=\sum_{r\bmod Q}a_r*\widetilde a_r
             \quad\hbox{on }\mathbb Z/L,\qquad
             \widetilde a_r(z)=a_r(-z).
\]
Use counting-measure convolution. The two true lag quadruples each then have divided lag distribution \(B_0*B_0\) (the sign change on one pair is immaterial since autocorrelations are symmetric). The **local** count for the original eight-root equation and \(m\mid t\) is exactly
\[
                  \sum_{\substack{h\bmod L\\J\mid h}}
                           |B_0*B_0(h)|^2 .
\]
The same exact integer \(m\mid t\) is imposed via its raw residues mod \(V\); this is not an extra conjectural congruence between independent sampled rows.

By Young's inequality for four factors, each in \(\ell^{4/3}\), and finite-set embedding,
\[
 \|B_0*B_0\|_\infty
 \le L^{1/2}\big(\sum_r\|a_r\|_q^2\big)^2.
\]
Each factor has cost at most \(L^{1/8}\) because \(3/4-1/q=1/8\). There are \(L/J\) allowed \(h\), so the local count is at most
\[
 (L^2/J)\big(\sum_r\|a_r\|_q^2\big)^4
      \le (L^2/J)(B/Q)\|a\|_q^8 .
\]
Here the last step uses \(2/q-1=1/4\) on the coarse \(q\)-masses, not any support cardinal approximation.

The [actual seven-class interval law](support-interval-seven-class-tangent-baseline.md) assigns each compatible unit tuple the same main \(X^5V^{-7}\) times its fixed singular factor. It applies to any bounded weight on the residue tuple, by summing the uniform error; rescale arbitrary \(a\) first if needed. There are at most \(V^7\) tuples. Relative to \(\|w\|_q^8=(1+O(V/X))(X/V)^5\|a\|_q^8\), even the crude error bound using \(\|a\|_\infty^8\le\|a\|_q^8\) is \(O(V^{12}(\log X)^{-3+\epsilon})\), negligible compared with \(1/(Q^2m)\) in the stated logarithmic range. Finally
\[
       V^{-2}\,(L^2/J)(B/Q)=B/(Q^2m),
\]
proving (1) on actual private or untrimmed integer octets (deleting physical repeats or exact zero lag only decreases its left side). The same result holds in the successive fixed \(V\), \(X\to\infty\) limit. It does not replace the true arbitrary-support bound by a claim that every sparse set is a complete periodic lift.

There is also a simple finite **stationary** check. In the unit score coordinate, maximize the finite scalar moment \(\|a^{*4}\|_2^2\) at \(\|a\|_q=1\), with \(a\ge0\) supported on the \(V\)-units. Constant nonzero unit weights give objective \(\gg V^2\) up to the unit density factor through Cauchy, while Young and embedding give \(\le V^2\). At a stationary maximizer each nonzero \(a(v)\) satisfies
\[
 \|a^{*4}\|_2^2\, a(v)^{q-1}
      =(a^{*4}*\widetilde a^{*3})(v)
      \le\|a\|_{7/6}^{7}\le V^{13/8}.
\]
Here the derivative is at the corresponding score residue; the pure unit cube map is a permutation. Thus \(a(v)^q\ll V^{-1}\) up to a subpower unit-density factor (since \(q/(q-1)=8/3\)). These complete periodic maximizing profiles obey the hypothesis of (1) on every raw divisor \(Q\) with at most a subpower \(B\). This is a statement about the finite periodic optimization, not about the actual sparse stationary input at the same modulus.

## 2. An explicit noncold example with large \(D/T_m\)

Take \(V=m=Q=p\to\infty\) through inert primes in the same logarithmic range. Set \(a=1\) at all nonzero residues except one with weight \(p^b\), for fixed \(1/2<b<5/8\), and \(a(0)=0\). Then on actual integer lifts,
\[
 T(w)\asymp \|w\|_q^8\asymp X^5,\qquad
 T_p(w)\asymp X^5/p,\qquad
 D_{p;p}(w)\asymp X^5p^{8b-7}.
\]
For the first two statements, the base weights contribute the usual finite \(E_4\asymp p^7\), and \(E_2^2\asymp p^6\) for the local old \(p\mid t\) cut. Adding the spike cannot raise these orders: in ordinary Fourier \(L^8\) and \(L^4\) use triangle inequality, with spike norm \(p^b\ll p^{3/4}\). The local raw-diagonal count is \((\sum a^2)^4\asymp p^{8b}\). The uniform actual interval error is negligible by the same calculation; actual repetitions and zero lag can be removed at negligible cost, using the standard exact fixed scalar equalities and \(p^{8b}\) merely polylogarithmic. A common rescaling could make all weights at most one without changing any ratios.

In particular \(D_{p;p}/T_p\asymp p^{-2+(8b-4)}\), although **every** true single residue alphabet \(r\bmod p\) has its own normalized scalar objective \(\asymp p^{-2}\), far below the whole alphabet's order one. In fact this weighted model is **asymptotically** as good as the uniform periodic one for the normalized original scalar objective: the \(q\)-norm ratio is \(1+O(p^{bq-1})\), and the relative \(L^8\) contribution of the spike progression is \(O(p^{b-7/8})\) by the actual one-class interval law. The uniform unit profile is itself asymptotically maximal in the finite periodic problem, since its Cauchy lower bound differs from the universal \(p^2\) normalized upper by only a \(1+O(1/p)\) factor. Thus mere \(1+o(1)\)-near-maximality in this model is not the same as the stationary coldness conclusion: the small input \(q\)-mass spike must actually be peeled, or exact stationarity used.

This does not challenge (1): the spike supplies \(p^{8b/5-1}\) of the \(q\)-mass, rather than \(p^{-1+o(1)}\), and it is not stationary as above. It rules out an inference from the high \(D/T_m\) ratio alone to a strictly smaller actual single-residue alphabet with greater normalized objective. Coldness and the original optimizing assumptions carry mathematical content.

The small-modulus source is the already proved actual interval law. Neither (1) nor this example asserts anything at arbitrary polynomial-size moduli in a sparse proof, nor forces an above-complete signed signal from hypothetical unrestricted excess.

[Regression](../experiments/periodic_cold_old_lag.js): 1,560 scored residue cells, 48 compatible whole old-lag windows and five local sharp-ratio checks of the explicit weighted spike. The actual integer asymptotics are supplied by the stated interval theorem, not by extrapolation from those finite checks.


## 3. Exact folded-profile interface for actual nonperiodic weights

For arbitrary actual \(w(x)\ge0\) on unit roots, **not** an interval lift, choose \(Q\mid m\mid V\) as above and fold only the additive aliases on the fundamental interval \([0,1/V)\). For \(\beta\) in this interval set
\[
 \Gamma_v(\beta)=\sum_{x\equiv v\bmod V}w(x)e(\beta x^3).
\]
Use these actual complex coefficients in the fine divided-score formula of §1, now with Hermitian autocorrelations \(a_{r,\beta}*\overline{\widetilde a}_{r,\beta}\); call their sum \(B_\beta\). Then one has the **exact** whole-circle identity
\[
 D_{Q;m}(w)=V\int_0^{1/V}
        \sum_{\substack{h\bmod L\\m/Q\mid h}}
                  |(B_\beta*B_\beta)(h)|^2\,d\beta .       \tag{2}
\]
Indeed, for each \(b\bmod V\), the actual \(H_Q(\beta+b/V)^2\) is the finite Fourier transform of \(B_\beta*B_\beta\) at \(b\bmod L\). Average the product at \(b\) and \(b+(V/m)j\), \(j\bmod m\) uniformly. Orthogonality in \(b\) pairs the coefficients conjugately, then orthogonality in \(j\) preserves exactly \(m/Q\mid h\). This is an analytic decomposition of the already positive \(D\), not an arbitrary cutoff inserted into a different original signed source.

In particular let \(N_*=\max_{v\bmod V}|\{x\in A:x\equiv v\}|\), and require just actual coarse **root** \(q\)-mass bounded by \(B/Q\). For a measurable base-phase set \(\mathcal B\subset[0,1/V)\), its contribution in (2) is at most
\[
        \frac{B}{Q^2m}\,|\mathcal B|\,(VN_*)^3\,\|w\|_q^8. \tag{3}
\]
For each actual fibre \(|\Gamma_v|^q\le N_*^{q-1}\sum_{x\equiv v}w(x)^q\). Insert this in the same finite Young step of §1, with no pointwise cold assumption on \(\Gamma\) itself. This bounds the integrand without the prefactor \(V\) by \((L^2/(m/Q))(B/Q)N_*^3\|w\|_q^8\), yielding (3). If the raw fine cells are reasonably flat, \(N_*\le B_0 n/V\), the coefficient besides \(B/(Q^2m)\) is just \(|\mathcal B|B_0^3 n^3\). Thus narrow orbit windows of total **base** measure \(O(n^{-3})\) cannot alone produce a power-large \(D\) in this cold regime. We have not bounded the broader nonperiodic profiles or proved their support lies in those windows; assigning the interval-law \(V^{-2}\) normalization to the whole (2) without such a step would be false.

The linked script also checks (2)'s pointwise alias formula and (3)'s integrand envelope for twenty genuine nonperiodic weighted profiles.
