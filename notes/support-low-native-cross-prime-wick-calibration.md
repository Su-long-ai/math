# Original shallow low-native Wick diagnostic after deleting every same-prime pair

**The unrestricted cubic eighth moment remains OPEN.** On exactly the final weighted low-native roster of the [original two-port probe after real secondary mixed twists](https://github.com/Su-long-ai/math/blob/bed8ae1d/checkpoints/original-two-literal-native-probe-after-real-secondary-mixed-twists.md), it is possible to observe a positive nonprincipal statistic involving **only pairs of different physical edges at different assigned primes**, after every same-prime product has been subtracted. The statistic is formed with a positive part **after** evaluating the original source row. It always has the sparse-diagonal size, even for arbitrary preassigned unit twists, and both signs have that size. It is therefore not evidence of an excess above the appropriate sparse law. The actual conditional limiting model is a possibly noncircular complex Gaussian, not merely a second-moment upper. A fully live integral inverse-label example shows why circularity must not be assumed.

## 1. Freeze the original graph and the original old winner

Use the final physical graph of the cited result: fixed positive \(w_E,w_F\asymp w_0\), total weight \(W\), ordinary unit chart \((h_e,i_e)=(H'_p(e),I_p(e))\) at each actual assigned \(p\mid t(e)\), \(h_e\ne0\), thick true source degree \(U/L\le m_E\le 2U\) and per-prime incident degree \(m_{E,p}\le LU/P\). Here \(p\asymp P\), \(U\le Ln^2\), \(P\asymp n^{1+\beta}\) for fixed \(\beta>0\), \(L=M^{o(1)}\), \(M\le n^{O(1)}\). At each \((E,p)\) the actual joint labels are distinct (the constant-cost 180-fibre thinning is the one **already done** in that graph before taking its old \(Q\)-winner). Keep that same old \(\psi_0\) and *all* its original final weights. No additional rectangle/post-winner deletion, no fresh target partition, no independent rematching. 

For any fixed finite list of channels \(\alpha\), let \(c_e^\alpha=w_F\psi_0(e)u_e^\alpha\), where \(|u_e^\alpha|=1\) and the phases are specified before the native probe. The \(u_e^\alpha\) may be the exact numerical mixed twists at the affixed physical \(D_e\) factors of either of the two live recuts, or the unmodified channel \(u^0=1\); no independence or separability is needed. Write
\[
 d_E^2=\sum_{e\ni E}w_F^2,\quad d_{E,p}^2=\sum_{\substack{e\ni E\\ p(e)=p}}w_F^2,\quad
 S^\alpha_{E,p}=\sum_{\substack{e\ni E\\p(e)=p}}c_e^\alpha e_p(a_p h_e)\chi_p(i_e),\quad
 S_E^\alpha=\sum_p S^\alpha_{E,p}.
\]
The main relation is \(B:=O(L^{O(1)}\sqrt U/P)=n^{-\beta+o(1)}\): for every source and mode, \(|S^\alpha_{E,p}|/d_E\le B\). The dyadic physical self scale remains \(D_{\mathrm{diag}}=\sum_Ew_Ed_E\asymp_L W/\sqrt U\).

For any **fixed** integer \(r\) use an \(r\)-wise version of the cited polynomial hash: take \(r\) common uniform integers in \([0,\ell)\), evaluate their degree-\((r-1)\) polynomial at genuine \(p\) modulo an ordinary prime \(\ell\) of sufficiently large polynomial height, then reduce the result to the predeclared menu size. Independence is exact up to \(r\) distinct native \(p\)'s by Vandermonde before the final deterministic menu maps. The fixed local menu contains nonzero additive indices and characters of order \(>p^\sigma\), with fixed \(\sigma>0\) small enough that \(L U P^{-2+\sigma}=o(1)\) (absorb the subpower from \(\tau(p-1)\)). It is the Cartesian product of the two active axes before indexing. Each resulting law is \(O(P^2/\ell)\) in total variation from that exact menu. Every seed is thus fully nonprincipal in both coordinates at every genuine \(p\); no comparison between different group orders \(p-1\) by a common Mellin index is being claimed. When considering moment order \(r_0\), choose \(r\ge r_0\) first and then \(\ell\). This is a bounded number of polynomial-height integers for each fixed precision, not an assertion with uniformly bounded height exponent for unbounded moment order.

## 2. Conditional Wick law: same- and inverse-label physical ledgers

For each true \(E\), put \(Z^\alpha_E=S^\alpha_E/d_E\). Define \(K\) and \(J\) as
\[
 K_{\alpha\beta}=d_E^{-2}\sum_{e\ni E}c_e^\alpha\overline{c_e^\beta},\qquad
 J_{\alpha\beta}=d_E^{-2}
 \sum_{\substack{e,e'\ni E:\ p(e)=p(e')\\h_e+h_{e'}=0,\ i_e i_{e'}=1\pmod {p(e)}}}
                c_e^\alpha c_{e'}^\beta .
\tag{1}
\]
Here \(K_{\alpha\alpha}=1\). Other channels in (1) use the *same original* native readings with their own fixed coefficient twists, not a claim that different native observables are independent. Both terms are indexed by real edges; the latter is not the physical self (ordinary \(p>3,\ h_e\ne0\)). There is at most one inverse mate for an individual edge in its own assigned bucket. Full local Haar gives exactly the same-label and inverse-label covariances in (1), the mean being zero. It follows directly that they are the covariance and pseudo-covariance of a possibly singular real Gaussian in the corresponding real and imaginary coordinates.

For fixed degree, all moments of \(Z_E\) under the active hash agree, up to \(o(1)\) uniform in the true source and the fixed phases, with those of that centered Gaussian. To prove this, for a \(p\)-bucket the actual menu and hash differ from full local Haar by at most \(\Delta=O(P^{-1+\sigma+o(1)}+P^2/\ell)\) after slightly enlarging the fixed \(\sigma\) below its margin. Any bucket product of two channel sums has modulus at most \(m_{E,p}d_{E,p}^2\), so the summed normalized covariances change by at most \(O(\Delta LU/P)=o(1)\). The sum of absolute bucket means after division by \(d_E\) is
\[
   O\big(\sqrt{m_E}(P^{-1}+P^2/\ell)\big)=o(1),
\]
using the exact active-menu additive mean \(-1/(p-1)\) at \(h_e\ne0\), before taking the tiny final hash discrepancy. Hence centering the bucket sums is harmless and their total normalized variance is bounded uniformly. All polynomial moments of degree at most \(r\) can be evaluated with independent variables having the actual menu-output laws, since any monomial uses at most this number of distinct primes.

Use real coordinates for that independent surrogate. In the moment expansion, singleton-prime blocks vanish after centering. A block of size \(s\ge2\) is bounded by \(O(B^{s-2})\) times the bucket's total variance in these coordinates. Because the total variance over primes is bounded, every partition with a block of size at least three contributes \(O_r(B)\). For pair partitions, allowing some of the pairs to use the same prime changes the Wick sum by \(O_r(B^2)\), since each individual bucket variance is \(O(B^2)\). The surviving pair sum is the Wick polynomial in the actual covariance matrix, which differs by \(o(1)\) from (1). This argument holds also when the matrix is singular. In a single channel, writing \(\tau_E=J_{\alpha\alpha}\),
\[
 {\bf E}|Z_E|^2=1+o(1),\qquad
 {\bf E}|Z_E|^4=2+|\tau_E|^2+o(1),\qquad
 {\bf E}|Z_E|^{2k}\le C_k
\tag{2}
\]
for every fixed \(k\) with sufficient hash order. The actual old \(Q\)-winner has not been refit, and no uniformity of the secondary phases is assumed.

For two channels with the same underlying readings, the ordinary covariance is the diagonal-weighted inner product of their true coefficient twists, as in (1). Taking two sources instead (with fixed source choices and same hash) gives cross-covariance supported on *equal* native output labels, and pseudo-covariance supported on *inverse* labels, at the same actual \(p\). Contributions across different primes are absent from the Gaussian covariance. This does not prove power-small cross-source overlap; arbitrary distinct targets can share a reading, so the reverse 90-fibre cap for one fixed target cannot replace this overlap estimate.

## 3. A genuine different-prime signed surplus with no significance beyond sparse self

For one fixed channel define the exact real statistic
\[
 X_E=\frac{|S_E|^2-\sum_p|S_{E,p}|^2}{d_E^2}
     =\frac{2\Re\sum_{p<q}S_{E,p}\overline{S_{E,q}}}{d_E^2}.
\tag{3}
\]
It contains **only real pairs of distinct original edges at distinct actual assigned primes**. In particular we subtract the entire within-prime term, not just its physical diagonal or a fictitious completed law. Independently of (1), normalized \(\sum_p|S_{E,p}|^2\) has mean \(1+o(1)\) and variance \(O(B^2)\): the individual squared terms are bounded by \(B^2\), their total expectation is bounded, and two distinct prime choices are independent even under the actual hash. Hence \(X_E=|Z_E|^2-1+o_{L^2}(1)\), \({\bf E}X_E=o(1)\), \({\bf E}X_E^2=1+|\tau_E|^2+o(1)\) and \({\bf E}|X_E|^4\ll1\) by (2) with degree eight (the normalized squared-bucket sum has bounded fourth moment by the same bounded independent-variable expansion). Thus
\[
                  {\bf E}(X_E)_+\gg1,\qquad {\bf E}(X_E)_-\gg1.
\]
Indeed interpolate between \(L^1,L^2,L^4\) for \(X_E\) and use its negligible mean. In particular for absolute constants \(c,\pi>0\), each original source has probability \(\ge\pi\) to have \(X_E>c\) and \(\sum_p |S_{E,p}|^2/d_E^2>1-c/2\). The first assertion follows by Cauchy after discarding the contribution \(X_E\le c\); the second fails with probability \(o(1)\). The symmetric negative statement follows likewise, at possibly adjusted constants. All coefficient twists are frozen before making this test. 

After weighting the qualifying sources by \(w_E d_E\), one fully active common seed makes \(\gg D_{\mathrm{diag}}\) of that weighted source mass pass the positive cut, with probability bounded below, without any independence assumption between sources. (The random qualified mass lies in \([0,D_{\mathrm{diag}}]\) and its expectation is \(\gg D_{\mathrm{diag}}\).) On these sources the **literal individual native** row size is at least \(\sqrt{1+c/2}\,d_E\), and its true cross-prime term is positive of order the physical self after every same-prime product has been deleted. Equally, the negative version holds at another eligible seed. It is not asserted that both signs need occur on any one chosen seed. We have neither supplied a power over \(D_{\mathrm{diag}}\) nor an unconditional lower for the unsigned sum before source rectification. For example the expected **unrectified** same-source cross-prime expression (3) is \(o(1)\), since different colors may interact only by their tiny means.

A same-seed upper can be made uniform over each true source and a preassigned polynomial menu of additional bounded unit twists without a new graph cut. For a fixed slack \(\varepsilon>0\), choose the fixed moment order larger than the menu's and source-count exponents divided by \(2\varepsilon\). Equation (2) and a union bound give, outside probability \(o(1)\), \(|S_E|\le n^\varepsilon d_E\) for every source and every predeclared twist. The previous positive-probability lower survives that exclusion. Menu data may depend arbitrarily on all original records, but not on the chosen seed. This demonstrates that even a selected **nonzero lower entirely off the same-prime diagonal** is a sparse-sampling phenomenon under the unrestricted fixed twists. It does not exclude highly exceptional indices or price the actual underlying positive cubes.

## 4. A literal old-\(Q\) finite fixture and the upstream distinction

In the [exact regression](https://github.com/Su-long-ai/math/blob/b829a36917a1b4ed57e768dacd2f8dfd86440aa5/experiments/check_low_native_cross_prime_wick_calibration.js), the actual pure-cube source is \((149,152;2,59)\) at \(C=1512\), and \(Q=11\) is common to all three actual nonzero upper-score lags. At \(p=41\), the two genuine targets \((72,9;87,66)\), \((60,11;61,24)\) read respectively \((h,i)=(32,19),(9,13)\), inverse in the mixed group. Their actual distinct secondary factors \(q=71,29\) are both live on the singly transposed recut. The third target \((198,204;6,90)\) uses \(p=311,q=17\). The entire 16-root palette is signed-injective at both assigned native primes. This is not a wide hypothetical-excess stock; it tests the group labels and removal order. Exact integer tests check the genuine lags and recut charts. Local complete character enumeration with the actual old \(11\) phase and fresh recut phases verifies nonzero absolute pseudo-covariance \(2\) in the first bucket, self \(2+1\), and exact unconditioned cross-prime variance \(4\). With both ordinary local character axes active, the unrectified distinct-prime expression takes both signs with magnitude \(>3\).

The analogy to [Maldague, arXiv:2612.07774, §§3.1–3.2](https://arxiv.org/html/2612.07774v1#S3) is limited: its useful second diagonal cut follows from a **real integrated horizontal Fourier slice** and a high-amplitude threshold, not from picking a test for a preassigned \(p\mid t\). [Lai–Wu, arXiv:2611.32210, Props. 2.5–2.8](https://arxiv.org/html/2611.32210v1#S2) likewise extracts short additive chord sets from the **two-coordinate** eighth moment, not the scalar one or the labelled native joint law. The [upstream counterexample to pointwise sparse Weyl](https://github.com/CGandGameEngineLearner/goldbach-proofs/issues/7953) and [weaker registered cubic increment](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/7993) do not provide any missing original-weight forcing here. What remains necessary is a correlated genuine nonprincipal mean that exceeds this calibrated sparse model, or a separate global positive price.
