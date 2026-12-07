# One explicit balanced arithmetic bit gives a fully shallow ungauged signal on real complementary target halves

**Main theorem OPEN.** The [literal two-factor shallow Sidon result](https://github.com/Su-long-ai/math/blob/1d403c5c4307b36ac692a05ff744d63e28cf2d4c/checkpoints/original-native-three-centre-shallow-sidon-and-literal-unary-factors.md) used a *complex target gauge* on the full physical graph. There is now a source-only version on a positive physical half, using just **one arithmetic bit of the true target gaps**. It is not blind independent sampling of target rows. Two complementary halves are each of weight \(\asymp W\), both preserve the very same old winning frequency, and the resulting large-prime coefficient is just the original \(H',I\) with no target compensation. Either that original uncut coefficient already reaches the sparse floor, or the two actual complementary row-sum vectors have large sizes and cancel in the full original graph. This result does not prove the first alternative or an above-noise lower.

Take the unthinned physical co-bin construction and original fixed old winner \(\psi_0\) in the linked theorem. Use \(w_Ew_F\) without inflation on each retained edge, all original pair gates and actual signed raw rows. At this one genuine \(p\mid t\) let \(A_F=(ks,k-s)\) in \((\mathbf F_p^\times)^2\). Choose two ordinary multiplicative characters as \(\eta(A_F)=\eta_1(ks)\eta_2(k-s)\). With one common angle \(\theta\) define
\[
                T=\{F:\ \Re(e^{i\theta}\eta(A_F))\ge0\}.
\]
The same decision applies to every actual source incident to \(F\) and to both the old and new measurements. It can be implemented by a cyclic half-interval on the \(p-1\) equally spaced roots of unity. There is no need for a freely named bit per physical row. The final source-only sum on either side has **no factor \(\eta\)**.

## Why this specific arithmetic bit preserves original masses and old witness

In a fixed physical source row the label \(A_F\) alone has at most two true preimages: \(ks,k-s\) give at most the two gap pairs \((k,s),(-s,-k)\), and each signed chord with fixed gap and old score has at most one raw representative in the chosen signed chamber as in the linked proof. For two such targets let \(m\mid p-1\) be the order of \(A_F/A_{F'}\). Choosing \(\eta_1,\eta_2\) and \(\theta\) independently by Haar, with \(D_F=1_T(F)-1/2\), gives
\[
 {\bf E}D_FD_{F'}=
 \begin{cases}
    0 & m\ \mathrm{even},\\
    1/(4m^2) & m\ \mathrm{odd}.
 \end{cases}
\]
For example expand the centered half-circle indicator in Fourier series: its nonzero coefficients have odd index \(h\) and squared modulus \(1/(\pi h)^2\). Averaging \(\theta\) pairs equal indices, and averaging \(\eta\) keeps exactly \(m\mid h\). Equivalently average the half-circle on the \(m\) equally spaced translates. The group has at most \(m^2\) points killed by \(m\), hence for each fixed \(F\) at most \(2m^2\) other row entries of this order, including the allowed single-label multiplicity. The absolute covariance row sum is at most \(\tfrac12\tau(p-1)\le L\), uniformly on every actual coupled edge subset. By symmetry/Schur, for arbitrary fixed complex numbers \(b_F\),
\[
              {\bf E}\left|\sum_F b_F D_F\right|^2\le L\sum_F |b_F|^2.
\]
Apply this to \(b_F=w_F\) and to \(b_F=w_F\psi_0(E,F)\). Summing the row errors after Cauchy over the actual source weights gives expected deviation \(LW/\sqrt R\) for the total half-mass from \(W/2\) and for the old source-absolute sum from half its full value. The complementary centered rows are their exact negatives, so this controls both simultaneously. Since the original old lower is \(W/(LQ)\), \(Q\ll\sqrt R\) by a fixed power, both sides keep that old lower up to constants and both masses are comparable to \(W\) outside a failure set of probability \(o(1/L)\) for every relevant subpower margin.

## Pass from the first harmonic to a true ungauged half

Write \(Z=\psi_0(e_p(\alpha H')-e_p(\beta H'))\chi(I)\) for the main original shallow difference, and \(X_Z(A)=\sum_E w_E|\sum_{F\in A}w_F Z(E,F)|\). For any unit \(z\),
\(\int e^{-i\theta}1_{\Re(e^{i\theta}z)\ge0}\,d\theta/(2\pi)=z/\pi\).
Thus the triangle inequality row by row gives
\[
                {\bf E}_{\theta} X_Z(T)\ge
          \pi^{-1}\sum_Ew_E\left|\sum_F w_FZ(E,F)\eta(A_F)\right|.
\]
The right side averaged over \(\eta,\alpha,\beta,\chi\) is \(\gg W/(L\sqrt R)\) by the unthinned true one-centre Sidon theorem and its numerical-live difference. Conversely \(\|X_Z(T)\|_2\le LW/\sqrt R\) conditionally on **each** fixed half, by original shallow orthogonality and the [180 full-pair fibre cap](https://github.com/Su-long-ai/math/blob/1642bdb0d716a0694c4c12a43508aaf6ee38e299/checkpoints/original-literal-mixed-uniform-two-way-fibres.md). Therefore success at that scale has probability at least \(1/L\). One can discard the earlier mass/old-witness failures, the nonactive additive indices and low-order main/helper Mellin characters, and demand the usual \(LW/R^{1/4}\) separated upper for each of the two main probes ([shallow fourth trace](https://github.com/Su-long-ai/math/blob/6ec5ac7707c4719955c54776ea8eab1f09260ef0/checkpoints/original-native-shallow-relative-pole-and-fourth-moment.md)); the total failure allowance is \(o(1/L)\) after enlarging the subpower in the upper. In particular at least one **fixed arithmetically defined binary partition** meeting both original mass and old-witness conditions works for a subpower fraction of nonprincipal new modes. No inverse-probability weights enter. This is a selected real subroster, not a claim that every phase-cut is good.

For any such successful realization, let \(s_E^+,s_E^-\) be the genuine row sums of \(Z\) on \(T,T^c\), without any auxiliary factors, and \(s_E=s_E^++s_E^-\). In the weighted source \(\ell^1\) norm, either \(\|s\|\ge\frac12\|s^+\|\gg W/(L\sqrt R)\), or \(\|s^-\|\ge\frac12\|s^+\|\) and \(\|s^-+s^+\|=\|s\|\). More precisely a power deficit of the uncut signed row mass forces these two macroscopic arithmetic halves to cancel to the *same power precision* on their original weighted source rows. This is a physical conditional failure signature for the uncut signal, using the original main probes at a single prime, not an assertion that exclusions of a target subset preserve source signs. Both half and full separated upper bounds are allowed by unary target compression. On a successful half at least one of the two actual individual fully active \((H',I)\) modes has comparable magnitude, but the complementary cancellation identity is asserted for their original difference. A sparse random model can also exhibit such cancellation; the fifth-power population contradiction is still absent.

[Exact finite covariance/harmonic regression](https://github.com/Su-long-ai/math/blob/e9d2915adefba481644266dd94aac81b9a4e9dbb/experiments/check_native_target_factor_arithmetic_half.js) checks all 47 torsion-order cases at eight primes, all 178 half-interval shifts, and actual signed-chamber factor loads. The maximum observed load was two and harmonic extraction error below \(5\cdot10^{-16}\).