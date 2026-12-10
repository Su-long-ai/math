# One physical sampled chord walk supplies the common high-order near-unit spectrum

This extends the [fixed-anchor near-unit return](support-near-unit-cubic-inverse-littlewood-offord.md) in a different direction. One deterministic sample of **actual directed chords**, not a new sample for each frequency, yields pointwise positivity on sums of original frequencies and simultaneously supplies a dense true root graph. This is a near-unit statement; it is not a bound for the intermediate scalar amplitude band or for the whole eighth moment.

Fix a nonconstant integral cubic \(P\), \(A\subset[1,M]\), \(n=|A|\), and \(M\le n^{C_0}\) for fixed \(C_0\). For a fixed \(\beta>0\), put \(\epsilon=n^{-\beta}\), \(m=\lceil\epsilon^{-1}\rceil\), and
\[
F(t)=\sum_{x\in A}e(tP(x)),\qquad
\Omega=\{t\in\mathbb T:|F(t)|\ge(1-\epsilon)n\},\qquad \mu=|\Omega|.
\]
A true chord is an ordered pair \((x,y)\in A^2\), with label \(v=P(x)-P(y)\); pairs and even labels may repeat in the \(m\)-sample. All implied constants are uniform for the given fixed exponents and \(P\).

## 1. A single true chord sample uniform on the full original frequency set

Sample \(m\) ordered pairs independently and uniformly from \(A^2\). For each \(t\) define
\[
G_t(x,y)=1-\cos(2\pi t(P(x)-P(y)))\in[0,2],\qquad
D_t=\sum_{\ell=1}^m G_t(x_\ell,y_\ell).
\]
For every \(t\in\Omega\), \(\mathbb E G_t=1-|F(t)|^2/n^2\le2\epsilon\), so \(D_t\) has bounded mean. For \(a\) large, the standard exponential-moment estimate for a sum of independent \([0,1]\) variables of bounded total mean gives \(\Pr(D_t>2a)\le(C/a)^a\). For completeness, use \(e^{u z}\le 1+z(e^u-1)\) for \(0\le z\le1\) and choose \(e^u\asymp a\).

This choice can be made **uniformly in all \(t\in\Omega\)**. Partition \(\mathbb T\) into \(O_P(1+m M^3)\) intervals of length \(O_P((1+m M^3)^{-1})\), and pick one point of \(\Omega\) in each meeting it. Every \(D_t\) has deterministic derivative \(O_P(mM^3)\); hence paying a fixed additive constant extends the sampled estimates from these predetermined witnesses to all \(\Omega\). The bound \(D_t\ll\log n/\log\log n\) holds uniformly with probability \(1-o(1)\), by choosing its fixed constant to beat this polynomial grid size.

For the eventually chosen sample let independent \(\xi_\ell=0,\pm1\) have probabilities \(3/4,1/8,1/8\), and write
\[
S=\sum_{\ell\le m}\xi_\ell v_\ell,\qquad
\phi(t)=\mathbb E_\xi e(tS)=\prod_{\ell\le m}(1-G_t(x_\ell,y_\ell)/4).
\]
The product is nonnegative everywhere, \(\log\phi(t)\ge-D_t/2\), and \(\rho=\max_u\Pr(S=u)=\Pr(S=0)=\int\phi\) by the absolute-value bound for Fourier coefficients of a nonnegative function. The trivial true integer support already gives \(\rho\gg (1+mM^3)^{-1}\).

On \(\Omega\), independently of the uniform-grid event, \(\mathbb E_{\rm sample}\phi(t)=(1-(1-|F(t)|^2/n^2)/4)^m\gg1\). Thus the expected integral on the **original** \(\Omega\) is \(\gg\mu\), while each sample integral is at most \(\mu\). One may drop any \(o(1)\)-probability set of bad samples and still find a surviving sample with \(\int_\Omega\phi\gg\mu\).

## 2. A genuine dense chord carrier, not only one star

Here is another event of probability \(1-o(1)\) which may be enforced on the same sample. For any fixed rank cap \(R\) and height exponent \(D\), there are only \(n^{O_{R,D}(1)}\) possible traces on the true chord labels of integer GAPs of rank at most \(R\) and coefficient volume at most \(n^D\), **even with unbounded steps and translation**. Fix the coefficient lengths (polynomially many possibilities). In real parameter space \((b,q_1,\ldots,q_r)\) there are polynomially many test hyperplanes \(b+\sum_i q_i k_i=v\), indexed by the boxed integer coefficient vectors and the at most \(n^2\) true labels. Each exact pattern of hyperplanes through a point is determined by at most \(r+1\) of them: a maximal linearly independent set of their normal vectors yields the same intersection affine flat, and every other hyperplane containing the point contains that flat. Thus the number of traces is polynomial. Repeated labels preserve the same trace on their ordered physical pairs.

Let \(0<\eta<1/4\) be fixed. For each trace that misses at least \(\eta\) of the true ordered pairs, the probability its sample missed fraction is below \(\eta/2\) is \(O(e^{-c_\eta m})\), by the binomial Chernoff bound. The simultaneous event follows by a union bound. In addition one may replace \(\eta\) by \(C m^{-\chi}\) for any fixed \(0<\chi<1\): the Chernoff exponent is then \(c m^{1-\chi}\), still beating the same count of traces.

Use [Nguyen–Vu, Theorems 2.1 and 2.4 and Example 2.2](https://people.math.osu.edu/nguyen.1261/cikk/optimalILO-final.pdf) for the fixed lazy law and actual integer multiset. The polynomial support lower bound for \(\rho\) ensures the theorem's hypothesis uniformly, even if \(\mu\) is very small. It gives a bounded-rank proper symmetric integer progression \(Q\) of volume \(\ll\rho^{-1}m^{-r/2}\) containing all but \((\eta/2)m\) sampled labels (use a proportional exception parameter). Rank and volume also satisfy the fixed polynomial caps chosen in advance. The sample was chosen good simultaneously in §§1–2, so \(Q\) contains the labels of at least \((1-\eta)n^2\) of the original true ordered pairs. If instead using \(O(m^{1-\chi})\) exceptions in the sample, the volume is \(\ll\rho^{-1}(m^{1-\chi})^{-r/2}\) and the true missing fraction is \(O(m^{-\chi})\).

Take \(A'\) to be the vertices with more than \(n/2\) outgoing true \(Q\)-neighbors. At most \(2\eta n\) vertices are discarded in the first case. Any two \(x,y\in A'\) have a common true neighbor \(z\), so
\[
P(A')-P(A')\ \subseteq Q-Q=Q+Q.
\]
In particular a single translate of \(Q+Q\) contains all their actual scores. Their scalar sum retains the same entire frequency set at a comparable relative deficit: for \(t\in\Omega\), project each retained unit phase onto the direction of the **original** \(F(t)\). The total projection deficit over all \(n\) phases was at most \(\epsilon n\), so it is at most \(\epsilon n\) on the retained \(A'\).

For comparison, using the existing cubic AP cap for rank one, the binary fixed-difference bound for all ranks, and the existing critical rank-two occupancy upper, one obtains respectively
\[
\rho\ll_{P,\zeta} M^\zeta
\begin{cases}
n^{-3}m^{-1/2}, & r=1,\\
n^{-2}m^{-1}, & r=2\text{ at general polynomial height},\\
n^{-2-\delta_0}m^{-1}, & r=2,\ M\asymp n^2,\\
n^{-2}m^{-3/2}, & r\ge3.
\end{cases}
\]
Indeed the volume of \(2Q\) is within a fixed factor of \(|Q|\), and it contains all differences of a linear-sized set of actual roots. All rank-two threshold assertions are consequences of the [existing critical cap](rank-two-integer-cubic-score-progression.md), not an improvement to that cap. Rank zero is impossible for a linear-size set of genuine distinct scores. The almost-all variant has \(m^{1-\chi}\) in place of \(m\) in the displayed bounds.

## 3. Many actual high-order labels, simultaneously for later original weights

The same sample satisfies the following pointwise extension, independent of which weights will be used. For \(t_1,\ldots,t_k,s_1,\ldots,s_k\in\Omega\), the chord identity \(|e(w)-1|^2=2(1-\cos(2\pi w))\) and a telescoping product of unit phases imply
\[
 D_{\sum_i(t_i-s_i)} \le (2k)^2\max_{t\in\Omega}D_t.
\]
For fixed \(k\) the original lazy characteristic at every such sum is at least \(L_k^{-1}=\exp(-O_k(\log n/\log\log n))\). Let \(\nu_1,\ldots,\nu_k\) be any probabilities supported on the original \(\Omega\), chosen even after the sample, allowing point masses. Integrate the original characteristic on the actual product of the signed pairs. Exactly,
\[
 \mathbb E_\xi\prod_{i=1}^k |\widehat{\nu_i}(S)|^2\ge L_k^{-1}.
\]
The labels with the product at least \(1/(2L_k)\) bear probability \(\ge1/(2L_k)\); each individual \(|\widehat{\nu_i}|\) there is at least \((2L_k)^{-1/2}\). At most \(\rho\) of this mass can belong to one integer label. Thus at least \(1/(2L_k\rho)\) distinct actual high-order walk labels have every one of these original Fourier readings simultaneously large, including after deleting any \(o(1/(L_k\rho))\) adaptively chosen integer labels. For example \(0<\beta\le1\) and the proportional-exception rank bounds give \(n^{2+\beta-o(1)}\) joint labels at polynomial ambient height, so all \(n^2\) possible **one-chord** labels may be erased. Using \(\phi(t)\) directly with one \(\nu\) also gives a positive real Fourier coefficient variant.

These labels are sums of at most \(m\) actual sampled chord scores; they are not an assertion of \(m\) distinct roots across all labels, an above-self lower for the previously frozen eight-root native character, or a transfer from intermediate amplitudes to near-unit. The sample is common to all members of the original frequency set, but the selected set of high-order integer labels can depend on the supplied weights.


### Fixed input weights (moduli only)

For fixed \(|w_x|\le1\), let \(\Omega_w\) be the corresponding near-unit set. If it is nonempty, choose one fixed \(t_*\in\Omega_w\) and apply the [fixed-weight comparison](support-near-unit-cubic-inverse-littlewood-offord.md): \(\Omega_w-t_*\) is contained in the unweighted near-unit set with relative deficit at most \(8\epsilon\). Resampling with \(m\asymp\epsilon^{-1}\) gives the same dense carrier and simultaneous high-order **moduli** for arbitrary probabilities on \(\Omega_w\), since a fixed translation of those probabilities changes only the Fourier phase. For the one-frequency real-part conclusion the fixed translating phase must be retained; it is not an unweighted positive sign on the original weighted circle.

The [exact-walk fixture](../experiments/support_near_unit_true_chord_spectrum.py) checks a true dense common-neighbor graph, the integer multiplicities and global maximum atom of the selected lazy walk, and the simultaneous frequency-pair identity for two later weights. At its finite scale many high-order true labels remain after every one-chord label is erased. It is an arithmetic calibration, not a numerical proof of the asymptotic high-order count.
