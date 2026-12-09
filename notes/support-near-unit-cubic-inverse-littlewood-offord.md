# A forced score progression at literal near-unit scalar cubic amplitudes

**The unrestricted scalar cubic eighth moment remains OPEN.** This pays a real full-circle branch **without assuming** a frequency carrier or replacing a sparse sum by a complete interval Weyl estimate. For any fixed integral cubic \(P\) and \(M\le C_0 n^2\), some fixed \(c,\sigma>0\) give
\[
 \left|\left\{\alpha:\left|\sum_{x\in A}e(\alpha P(x))\right|
                      \ge n-n^\sigma\right\}\right|
       \ll_{P,C_0} n^{-3-c}
 \qquad(A\subset[1,M],\ |A|=n). \tag{1}
\]
Consequently this entire original scalar eighth-moment contribution is \(O(n^{5-c})\). For general polynomial height \(M\le n^{K}\) the same argument gives \(M^\epsilon n^{-3}(1+k)^3\) for deficit \(k\ge0\), capped at 1, without claiming a fixed power at deficit \(n^\sigma\). In particular it pays polylogarithmic deficits up to \(M^\epsilon\). No conclusion is asserted at heights \(n/\operatorname{polylog} n\) or over the general fixed-power-excess level.

## 1. An exact integer walk from the original band

Write \(F(\alpha)=\sum_{x\in A}e(\alpha P(x))\) and \(\Omega_k=\{|F|\ge n-k\}\). We may take \(0\le k<n/2\); other values are trivial for the claimed general-height bound. Choose a uniform \(y\in A\), and independently a uniform \(m\)-element subset \(B\subset A\), with \(m=\max(1,\lfloor n/(1+k)\rfloor)\). Put \(v_x=P(x)-P(y)\) on these \(m\) **actual** roots. For a fixed pair \((y,B)\), take independent lazy steps \(\xi_x=0,+1,-1\) with probabilities \(3/4,1/8,1/8\). Its return atom is exactly
\[
 R_{y,B}=\Pr\!\left(\sum_{x\in B}\xi_x v_x=0\right)
         =\int_{\mathbf T}\prod_{x\in B}\bigl(3/4+(1/4)\cos(2\pi\alpha v_x)\bigr)\,d\alpha.
\]
All factors are at least \(1/2\). The pointwise logarithmic bound
\(\log(1-u/4)\ge-u/2\) for \(0\le u\le2\) and Jensen over \(y,B\) show that the mean of this product at \(\alpha\) is at least
\[
 \exp\!\left[-\frac{m}{2n^2}
      \sum_{y,x\in A}\left(1-\cos(2\pi\alpha(P(x)-P(y)))\right)\right]
 =\exp\!\left[-\frac m2 \left(1-|F(\alpha)|^2/n^2\right)\right].
\]
On \(\Omega_k\), this is at least \(e^{-mk/n}\ge e^{-1}\). Nonnegativity on the rest of the full circle gives
\[
                    \max_{y,B}R_{y,B}\ge e^{-1}|\Omega_k|. \tag{2}
\]
Independence of different members of \(B\) is not used: uniform inclusion probabilities \(m/n\) suffice. No choice of \(y,B\) depending on an individual frequency is made.

## 2. Inverse Littlewood–Offord theorem, applied to the true integers

Use [Nguyen–Vu, *Optimal inverse Littlewood–Offord theorems*, Theorems 2.1 and 2.4 and Example 2.2](https://math.osu.edu/~nguyen.1261/cikk/optimalILO-final.pdf#page=6). In the required torsion-free integer case and with **fixed** lazy probability \(1/4\), the following is exactly their conclusion: if the maximum atom of the signed sum of \(m\) integer coefficients \(v_x\) is \(\rho\ge m^{-D}\), a proper symmetric integer GAP \(Q\) of rank \(r=O_D(1)\) and size \(O_D(\rho^{-1}m^{-r/2})\) contains at least \(0.9m\) of the coefficients, counting multiplicities. The fixed laziness satisfies their exponential characteristic-function condition; we never use a version uniform in a vanishing laziness. The maximum atom here is at least the particular zero atom in (2).

We record the three different rank payments. Rank zero cannot contain a positive proportion of distinct coefficients when \(m\) grows, since an integer cubic takes each value at most three times. For rank one, the [uniform AP cube-value bound](fine-grid-cubic-spectral-carriers.md#2-proper-carrier-implies-a-populous-lifted-dual-box) yields
\[
                         m\ll_{P,\epsilon}M^\epsilon |Q|^{1/3}.       \tag{3}
\]
The step is bounded by \(O_P(M^3)\) once two distinct physical values are present; translates and arbitrary signs of the step are allowed. For every fixed rank \(r\), the actual set of retained cubic values has a two-sum set of size \(\gg M^{-\epsilon}m^2\), by Cauchy–Schwarz and the binary divisor fourth moment. The latter uses nonzero \(P(x)-P(y)=d\): \(x-y\) divides \(d\), and for each possible difference the remaining equation is genuinely quadratic in a root. Its zero value multiplicity for \(m\) roots is at most \(3m\). Since \(|Q+Q|\le 2^r |Q|\) (properness of \(Q\), not of \(Q+Q\)), we have
\[
                          |Q|\gg_{P,r,\epsilon} M^{-\epsilon}m^2.    \tag{4}
\]
Combining (3)–(4) with the inverse theorem shows \(\rho\ll M^\epsilon m^{-3}\) at fixed polynomial height. In applying the inverse, simply assume \(\rho\ge m^{-4}\), else this already holds. Rank one and \(r\ge3\) in fact give \(\rho\ll M^\epsilon m^{-7/2}\); rank two is the only limit. This argument works also when \(m\) is much smaller than \(n\), and bounded \(m\) is trivial. In particular (2) yields the general-height measure claim.

For the power gain in (1), pad the ambient interval if necessary so \(M_0=\max(M,n^2)\asymp_{C_0}n^2\). The existing [rank-two integer cubic score progression theorem](rank-two-integer-cubic-score-progression.md) gives fixed \(\delta_0,c_0>0\): any translated rank-at-most-two integer progression of volume at most \(n^{2+\delta_0}\) contains fewer than \(n^{1-c_0}\) genuine different \(P(x)\)'s with \(1\le x\le M_0\). It treats **arbitrary** periods, and is applicable to \(Q+P(y)\) rather than a new model of the original roots. Choose \(c,\sigma>0\) so small that
\[
 \sigma<c_0/2,\qquad c+\sigma<\delta_0/2,\qquad
                         3+c<\tfrac72(1-\sigma).
\]
Now \(k=n^\sigma\) gives \(m\gg n^{1-\sigma}\). If \(|\Omega_k|\ge n^{-3-c}\), (2) gives \(\rho\gg n^{-3-c}\), so the inverse theorem applies with \(D=5\) for large \(n\). In rank one (3) and in rank at least three (4) contradict the strict last inequality, absorbing divisor losses into its margin. In rank two \(|Q|\ll n^{2+c+\sigma}\), but \(Q+P(y)\) contains \(\gg n^{1-\sigma}\) actual distinct scores; this contradicts the rank-two theorem with the stated margins. Hence (1); enlarging its constant covers small \(n\).

## 3. Scope and regression

This is a forced **integer score** carrier, distinct from the [conditional balanced grid carrier](support-all-amplitude-balanced-real-carrier.md). It uses actual unit-amplitude stock and no other phase, denominator or adaptive per-frequency deletion. Its limitation is quantitative: for \(V=\alpha n\) well below \(n\), the same characteristic lower is only \(\exp(-m(1-\alpha^2)/2)\); choosing \(m\) small enough to make this polynomial then loses the required number of true cubic points. The method does not turn a moderate-amplitude level into one of the paid cases. In particular it does not contradict the [true moderate-to-near-unit boosting obstruction](mid-amplitude-true-phase-boosting-barrier.md).

The [shared regression](../experiments/high_balanced_carrier_near_unit_checks.py) checks the exact integer return coefficient and rational-quadrature equality on physical cubes with a fixed low-degree term, grid collisions with arbitrary offsets in the balanced-carrier identities, and the symbolic exponent comparisons. These computations do not verify the external inverse theorem, the rank-two theorem, or the unrestricted scalar estimate.

## 4. Stability in the ambient height and with arbitrary coefficients

Statement (1) also holds uniformly for \(M\le n^{2+\tau}\) for some sufficiently small fixed \(\tau>0\). In the rank-two step take \(N_0=\max(n,\lceil\sqrt M\rceil)\) as the parameter of the existing absolute progression theorem, and pad the ambient interval to \(N_0^2\). The volume of \(Q\) is at most \(N_0^{2+\delta_0}\) for the same strict margin; the number of distinct actual values \(\gg n^{1-\sigma}\) exceeds \(N_0^{1-c_0}\) as soon as \(\sigma+\tau/2<c_0\), with slack. The remaining rank estimates have only divisor losses at this polynomial height.

The general-height bound and the power-saving near-unit bound are robust to arbitrary fixed coefficients \(w_x\), \(|w_x|\le1\), after a constant change of deficit. Let \(F_w(\theta)=\sum w_x e(\theta P(x))\). If \(\Omega_k(w)=\{|F_w|\ge n-k\}\) is nonempty, fix any one \(\beta\in\Omega_k(w)\). The total magnitude deficit \(\sum(1-|w_x|)\) is at most \(k\); put \(v_x=w_x/|w_x|\) when nonzero, arbitrary of modulus one otherwise. Then \(|F_v(\theta)|\ge n-2k\) throughout \(\Omega_k(w)\). For each such \(\theta\) choose the unit direction \(c_\theta\) of \(F_v(\theta)\) (choose any if the sum is zero). The exact squared distance of the \(n\) unit phases \(v_x e(\theta P(x))\) to \(c_\theta\) is at most \(4k\). Compare with the same distances at the fixed \(\beta\) and divide each individual phase. The squared distance of \(e((\theta-\beta)P(x))\) to \(c_\theta\overline{c_\beta}\), summed over the roots, is at most \(16k\). Hence \(\Omega_k(w)-\beta\subseteq\Omega_{8k}\) for the original unweighted polynomial. This proves the asserted robustness (shrink the fixed exponent \(\sigma\) to absorb the factor eight if desired). It is a comparison between two actual full-circle functions, not a pair-adaptive coefficient rotation.
