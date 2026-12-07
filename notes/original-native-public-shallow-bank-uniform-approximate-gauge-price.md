# A short public shallow probe bank obstructs approximate separated fits on every dense physical subgraph

**Main theorem OPEN.** The [deterministic nonflat-rectangle bound](https://github.com/Su-long-ai/math/blob/92ffc08560e6923141d5875c3b0b977a63321b85/checkpoints/original-native-nonflat-rectangle-supersaturation-and-palettes.md) has a constant-resolution phase consequence, even in the presence of the old coupled phase. Fix a genuine eligible \(p\mid t\). There exists **one list of \(O(\log p)\) fully active shallow frequencies depending only on \(p\)** (and the stated allowable order threshold), not on \(C\), the alphabet, boxes, subgraphs, or either vertex's fits. Whatever unit background \(b(E,F)\) is placed on the physical edges, at most \(LW/\sqrt R\) of the original weighted edges can simultaneously fit this list at fixed small RMS error by per-frequency independent arbitrary separated phases. The background is the same across the list and may even be chosen after seeing it. In particular it can be the old winning mode on its admitted edges.

## Projective separation on the genuine two-coordinate group

Put \(\mathcal G=\mathbf F_p^+\times\mathbf F_p^\times\). Draw indices from ordinary full Haar, deleting \(\alpha=0\) and tame orders below \(p^{1-\epsilon}\) for any fixed \(0<\epsilon<1\). The removed fraction is \(\ll p^{-1}+p^{-\epsilon+o(1)}\), by summing the at most \(p^{o(1)}\) eligible divisors of \(p-1\). For every \(g\ne0\) the remaining average of \(\omega(g)=e_p(\alpha g_1)\chi(g_2)\) has absolute value \(o(1)\), by full Haar orthogonality. Therefore one can choose \(k=O(\log p)\) such ordinary high-order frequencies with
\[
             \max_{0\ne g\in\mathcal G}
             \left|k^{-1}\sum_{j=1}^k\omega_j(g)\right|\le \tfrac12 .
\]
Indeed Hoeffding on the real and imaginary parts and the union bound over \(p(p-1)-1\) elements give positive probability (and the first success in any deterministic enumeration defines a bank). This is the elementary abelian character-sampling argument related to [Alon–Roichman, Random Cayley Graphs and Expanders](https://web.math.princeton.edu/~nalon/PDFS/exp1.pdf); we use the direct calculation for the *restricted* law and do not apply a geometric spectral theorem to an unverified physical input. On this fixed bank, for every scalar \(c\in S^1\) and nonidentity \(g\),
\[
              \left(k^{-1}\sum_j|c\omega_j(g)-1|^2\right)^{1/2}\ge1.
\tag{1}
\]
One should not instead condition all Mellin characters to have exact order \(p-1\): they all take value \(-1\) at the sign element, so a coupled background could hide that element projectively. Retaining high but not necessarily maximal orders implements the required centering.

## Uniform approximate obstruction, with no independence of post-selected edges

Let \(L(E,F)=(H',I)\) on the original physical unit chart. Given arbitrary complex unit potentials \(u^j_E,v^j_F\) for each bank frequency, accept an edge when
\[
 \left(k^{-1}\sum_j|b(E,F)\omega_j(L(E,F))-u^j_Ev^j_F|^2\right)^{1/2}<1/4.
\tag{2}
\]
If all four edges of a rectangle are accepted, take the alternating product, using inverses on the two reverse traversals. The predicted products are exactly one. By the product triangle inequality for units, Minkowski in the normalized coordinate \(L^2\) gives a distance strictly less than one for the observed curl from the constant vector one. But the observed curl is \(c\omega_j(g)\) with one scalar background curl \(c\) and one genuine \((H',I)\) curl \(g\). By (1), \(g\) must be the group identity. Thus this hit graph is flat, without any need to turn approximate angles into numerical endpoint names or to integrate higher cycles. The deterministic positive rectangle theorem gives \(O(m_D^{3/2})\) edges in each actual box, hence \(LW/\sqrt R\) original weight **simultaneously for every** subgraph and fitted phase array. An arbitrary coupled nonnegative cap on the old edge weights also costs at most this *absolute* mass. This is not the invalid claim that an upper normalized to the surviving mass stays unchanged at arbitrarily low density.

For any actual subgraph with retained weight \(W_G\) much larger than that cap, optimize the separated correlation *independently for each* \(j\) (absorbing a constant phase in one shore). Outside a set of at most the stated cap the squared fit error averaged over the bank is at least \(1/16\). Since a squared unit error is at most four, a positive absolute fraction of the bank has optimal correlation bounded by \((1-c_0)W_G\) for an absolute \(c_0>0\) once \(W_G\) exceeds twice the cap. One bank works even if the subgraph and common background are fitted **after** the bank is known. This statement is about robust nonseparability on actual weight: it does not give an above-noise signed *lower*, a power saving for each chosen frequency, or the global \(n^5\) price.

[Whole-group finite probe test](https://github.com/Su-long-ai/math/blob/40349d3475cf02b47aaffe2188c6e7835cc02e41/experiments/check_native_shallow_projective_probe_bank.js) exhausts the nonidentity labels at six primes and checks the exact sign alias for maximal-order-only characters. With 192 chosen high-order probes at each prime the largest absolute empirical bias found was below 0.391. The proof for arbitrary large ordinary primes is the concentration argument, not this finite fixture.