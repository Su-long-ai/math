# Power-near-unit true angular spectrum: sampled Bernoulli inverse on almost the entire cubic alphabet

**The unrestricted eighth moment is open.** This is an inverse theorem and an absolute upper for the genuine continuous high-angle mass at a specified power distance from the *maximum*. It does not assume that this extremely high layer carries a fixed fraction of the original eighth moment. Write $F=\sum_{x\in B}e(f(x)\theta)$ for a fixed integral cubic on $m$ actual roots of polynomial height and let
\[
  \Omega_\eta=\{\theta:\ |F(\theta)|\ge (1-\eta)m\},\qquad
  \rho=|\Omega_\eta|,\qquad \eta=m^{-a},\quad a>0\text{ fixed}.
\]
Here $\rho$ is polynomially large in the weak sense $\rho\ge m^{-O(1)}$: a sufficiently short interval about zero of width comparable to $\sqrt{\eta}/(1+\max_{x,y}|f(x)-f(y)|)$ works. Fix any $b$ with $\rho\ge m^{-b}$. For any fixed loss $\varepsilon>0$, there is a single translated proper integer progression of effective rank $1\le r\le\lfloor2b/a\rfloor$ and coefficient volume
\[
                    V\ll_{a,b,\varepsilon} m^\varepsilon \rho^{-1}\eta^{r/2}
\]
containing the scores of **all but $O(m^{1-c})$ actual raw roots**, for $c=c(a,b,\varepsilon)>0$. The rank-zero case contains at most the fixed cubic degree many actual roots and is impossible for large $m$. Uniformity in the root heights is needed for polynomially small source measure and using the ensuing arithmetic root receivers; the sampling/finite family argument itself only uses the true score alphabet.

**Original theorem being applied.** [Tao–Vu, arXiv:0902.2357v2, Definition 1.1 and Theorem 1.10, pp. 1 and 5](https://arxiv.org/pdf/0902.2357v2). This is the inverse theorem for independent *lazy signed Bernoulli coefficients on fixed vectors*, not a statement about iid draws of true four-root lags. We first build sampled true vectors and then, separately, apply their theorem to a fixed successful list. A polynomial lower on an unrelated unsigned numeral count would not be its hypothesis.

**Bridge and proof.** Choose one uniform true anchor $X_0$ and $N=\lfloor \eta^{-1}\rfloor$ independent uniform true roots $X_i$, independently of it. On the fixed integer list $v_i=f(X_i)-f(X_0)$ run the Tao–Vu walk with sign variable probabilities $(1/4,1/2,1/4)$ at $(-1,0,1)$. Its one-factor transform is $K(v,\theta)=(1+\cos(2\pi v\theta))/2\ge0$; its return probability at zero is exactly the integral of the full product, and is the maximum atom by Fourier positivity. Conditional expectation over $X_i$ gives a true $N$th power; Jensen over $X_0$ then yields
\[
 {\bf E}\,P_{1/2}(v)
 \ge\int_{\Omega_\eta}\Big((1+|F(\theta)/m|^2)/2\Big)^N d\theta
 \gg \rho .
\]
As $P_{1/2}\le1$, a proportion $\gg\rho$ of random lists have return probability $\gg\rho$. Neither the anchor nor a root phase is chosen anew at every angle.

Choose $k=\lfloor N^{1/2-s}\rfloor$ with small fixed $s>0$ and take the smallest integer $d>b/[a(1/2-s)]$. The success probability bound satisfies the strict theorem threshold $P_{1/2}(v)>C_0k^{-d}$ for all sufficiently large $m$. The theorem furnishes a proper symmetric GAP $Q$ of rank $\le d-1$ with volume $\le P_{1/2}(v)^{-1} k^\tau$ for arbitrarily small fixed $\tau>0$ and $Q_{1/k}$ containing all but $O(k^2\log k)$ of the sampled entries, with constants depending on the fixed theorem parameters. Only the rank, volume, dilated containment and exception count are used here; no identification of the eventual proper generators with particular actual chords is required. Remove inactive axes of $Q_{1/k}$; each remaining one divides the volume by a factor $\gg k$. By taking $s$ and $\tau$ sufficiently small (all denominators and $a,b$ fixed), the effective rank is at most $\lfloor2b/a\rfloor$, and its volume is at most the value claimed above. This argument uses the actual effective rank, not the nominal rank before deleting short axes. One handles a limiting value of $b$ depending asymptotically on $m$ by taking a fixed upper envelope and then an arbitrarily small slack; no uniform-in-all-$a$ rank bound is asserted.

Why does this capture **the true population**? Before drawing any sample, bound the number of different **traces on the actual root alphabet** of all possible translated real-step progression containers of the indicated rank and polynomial coefficient lengths. Enumerate integer side lengths up to the volume bound (only polynomially many choices at fixed rank). For each fixed shape, each possible membership $f(x)=z+\sum_{j=1}^r u_j g_j$ is an affine hyperplane in the $r+1$ real parameters $(z,g_1,\ldots,g_r)$; the list over all $x$ and all coefficient vectors $u$ has polynomial size. At any parameter point the full set of incident hyperplanes is determined by their common affine flat, which is cut out by at most $r+1$ independent equations from the same list (including the whole space for the empty list). Therefore only polynomially many exact equality patterns, and hence root-membership traces, can occur. This argument does **not** require a bound on the numerical steps, choose them from sampled vectors, or assert that the final properization preserves an individual generator. Any one missing at least $N^{-s}$ of the genuine root probability has, on independent $X_i$, probability $\le\exp(-cN^{1-s})$ of missing only $O(k^2\log k)$ samples, by the binomial tail. Union bound is $o(\rho)$. Thus at least one successful list avoids all false sample fits. The same reasoning works with independent true single chords and freezes a real anchor only after proving the pair population statement. The original fixed-anchor version above already suffices.

**Arithmetic consequences.** Let $T=\int|F|^8,\ W=m^8/T,\ G=T/m^4$. The obtained container necessarily has
\[
   V\gtrsim W,\qquad V\ge m^{\,2+1/r-o(1)} .
\]
The first follows by counting the fourfold sum of actual captured scores inside the rank-$r$ box: its eighth moment is $\gg_r m^8/V$ and at most $T$ by inclusion of true records. The second is the [coefficient-uniform fixed-rank cubic root count](original-fixed-rank-cubic-score-prime-quotient.md). For rank one on an actual ratio-extremal input the [hereditary raw-projection argument](original-robust-modular-progression-four-root-receiver.md) strengthens this to $V\gg G^3 m^{-o(1)}$. Thus, with some one actual rank $r$ as above,
\[
       \rho\ \le\ {m^{o(1)}\,\eta^{r/2}\over \max\{W,m^{2+1/r}\}},
\]
with $m^{3}$ replaced by $\max(m^3,G^3)$ in the ratio-extremal rank-one arm. Here the subpower statement for the **bound** is obtained by running the fixed-loss result at arbitrarily small fixed loss; the near-total capture exponent may shrink with the loss. This rules out a given continuous high-angle mass if **every possible rank** violates its own inequality. It does not assert that the lowest-volume or highest-rank arm occurs.

For example if $T=m^{5+\delta}$ with $\delta>1/2$, the rank-two branch now costs $\eta/m^{5/2}$ rather than $\eta/W$ (the former is a fixed-power smaller). Rank three and higher cost at most $\eta^{3/2}/W$, rank one costs at most $\sqrt{\eta}/m^3$ on any input and at most $\sqrt{\eta}/G^3$ on the hereditary input. These are absolute bounds on the full-circle near-maximum population, not assumptions on selected modular winners or a suppression of ordinary mid-amplitudes. Since the captured true subset omits at most $m^{1-c}$ roots, on the *same* original $\Omega_\eta$ its Fourier amplitude is at least its own cardinality minus $\eta m$, by the triangle inequality. This alone need not retain the full eighth moment of an arbitrary original input.

The actual unrestricted eighth moment still has to control sets where most eighth mass comes from amplitudes separated from $m$ by more than an inverse fixed power. Replacing the true near-unit deficit by a generic high-band or a positive modular ledger would invalidate the Jensen scale $N\asymp1/\eta$.
