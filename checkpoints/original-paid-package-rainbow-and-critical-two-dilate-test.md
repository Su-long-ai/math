# Sparse minor signal across real paid root packages, and a critical-height endpoint test

**Main cubic estimate remains open.** The [eighth-weighted and real-band minor signal](original-eighth-weighted-sparse-minor-above-self.md) is a forced consequence of an unmarked excess. A universal upper for that signal by the binary self alone is false even on a positive critical-height shell. Here is an explicit endpoint model, a way to exclude its explanation from the **original eight-root excess**, and a signed-frequency implementation retaining the actual between-package chords. No inference is made merely from the number of active experimental branches.

## 1. A near-maximal minor signal at the endpoint, with every ordinary linear footprint broad

Take the true pure cubic, integer \(m\to\infty\), \(J=[m,\lfloor3m/2\rfloor]\cap\mathbb Z\), \(A=A_1\cup A_2=mJ\cup(m+1)J\). Then \(n\asymp m\), \(M\asymp m^2\), all roots are in one positive dyadic shell for large \(m\), and their global gcd is 1. For **all** nonzero integers \(u,v\), \(|uA+vA|\gg n^2\): the two cross sums have reduced coefficient ratios \(um/[v(m+1)]\) and \(u(m+1)/(vm)\). The quotient of the latter by the former is the reduced \((m+1)^2/m^2\); hence at least one of those two rational ratios has height at least \(m+1\). The corresponding linear sum is injective on \(J^2\), as a nontrivial collision would require one index difference at least that large. Thus neither a single raw dilation of the palette nor a small two-root linear footprint explains away this case.

Haar invariance under integer multiplication and the positive [ordinary scalar footprint bound](../notes/ordinary-linear-footprint-global-eighth.md) for \(J\) give \(T_8(A_i)\le Lm^5\) (equivalently use Hua's cubic eighth-power lemma on a full interval). Minkowski handles the union, using the second progression without its intersection if necessary. For the lower bound and the *actual two-point* statistic, take \(S=\{\alpha:\|m^3\alpha\|\le c m^{-3}\}\) with sufficiently small fixed \(c>0\). At \(\alpha=(a+u)/m^3\) with \(|u|\le c m^{-3}\), all first-progression phases have real part \(>0.9\). The two progressions have exactly one common root for large \(m\), corresponding to \(j=m\) in the second one. Averaging the **rest** of the second sum over \(a\bmod m^3\) gives exactly zero: \((m,m+1)=1\) and \(m^3\mid j^3\) requires \(m\mid j\). Thus at every such \(u\), a positive fraction of true grid offsets have \(\Re F(\alpha)\gg n\) by boundedness. This gives \(T_8(A)\gg n^5\) and \(\nu(S)\ge n^{-o(1)}\) for the actual \(\nu=|F|^8/T_8(A)\).

Let \(\rho\) be \(\nu\) restricted and normalized on \(S\). Positivity of the physical frequency expansion under \(\rho*\tilde\rho\) gives
\[
 \int |F(t)|^2(\rho*\tilde\rho)(t)\,dt
 \ \ge\ \int |F_{A_1}(t)|^2(\rho*\tilde\rho)(t)\,dt\gg n^2.
\]
Indeed every true kernel Fourier weight is \(|\widehat\rho(d)|^2\ge0\), and the first sum stays coherent throughout \(S-S\). Since the integrand \(|F|^2\) is nonnegative, undoing the restriction costs at most \(\nu(S)^2\). Consequently \(T_8=n^{5+o(1)}\) but the physical two-point signal \(\mathcal A\) is \(n^{2-o(1)}\), versus actual self \(D_0=n\). Even after any of the preceding periodic erasers with \(W\le1/4,\ \Delta=O(m^{-4})\), the surviving signal is \(n^{2-o(1)}\): the absolute discrepancy cost in (3)–(4) of that note is only \(Ln\). This is **not** a counterexample to the endpoint. It rules out simply imposing a uniform \(O(n^{1+o(1)})\) upper on its minor two-point statistic, even under these broad raw-footprint conditions.

## 2. Actual eight-root power excess cannot be made of the paid package explanation

Partition the actual roots into sets \(A_i\) with true full scalar moments \(T_i=\int|F_i|^8\), \(F_i=F_{A_i}\), and put
\[
                            S=\sum_i T_i^{1/5}.
\]
In particular \(S\le Ln\) whenever the packages have genuine \(T_i\le L|A_i|^5\) with a uniform subpower loss. The partition need not have only a bounded number of cells. Fix two of the eight original slots, and after viewing the whole input specify a \(0,1\) forbidden graph \(B_{ij}\) on their actual package labels, of maximum row and column degrees \(D_L,D_R\). More generally it can be a nonnegative numerical mask with the same true multilinear bounds. The mass of original eight-root solutions whose two named labels are forbidden is at most
\[
               (D_LD_R)^{3/8}\ S^{5/4}\ T^{3/4}.                    \tag{1}
\]
For proof, \(\|B\|_{\ell^1\to\ell^\infty}\le1\) and \(\|B\|_{\ell^2\to\ell^2}\le\sqrt{D_LD_R}\); interpolation yields \(\|B\|_{\ell^{8/5}\to\ell^{8/3}}\le(D_LD_R)^{3/8}\). Let \(g(\alpha)=(\sum_i |F_i(\alpha)|^{8/5})^{5/8}\). Minkowski in \(L^5\) gives \(\|g\|_8\le S^{5/8}\). Expanding the two named slots against the other six actual slots, taking absolute values and applying Hölder gives (1), regardless of their two signs. Ordered roots are counted only as actual slots, not as new congruence patterns. With two shore partitions one uses \((S_1S_2)^{5/8}\) instead of \(S^{5/4}\).

For \(T\ge n^{5+\delta}\), \(S\le Ln\) and \(D_L,D_R\le n^{\delta/3-\epsilon}\), (1) is power-small **relative to the true \(T\)**. A finite union over the 28 slot pairs is permitted. Even signs and genuine further filters can be retained by absolute domination on this positive count. Equality of two package labels is only the degree-one instance: any late-chosen bounded-degree adjacency across them is excluded on almost all of a true excess. The graph can depend on the full input, but a different arbitrary graph for every unknown pair of actual roots is not meant. Earlier scalar span partitions and power-sparse sumset covers are instances, not new proofs of their package estimates. In particular the two-dilate calibration above, whose entire two-cell palette is covered by the complete graph of degree two, cannot realize a fixed power excess. This last fact alone did not bound its two-point signal.

## 3. Keep actual **between-package** chords in the same minor statistic

Let \(\Omega\) be a true dyadic amplitude band, \(T_B=\int_\Omega |F|^8\ge n^{5+\delta}/L\), \(\mu=|\Omega|,\ \nu=\mathbf1_\Omega/\mu,\ K=\nu*\tilde\nu,\ \lambda=V^2/n\) as in Sharpening B of the preceding note. By the same \(g\) estimate,
\[
 \int\nu\,\sum_{i,j} B_{ij}|F_i||F_j|
        \le (D_LD_R)^{3/8}\mu^{-1/4} S^{5/4}=o(V^2)
\]
under the above fixed power slack. Symmetrize the graph first if needed, paying its summed degree, so the complementary physical chord word
\[
       L_{\rm cross}(t)=\sum_{i,j:\ B_{ij}=0} F_i(t)\overline{F_j(t)}
\]
is real. These are the *actual* cubic chords of the original palette in allowed directions; the word need not be pointwise positive. Let \(d_*= \widehat L_{\rm cross}(0)\le3n\). Since \(\int |F|^2\nu\ge V^2\), removing the forbidden and the zero terms leaves real linear Fourier mass at least \((1-o(1))V^2\). Cauchy on at most \(n^2\) genuine retained ordered chords gives
\[
           \mathcal A_*=\int(L_{\rm cross}-d_*)K
                          \ \ge\ (1-o(1))\lambda^2\gg n.            \tag{2}
\]
In particular these signal-producing physical frequencies were not taken from the one coherent arithmetic package of the calibration. This is a retained jointly measured *statistic*, not the assertion that every individual restricted chord has positive real Fourier coefficient.

For **ordinary disjoint reduced Farey arcs** we can delete a fixed positive share of nominal length even from this signed integrand. Center the disjoint arcs at all reduced \(a/q\) of each selected \(q\le Q\) with the same interval \(I_q\) per denominator, of length \(\ell_q\le w/q\). A common translation of all grids is allowed; additional translations per denominator work if disjointness of the reduced arcs still holds. Write \(W=\sum_q\varphi(q)\ell_q\le1/4\), and assume \(w\le n^{-\epsilon}\mu V^4/n^4\). For nonzero integer frequency \(d\), Möbius inversion in the complete reduced residues gives \(|c_q(d)|\le\sum_{k\mid(q,d)} k\). Therefore
\[
       \sum_{q\le Q} \ell_q |c_q(d)|
                 \le w(1+\log Q)\tau(|d|).                         \tag{3}
\]
The Fourier coefficients of \(L_{\rm cross}K\) are nonnegative (in the frequency basis it is a convolution of nonnegative chord multiplicities and \(|\widehat\nu|^2\)), with total \(\le n^2/\mu\). The same polynomial cutoff and BV tail as in Sharpening B control their divisor-weighted sum by \(Ln^2/\mu\); subtracting \(d_*K\) costs at most the same order. Take \(Q\) of polynomial height. Since the reduced arcs are disjoint their union integral of the **signed** \((L_{\rm cross}-d_*)K\) is their sum. Using (3), it equals \(W\mathcal A_*+O(Lw n^2/\mu)\). Consequently their complement retains \((1-W-o(1))\mathcal A_*\) on the *same* real amplitude band, with the same paid-package exclusions. Deleting also the subthreshold \(L_{\rm cross}\le d_*+\mathcal A_*/4\) leaves a positive proportion. For example take centered intervals of length \(c/(qR)\), \(q\le c'R\) and small \(cc'\); ordinary Farey spacing verifies disjointness. For arbitrary overlapping masks there is no signed-union inequality without an independent positive majorant; this is why (3) is used here. The signed estimate still leaves the size of the unrestricted off-package scalar correlation to explain.