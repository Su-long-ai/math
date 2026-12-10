# Unconditional signed heavy four-root shifts with improved thresholds on a true high band

Let \(f\) be a fixed integral cubic, \(A\subset[-M,M]\) the actual alphabet of \(n\) raw roots, \(M=n^{O(1)}\), \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), and \(T=T_8(A)=n^{\beta+o(1)}\), \(\beta=5+\delta\), \(0<\delta\le1\). All powers below are for fixed exponent gaps. \(L=n^{o(1)}\) denotes subpower losses.

Let \(\Omega\) be one actual eighth-mass dominant amplitude band, with measure \(\mu\), \(|F|\asymp V=n^{a+o(1)}\) on \(\Omega\), \(|F|\ge V\), and \(T/L\le\mu V^8\le T\). Put \(b=1-a\), \(c(d)=\mu^{-1}\int_\Omega e(d\theta)\,d\theta\), \(A_j=\sum_{d\in\mathbb Z}|c(d)|^{2j}\), and \(K_4=\mu V^4\). Dominance and \(T_4(A)\ll Ln^2\) imply \(0\le b\le(1-\delta)/4\) asymptotically. No smallness or largeness of any original two-angle mixed mode is assumed.

For \(d\in\mathbb Z\) write \(r_4(d)\) for the number of **actual ordered** four-root shifts \(f(x_1)+f(x_2)-f(y_1)-f(y_2)=d\). If \(b>0\) is fixed, choose the positive integer \(\ell\) nearest to \((1-2b)/(4b)\) (either at a tie), and set
\[
 s=4b\ell,\quad \epsilon=\delta/(4\ell),\quad
 \zeta=4b-\epsilon .
\]
For some integer \(2\le j\le\ell+1\) the true signed sum over the same band obeys
\[
 \sum_{\substack{d\ne0,\ r_4(d)>K_4n^{-\zeta}\\ |c(d)|>n^{-\zeta}}}
    r_4^{\rm priv}(d)\,|c(d)|^{2j-2}\Re c(d)
    \ \gg\ K_4 A_j .
 \tag{1}
\]
Here \(r_4^{\rm priv}\) can enforce internal raw privacy and avoid up to \(n^{\delta+\epsilon-\tau}\) additional genuine prescribed roots per shift, for any fixed \(\tau>0\) (omit an empty or subunit avoidance budget). In particular the four-root multiplicity and spectral absolute-value thresholds improve simultaneously from the direct first-step losses:
\[
             r_4(d)\ge n^{1+\delta+\epsilon-o(1)},\qquad
             |c(d)|\ge n^{-4b+\epsilon}.
\]
There are at least \(n^{\beta-4-s-o(1)}\ge n^{\delta-o(1)}\) distinct nonzero genuine shifts with positive contribution in (1). One can discard the negative terms. This does not promote \(\Re c(d)\) to the same quantitative threshold for an arbitrary nonsymmetric sub-band: a large modulus alone says nothing about its sign or real part. For the **complete original amplitude dyad**, \(\Omega=-\Omega\) since \(|F|\) is even, so \(c(d)\) is real. Then the positively contributing shifts themselves have \(c(d)\ge n^{-\zeta}\). Alternatively one may take the union with the reflected sub-band if changing the domain in that specified way is allowed. No claim uses reflection of an externally fixed sampling law silently.

## True chord lower, including the nonzero terms

Let \(r(d)\) count the true two-root score differences. For \(d\ne0\), \(x-y\mid d\); fixing the nonzero raw gap makes the remaining quotient equation a nonconstant quadratic in the other raw root. Thus \(r(d)\ll L\), whereas \(r(0)\le3n\), \(\sum_d r(d)=n^2\), \(r_4=r*r\), \(r_4(0)\ll Ln^2\), \(\sup r_4\le r_4(0)\), and \(\sum r_4(d)^2=T\). Since \(V^2\gg n\) by the forced amplitude lower endpoint, exact real Fourier expansion on the original band gives
\[
 V^2\ll \sum_{d\ne0}r(d)\Re c(d)\le\sum_{d\ne0}r(d)|c(d)|.
\]
For any fixed \(j\ge1\), Hölder with actual mass \(r(d)\) implies
\[
 \sum_{d\ne0}|c(d)|^{2j}
 \gg L^{-1} \frac{V^{4j}}{n^{4j-2}}
 =n^{2-4jb-o(1)} .
 \tag{2}
\]
Indeed the weighted \(2j\)-th sum is at least a constant times \(V^{4j}/(n^2)^{2j-1}\) and every nonzero \(r(d)\) is subpower. The zero term \(c(0)=1\) is not the source of (2). Also \(A_1=\mu^{-1}\) exactly.

## Positive kernel and two simultaneous deletions

For \(j\ge2\), the real convolution \(P_j=1_\Omega^{*j}*1_{-\Omega}^{*(j-1)}\) is nonnegative. Its Fourier coefficients are absolutely summable by \(c\in\ell^2\), and \(\int_\Omega P_j=\mu^{2j}A_j\). Testing the actual \(|F|^4\) on \(\Omega\) gives
\[
 K_4 A_j \le r_4(0)+\sum_{d\ne0}r_4(d)|c(d)|^{2j-2}\Re c(d).
\]
Set \(D=K_4\rho\), \(\rho=n^{-\zeta}\). On the light-\(r_4\) range, and for the allowed privacy deletions, the absolute error is \(\ll LD\sqrt{A_jA_{j-1}}\). To see the privacy part, at a nonzero four-root level, fixing any one raw root costs \(\ll Ln\) completions. Choose a second root; the last two have bounded noncentral binary score multiplicity. A centered exceptional residual occurs for only boundedly many choices of that second score and costs \(O(n)\) there. Internal repeats or centered antipodal pairs are bounded by the same \(Ln\) argument; the constant-cancellation case has a noncentered remaining pair because \(d\ne0\). Thus the number of deleted tuples per level is \(\ll Ln^{1+\delta+\epsilon-\tau}\), below \(D\) by a power. At this step one may use the explicit [privacy calculation for the four-root stock](https://github.com/Su-long-ai/math/blob/7292a8073932525d1fbc8f6223f1b09efa10c5f7/notes/support-cubic-two-high-angle-convolution-modes.md#5-all-amplitude-escape-requires-heavy-actual-four-root-shifts).

On the light-\(|c|\) range, use an **absolute** error, not a sign assumption:
\[
 \sum_{|c(d)|\le\rho}r_4(d)|c(d)|^{2j-1}
 \le \sqrt{T}\,\rho^{j-1}\sqrt{A_j}.
\]
Here \(|c|^{4j-2}\le\rho^{2j-2}|c|^{2j}\) in this range. Forgetting overlaps between the two deleted sets only enlarges the two absolute error bounds. If the remaining actual signed sum is at most \(K_4 A_j/2\), Young's inequality gives
\[
 A_j\ll L\left(n^2/K_4+\rho^2 A_{j-1}
                    +\mu^{-1}\rho^{2(j-1)}\right).
 \tag{3}
\]
This uses \(T/K_4^2\le L/\mu\) from dominance. If (3) holds for all \(j=2,\ldots,m\), the fixed-length geometric iteration from \(A_1=\mu^{-1}\) gives
\[
 A_m\ll L\left(n^2/K_4+\mu^{-1}\rho^{2(m-1)}\right).
 \tag{4}
\]
More explicitly, the initial term and each propagated light-\(|c|\) error have \(\mu^{-1}\rho^{2(m-1)}\), up to fixed products of subpower factors; the floor is bounded by a fixed geometric sum.

## Fixed-step exponent and rounding

For an interior fixed \(b>0\), the nearest-integer choice has \(\ell\ge1\) since \(b\le(1-\delta)/4<1/4\) and \((1-2b)/(4b)>1/2\). Hence \(1-4b\le s=4b\ell\le1\), in particular \(s\ge\delta\), so \(\zeta=4b-\epsilon>0\). Set \(m=\ell+1\). The lower exponent for \(A_m\) in (2) is \(2-s-4b\). The floor exponent is \(2-\beta+4a=1-\delta-4b\), so the lower exponent exceeds it by \(1+\delta-s\ge\delta\). The last exponent in (4) is \(8a-\beta-2\zeta\ell\). The lower exponent exceeds it by
\[
     s-(1-\delta-4b)-2\epsilon\ell\ge\delta/2 .
\]
Therefore (4) is impossible and some \(j\le m\) gives (1). With fixed strip \(b\ge b_0>0\), the number of steps is uniformly bounded, the power improvement has a positive uniform lower bound, and the two comparison margins tolerate subpower losses and the \(o(1)\) endpoint in the amplitude assumption. Since \(A_j\ge A_m\) and \(r_4(d)\le Ln^2\), (1) requires at least \(K_4 A_m/(Ln^2)\) actual positive-shift names, giving the stated exponent.

At the endpoint \(b\to0\) one must **not** let this \(m\asymp1/b\) grow through hidden \(L^m\) losses. Instead for any fixed desired loss \(\zeta_0>0\), the genuine top strip \(b\le\zeta_0/8\) is covered directly by \(j=1\). Exact integration of \(|F|^4\) on \(\Omega\) gives \(V^4\le r_4(0)+\sum_{d\ne0}r_4(d)\Re c(d)\). On \(r_4\le D_0=K_4n^{-\zeta_0}\), \(\sum r_4^2\le D_0 n^4\), so the light error is at most \(V^4 n^{2b-\zeta_0/2+o(1)}\) by Cauchy and \(A_1=\mu^{-1}\). On \(|c|\le n^{-\zeta_0}\), the error is at most \(n^4 n^{-\zeta_0}=V^4 n^{4b-\zeta_0+o(1)}\). For privacy deletions the same first Cauchy estimate applies to their deleted counts, since each is bounded by \(D_0\) and the total is at most \(n^4\). Both errors are power-small, and \(r_4(0)\) is negligible. The same privacy cost per \(d\) is covered if the prescribed-root budget is below \(K_4n^{-\zeta_0}/(Ln)\) by a fixed power. In particular any fixed sufficiently small loss works for \(b=o(1)\), and there is no claim of a uniform improvement over \(4b\) by a fixed exponent when \(b\to0\).

This is an unconditional **improvement of the two simultaneous thresholds at any fixed non-top amplitude**, not a removal of their amplitude dependence. It does not exclude those actual signed heavy shifts, give a global scalar upper bound, or use a pointwise statement on \(\Omega\) as if it were a statement for two independent high angles' difference.
