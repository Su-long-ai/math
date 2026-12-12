# A long-range inverse removes the rank-two RMS equality barrier on supplied true lag banks

**Conditional receiver, not the unrestricted scalar eighth-moment proof.** This extends the diffusive argument in [Robust modular progressions on genuine four-root occurrences](../checkpoints/original-robust-modular-progression-four-root-receiver.md). The long-range inverse trades the single final integer AP for a fixed-rank GAP of no larger cardinal scale. That trade is now possible because of the [sharp cubic occupancy bound at every fixed rank](https://github.com/Su-long-ai/math/blob/fbc55d1844ebd407a1808a5ff4a0fb121d6ac577/checkpoints/original-sharp-cubic-occupancy-every-fixed-rank.md).

## 1. A weighted inverse at the actual root height

Let \(\nu\) be a symmetric probability on the ordinary integers in \([-M^{C_0},M^{C_0}]\), with nonnegative characteristic function \(\phi(\theta)=\sum_t\nu(t)e(\theta t)\). Let \(\mathcal Q\) be \(K\) distinct polynomial-height moduli. At a fixed positive fraction of them, assume the existence of a unit \(a_q\) such that the **original** random variable \(a_qt\bmod q\), centered in \([-q/2,q/2]\), has mean square at most \(R^2\), with \(1\le R\le M^{C_1}\). Symmetrize the endpoint signs on a tie. No matching of different moduli's chosen multipliers is assumed.

Fix \(\sigma>0\) and an integer \(h\asymp M^\sigma\). Let \(D\) be an upper bound for the number of \(q\in\mathcal Q\) dividing any nonzero integer of modulus at most \(2hM^{C_0}\). If
\[
                   K\ge C D\sqrt h\,R,                                   \tag{1}
\]
then some symmetric translate of a proper GAP \(Q\) of rank bounded by \(C_{\sigma,C_0,C_1}\) and cardinality at most \(C_{\sigma,C_0,C_1} R\) carries at least half the **same weighted** \(\nu\). In particular a fixed power surplus \(K/(DR)\ge M^\eta\) suffices, by taking \(0<\sigma<2\eta\). Nothing in the hypothesis or proof needs \(h\gtrsim(R/W)^2\), where \(W=1/\sum_t\nu(t)^2\), or assumes uniformity of the original lags.

Let \(Z\) sum \(h\) independent true lags with law \(\nu\). For every supplied RMS-good modulus, the centered representatives of its \(h\) constituent phase residues are independently symmetric of variance \(\le R^2\); their sum represents \(a_q Z\bmod q\). Chebyshev and Cauchy give \(\mathbf P(q\mid Z-Z')\gg(\sqrt h R)^{-1}\) with an independent copy \(Z'\). If \(\rho_h=\mathbf P(Z=Z')=\int\phi^{2h}\), summing over the actual bank thus gives
\[
                 \frac K{\sqrt h R}\ll K\rho_h+D
         \quad\Longrightarrow\quad \rho_h\gg\frac1{\sqrt h R}
\]
at the stated fixed-margin capacity. For \(E_j=\{h(1-\phi)\le j\}\), decomposing the integral into successive unit layers and bounding \(\phi^{2h}\le e^{-2h(1-\phi)}\) gives some integer \(j\ge1\) with \(|E_j|\gg \rho_h e^j\). In particular \(j\ll_{\sigma,C_1}\log M\).

Average the nonnegative \(|1-e(t\theta)|^2\) first over \(\nu\), then over exactly this same genuine set \(E_j\). Its mean is at most \(2j/h\). Thus there is an ordinary integer set \(S\), \(\nu(S)\ge1/2\), on which the normalized \(L^2(E_j)\) norms \(\|1-e(t\cdot)\|\) are at most \(2\sqrt{j/h}\). It can contain zero and be symmetric, because this norm is invariant under signs and is zero for \(t=0\). Take \(k=\lfloor c\sqrt{h/j}\rfloor\) with small fixed \(c\), so \(k\ge M^{\sigma/3}\) eventually. Telescoping the unit phases at the identical angles on \(E_j\) gives \(|\widehat{1_{E_j}}(z)|\ge|E_j|/2\) for all \(z\in kS\). Thus Parseval implies
\[
              |kS|\ll 1/|E_j|
                   \ll \sqrt{h}R e^{-j}
                   \ll kR \sqrt j e^{-j}
                   \ll kR .                                                 \tag{2}
\]
In this last comparison the floor costs at most a constant because \(k\) is polynomially growing. The earlier Lev argument required increasing \(k\) until it was at least \(R/W\) up to logarithms, in order to force a **rank-one** normalized diameter. This is not necessary here.

Indeed (2) and \(R\le M^{C_1}\), \(k\ge M^{\sigma/3}\) imply \(|kS|\le k^\gamma |S|\) with an absolute-in-\(M\) \(\gamma=\gamma(\sigma,C_1)\). Apply the torsion-free [Nguyen–Vu long-range inverse, Theorem 3.2, arXiv:1004.3967](https://arxiv.org/pdf/1004.3967) on the actual distinct integer set \(S\), not its modular images or a multiset. It lies in a proper progression of rank \(r=O_\gamma(1)\) and cardinality \(O_\gamma(k^{-r}|kS|)\). If \(S\) is a singleton there is nothing to prove; otherwise \(r\ge1\), giving \(O_\gamma(R)\). If \(j\) is atypically high we in fact get the extra cardinal factor \(\sqrt{j}e^{-j}\); if \(r\ge2\) there is a further factor \(1/k\), without having to hypothesize its rank. This is a full genuine integer host.

## 2. True four-root interpretation and an honest conditioned loss

Take \(\nu(t)=r_A(t)/n^4\) on the genuine two-plus-two lag \(t=f(x_1)+f(x_2)-f(x_3)-f(x_4)\). Its characteristic function is exactly \(|F_A/n|^4\), so the theorem applies. Fixing three actual roots by averaging over the original occurrences gives a translated or reflected \(Q\) of cardinality \(O(R)\) hosting at least \(n/2\) actual fourth roots. The sharp fixed-rank estimate gives \(n\ll_{f,\epsilon,\sigma,C_0,C_1} M^\epsilon R^{1/3}\). Thus in polynomial height the same-law RMS input at \(R\le n^{3-\eta}\) and \(K/(DR)\ge n^\eta\) cannot hold for fixed \(\eta>0\).

Alternatively fix a real primary modulus \(p\) across the secondary bank and condition on \(p\mid t\); take \(\nu_p(u)=r_A(pu)/N_p\), \(N_p=\sum_u r_A(pu)\ge n^4/p\) by modulus orthogonality and the \(a=0\) term. Its circle characteristic is the nonnegative physical \(p\)-grid average of \(|F_A|^4\), divided by \(N_p\). The host is now for \(u=t/p\). Multiplying its scores by \(p\) does not change **cardinality**, and fixing three true roots guarantees just \(n/(2p)\) raw fourth roots, not \(n\). Thus
\[
                         n/p\ll M^\epsilon R^{1/3}.                       \tag{3}
\]
This use is on original occurrence weights \(r_A(pu)\), **not** matched-octet weights \(r_A(pu)^2\); neither a pure/proper signed winner nor a high translated covariance establishes the needed RMS moment.

In particular the previously recorded rank-two width \(R\asymp\sqrt{KW}\) on a numerically dense bank is well within (1) if \(K/W\) is power-large, even with small fixed power losses. For the conditioned version with hypothesized \(T=n^{5+\delta}\), \(W=n^{3-\delta}\), and genuine secondary once-prime bank of size \(K\asymp Q/\log Q\), the crossed geometric width \(R\le n^\xi\sqrt{QW/P}\), \(p\asymp P\), suffices whenever \(P=n^\rho\), \(PQ=n^{3-\delta+\tau}\), and \(2\rho+\tau/2+\xi<\delta\), \(\xi<\tau/2\), with fixed margins. Check: \(K/R\ge n^{\tau/2-\xi}/\log n\) and \(R\le n^{3-\delta-\rho+\tau/2+\xi}\), so (3) contradicts \(n/p\asymp n^{1-\rho}\). This uses a real common primary (possibly sublinear), the **same** RMS occurrence law, and a genuine dense independent cofactor bank. It does not supply these hypotheses from arbitrary excess. The earlier concrete crossed phase-control supplier assumes fixed solid band and an actual low-rank score host, which is already paid by the independent cubic occupancy theorem. The utility here is to remove the RMS equality bottleneck for any future supplier not assuming that host.

**Asymmetric masks and arbitrary moving centers.** One may instead begin with any nonnegative probability \(\widetilde\nu\) on genuine ordinary lags, not necessarily symmetric, and measure the same RMS at each \(q\) about an arbitrary \(\beta_q\in\mathbb R/q\mathbb Z\). Use the law \(\nu=\widetilde\nu*\check{\widetilde\nu}\) of the difference of two independent original lags. Its characteristic function is nonnegative. On the real circle, take representatives of the two centered phase residues in one centered cell. Their real difference has mean square at most \(2R^2\), and the centered representative of that difference modulo \(q\) has no larger absolute value. Hence the receiver applies to \(\nu\) with radius \(\sqrt2 R\) (and at most twice the fixed height bound). If \(\nu(S)\ge1/2\), convolution averaging gives a single ordinary translate of \(S\) carrying at least half the \(\widetilde\nu\)-mass. In particular a mask retaining an \(\alpha\) fraction of the unconditioned original occurrence count costs \(\alpha\) in the root lower bound: fixing three heads gives \(\alpha n/2\) real fourth roots. On the \(p\)-conditioned stock the guaranteed count is \(\alpha n/(2p)\). This extension does not accommodate an arbitrary different mask at each modulus; the actual probability law entering the random walk must be shared across the bank.

## 3. Further existing outputs that still do not meet this receiver

A single \(p^3\) or \(pq\) winner has neither a dense bank of test moduli nor near-unit RMS over all ordinary lags. Testing many numerators at the same modulus does not enlarge \(K\): the same integer difference can be divisible in every test. A spectrum with a large positive shifted autocorrelation \(H(d)\) need not give \(|F(d)|\approx n\); when \(\nu\) is the unconditioned law, it is high \(|F(a_q/q)|\), rather than an unrelated overlap, that can buy the RMS hypothesis. For conditioned \(\nu_p\), near-unit phase bounds holding for all actual chosen root differences imply RMS, but finite angular support or same-record conditional coherence alone does not. The arbitrary original eighth moment remains open.
