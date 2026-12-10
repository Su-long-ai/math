# What really amplifies a true cubic subalphabet to a near-full band

This note gives two transfer lemmas and two normalization barriers. It does not produce the necessary compact container from a general dominant intermediate-amplitude band.

Let \(B\) be an actual alphabet of \(m\) distinct integer roots, write \(S=f(B)\) for its score set and \(G(\theta)=\sum_{x\in B}e(f(x)\theta)\), and put \(E=T_8(B)=\int_{\mathbb T}|G|^8\). The ambient score height is polynomial in \(m\). The bounded multiplicity of a fixed cubic does not change these statements: \(m\) always counts the actual roots, not distinct score labels. In particular \(E\le Lm^6\), by the true cubic fourth moment and \(|G|\le m\).

## Reverse high-moment transfer on one genuine alphabet

Suppose for some slowly growing integers \(k=k(m)\to\infty\),
\[
                   |kS|\le m^{3-\sigma+o(1)}
                   \qquad(\sigma>0\text{ fixed}).
 \tag{1}
\]
All sums here are ordinary integers. One way (1) follows is a real integer container \(S\subset z+X\) with \(|X|\le m^{3-\sigma}\) and \(|X+X|\le m^{o(1)}|X|\). Plünnecke gives \(|kS|\le |X|K^k\) for \(K=|X+X|/|X|\), and \(k\) can grow slowly enough that \(k\log_m K=o(1)\). Another way is the same bound in (1) for every sufficiently long fixed \(k\), along the same sequence of actual alphabets; choose \(k\) slowly by diagonalization. If the alphabet itself is selected separately for each \(k\), a uniform polynomial-height/cardinality guarantee is needed on the resulting diagonal sequence, not just one with exponents deteriorating as \(k\) grows.

Weighted Cauchy on the actual \(k\)-sum counts gives \(T_{2k}(B)\ge m^{2k}/|kS|\). Let \(\eta=o(1)\) with \((2k-8)\eta\to\infty\) and put \(V_0=m^{1-\eta}\). Then
\[
 \begin{split}
 \int_{|G|<V_0}|G|^{2k}
   &\le V_0^{2k-8}E
    \le Lm^{2k-2-(2k-8)\eta},\\
 \int_{|G|\ge V_0}|G|^8
   &\ge m^{8-2k}\left(T_{2k}(B)-\int_{|G|<V_0}|G|^{2k}\right)
    \ge m^{5+\sigma-o(1)}.
 \end{split}
\]
Since \(|G|\le m\), pigeonhole among \(O(\log m)\) dyads on the last domain. Thus \(B\)'s **own** real-circle near-full dyad has amplitude \(m^{1-o(1)}\) and itself carries fixed-power eighth excess. No angle or amplitude of the larger source alphabet has been inherited.

**Excess on a near-full band is not dominance.** If \(E\gg m^{5+\sigma}\) by a fixed power, the lower bound just shown can be that same power below \(E\). In order to get one genuine dominant dyad \(\mu V^8\ge E/L\), a sufficient additional hypothesis is the entropy match
\[
                |kS|\le {m^8\over E}\,m^{o(1)}
 \tag{2}
\]
for slowly growing \(k\). For example the small-doubling container suffices if \(|X|\le (m^8/E)m^{o(1)}\), or if \(|X|\le m^{3-\sigma}\) and \(E\le m^{5+\sigma+o(1)}\). Now the high-moment lower is \(m^{2k-8}E\,m^{-o(1)}\), while the low-moment upper is this expression without the loss, times \(m^{-(2k-8)\eta}\); hence the high domain, and one of its actual dyads, has mass \(E/L\). Dominance also follows from any direct lower \(T_{2k}\ge m^{2k-8}E\,m^{-o(1)}\). Conversely an actual near-full dyad carrying \(E/m^{o(1)}\) gives exactly this higher-moment ratio by choosing \(k\to\infty\) so slowly that \(k(1-\log_m V)=o(1)\). Thus the higher-moment ratio is an equivalent target even when a full-support entropy bound is too strong.

A possible iterative input would be a **genuine container shrink at a fixed gap**: whenever \(\log_m(|X|E/m^8)\ge\varepsilon>0\), find a true \(B'\) of size \(m^{1-o(1)}\) with fixed-power excess in another subpower-doubling container whose normalized logarithmic volume has fallen by a fixed positive amount. If supplied uniformly with a viable excess margin, taking a minimal attainable normalized volume rules out any fixed residual gap; the above transfer then applies. This is an explicit sufficient increment, not a result of the first-mass or Balog--Szemerédi--Gowers estimates already available. A fixed polynomial doubling bound is not enough to run the required \(k\to\infty\): the support bound acquires \(K^k\), not just \(K\).

## Whole-circle random thinning obstruction, and a positive-weight rounding tool

On a true larger alphabet \(A\) of \(n\) roots with polynomial score height, let independent \(\xi_x\) have means \(p_x\in[0,1]\), let \(B=\{x:\xi_x=1\}\), \(m=\sum p_x\ge n^{c_0}\), and \(F_p(\theta)=\sum p_x e(f(x)\theta)\). A scalar Bernstein estimate on real and imaginary parts gives the bound \(C\sqrt{m\log n}\) with arbitrarily high inverse-polynomial probability at a single angle. A polynomial-size circle mesh gives
\[
       \sup_{\theta\in\mathbb T}|F_B(\theta)-F_p(\theta)|
                   \ll\sqrt{m\log n},\qquad |B|=(1+o(1))m
 \tag{3}
\]
with high probability. Between mesh points the deterministic derivative bound \(2\pi\sum_x|f(x)|\) for the difference polynomial suffices; for example use mesh size \(n^{-C}\) for a sufficiently large fixed \(C\). Bernstein uses variance at most \(m\), so this estimate is not sensitive to the values of the individual \(p_x\)'s.

When \(p_x=q\), (3) gives on the **whole** circle, for any near-full threshold \(H=m^{1-o(1)}\),
\[
 \{|F_B|\ge H\}\subset \{|F_A|\ge H/(2q)\},\qquad
 \int_{|F_B|\ge H}|F_B|^8\le (2q)^8
                      \int_{|F_A|\ge H/(2q)}|F_A|^8 .
 \tag{4}
\]
If the corresponding source near-full mass is at most \(Ln^5\), the right-hand side is at most \(Lm^5q^3\); it cannot give fixed-power near-full excess on the sample. The normalized transform \(F_B/m\) is uniformly close to \(F_A/n\), not just on the old band. This is a high-probability obstruction to independent uniform thinning, not a statement about every unusually selected subset.

In the other direction, if **deterministic genuine root weights** \(p_x\in[0,1]\) already have a near-full real-angle region with \(\int |F_p|^8\ge m^{5+\sigma}\) there, positive rounding (3) gives an actual \(B\) with the same statement up to \(1+o(1)\), and one then recomputes its own real dyads. If one also needs dominance, either check it for \(F_B\), or use that the total \(L^8\) norm changes by at most \(O(\sqrt{m\log n})\) by (3); this perturbation is \(o(\|F_p\|_8)\) when its total eighth mass is at least \(m^{5+\sigma}\). Thus a dominant weighted near-full domain rounds to a dominant actual one. This gives no method for finding the weights. Unbounded repeated multiplicities are not equivalent to independent thinning of the original distinct roots.

## A genuine barrier to choosing the alphabet after the angle

For every \(n\) there exists an actual positive cubic alphabet \(A\subset[1,C_fn^8]\) with all four-sums of score multisets distinct except permutations. Greedily choose one new raw root. Any new nontrivial equality involving it, after cancelling its appearances on both sides, fixes its score by a nonzero coefficient of absolute value at most four and an ordered choice of at most seven old scores (with repetitions permitted). There are \(O(n^7)\) forbidden scores, each with at most three real raw preimages in the integers. Also avoid the previously chosen roots. The greedy choice is therefore possible at polynomial height. For **every fixed** \(B\subset A\), \(T_8(B)\le 4!|B|^4\). Nevertheless **at each** angle, partition the circle of true phases \(e(f(x)\theta)\) into four quadrants and pick a most populated one. It gives an angle-dependent real \(B_\theta\) of size \(\ge n/4\) with \(|F_{B_\theta}(\theta)|\ge |B_\theta|/\sqrt2\), without any fixed subalphabet having eighth excess. This is not a counterexample under the original excess hypothesis; it disproves that particular pointwise-to-fixed-subalphabet implication.

The external tools do not remove this distinction. [Green's account of Chang's theorem, Theorem 1](https://people.maths.ox.ac.uk/greenbj/papers/spectral-structure-sets-of-integers.pdf) provides a large-spectrum spanning bound \(O(\rho^{-2}\log(1/\mu))\) in the finite cyclic model; even with an appropriate discretization, \(\rho=m^{-b}\) gives polynomial dimension at fixed intermediate amplitude, not the rectangle/compactness needed here. [Ben-Sasson–Lovett–Zewi, Section 1.3](https://arxiv.org/pdf/1111.5884) work with parity on \(\mathbb F_2^d\), not the real exponential matrix of ordinary cubic scores, and their approximate-duality output does not preserve a real cubic eighth-moment excess. What is missing is actual container/sumset or positive-weight supply, with the entropy match if one needs dominance, not another use of angle-dependent phase alignment.

## Converse at a near-full band, even if it is not dominant

Suppose a true \(B\) of size \(m\) already has a genuine near-full angular band \(\Omega\) with its **own** eighth mass \(\mu V^8\ge m^{5+\sigma-o(1)}\), \(V=m^{1-o(1)}\). It need not contribute \(E/L\). Then a true subalphabet of \(m^{1-o(1)}\) original roots has all its scores in one translate of a container of size \(\le m^{3-\sigma+o(1)}\) and subpower doubling. This gives a two-way compactness interface for **near-full excess**, rather than for dominance. It cannot be used to generate a first near-full band from an intermediate amplitude.

For the proof use true nonzero chord multiplicities \(r(d)\ll m^{o(1)}\), \(r(0)\ll m\), \(c(d)=\mu^{-1}\int_\Omega e(d\theta)\,d\theta\). The actual average of \(|G|^2\) forces \(\sum_{d\ne0}r(d)\Re c(d)\gg V^2\). Discard negative terms and all \(\Re c(d)\le m^{-C}\) for fixed large \(C\). Select a symmetric positive dyad \(\tau\le \Re c(d)\le2\tau\) with total positive weight \(W=m^{2-o(1)}\). Here \(\tau=m^{-o(1)}\), since the entire raw chord mass is \(m^2\). Write
\[
 P(d)=r(d)\Re c(d)/W\quad\text{on this dyad},\qquad P_j=P^{*j},\qquad a_j=\|P_j\|_2^2.
\]
Every atom is at most \(m^{-2+o(1)}\); the measure is symmetric, nonnegative and uses only genuine two-root labels. Since its mean Fourier reading against \(\Omega\) is at least \(\tau\), Jensen gives \(a_j=\int|\widehat P|^{2j}\ge\mu\tau^{2j}\). Thus for \(j\) up to a sufficiently slowly growing bound, \(e_j=-\log_m a_j\) is nondecreasing and stays between 0 and \(3-\sigma+o(1)\), independently of the total \(E\). Among slowly many successive dyadic times choose \(j\) with
\(e_{2j}-e_{j/2}=o(1)\): sum the two-interval differences over adjacent blocks, using the bounded total variation. Require \(j\) grow subpolynomially and \(j|\log_m\tau|=o(1)\). Hence \(\|P_j\|_\infty\le a_{j/2}\) by Cauchy and \(\int|\widehat P_j|^4=a_{2j}=a_{j/2}m^{-o(1)}\).

The support still has polynomial integer height. Drop coefficients below \(m^{-C'}\) for a sufficiently large fixed \(C'\); their Fourier fourth mass is at most \(m^{-C'}\) by \(\ell^2\) and \(\ell^1\). Minkowski selects an actual coefficient dyad \(u\le P_j(x)\le2u\) on an integer set \(Y\) with \(u^4 E_{\mathrm{add}}(Y)\ge a_{2j}m^{-o(1)}\). Since \(u|Y|\le1\), \(E_{\mathrm{add}}(Y)\le |Y|^3\) implies \(u\ge a_{2j}m^{-o(1)}\). Also \(u\le a_{j/2}\), so \(|Y|=a_{2j}^{-1}m^{o(1)}\) and \(E_{\mathrm{add}}(Y)\ge |Y|^3m^{-o(1)}\). Apply the polynomial [Reiher–Schoen BSG bound, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5), then Plünnecke, to obtain \(X\subset Y\) of mass \(P_j(X)\ge m^{-o(1)}\), size \(|X|\le m^{3-\sigma+o(1)}\) and doubling \(m^{o(1)}\).

Finally \(P_j(X)=\sum_zP_{j-1}(z)P(X-z)\), so some genuine ordinary translate \(X-z\) carries \(P\)-mass \(m^{-o(1)}\). The atom bound supplies \(m^{2-o(1)}\) actual directed chords there. Averaging over their **real raw tail roots**, some true \(y\) supports \(m^{1-o(1)}\) distinct true \(x\)'s with \(f(x)\in f(y)-z+X\). The forward high-moment transfer on this actual subalphabet returns the same fixed-power near-full excess (up to subpower factors). Unlike the [near-full first-/third-bullet forward construction](https://github.com/Su-long-ai/math/commit/d90f33a3), this variant gets its moment plateau by an increasing number of dyadic walk horizons, so it does not identify \(a_2\) with the full eighth moment and needs no hereditary hypothesis. It does not assert that the final subalphabet's dominant dyad is near-full unless its entropy-matching condition is separately met.
