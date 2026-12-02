# Stronger scalar local expansion via a proper progression, not a planar lift

Fix the genuinely scalar normalized scores \(S\) of an arbitrary subset of true chords from one horizontal window satisfying [the short-window theorem](support-scalar-short-window-ap.md), with \(|S|\ge n^\beta\) for a fixed \(\beta>0\). Write \(K=|S-S|/|S|\). There are constants \(c,c'>0\), depending only on the fixed parameters and \(\beta\), such that
\[
 |S-S|\ge |S|\exp\!\big(c(\log\log n)^{1/6}\big),\qquad
 \mathcal E(S)\le |S|^3\exp\!\big(-c'(\log\log n)^{1/6}\big).
\]
If one applies the stated general finite-abelian-group [Fei preprint](https://arxiv.org/pdf/2611.38354v1), Corollary 1.9, the exact same proof improves both \(1/6\)'s to \(1/3\). The first assertion has the published Sanders input regardless of the newer preprint. Both are subpower, stronger than any fixed power of log-log, not polynomial savings. This is about scalar sums and differences; \(S\) does not need a small planar difference set.

## Published input and the new application

In [Sanders, Theorem 1.1](https://arxiv.org/pdf/1011.0107), take the two sets to be \(S\) and \(-S\) in \(\mathbb Z\). The group is torsion-free, so the coset part is trivial. It gives a proper progression \(P\subseteq2S-2S\) with rank \(r=O(\log^6(2K))\) and
\[
      V=|P|\ge |S|\exp(-C\log^6(2K)\log\log(4K)).
\]
We do not assert that \(P\)'s own elements or its own additive relations come from chord lifts. Instead, by Plünnecke–Ruzsa on \(S,-S\) one has
\(|S-P|\le |3S-2S|\le K^5|S|\). Averaging the exact scalar intersections over \(z\in S-P\), there is a translate with
\[
       |S\cap(P+z)|\ge V/K^5.
\]
The intersection consists of the **original actual scores in the same window**. Partition \(P+z\) into AP slices along a longest side and split if necessary into segments of \(n^\ell\) indices, as in (7) of the short-window theorem. This gives
\[
       |S\cap(P+z)|\ll \Delta(n)V/\sqrt{L_*},\qquad
       L_*=\min(L_{\max},\lfloor n^\ell\rfloor),\quad
       L_{\max}\ge V^{1/r}.
\]
The short-window hypotheses and choice of fixed \(\ell>0\) do not depend on \(K,r\). For \(V>1\) the rank is positive. If \(\log(2K)\le c_0(\log\log n)^{1/6}\), then \(V\ge n^{\beta/2}\) for sufficiently large \(n\), \(r\le C c_0^6\log\log n\), and
\[
      \log L_*\ \ge\ \min\left(\frac{\beta\log n}{2C c_0^6\log\log n},
                            \ell\log n-O(1)\right).
\]
By taking \(c_0\) sufficiently small, the square root of \(L_*\) strictly dominates \(K^5\Delta(n)\). This contradicts the preceding inequalities. The energy assertion follows from [Reiher–Schoen, Theorem 1.2](https://arxiv.org/pdf/2308.10245) as before: energy \(|S|^3/K_E\) produces a subset of size \(\gg |S|/\sqrt{K_E}\) with difference doubling \(O(K_E^4)\). When \(K_E\) is below the asserted exponential threshold this subset still has at least \(n^{\beta/2}\) elements in the same true window.

## Exact preprint upgrade

Green's [Additive Combinatorics notes](https://people.maths.ox.ac.uk/greenbj/papers/additive-combinatorics.pdf), Prop. 5.3.1 and Cor. 5.3.1, state the order-8 Ruzsa model used here. Since \(K_+=|S+S|/|S|\le K^2\), a subset \(S_0\subseteq S\) of size at least \(|S|/8\) is Freiman-8-isomorphic to \(B\subseteq\mathbb Z/q\mathbb Z\) for a prime \(q\le 2K_+^{16}|S|\). In the model the density \(\alpha\) is at least \((16K_+^{16})^{-1}\). It is this modeling step, not the density in the full integer score range, that makes \(L=\log_2(2/\alpha)\ll \log(2K)\).

Fei Cor. 1.9 is explicitly for **any finite abelian group**; it gives a contained Bohr set in \(2B-2B\), of rank \(r=O(L^3)\) and radius \(\gg L^{-3}\). The paper derives this from Lemma 2.17 with normalized convolution of two copies of \(1_B/\alpha\): an \(L^1\) error \(<1\) prevents disjoint supports and gives literal containment in \(2B-2B\). Its \(\mathbb F_2^n\) subspace specialization is not used. For a prime cyclic group the Bohr rank and radius convert, by Green Prop. 5.5.1 and \(|1-\exp(2\pi i\theta)|\le2\pi\|\theta\|_{\mathbb T}\), into a contained proper integral-model progression of rank at most \(r\) and size \(\gg q\exp(-C L^3\log(2L))\). If only trivial characters occur, use a cyclic interval of length \(\lfloor q/2\rfloor\) instead. Green Lemma 5.2.1(iii),(v) extends the Freiman isomorphism to an order-2 map on \(2S_0-2S_0\), preserving a proper progression under pullback. This gives the required proper integer \(P\subseteq2S_0-2S_0\subseteq2S-2S\) and the identical translate averaging with rank \(O(\log^3(2K))\). Consequently the foregoing threshold analysis uses \(1/3\) rather than \(1/6\). This is a use of a recent arXiv result as stated, not an independent verification of its full almost-periodicity proof or a claim of publication.

This supplies no small-doubling estimate for the global bank, no proximity of the lifts of distinct scalar differences, and no way on its own to charge the cross-window contribution in the scalar eighth.
