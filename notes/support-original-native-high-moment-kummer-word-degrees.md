# High moments for actual native Kummer words at near-conditional-degree scale

Independent extension of the split-prime native word audit. The same fixed-source geometry is used throughout. This is a word-count / decoder limit on the actual original proper matched stock, not an unrestricted upper on the eighth moment.

## 1. True fixed-source variables and genuine anchor law

Use a good split prime \(p\equiv1\bmod3\) from the actual one-native bank. The two original positive-like shores \(X=(x_i)\), \(Y=(y_i)\) have the same exact sum and matching first binary residue. Equivalently the fixed balanced old source is \(U=(x_1,x_2;y_3,y_4)\), its real target \(V=(y_1,y_2;x_3,x_4)\). On the actual stock keep the usual noncentral scores, all eight actual raw-score residues distinct, and proper finite transverse secant. Let \(d_U\) denote the actual neighbor count, \(W=\sum_U d_U\), \(N=\#\{U:d_U>0\}\), and \(B\) the standard capped single-score-fibre size. A prescribed target raw-score residue in any fixed slot determines its binary mate's residue, hence at most \(B^2\) first two true roots; its exact complementary binary score is noncentral, so there are only \(L=M^{o(1)}\) true continuations. Thus each variable score appears in at most \(M_0=LB^2\) targets, up to a fixed factor for four possible slots.

For each of \(r\) independent anchors sample two actual roots uniformly from the original alphabet (with replacement), and take the exact integer \(\zeta_j=f(a_j)-f(b_j)\). All these choices can be frozen globally before choosing a typical actual \(p\) or any owner. Let \(v\) be the true single-score law modulo \(p\), \(\mu=v*\widetilde v\) the law of that actual anchor. On the same typical bank,
\[
 p\|v\|_2^2\ll L(1+p/n),\quad
 \widehat\mu=|\widehat v|^2\ge0,\quad
 \sum_\xi\widehat\mu(\xi)=p\|v\|_2^2,\quad
 \max_z\mu(z)\le\|v\|_2^2.
\]
The only arithmetic input for the first inequality is the divisor-averaged true root collision estimate: any two different integer scores can alias at only boundedly many primes in a fixed polynomial-scale dyad, and exact equal scores have bounded root multiplicity. Split primes have positive fixed density in the dyad.

Give target \(V\) the four cubic character letters
\(\chi((f(x_i)-\zeta_j)/(f(y_i)-\zeta_j))\), \(1\le i\le4\), at each anchor. \(\chi\) has exact order three. Declare the entire word nonlive if any literal numerator or denominator vanishes; no formal \(0/0\) convention is needed. Put \(J=3^{4r}\) for the number of full live labels.

A conflict graph joins two targets of one owner when any of their four variable raw residues coincide. Its maximum degree is \(O(M_0)\), and **ordinary greedy** coloring uses at most \(C_0 M_0\) colors. The resulting classes need not have equal sizes. Within one color, every nonzero Fourier mode across any \(k\) distinct targets has a private variable raw residue of valuation \(1\) or \(2\) modulo 3, even though all four fixed-source residues repeat across records. The rational function is not a cube over the algebraic closure. This reasoning uses the actual endpoints at a single fixed owner, not independent artificial target variables.

A complete hybrid sum of the resulting noncube Kummer character against any linear additive character is \(O_k(\sqrt p)\): the private finite nontrivial tame inertia makes the Kummer sheaf a Fourier sheaf, and its conductor is \(O_k(1)\). See [Fouvry–Kowalski–Michel, §8 Lemma 8.1 and Proposition 8.2(1)](https://www.epfl.ch/labs/tan/wp-content/uploads/2018/10/Algebraic-Twists-of-Modular-Forms-and-Hecke-Orbits.pdf#page=58). The extra deleted finite source/target unit holes cost \(O_k(1)\) in a complete sum. Expanding the true \(\mu\) by its nonnegative Fourier coefficients therefore bounds each nonconstant mode under \(\mu\) by
\[
 \epsilon_p=L(p^{-1/2}+\sqrt p/n).
\]
The constant mode misses \(O_k(\|v\|_2^2)\) for the unit holes. Thus each given one-anchor pattern on those \(k\) *distinct real targets* has probability \(3^{-4k}(1+O_k(\epsilon_p))\). For \(r=O(\log n)\) independent actual anchors, all prescribed full words on those \(k\) targets have probability \(J^{-k}(1+O_k(r\epsilon_p))\), uniformly over the prescribed words. Here \(k\) is **fixed**, not \(r\). Any later desire to have distinct physical anchor roots can be enforced after the averaging, since \(O(r^2/n)=o(1)\) under these independent choices.

## 2. Centered moments without a low-degree exception

Fix a particular total word \(\omega\), a source \(U\), and arbitrary complex \(w_V\) with \(|w_V|\le1\), independent of the anchors (allowed to depend on \(U,V,p\)). Put \(I_V={\bf1}_{\{\mathrm{live\ word}(V)=\omega\}}\), \(\pi=1/J\), and
\[
 S_U=\sum_{V\sim U} w_V(I_V-\pi).
\]
For a color of size \(d_c\), put \(a=d_c/J\). Expand the \(2m\)-th moment as \(S^m\overline S^m\), where \(m\) is a fixed integer. In a term with \(j\le2m\) distinct vertices and multiplicities \(a_i\ge1\), each factor \((I-\pi)^{a_i}\) is \(A_{a_i}I+(-\pi)^{a_i}\) with \(|A_{a_i}|\le2\). The joint word estimate in §1 shows that the expectation differs from that of the ideal independent Bernoulli variables by \(O_m(r\epsilon_p\,\pi^j)\): the chosen \(I\)'s contribute their joint \(\pi^{|K|}\) and every omitted singleton still contributes at least one power of \(\pi\). This comparison of terms handles centered complex signs and singleton multiplicities exactly, without assuming their *actual* expectation is zero. In the ideal model any singleton multiplicity does vanish; the aggregate bound there is \(O_m(\sum_{j=1}^m a^j)\). The absolute error across the expansion is \(O_m(r\epsilon_p\sum_{j=1}^{2m}a^j)\). Hence
\[
 \|S_{\mathrm{color}}\|_{2m}\ll_m a^{1/2}+a^{1/(2m)}
              +(r\epsilon_p)^{1/(2m)}a
\]
for **all** \(a\), including \(a<1\).

Use Minkowski across the \(O(M_0)\) colors, not independence of colors. Cauchy and concavity give
\[
 \|S_U\|_{2m}\ll_m
  (M_0 d_U/J)^{1/2}
  +M_0^{1-1/(2m)}(d_U/J)^{1/(2m)}
  +(r\epsilon_p)^{1/(2m)} d_U/J.                     \tag{1}
\]
This needs no equitable-coloring theorem, no lower degree cut and no selection of a large subcolor. In particular, **the middle term may not be suppressed per source when \(d_U\ll M_0J\)**.

## 3. Adaptive aggregate on all original qualified sources

Take an anchor-independent dictionary of \(K\) bounded signed tests. Maximize per \(U\) over all \(J K\) choices of label and test, using the \(2m\) norm cost \((JK)^{1/(2m)}\). Then sum over all sources in (1), using \(\sum d_U=W\) and \(\#U=N\). This yields
\[
 \mathbb E\,\frac{\sum_U\max_{\omega,\mathrm{test}}|S_U|}{W/J}
 \ll_m (JK)^{1/(2m)}
 \left[
  (J M_0N/W)^{1/2}
  +(J M_0N/W)^{1-1/(2m)}
  +(r\epsilon_p)^{1/(2m)}
 \right].                                                     \tag{2}
\]
Thus for any fixed slack \(\sigma_0>0\), take
\[
 J\ \le\ n^{-\sigma_0}\min\{ W/(M_0N),\,\epsilon_p^{-1}\},
 \qquad K\le n^{\sigma_0/10}.
\]
Since \(J\le n^{O(1)}\), choose \(m\) sufficiently large but **fixed**, depending on this slack. The right side of (2) is then power-small, including its last term \((KJr\epsilon_p)^{1/(2m)}\). On the underlying native stock \(N\le n^4\), \(W\gg T/p\), so one may use \(T/(pn^4LB^2)\) in place of \(W/(M_0N)\). Averaging the quantity in (2) over the real split-prime bank, choose one actual anchor family first; Markov then gives the same conclusion for all but a power-small fraction of those primes with slightly smaller exponent. All normalizations are by that prime's **original** \(W/J\), not by an imaginary uniform empirical count over other cells.

The result allows an arbitrary \(U,p\)-adaptive choice of **both** word and test from the declared finite dictionary, even after seeing the anchors. It does not cover new real tests constructed from the realized anchor. **No source, including low-degree sources, has been dropped in (2).** If instead one uses a per-owner high-degree threshold and discards the low-degree tail, only quote normalized relative errors on the retained sources, or count the discarded weight absolutely; multiplying the discarded mass by \(1/J\) without justification is wrong. The direct summation in (2) removes that loss.

For pointwise approximate decoding, use one longer global anchor family and prechoose a prefix length from actual \(p,U,d_U\) before drawing it, with \(J_U\) up to \(n^{-\sigma_0}\min\{d_U/M_0,\epsilon_p^{-1}\}\) (or the trivial empty prefix if below one). Apply the same local bound at each prefix, then aggregate with weight \(d_U/J_U\) or mark a power-small physical minority by Markov. A word leaves \(O(n^{\sigma_0}M_0)\) true targets **only where the degree bound is active**; above the Fourier ceiling the corresponding bound is \(O(n^{\sigma_0}d_U\epsilon_p)\). In particular a fixed common \(J\) near the mean effective degree does not automatically almost decode every high-degree owner. Both estimates concern late word names at the actual old prime; removing this name cost is a separate global problem.
