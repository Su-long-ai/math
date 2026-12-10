# True-band dispersion on a dual GAP, and the superlinear obstruction to generic H–CRT

**Unrestricted scalar eighth moment OPEN.** We use the fixed original shell \(H\) from [the common integer kernel](https://github.com/Su-long-ai/math/blob/9a471275e1e8adab06f8aeabed733c688821b34c/checkpoints/original-all-amplitude-common-integer-shell-convolution.md), no new circuit colouring. This adds a genuinely cubic upper for the portion of that shell on a score GAP from the **actual band**, and specifies why a generic BSG plus scalar CRT argument on all of \(H\) cannot gain a power in the given parameter range.

Let \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(n=|A|\), \(M\le n^{C_0}\), and let the actual symmetric band \(\Omega\) have \(|F|\ge V\), measure \(\mu\), readings \(c_t=\mu^{-1}\int_\Omega e(t\theta)\,d\theta\). Here \(T=n^{5+\delta}\asymp_L\mu V^8\) is the actual scalar eighth count on the dominant band, \(L=n^{o(1)}\), and \(V\le n\). Use \(m,\tau,s,r\) from the original common shell, so \(m\tau\asymp_L V^2\), \(r\asymp_L Ts/(m^2\tau^2)\), \(|H|\asymp_L T/r^2\), and \(|c_t|\asymp s\) for \(t\in H\). In particular
\[
                            \mu s^2 |H|\asymp_L 1.             \tag{1}
\]
The absolute fifth-sign choices have not been changed.

## 1. A direct upper for a periodic comb on the genuine circle

Let \(I\) have length \(\ell/q\) with \(0<\ell\le1/2\) and \(q\ge1\). For the actual translated comb \(U=I+\{0,1/q,\ldots,(q-1)/q\}\) the intervals are disjoint except endpoints and
\[
                      \int_U |F|^2\ll L n\ell(1+\ell^{-1/3}).
                                                               \tag{2}
\]
Expand the genuine two-root Fourier sum and sum the \(q\) shifts. Only \(q\mid f(x)-f(y)\) survives. The \(I\) coefficient is bounded by \((\ell/q)\min(1,q/(\ell |f(x)-f(y)|))\). For each fixed true \(x\), a dyadic cutoff \(|f(x)-f(y)|\le q 2^j/\ell\) in this congruence is one ordinary score AP of index length \(O(1+2^j/\ell)\). Its inverse image has \(O(L(1+(2^j/\ell)^{1/3}))\) actual roots by [Bourgain–Demeter, arXiv:1811.11919, Theorem 0.1](https://arxiv.org/abs/1811.11919) or the direct cubic progression lift. The scale \(2^{-j}\) is summable against \(2^{j/3}\); the exact zero fibres have multiplicity \(O_f(1)\). If \(q\) exceeds the whole actual score diameter, there are only the latter fibres and no unbounded divisor cost. Uniformity in the initial translation is a consequence of this exact sum, not an assertion about averaging different intervals chosen for different physical records.

It follows in particular that any one actual translated comb of length \(O(\mu)\) covers at most \(Ln/(V^2\mu^{1/3})\le n^{-\delta/3+o(1)}\) of the dominant band: on it \(|F|^2\ge V^2\), and \(\mu V^8\asymp_L T,\ V\le n\). The same applies to any predeclared or later supplied menu by summing the bounds. For \(q=1\), any connected true high-band interval has length \(\ll L(n/V^2)^3\) in the relevant \(V^2/n\) power range. Thus the genuinely dominant band consists of at least \(n^{2+\delta-2\log_n V-o(1)}\) such components (discard null endpoints). This does not assert that those components are automatically located at rational major arcs.

## 2. Put an actual score GAP on the lag labels

Let \(\mathcal P=t_0+\sum_{i=1}^d w_i[0,H_i)\) be an integer **proper** GAP of fixed rank \(d\), size \(W=\prod H_i\), longest coefficient axis \(\ell_0\), with
\[
                    K(\mathcal P)= W/\ell_0 + W^{1/3}.
\]
Then on the actual band
\[
        \sum_{t\in\mathcal P}|c_t|^2
                \ \ll_{f,d}\ \frac{L nK(\mathcal P)}{\mu V^2},\qquad
   \boxed{\quad \frac{|H\cap\mathcal P|}{|H|}
                 \ll_{f,d} \frac{L nK(\mathcal P)}{V^2} .\quad}       \tag{3}
\]
The second follows from the first and (1). No fixed GAP for the whole \(H\) is assumed, and \(\mathcal P\) may be chosen as a deterministic function of the already realized \(H\). Properness here is used only to cap the representation count in an absolute dilation of a coefficient box: a fixed enlargement is covered by \(O_d(1)\) translates of the original proper box. The genuine cubic occupancy estimate below itself allows nonproper presentations.

Here is a proof aligned with the original circle. A Fejér kernel \(\mathcal F_{2H_i}(w_i u)\) has Fourier coefficients bounded below by an absolute constant on the needed nonnegative interval of coefficient frequencies, and is nonnegative on the circle. Expanding \(|c_t|^2\) as a true \(\Omega\times\Omega\) integral and majorizing the frequency indicator gives
\[
 \sum_{t\in\mathcal P}|c_t|^2
      \ll_d \iint_{\Omega\times\Omega}
                 \prod_i \mathcal F_{2H_i}(w_i(\theta-\phi))\,
                           \frac{d\theta\,d\phi}{\mu^2}.
\]
The center factor \(e(t_0(\theta-\phi))\) is bounded in absolute value **after** the nonnegative coefficient majorization. Split each \(\|w_i(\theta-\phi)\|\) into dyadic sizes \(\lesssim 2^{j_i}/H_i\). The product kernel is \(\ll_d W\prod_i2^{-2j_i}\) in the corresponding dyadic region. At every fixed true \(\phi\), the enclosing Bohr box is majorized by a constant times the product of the Fejér kernels with reduced lengths \(H_i'=\max(1,\lfloor c H_i/2^{j_i}\rfloor)\), divided by \(W'=\prod H_i'\), with fixed small \(c>0\). A coordinate already at full circle is simply ignored. We have \(W'\asymp_d W\prod_i2^{-j_i}\).

For that enclosing box \(B_{\mathbf j}(\phi)\), multiply this positive majorant by \(|F(\theta)|^2\) on the real circle. Integer orthogonality bounds the integral by \(O_d(1/W')\) times the number of true pairs \(f(x)-f(y)\) in the corresponding coefficient difference box of volume \(O_d(W')\): the Fejér Fourier coefficients are bounded, including their bounded multiplicity. Fix a true \(x\) and apply [the fixed-rank cubic occupancy theorem](https://github.com/Su-long-ai/math/blob/e7179578/notes/support-fixed-rank-long-axis-cubic-occupancy.md) to count \(y\). Both the product of all but a longest side and the cube root of the volume are monotone under shortening any coordinate. It follows that
\[
 \frac{|\Omega\cap B_{\mathbf j}(\phi)|}{\mu}
             \ll_{f,d} \frac{L nK(\mathcal P)}{\mu V^2 W'} .
\]
Combine this with the original kernel factor \(W\prod 2^{-2j_i}\) and sum the convergent series \(\sum \prod 2^{-j_i}\). This proves (3); no finite-field completion or selected prime enters. In rank one this is the simpler direct Dirichlet/comb estimate with \(K=O(W^{1/3})\).

In fact retain the common physical pair mass \(B_{\mathcal P}=\#\{(x,y)\in A^2:f(x)-f(y)\text{ belongs to a fixed symmetric enlargement of the unshifted coefficient box}\}\), with no translation by \(t_0\). Every reduced-axis box in the proof is a subset of that one enlarged box. Consequently the numerator \(L nK(\mathcal P)\) in both inequalities in (3) can instead be \(L B_{\mathcal P}\). A witnessed lag container carrying a substantial proportion of \(H\) therefore forces at least a subpower times \(V^2\) genuine root-chord incidences in its fixed dilate. These chords are drawn from the actual alphabet; we do not claim that every one already belonged to the original sign-filtered dyad.

Thus if an almost-full-amplitude original band had a comparable-volume **rank-one** container of \(n^{o(1)}|H|\) for a fixed fraction of \(H\), (3) would give a contradiction for every \(\delta>0\): \(|H|\le n^{3-\delta+o(1)}\) because \(r\gg_L T/m^2\). Unlike the basic prime-one sieve this is a fixed power deduction even at depth one, and does not require comparable volume up to an absolute constant. More generally, for \(V=n^v\) and a comparable-volume interval progression with \(|H|=n^\nu\), it pays whenever \(2v>1+\nu/3\) with slack. On a higher-rank box it pays under the stated long-axis occupancy constraint. The previous direct marked-head receiver instead requires \(K\ll_L (m/n)(\tau^2/s)\), whereas (3) requires \(K\ll_L m\tau/n\). Their ratio of thresholds is \(s/\tau\); in particular the real same-band estimate can be stronger for fifth readings larger than the chord reading. No low-rank cover is forced by this comparison.

## 3. Why generic scalar BSG–CRT cannot by itself power-save this shell

Let \(\alpha=\log_n m,\ \gamma=\log_n r,\ a=\alpha-\gamma,\ \nu=5+\delta-2\gamma\), and \(\rho=1+\beta>1\) as in the original prime bank. The [additive energy lower of the genuine \(H\)](support-common-native-lag-energy-and-adaptive-window-receivers.md) is \(\gg_L |H|^3 n^{-2a}\). [Reiher–Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5) therefore gives a *subset of these same \(H\) labels* with size \(\ge n^{\nu-a-o(1)}\) and difference doubling \(\le n^{8a+o(1)}\). Put \(C_Z=\log_n Z+o(1)\) for the actual diameter range, and let the chosen native mark be \(p^e\mid t\). For the [rank-free CRT fibre test](support-rank-free-crt-short-square-gap-aperture.md), using \(k\) distinct original primes in the CRT and paying its \(k-1\) exceptions against the actual \(K_p\le L|H|/P\), the numerical sufficient condition to contradict this particular shell would be
\[
        5+\delta-2\alpha
       >k\rho+(C_Z-e k\rho)_+ +(8k-1)a .
\]
The exception ratio costs at most \(n^{a-\rho+o(1)}\), so it is not the obstruction. Instead the *true* original dyad has eighth count \(\asymp_L T\) and its chord convolution is bounded by \(Lm^3\), hence \(5+\delta-2\alpha\le(5+\delta)/3+o(1)\le2+o(1)\). Here \(T\le Ln^6\) uses the genuine binary score bound and \(|F|\le n\). Every \(k\ge2\) therefore fails already on the \(k\rho\) term, by a fixed power, regardless of valuation or diameter. For \(k=1\) any nonempty genuine stock already has \(C_Z\ge e\rho-o(1)\); the same threshold is no stronger than the elementary \(|H|\ll Z/P^{e-1}\) direct count of actual marked integers, with additional BSG losses. This strict numerical obstruction explains why a generic energy-to-BSG-to-scalar-CRT pipeline cannot improve the all-amplitude bound. The circle restriction (3), which uses actual cubic roots and their measured eighth band, is a genuinely different upper.
