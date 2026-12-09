# Near-unit excess supplies literal integer score boxes and their real Bohr tests

**Main cubic eighth moment OPEN.** Here the inverse progression is on the *integer score side*, not a modular phase model. Almost all actual cubic scores lie in subpower-many translates of one proper integer shape of volume at most \(n^{3-\delta+o(1)}\); on a retained part of the very same original near-unit set, every direction of that same shape is simultaneously coherent. This does not assert that a general high level supplies these boxes or that arbitrary multi-axis boxes of this volume are excluded.

Let \(A\subset[1,M]\), \(|A|=n\), \(M\le n^C\), \(P\) a fixed integral cubic. Fix \(2/3<c<1\), \(L=\log n\), \(\rho=\exp(-L^c)\), and suppose the genuine level
\[
 \Omega=\{\theta:1-|F_A(\theta)/n|^2\le \rho^2\},\qquad
                 \mu=|\Omega|\ge n^{-3+\delta}
\]
has fixed \(\delta>0\). Every construction below uses original integer values and real phases. Write \(\nu=\mathbf 1_\Omega/\mu\) on \(\mathbb T\).

## 1. Transposed distance on the actual integer scores

For integer \(t\) define \(\Delta(t)=\|e(t\theta)-1\|_{L^2(\nu)}\), a translation-invariant metric on differences with its usual triangle inequality. The actual phase metric identity gives
\[
 n^{-2}\sum_{x,y\in A}\Delta(P(x)-P(y))^2\le 2\rho^2 .
\]
Fix one actual root \(x_0\) of at most average row sum. Discard at most \(2\rho n\) actual roots so that every retained score \(P(x)-P(x_0)\) has \(\Delta\le \rho^{1/2}\). Let \(B_0\) be the set of these literal integers; its cardinality is \(\gg n\) (each cubic score has at most three preimages), and \(0\in B_0\). Iterated dyadic sums \(B_j=2^jB_0\), taken in \(\mathbb Z\), have \(\Delta\le\rho^{2/5}\) for \(0\le j\le L^c/(10\log2)\). If \(\Delta(t)\le\rho^{2/5}\), then \(\Re\widehat\nu(t)\ge1-\rho^{4/5}/2\). Therefore exact real-circle Parseval gives
\[
               |B_j|\le 4\sum_{t\in\mathbb Z}|\widehat\nu(t)|^2
                           =4/\mu.
 \tag{1}
\]
No use of the conjectural scalar sixth moment, a complete modular sample, an approximate circle dilation, or a positivity claim for the off-diagonal coefficients is made. Since the growth ratio telescopes between \(n\) and \(4/\mu\), there is a \(j\) with \(\log(|B_j+B_j|/|B_j|)=O(L^{1-c})\).

## 2. Bounded-height proper integer boxes

Apply [Raghavan v2, Theorem 1.4 and Definition 2.6](https://arxiv.org/pdf/2512.11217v2#page=2) in the actual group \(\mathbb Z\). Its finite subgroup is necessarily trivial. Thus \(B_j\) is covered by \(\exp(O(L^{1-c}\log L))\) translates of one convex image \(\phi(K\cap\mathbb Z^r)\), with rank \(r=O(L^{1-c}\log L)\), of size at most \(|B_j|\exp(O(L^{1-c}\log L))\). This is the one external inverse-theorem input. All actual \(B_j\) integers are in \([-H,H]\) with \(H\ll_P M^3\rho^{-1/10}\). For every nonempty covered piece choose one representative *in* \(B_j\) and translate back by it. The local differences lie in the common centered convex image
\[
              \phi\bigl((2K\cap\{|\phi_{\mathbb R}|\le2H\})
                                                     \cap\mathbb Z^r\bigr).
\]
This has cardinality at most \(5^r\) times the original image, by lattice dilation, and enforces genuine polynomial height on the eventual generators. The shift representatives themselves all have height \(\le H\).

Properize this single common shape by the short-kernel plateau, rational projection and inner progression argument of [the prime-grid proof, §2](support-physical-near-unit-phase-convex-carrier.md). Here the projected short-kernel span maps to zero because its integral image is a finite subgroup by the same dilation calculation, hence is zero in \(\mathbb Z\). Equivalently every real vector in the span is annihilated by \(\phi_{\mathbb R}\). Orthogonal projection therefore preserves the physical height truncation, and the projected map is injective on twice the projected body by the same rounded lift in the genuine kernel. The [Berg–Henk inner-GAP theorem, Eq. (1-5)](https://msp.org/cnt/2019/8-4/moscow-v8-n4-p05-p.pdf#page=4) and disjoint packing cover the shape by proper translates of its inner difference progression. This adds only \(\exp(O(r^2\log(2r)))\) to the sizes and translate numbers. Translation centers also come from the truncated image or its fixed dilation. Put
\[
 E=\exp(O(L^{2-2c}(\log L)^3)).
\]
Increase its absolute constant to absorb a fixed power of all losses above. We obtain at most \(E\) translates of one **proper integer** rectangular box \(Q\), with \(|Q|\le E|B_j|\le 4E/\mu\), and each translated box has height \(\ll H\). The generators are actual nonzero integers bounded by \(O(H)\) when their side is active. Because \(0\in B_0\), these same boxes cover every retained original score difference. Choose possibly a *different* translate of this same shape having a set \(U\) of actual \(B_j\) points of relative density \(\vartheta\ge E^{-1}\); this follows from the \(|B_j|/E\) pigeonhole and the upper volume bound, after the fixed enlargement of \(E\). No assertion about high density of the original raw roots in that translate is needed.

## 3. The same integer shape controls real phases of the original high level

Write \(Q=\sum_{i=1}^{r}\{0,\ldots,L_i-1\}d_i\). For each side of length \(L_i\ge C_2E\) use one actual coordinate slice of the dense \(U\)-translate with at least \(\vartheta L_i\) points. Thus the corresponding literal \(B_j\) integers in that slice have the form \(a_i+m d_i\) for a set of integer indices \(m\in[0,L_i)\); each has metric \(\Delta\le \rho^{2/5}\) by construction. Set \(\varepsilon=\rho^{1/10}\). Since \(\int \|(a_i+m d_i)\theta\|^2d\nu\ll\rho^{4/5}\), Markov first in the phase and then in the number of bad points shows that on a subset of \(\Omega\) of relative measure \(1-O(r\rho^{3/5})\), on every chosen slice at least half its indices have
\[
                \| (a_i+ m d_i)\theta\| \le \varepsilon .
\]
All these simultaneous statements hold on the original measure; no new signed \(F\) or independent target is introduced.

Here is the elementary two-dimensional strip estimate used on each side. If for \(\ge\vartheta X/2\) indices \(m\) in an interval of length \(X\), \(\|m\alpha+\beta\|\le\varepsilon\), then after anchoring one actual success the difference points lie in
\[
 \Lambda=\{(t,\alpha t-k):t,k\in\mathbb Z\},\qquad
                   |t|\le X,\quad |\alpha t-k|\le2\varepsilon .
\]
For \(\varepsilon\ll\vartheta\) and \(\vartheta X\gg1\), these lattice points lie on a single line. Indeed if the two successive minima are at most one, the usual two-dimensional lattice point upper bound and Minkowski's second theorem give \(O(\varepsilon X)\) points, against the supplied count. The primitive generator \((q,\alpha q-p)\) of the line, chosen \(q>0\), then satisfies
\[
                  q\ll\vartheta^{-1},\qquad
          |\alpha q-p|\ll \varepsilon/(\vartheta X).
 \tag{2}
\]
It cannot be vertical since \(2\varepsilon<1\), and the bounds follow from the segment having \(\gg\vartheta X\) integer multiples. The lattice point step is the fixed two-dimensional case of [Freyer–Henk, Eqs. (2.3)–(2.4)](https://arxiv.org/abs/2004.14097).

Apply (2) with \(\alpha=d_i\theta\), \(X=L_i\). For each good true \(\theta\) there is a bounded tuple \(q_i\ll E\) on the active long axes. Pigeonhole the finite tuples on the same real measure, finding one fixed tuple on a set \(\Omega'\subset\Omega\) of measure \(\ge\mu/(O(E))^r\). Since \(r\log E=o(L)\) for \(c>2/3\), this is \(\mu n^{-o(1)}\). For every \(\theta\in\Omega'\) and all those fixed axes,
\[
                       \|\theta q_i d_i\|\le \rho^{9/100}/L_i
 \tag{3}
\]
for sufficiently large \(n\), because \(\log E=o(L^c)\). Small axes can be frozen at a cost at most \((O(E))^r\) more translates. Partition each existing box by its coordinate residues modulo these fixed \(q_i\). Each resulting box has integer step \(q_i d_i\) and length either \(\lfloor L_i/q_i\rfloor\) or \(\lceil L_i/q_i\rceil\). Enlarging to the latter along the same residue is unnecessary: if a common shape is desired, an interval of the shorter length is a subset of a translate of the larger *subprogression already lying in the original box*, chosen on the residue class with longer length, and then shifted to the short residue. Hence the common shape is proper, because its side lengths are simultaneously attained by some Cartesian residue subbox of the original proper shape. The shift may add a single coordinate point to a shorter residue class; this only covers, and does not assert these added points are physical scores. The original root tuples are preserved. Equation (3) shows each individual translate of the new shape is pointwise phase-coherent in its **within-box differences** throughout the same \(\Omega'\). It does not assert arbitrary relative phases between its distinct translates.

## 4. Cubic arithmetic forces genuinely wide secondary directions

Among the \(n^{o(1)}\) resulting boxes some translate contains \(n^{1-o(1)}\) actual retained roots. It has volume \(B\le n^{3-\delta+o(1)}\). If \(S_1\) is the longest side length and \(R=B/S_1\), slice this one box into \(R\) exact ordinary integer arithmetic progressions of length \(S_1\). The [uniform integer cubic progression cap](fine-grid-cubic-spectral-carriers.md#2-proper-carrier-implies-a-populous-lifted-dual-box) gives at most \(M^{o(1)}(1+S_1^{1/3})\) true roots per slice, hence
\[
                 n^{1-o(1)}\le n^{o(1)} R^{2/3} B^{1/3}.
\]
In particular \(R\ge n^{\delta/2-o(1)}\). The entire integer box has \(B\ge n^{2-o(1)}\) by binary cubic divisors applied to its \(n^{2-o(1)}\) nonzero chord occurrences and its difference box of size at most \(2^rB\). If \(g\) is the gcd of its active generators, its ordinary span divided by \(g\) must be at least \(n^{3-o(1)}\) by the same cubic progression cap, now on the single enclosing lattice interval. Thus no one-sided compression to a single genuinely short physical arithmetic progression can explain the inverse cover.

The existing [arbitrary rank-two receiver](rank-two-integer-cubic-score-progression.md) gives the stronger exclusion at \(M\asymp n^2\) if the supplied rank is at most two and the volume is at most \(n^{2+\delta_0}\) for its fixed small \(\delta_0\). Its absolute rational-window cut requires width \(n^{-4+\gamma}\); the generic nominal width from our volume \(n^{3-\delta}\) and span \(n^{6-o(1)}\) is only \(n^{-3-\delta+o(1)}\), and the stretched real gain in (3) cannot replace a missing fixed power. The earlier [inverse Littlewood–Offord theorem](support-near-unit-cubic-inverse-littlewood-offord.md) pays the much narrower additive-deficit \(n^\sigma\) level. Neither result already gives the wider near-unit statement claimed here.

This supplies a pair of actual compatible structures: original integer score boxes and strong real Bohr inequalities on their same directions. It does not force the remaining secondary directions to be absent, independent digit axes, or small ordinary root packages. A complete near-unit closure still needs a receiver for a genuinely multiaxis original integer score box or a further forcing theorem. This makes no claim at middle amplitude.

[Regression](../experiments/original_integer_score_bohr_dual.py) checks the exact primitive strip readout and proper reboxing of actual pure and nonpure cubic scores.
