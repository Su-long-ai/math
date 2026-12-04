# The larger native prime genuinely preserves the first Fourier band; prime-pair rings over fixed physical diagonals

These are two follow-ups on the [positive double-axis supplier](original-superlinear-two-axis-ambient-exactification.md). They rederive what can be preserved from the actual band and mark which normalization is *not* being transferred. All bounds are for a hypothetical fixed-power excess \(\delta>0\), \(M\le n^{O(1)}\), \(L=M^{o(1)}\); no claim of completing the scalar proof.

## 1. First-band transfer at superlinear p with the actual ambient chord row charge

Use the true positive chord atoms \(e=(a,b),a\ne b\), with exact score \(g_e=f(a)-f(b)\) and global multiplicity of any nonzero score at most \(L\). A dyadic band \(B\) of the original circle has \(|F(\alpha)|\asymp \lambda n\) and \(|B|\lambda^8 n^8\ge n^{5+\delta-o(1)}\) where \(F(\alpha)=\sum_{a\in A} e(\alpha f(a))\). Also \(\lambda^4\ge n^{-1+\delta-o(1)}\): use \(\int |F|^4\le Ln^2\) and the actual contribution of this band. Choose \(0<\beta<\delta\) and \(p\asymp P=n^{1+\beta}\). On this original band the raw chord polynomial \(C=|F|^2-n\) has magnitude \(\gg\lambda^2 n^2\).

Use exactly the whole-chord masks from the double-axis proof, including any finite predeclared robust predicates. Their bank/coin averaged chord polynomial is \(\lambda_0 C\), with constant \(\lambda_0>0\) independent of the physical chord. For each \(p\) let \(N_{p,j}\) count all nonzero actual physical chords of \(A\) in score class \(j\), **before** thinning the roster, and choose the genuine ambient pads
\[
 H_{p,j}=\max(N_{p,j},\lceil n^2/p\rceil),\qquad
 w_{p,e,e'}=1/(n^2 H_{p,j})\quad (g_e\equiv g_{e'}\equiv j\bmod p).
\]
Their sum over \(j\) is \(O(n^2)\). If the mask actually retains a chord in class \(j\), the prefiltered ambient-row competitor bound ensures \(H_{p,j}= L^{\pm1} n^2/P\). For that mask let \(C_{p,j}(\alpha)\) be the sum on actual retained chords in its native class. Cauchy in the row index, then Jensen on the whole bank and coins give
\[
 {\mathbb E}_{p,\rm coins}\ \sum_j |C_{p,j}(\alpha)|^2/(n^2H_{p,j})
     \ \gtrsim\ |C(\alpha)|^2/n^4\ \gg\ \lambda^4 \qquad(\alpha\in B).
\]
The exact \(t=0\) terms on the left are at most \(LP/n^2\) **per prime**: the ambient exact fourth count is \(Ln^2\), and the minimum pad is \(\gg n^2/P\). Thus they are below the band scale. Let \(B_p^*(\alpha)=\sum_{t\ne0:p\mid t} a_{p,t} e(\alpha t)\) denote the remaining exact Fourier polynomial; \(a_{p,t}\) is a nonnegative sum of precisely the above weights on the two physical chords. Integrate on the *same original* \(B\), freeze one set of masks, and sum over \(p\) **before** the following square. Triangle/Cauchy on the common band and full-circle Parseval give
\[
 \sum_t\Big|\sum_{p:p\mid t}a_{p,t}\Big|^2
  \ \ge \int_B\Big|\sum_p B_p^*(\alpha)\Big|^2
  \ \gtrsim\ |B|(P/L)^2\lambda^8.
\]
Every nonzero \(t\) has only \(L\) attached \(p\)'s. Consequently
\[
 \sum_{p,t}a_{p,t}^2 \ \ge\ L^{-1}|B|P^2\lambda^8
       \ \ge\ L^{-1} P^2 n^{-3+\delta-o(1)}.             \tag{1}
\]
Squaring at each prime *before* summing the band lower would needlessly lose one power of \(P\). No hidden \(1/p\) change of Haar measure occurs here.

Since every retained original unscaled occurrence has \(w_{p,e,e'}=L^{\pm1}P/n^4\), (1) restores the full \(n^{5+\delta-o(1)}\) raw lower, and the chosen hard dyad may carry the corresponding positive square weight. The transverse \(Q\) averaging of the double-axis note preserves the positive dyadic lower up to \(L\) with these weights as well: after a common scaling they lie between \(L^{-1}\) and 1, or one can use weighted row Cauchy directly. Ambient row cutoffs are not changed by \(Q\). This is a rederived **first native row/band and positive-square source**, not an identity after an arbitrary test on two independently sampled outers. No old root-scale nonprincipal operator estimate at \(p\asymp n\) automatically holds at \(p\asymp n^{1+\beta}\). The unpadded weights on nonempty classes also give the first displayed band lower by Cauchy with sum \(N_{p,j}\le n^2\), and their exact-zero diagonal costs \(\le LP/n^2\), but comparison with the raw dyad in (1) uses the displayed pads.

## 2. Both shores can now be genuine prime marks with the *same two fixed diagonal chords*

For this version choose the transverse bank at fixed \(Q\asymp n^{1+\gamma}\), \(0<\gamma<\delta\), rather than at maximum available \(U n^{-\eta}\); it is still below the true \(U\) by a fixed power and all proofs of positivity and full ambient CRT isolation apply unchanged. Take disjoint prime intervals if necessary. Write \(V\ll n^{1+\max(\beta,\gamma)}\) for the combined number of available labels and retain the **same physical** scores \(G,I,H,J\) with \(G+J=I+H\).

At a base consisting of the two **actual diagonal chords** bearing \(G,J\), form a bipartite graph whose vertices are old \(p\)-marks and true transverse \(Q\)-marks; each edge is the whole original eight-root record with its two marks. A vertex pair has at most \(L\) complete lifts because ambient CRT uniqueness recovers \(I,H\), then their true binary lifts. At a fixed \(p\)-vertex, specifying one hidden root (of either \(I\) or \(H\)) in any named role reads its mate from the known score \(G\) or \(J\) modulo \(p\), by ambient score isolation. The other chord is then known exactly from \(G+J=I+H\), and \(Q\) is a divisor of its nonzero transverse increment \(h\), at cost \(L\). At a fixed \(Q\)-vertex interchange the known target residues, and read \(p\) as a divisor of \(t\ne0\). Fixing the hidden score \(I\) likewise bounds incident multiplicity by \(L\). Thus conflicts from any repeated one of the hidden roots or an equal \(I\) have local conflict constant \(L\) on **both** shores. The finite true root roles are private from the base in every old edge.

Use [Janzer, Theorem 3.1 with its local-conflict dependence](https://arxiv.org/pdf/2006.01062) exactly as proved and weighted in the [earlier one-mark/one-root ring](original-crossed-five-native-rings-and-anchor-crt.md). A residual weighted graph with \(>L_k V^{1+1/k}\) mass at this base (unit cap per original true occurrence) has a simple clean cycle of length \(2k\). Choose one representative per occupied vertex pair when applying the graph theorem; greedily subtract the least actual weight on each selected cycle, retaining its weight as a packet. Thus up to
\[
          L_k n^4 \big(n^{1+\max(\beta,\gamma)}\big)^{1+1/k}       \tag{2}
\]
in all, the original positive corpus has a packet decomposition into genuine two-bank alternating \(2k\)-rings. Choose \(k\) fixed with \(\max(\beta,\gamma)+(1+\max(\beta,\gamma))/k<\delta\), possible for *every* \(\delta>0\). Prime identities are all distinct in each shore, the \(8k\) hidden endpoint occurrences across the ring are different, the two actual diagonal chords are the same everywhere, and the \(2k\) interior scores \(I\) are distinct. The varying exact \(t=G-I\), \(h=I-J\) are separately distinct. No claim is made that a prime measures the unrelated levels at other vertices; extra accidental prime divisibility is not counted as an independent mark. Weighted forms use (1) after removing its one common prefactor up to subpower.

**Two exact common anchors from one short segment.** With the primes supplied, an alternating matching of \(m\le k\) edges covers \(m\) different \(p\)'s and \(m\) different \(Q\)'s. Retaining just their actual \(I\)-scores reads \(G\) modulo each of those \(p\)'s, and \(J\) modulo each of those \(Q\)'s. If both products exceed the full interval length for cubic scores, this recovers the two exact diagonal scores and both genuine binary chords at divisor cost; every other edge then follows from its two CRT names. One can instead start with a consecutive arc of \(2m+1\) true \(I\)-scores and no prime names on the arc: any adjacent distinct values identify the joining prime up to the divisors of their nonzero difference, giving \(m\) marks of each type. After the two anchors have been reconstructed, the two remaining labels at the arc ends, if needed, follow from the visible \(t\) and \(h\). Names outside the arc do **not** follow for free; if not provided they still need an outside input such as one actual interior root when growing the path from a known mark. This is a real common-\(G\) and common-\(J\) CRT supplier over two genuine prime families, unlike a list of unrelated levels. Counting unconstrained prime words or all possible bare arcs is still above the target \(n^5\). No centered long-word lower or solution of the main scalar estimate follows.