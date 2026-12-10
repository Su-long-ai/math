# The common true lag vocabulary: inverse energy, prime obstruction, and adaptive root-window charges

**Unrestricted scalar eighth moment OPEN.** Use the real integer shell \(H\), common bank and four-window normalization from [the prime-independent common kernel](https://github.com/Su-long-ai/math/blob/9a471275e1e8adab06f8aeabed733c688821b34c/checkpoints/original-all-amplitude-common-integer-shell-convolution.md). Write \(m\) for the actual original directed chord count, \(r=R/\tau^2\) for the original *unweighted* multiplicity scale, \(s\) for the genuine fifth-reading magnitude, \(T=n^{5+\delta}\), \(P=n^{1+\beta}\) with \(0<\beta<\delta\). We use \(|H|\asymp_L T/r^2,\ |H|r\asymp_L T/r,\ r\asymp_L Ts/(m^2\tau^2)\), and \(\#\) of genuinely marked labels at any chosen original prime \(\ll L|H|/P\). No "common affine remainder" hypothesis is silently added.

## 1. Joint Fourier transfer strengthens the old closed-walk lower

Let \(g(d)\) count the actual original chord occurrences of score \(d\), \(Z(\theta)=\widehat g(\theta)\), \(b(t)\) the positive directed chord-pair count at exact difference \(t\), \(J=\sum_d g(d)^2\), and \(E=\sum_t b(t)^2\). Thus \(J\le Lm,\ E\le T\), and
\[
 \sum_{t\in H} b(t)=\int_{\mathbb T}|\widehat g(\theta)|^2\overline{\widehat{1_H}(\theta)}\,d\theta
                  \asymp_L |H|r.
\]
There is no absolute-value replacement inside this exact Fourier equality. By Hölder and interpolation, for every fixed integer \(k\ge2\),
\[
 \left(\int|Z|^{4k/(2k-1)}\right)^{2k-1}\le J^{2k-2}E,\qquad
 E_k(H)=\int|\widehat{1_H}|^{2k}
                 \ge \frac{(\sum_{t\in H}b(t))^{2k}}{J^{2k-2} E}.
\]
It follows on the true shell that
\[
                E_k(H)\gg_L |H|^{2k-1}(r/m)^{2k-2}.          \tag{1}
\]
In particular the relative fourth-energy lower has exponent two, not four, on \(r/m\). The transfer only uses actual signed \(t\)-names (positive physical occurrence counts) and persists at every band amplitude. The exact ratio form, without artificial \(L\)'s from divisor estimates on \(J,E\), is
\[
 E_k(H)\gg |H|^{2k-1}
  \left(\frac{r}{J}\right)^{2k-2}
  \frac{\sum_{t\in H}b(t)^2}{E}
\]
when the unweighted scale \(b(t)\asymp r\) on \(H\) has absolute constants. Thus if both actual relative ratios on the right were bounded below by constants at \(k=2\), the next section would contradict the existence of this marked shell. In general they are not known to have that strength.

For comparison the elementary \(2k\)-cycle supersaturation from the true row graphs gives only \(\gg_L |H|(T/m^2)^{2k-2}\). Indeed use \(\operatorname{Tr}(A_C^{2k})\ge(e_C/m_C)^{2k}\), then Hölder with \(\sum m_C^{2k/(2k-1)}\le m^{(4k-4)/(2k-1)}T^{1/(2k-1)}\). A fixed signed lag tuple allows at most \(L r^2\) physical lifts by exposing the two first parallel chord differences and then the remaining true chord scores. This check is not a claim that an unnormalized count has the same degeneracy budget as the normalized trace.

## 2. A genuine prime obstruction to large \(H\) energy

For a **proper** integer GAP of rank \(d\), coefficient volume \(V\), and polynomial-height strides, the [one-layer residue fibre sieve](https://github.com/Su-long-ai/math/blob/46d1cd3a7ab2c7541641e4cf3e163119956dcf5f/checkpoints/original-fixed-rank-large-square-fibre-sieve.md) has the more precise bound, for a fixed exponent \(e\ge1\) and \(V\ge2P\),
\[
 \sum_{\substack{p\asymp P\\ p\nmid\prod w_i}}\max_a
      |\mathcal P\cap(a+p^e\mathbb Z)|
 \ll d^{O(d)}V\left(\sum_{p\asymp P}p^{-e}+(P/V)^{1/d}\right).   \tag{2}
\]
The constant in \(O(d)\) can be uniform at the polynomial heights in question. The full-rank part of that proof gives \((d+1)^d V/p^e\) with its actual prime divisor; the deficient part covers each intrinsically \((d-1)\)-dimensional scaled flat by \(O((CR)^{d-1})\) pieces, \(R=(V/P)^{1/d}\). The common short integer box has \(\ll2^d V_I/R^{|I|}\) vectors, and each nonzero vector has a nonzero integer dot product by original properness. Its bit height is \(O(\log n)\); hence it has \(O(1)\) bank prime divisors. This gives precisely the second term, with only singly exponential or \(d^{O(d)}\) prefactors. If \(R\) is bounded, use the main proof's harmless normalization; in all applications below \(R\) grows. Chebyshev's dyadic prime count gives the first term \(\ll P^{1-e}/\log P\).

Apply (2) to any GAP containing a portion of \(H\). Every such actual lag has a genuine selected \(p^e\) dividing it, and each selected prime has at most \(L|H|/P\) recorded names, including those excluded by the strides of this GAP. This use of the sieve is uniform in the chosen GAP; it is not an old prime average applied to a prime-dependent family of boxes. A union over the \(O(d)\) exceptional primes therefore costs \(Ld|H|/P\). In particular no proper fixed-rank box of volume \(O(|H|)\) can contain a fixed fraction of \(H\), **even at depth one**, since \(|H|\ge n^{1+\delta-o(1)}\gg P\) and the first term at depth one retains \(1/\log P\).

This gives quantitative restrictions by combining [Reiher–Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5) and [Green–Ruzsa, Theorem 1.1](https://arxiv.org/pdf/math/0505198). Put \(K_0=|H|^3/E_2(H)\). The former supplies a subset of size \(\gg K_0^{-1/2}|H|\) with difference doubling \(O(K_0^4)\), hence sum doubling \(O(K_0^8)\) by Plünnecke. The latter covers it by a proper GAP of rank \(d\ll K_0^{32}\log(2K_0)\) and volume \(\exp(O(K_0^{32}\log^2(2K_0)))|H|\). If necessary normalize the strides using the actual coefficient vectors, as in the main square-fibre proof. Uniformly for the slowly growing ranks here, pivot and cofactor determinants are bounded by \(O((d+1)!V)\) by the coefficient box. Reducing free coordinates modulo the pivot determinant and using a grid larger than the set of \(O(2^d V)\) forbidden nonzero short difference vectors keeps true points, properness, and polynomial height, since \(d\log d=o(\log n)\).

It follows that eventually
\[
 \begin{array}{ll}
 K_0>(\log\log n)^{1/100}, & e\ge1,\\
 K_0>(\log n)^{1/100}, & e\ge2 .
 \end{array}                                                   \tag{3}
\]
For the first assertion, otherwise both the volume multiplier and \(d^{O(d)}\) are \((\log n)^{o(1)}\), so the \(1/\log P\) factor wins over the BSG loss, and the deficient-rank term is much smaller. For the second, \(d\le(\log n)^{0.32+o(1)}\); the deficient-rank gain has logarithm \(\gg (\log n)^{0.68-o(1)}\), which beats the volume and rank prefactors, while the full-rank prime term saves a fixed power. The finitely many excluded primes (or \(O(d)\) for growing rank) use the original per-prime count, not an assumed clean auxiliary model. These are actual inverse obstructions, not fixed-power savings from arbitrary subpower doubling. For example an ordinary interval up to \(V\) of polynomial height restricted to numbers divisible by some \(p\asymp P\), with \(V/P\) a fixed power, has cardinality \(\asymp V/\log P\) (bounded divisibility multiplicity) and additive energy \(\gg |H|^3/\log P\). This abstract example explains the first-depth logarithmic term; it is not an example of a true cubic excess.

## 3. Adaptive true third-root score apertures and the normalized cycle price

Suppose an early true chord \(U\) has been seen and one root \(x\) of its opposite-time chord has been specified. Permit a different score aperture \(\mathcal P(U,x)\) chosen **at that point**, before the other root \(y\) or its true lag is seen. A true hit \(t=U-U'\in\mathcal P(U,x)\) forces \(f(y)\) into a translate (or reflection) of that actual aperture. Thus if every translate/reflection has genuine single-root occupancy at most \(L K_*\), the number of hit true directed chord-pair instances is
\[
                        \ll Lm n K_*.
\]
Every true \(t\) can attach at most \(L\) original large-prime labels; supplying the other actual quartet, as required by the original octet, costs at most \(Lr\) further choices. The full-shell cost is therefore \(Lrm nK_*\), genuinely small against \(T\) when \(K_*\ll n^{-\eta}(m/n)(\tau^2/s)\). A statement about the proportion of **labels** needs appropriate multiplicity: if one label gives just one fortuitous adaptive-window hit, it is not charged as all its \(r\) physical realizations. If every certified label gives \(\gg r\) hits, the same upper applies to their shell mass.

For a fixed-rank score box of volume \(V\) and longest side \(\ell\), valid \(K_*\) is \(V/\ell+V^{1/3}\) by [the long-axis cubic occupancy theorem](https://github.com/Su-long-ai/math/blob/e7179578/notes/support-fixed-rank-long-axis-cubic-occupancy.md). For an ordinary interval of width \(W\) and a true physical raw dyadic shell \(x,y\asymp N\) in the monotone tail, it is \(1+W/N^2\); for an ordinary score AP its cube-root length bound also applies. A menu chosen before the unexposed mate can be paid by summing the actual occupancies. An arbitrary menu chosen after seeing its hit does not fit this argument.

The same reasoning on the actual **normalized** cycle: after three complete true rows of one exact \(C\) and a specified fourth-row raw head, a predicted aperture for its upper score pays \(L K_*\) for the upper mate. Once its exact upper score is fixed, the other true chord has at most \(L\) lifts at the fixed \(C\). Therefore the physical leaf count before normalization is \(L n K_*m_C^3\). Sum with \(m_C^{-2}\) and use \(\sum m_C\le m^2\) to get the exact scale
\[
                         \ll L n m^2 K_* .
\]
The numerator and denominator here belong to the same pre-prime row inventory; unnormalizing the formula does not preserve the bound. If a true extra head is already independently specified, the factor \(n\) disappears. Late metadata can be an input only if fixing it has not incurred an additional uncontrolled sum; for example arbitrary unseen late-prime assignments cannot be smuggled into the aperture. Similarly the stronger [preselection two-slot norm bound](https://github.com/Su-long-ai/math/blob/3cff454e/checkpoints/original-octet-pair-menus-before-spectral-selection.md) applies to its fixed physical pair tests and bounded-degree block cover, not to every post-chord shifted constraint on a four-root lag.

**What remains.** Equation (1) strengthens the actual \(H\) energy enough for (3) to matter near maximal energy, but the existing hypotheses still only give a subpower or polynomial-energy deficit through \(r/m\) and the shell normalization. A fixed short menu or suitable long-axis container cannot cover a substantial part of the true pair stock in the displayed windows; no such menu has been forced for arbitrary actual \(H\). Do not infer an unrestricted signed trace upper from one of these genuine conditional absolute charges.
