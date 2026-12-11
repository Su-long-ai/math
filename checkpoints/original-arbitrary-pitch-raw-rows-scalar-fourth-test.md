# A fourth-moment test of third differences: an actual eighth-moment upper for many arbitrary-pitch rows

Let \(f(x)=A_3x^3+B x^2+Cx+D\), \(A_3\ne0\), be fixed. Suppose the actual \(n\) roots can be partitioned into \(K\) sets, each a subset of an integer progression \(r_i+d_i[1,H]\), \(d_i\ne0\). The offsets and pitches can be unrelated, repeated or non-coprime. Holes and individual complex coefficients \(|w_x|\le1\) are allowed. Empty rows can be discarded and singleton rows can be assigned pitch 1. Write \(N_0=KH\) for the capacity, not the actual cardinality. As usual \(L\) denotes an arbitrarily small power of the polynomial height; an inefficient cover with enormous \(H\) is unnecessary.

For \(F(\theta)=\sum_{x}w_x e(f(x)\theta)\) and \(T_j=\int_{\mathbb T}|F|^j\),
\[
 T_{12}\ll L N_0^8\left({n^3\over H^3}+{n^2\over H}\right),\qquad
 T_8\ll L n N_0^4\left({n^3\over H^3}+{n^2\over H}\right)^{1/2}.
 \tag{1}
\]
There is no near-unit, large-band, prescribed score host or pitch-distribution hypothesis. In particular \(N_0\ll n\) and \(H\asymp n^{1/2}\) give \(T_8\ll L n^{23/4}\), strictly below \(n^6\). For \(N_0\ll n,\ H\ge n^{1/3+\epsilon}\) there is a fixed-power saving over \(n^6\). At \(H\asymp\sqrt n\) the same is true for \(N_0/n\le n^\kappa\) if \(\kappa<1/16\). These are bounds for the whole physical eighth moment, not just an upper on a thin set of frequencies. The endpoint \(n^5\) for arbitrary roots is **not** established.

## 1. An actual positive test on each row

Use the finite cyclic group of order \(P=8H+1\). On its embedded interval \([1,H]\) place \(g_{i,\theta}(j)=w_{r_i+d_i j} e(f(r_i+d_i j)\theta)\) at the assigned roots only, zero elsewhere. Let \(Q_i(\theta)=\|g_{i,\theta}\|_{U^3}^8\) with normalized counting measure. The cube form is nonnegative and \(Q_i\ge|\mathbb E g_i|^8\), by the three Cauchy–Schwarz inequalities for the cube norm. Thus
\[
 Q=K^{-1}\sum_i Q_i\ \ge\ |F/(KP)|^8.
\]
Every nonzero cube term has all eight integer indices inside \([1,H]\). Its three cyclic shifts lift uniquely to signed shifts \(a,b,c\) of size \(<H\); the opposite shifts agree as integers since each edge difference lies in \((-H,H)\) and \(P>2H\). Its Fourier frequency is exactly \(\pm 6 A_3 d_i^3 abc\), independent of the offset. The zero frequency has absolute coefficient \(O(1/H)\), since a nonzero term requires a zero shift if \(abc=0\). For any nonzero integer \(u=abc\) with \(|u|<H^3\), the coefficient at \(6 A_3d_i^3u\) has absolute value \(\ll L/H^3\): at most \(O(\tau_3(|u|))\) signed triples and at most \(H\) possible bases, normalized by \(P^4\). These are counts of actual cubes in the original row's subset, not an assertion that independent signed frequencies all occur.

## 2. Use the *fourth*, not the eighth, scalar measure

Write \(V_h\) for the number of original ordered four-root records with difference \(f(x_1)+f(x_2)-f(y_1)-f(y_2)=h\). Fourier coefficients of \(|F|^4\) have absolute values at most \(V_h\); \(V_0\ll Ln^2\) by the ordinary unweighted binary divisor estimate, including its exceptional centered sum. The [arbitrary-step true binary window lemma](original-heavy-score-layers-in-arbitrary-progressions.md) gives
\[
 \sum_{h\in b+q[1,W]} V_h\ll L n^2(n+W^{2/3})
\]
by fixing the \(x\)-pair and imposing the translated window on the \(y\)-pair. This applies to *every* \(q=6A_3 d_i^3\), even for a highly composite pitch or a common raw dilation. Thus for every row individually
\[
 \int |F|^4 Q_i \ll (L/H)V_0+
        (L/H^3)\sum_{|u|\le H^3}V_{6A_3d_i^3u}
       \ll L(n^3/H^3+n^2/H).
\]
The plus sign in this expression denotes an upper; the raw weights can be complex, and no signed quantity was replaced by a positive lower. Average in \(i\), use the preceding positive lower for \(Q\), and then \(T_8\le \sqrt{T_4 T_{12}}\), \(T_4\le V_0\). This proves (1).

## What this isolation buys

An arbitrary collection of roughly \(\sqrt n\) genuine rows of roughly \(\sqrt n\) possible indices can have independent shifts and pitches and no prescribed global step, yet its full moment has a fixed power gain. For example the single common-step hypothesis of congruence recombination is unnecessary. When the raw difference set is already unusually small, the older restricted Hua estimate or direct interval Hua can be stronger; (1) does not require it to be small. Conversely general sparse sets need not have a good row cover at all. Applying the singleton cover to (1) does **not** give the main conjecture.

The scalar background \(n^2/H\) includes true zero-shift cubes; it is not legitimate simply to remove those before applying Jensen to a general spectral amplitude. The \(n^3/H^3\) term is the short-window part of the positive binary estimate, not a claim of random spacing of the different rows. A useful successor would replace the rowwise expectation by a physically supplied and better-paid mixed-row nonzero test, or prove an inverse that supplies viable rows from an excess on the dispersed middle layer.

**Verification.** [Exact fourth-test Actions run](https://github.com/Su-long-ai/math/actions/runs/48835225054/job/150160048025) at source `a545ce79` counted all physical cubes, both actual four-root and six-plus-six-root moments and their contraction, for 16 roots, sparse rows of repeated/composite pitches `2,6,10,6`, pure and nonpure cubics, unweighted and signed. There were 288 original cubes per case and nonzero original scalar hits, with no spectrum switchover. Independently the [third-difference extension](https://github.com/Su-long-ai/math/blob/01f3c46794ac3bc3d25740280011ca4b089193c3/notes/support-iterated-cubic-growth-high-rank-obstruction.md#4-true-third-differences-pool-many-separated-physical-pitches) proves a two-row bound for sufficiently many different pitches and permits row lengths below the single-row threshold; its [own regression](https://github.com/Su-long-ai/math/actions/runs/48835115616/job/150159660444) used 3,969 genuine mixed-rank cubes. Neither test is a numerical proof of the asymptotic statement.
