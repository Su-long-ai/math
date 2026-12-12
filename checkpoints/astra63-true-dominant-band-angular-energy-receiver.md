# A true dominant-band angular energy receiver at every amplitude

**Proved conditional receiver on the original circle.** It suffices for an actual dominant dyad to have sufficiently large *continuous additive energy of its own angular set*. Neither an efficient spectral progression nor one common mesh where all selected sites are high is assumed. The result does not say that an arbitrary power excess forces this continuous energy.

Let \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(T=\int|F|^8\), \(M\ge2\), \(n=|A|\), and let \(E\subset\{V\le |F|\le 2V\}\) be an actual set of measure \(\mu>0\), with \(\mu V^8\ge T/M^{o(1)}\). Assume
\[
  \mathcal A(E):=\sum_{t\in\mathbb Z}|\widehat{1_E}(t)|^4
      \ge \kappa\mu^3,\qquad
  \log(2/\kappa)\log\log(4/\kappa)=o(\sqrt{\log M}).                     \tag{1}
\]
Then \(T\ll_{f,\epsilon}M^\epsilon n^5\). It also suffices to have a set \(S\) of mesh **cells meeting the original \(E\)**, \(|S|\ge \mu N/M^{o(1)}\), with doubling at most \(K\) and \(\log(3K)\log\log(3K)=o(\sqrt{\log M})\), where \(N\asymp_f M^3\) and cells have length \(1/N\). We give the real energy-to-cells passage first.

## 1. True angular energy supplies the cell set, without replacing true high values by cell centres

Use the length-\(1/N\) half-open mesh on the circle. For each cell \(u\) put \(\alpha_u=N|E\cap I_u|\in[0,1]\), and let \(w(u)=\alpha_u^{3/4}\). Any actual equal-sum real angular quartet has cell index balance \(u_1+u_2-u_3-u_4=j\bmod N\) for one of \(j=-1,0,1\). For each such cell quadruple the actual contribution to the continuous energy is at most the product of the masses of **any three** of its cells. In fact the omitted fourth real angle is fixed by the equal-sum condition, and changing which variable is omitted is a measure-preserving torus change of coordinates. The minimum of the four such bounds is at most their geometric mean \(N^{-3}\prod_i\alpha_{u_i}^{3/4}\). It follows that
\[
 \mathcal A(E)\le N^{-3}\sum_{j=-1}^1
  \sum_{u_1+u_2-u_3-u_4=j} \prod_{i=1}^4 w(u_i)
 \le 3N^{-3}\mathcal A_N(w),
\]
where \(\mathcal A_N(w)\) is the weighted equal-sum energy on \(\mathbb Z/N\mathbb Z\). The second bound uses Cauchy on the translated convolution coefficient, or orthogonality on the finite grid. Thus by (1), \(\mathcal A_N(w)\ge (\kappa/3)(N\mu)^3\).

In the nontrivial case \(T>n^5\) and \(V\le n\), we have \(\mu\ge M^{-O(1)}\) by the original eighth-weight assumption. Remove the ultrathin cells with \(\alpha_u\le c\,\kappa^{1/3}\mu\), where \(c>0\) is a small absolute constant. By discrete Hausdorff–Young with counting norm on this group and normalized dual averages, the fourth root of their contribution is at most their \(\ell^{4/3}\)-norm, namely \((\sum_{\rm thin}\alpha_u)^{3/4}\le(c\,\kappa^{1/3}\mu N)^{3/4}\). This is small enough that the other cells still have fourth-root energy \(\gg\kappa^{1/4}(\mu N)^{3/4}\), by Minkowski on their Fourier transforms. There are \(L=O(\log M+\log(1/\kappa))\) nonempty dyadic bins left. On one bin \(S_1=\{u:\beta/2<\alpha_u\le\beta\}\), the same Minkowski argument and the positive energy expansion give
\[
        \beta^3\mathcal A_N(1_{S_1})\gg \frac{\kappa}{L^4}(\mu N)^3 .
\]
Since \(\beta |S_1|\le2\mu N\) and \(\beta\le1\), this gives both
\(\mathcal A_N(1_{S_1})\gg(\kappa/L^4)|S_1|^3\) and
\(|S_1|\gg(\kappa/L^4)^{1/3}\mu N\). Ordinary polynomial Balog–Szemerédi–Gowers now gives \(S\subset S_1\) with \(|S|\ge\mu N/M^{o(1)}\) and doubling bounded by a fixed power of \(L/\kappa\). Regarding these grid labels as integers \(0,\dots,N-1\) at most doubles the doubling constant, since each cyclic sum in \([0,2N-2]\) has at most two integer representatives. Thus the claimed small-doubling cell set is supplied **from the actual continuous band**, and every retained cell contains a true high point. Its centre need not be high.

## 2. One convex cover piece, no hidden properness condition

Apply [Raghavan v2, Theorem 1.4](https://arxiv.org/abs/2512.11217) in the ordinary integers to \(S\). The torus is used again only when converting actual integer index labels to angles. Some translate \(v+P\) of the convex progression contains \(m_0\ge |S|/M^{o(1)}\) actual high cell labels; its cardinality is at most \(M^{o(1)}m_0\). Its rank \(r=O(\log(3K)\log\log(3K))\) is \(o(\sqrt{\log M})\). Write \(P=\phi(C\cap\mathbb Z^r)\) for a symmetric convex body \(C\) in the index space and a homomorphism to the integers. This representation may have large fibres.

Apply the [discrete John covering theorem of van Hintum–Keevash](https://arxiv.org/abs/2309.12386), Theorem 1.1 and its explicit rectangular index-space construction, to \(C\cap\mathbb Z^r\). It yields an index GAP \(Q\) with unique integer coordinates (basis intersected with a rectangular box), containing that index set, of size
\[
                     J_0\le e^{O(r\log(2r))}|C\cap\mathbb Z^r|.
\]
The rank may drop if the convex lattice points lie in a lower-dimensional span. No containment of \(Q\) by a small geometric dilation of \(C\) is required below, and no injectivity of \(\phi\) is asserted.

Let \(K_0\) be the largest size of a fibre of \(\phi\) on \(C\cap\mathbb Z^r\); then \(|C\cap\mathbb Z^r|\le |P|K_0\). Each selected label has one representative \(x\in C\). Adding all \(K_0\) differences \(y-y_*\) from a maximum fibre gives that many distinct representatives with **the same original mesh site** in \(3Q\), where multiples of \(Q\) mean dilation of its symmetric index box. The number of index tuples \(J\) in \(3Q\) is at most \(3^r J_0\) (or \(4^r J_0\) with rounding), hence \(J\le M^{o(1)}m_0 K_0\).

Let \(D\) be the largest number of index tuples of \(3Q\) mapped to an arc of length \(M^{-3}\) under the frequency map \(x\mapsto(v+\phi(x))/N\bmod1\). From the actual selected cell labels keep \(\gg_f m_0\) with centre separation \(>2M^{-3}\): the frequency mesh has spacing \(\asymp_f M^{-3}\), so this loses only a bounded number per point. Add to a representative of every such separated site each of the \(D\) cluster elements of \(3Q\). These index tuples all differ: equality between sums at different separated sites would identify their site difference with the difference of two cluster angles, of magnitude \(\le M^{-3}\) on the circle. All tuples are in \(4Q\), which has size at most \(2^rJ\). Therefore
\[
                              D/J\ll_f 2^r/m_0.                     \tag{2}
\]
This is the needed effective multiplicity bound even when the convex progression in frequency has a large kernel.

## 3. Return to the same actual \(F\)

The [fixed-rank progression mean-square inequality, (11)](https://github.com/Su-long-ai/math/blob/fbc55d1844ebd407a1808a5ff4a0fb121d6ac577/checkpoints/original-sharp-cubic-occupancy-every-fixed-rank.md#5-all-real-steps-and-all-amplitudes-when-an-efficient-spectral-progression-is-actually-supplied) carries over for growing rank \(r=o(\sqrt{\log M})\) using the [stronger genuine occupancy theorem](astra63-square-root-log-rank-cubic-occupancy.md). In its proof the Fejér lower constants for each coordinate, the \(2^r\) splitting constants, and the summed inverse-square weights each give only \(C^r=M^{o(1)}\); the one occupation step now has dimension \(r+1\), within range. For these actual sites and every common \(t\) it gives
\[
  \sum_{z\in3Q}|F((v+\phi(z))/N+t)|^2
     \le M^{o(1)} Jn(M^3D/J)^{1/3},                                  \tag{3}
\]
with the usual arbitrarily small factor understood and all actual index multiplicities counted.

To use high cells rather than high centres, take \(B\asymp_f M^3\) larger than the absolute degree of the trigonometric polynomial \(F\). The de la Vallée Poussin kernel given by \(2K_{2B}-K_B\) (Fejér kernels normalized to have mean one) reproduces \(F\) exactly and has magnitude \(\ll B/(1+B^2\|t\|^2)\). Its \(L^1\) norm is bounded. Cauchy applied to the reproducing convolution, with the kernel translated by \(|\delta|\le 1/N\), proves
\[
 \sup_{|\delta|\le1/N}|F(\theta+\delta)|^2
       \ll_f \int_{\mathbb T}\frac{B}{1+B^2\|t\|^2}|F(\theta+t)|^2\,dt .
\]
The integrable majorant is independent of the individual cell or its actual high point. Summing this bound and integrating (3), then applying (2), bounds the total cell suprema over \(3Q\) by
\(M^{o(1)} J n (M^3/m_0)^{1/3}\).
On the other hand the \(m_0\) distinct retained true high cells have \(K_0\) representatives each in \(3Q\), so the sum is at least \(m_0 K_0 V^2\). Cancelling this actual multiplicity via \(J\le M^{o(1)}m_0K_0\) gives
\[
             V^2\le M^{o(1)}n(M^3/m_0)^{1/3}
                  \le M^{o(1)}n\mu^{-1/3}.
\]
As in the fixed-rank note this implies \(T\le M^{o(1)}\mu V^8\le M^{o(1)}n^3 V^2\le M^{o(1)}n^5\).

No assumption is made that high frequencies form a progression, belong to the common mesh as exact high points, or occur with independent strides. This leaves the genuinely dispersed middle-band case requiring a new **quantitative** lower bound for actual continuous angular energy or a different true stock argument. It does not elevate a merely positive isolated physical autocorrelation to that energy condition.


### Direct lower bounds and the amplitude gap

Two generic lower bounds on the required **true** angular energy are useful for normalization. Write \(U_j(t)\) for the Fourier coefficients of \(F^j\); they are counts of actual \(j\)-term positive sums. Set \(g_j=1_E \operatorname{conj}(\operatorname{phase}(F^j))\), with an arbitrary unit value at zeros. Then \(\int g_j F^j\ge \mu V^j\), while
\(\sum|\widehat g_j|^4=\|g_j*g_j\|_2^2\le\|1_E*1_E\|_2^2=\mathcal A(E)\) by pointwise modulus comparison of the *physical* convolutions. Hölder and interpolation \(\|U_j\|_{4/3}^4\le\|U_j\|_1^2\|U_j\|_2^2=n^{2j}T_{2j}\) thus give
\[
       \frac{\mathcal A(E)}{\mu^3}\ \ge\
              \frac{\mu V^{4j}}{n^{2j}T_{2j}}\quad (j\ge1).
\]
For \(j=2\), [the cubic image fourth-moment bound](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md) makes this \(\gg_f\mu V^8/(n^6(\log M)^2)\). For \(j=4\), it gives \((\mu V^8/T)(V/n)^8\); this one also follows directly by testing \(|F|^4\) against the actual \(1_E\) without complex phases. Intermediate \(j=3\) gives \(\mu V^{12}/(n^6 T_6)\), and \(T_6\le(T_4T_8)^{1/2}\) by Cauchy. None of these lower bounds reaches subpower normalized energy on a general power-deficit amplitude. They are bounds on the same original true high set, not promises about a reselected disjoint band.

With the newer [near-logarithmic rank occupancy](https://github.com/Su-long-ai/math/blob/7f209c7a1972b33272899c92ece300aa9cc85056/checkpoints/original-physical-dual-sieve-near-log-rank.md) the quantitative hypothesis in (1) can be weakened to
\(\log(2/\kappa)\log\log(4/\kappa)\log\log(3M)=o(\log M)\). The same update applies to \(K\), and all counting constants in the original sieve proof remain fixed. The [Gaussian variant](../notes/support-astra63-gaussian-convex-spectral-receiver.md) avoids a factorial boxing cost if a sharper rank theorem is available. The [finite exact angular-cell / Gaussian check](https://github.com/Su-long-ai/math/actions/runs/48984196990/job/150663781556) passed on real high intervals from both \(x^3\) and \(x^3+2x\); it checks the receiver identities, not the missing amplitude condition.
