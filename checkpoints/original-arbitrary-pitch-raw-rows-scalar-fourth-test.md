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


## A genuine curved-row extension, with no shared polynomial

One can replace all raw arithmetic rows by rows of *true scalar scores* of any fixed integer degree \(D\ge2\). The polynomials \(P_i(j)\) may vary completely with the row; the only requirement is an actual assignment of each input entry to a distinct index in its row with \(f(x)=P_i(j)\), \(1\le j\le H\). Complex weights are unchanged. This is not a polynomial fit on a pair of already chosen octets. At polynomially bounded \(H\), for \(N_0=KH\),
\[
 \boxed{ T_8\ll_{D} L\, n^2 N_0^4
      \left({n\over H^D}+{1\over H}+{1\over H^{D/3}}\right)^{4/2^D}. }\tag{2}
\]
In particular genuine arbitrary-offset raw quadratic sequences (with unrelated leading coefficients and parameter intervals) have \(D=6\) after applying the fixed cubic \(f\). For total capacity \(O(n)\), length \(H>n^{1/6+\eta}\) is already enough to give a strict power saving over the unrestricted \(n^6\) bound, irrespective of inter-row divisibilities. Their raw values need not be dense in any linear progression. Here the saving can be very small; (2) is neither a fifth-power theorem for this class nor an automatic cover of general inputs.

Indeed use \(U^D\) on the same wrap-free torus. All true nonzero terms lift to actual affine \(D\)-cubes in \([1,H]\): along any edge the signed integer difference is unique, which reconstructs every vertex from the base. Their frequency up to sign is \(D!\operatorname{lc}(P_i)\prod_{a=1}^D h_a\). With all \(h_a\ne0\), each named product of size \(O_D(H^D)\) has \(L_D\) possible ordered signed factorizations. Each has \(\le H\) actual bases. Thus a nonzero atom has weight \(\ll L/H^D\), and the union of the zero-shift faces has weight \(O_D(1/H)\). This remains valid for rational polynomial coefficients: if \(D!\operatorname{lc}=u/v\) reduced then \(v\mid\prod h_a\) on every occupied cube, because its alternating scalar sum is an integer. The resulting Fourier step is the nonzero integer \(|u|\), not the generally rational number \(u/v\), and there are \(O(H^D/v)\) nonzero positive indices at most. If the leading coefficient is irrational there are no nonzero-frequency contributions, since a nonzero integer product times it cannot be an integer. Degree less than \(D\) must not be treated as degree \(D\): lower-degree rows can be separated by their actual degree. When a nonzero atom is present its integer step is bounded by the true score diameter times \(O_D(1)\), so no giant coefficient creates a divisor loss.

Apply the same binary fourth-measure bound on each of these progressions and the true \(T_4\) bound on the zero coefficient. This gives \(T_{4+2^D}/N_0^{2^D}\ll L(n^3/H^D+n^2/H+n^2/H^{D/3})\), with the fixed cyclic-volume factor absorbed in the \(D\)-constant. Interpolate with \(T_4\) at weight \(4/2^D\) to obtain (2). In particular \(D=2\) tests the eighth moment directly; the weights are \(1/2\) for \(D=3\) and \(1/16\) for \(D=6\). Sharpening a rank-one score polynomial to arbitrary degree without storing physical nonzero cubes is not valid.


**Unconditional deletion statement at the appropriate excess scale.** Put \(H\asymp n^\alpha\), choose a fixed \(D\ge2\), and set \(\lambda=\min(D\alpha-1,\alpha,D\alpha/3)>0,\ \theta=4/2^D\). Assume the *true original unweighted count* is at least \(n^{6-\tau}\), and choose \(\kappa>0\) with \(4\kappa+\tau<\theta\lambda\), at polynomial ambient height. Greedily remove the assigned roots of any degree-\(D\) chart on \(H\) consecutive indices that still captures at least \(H n^{-\kappa}\) remaining roots on distinct indices. This process stops in at most \(n^{1+\kappa}/H\) removals, whatever the choices. Its removed alphabet \(B\), with \(b\le n\) roots and capacity at most \(n^{1+\kappa}\), has \(T_8(B)\le L n^{6+4\kappa-\theta\lambda}\) by the non-normalized form of (2), upper bounding \(b\) by \(n\). If \(B\) is empty there is no loss. Otherwise, by positivity and Hölder, at most \(8T_8(B)^{1/8}T_8(A)^{7/8}\) original ordered octets use even one removed root: put a marked \(B\) slot in each possible position, and dominate the resulting integral by Hölder. With a strict margin this is a power-small fraction of the original stock. The leftover alphabet therefore retains \(1-O(n^{-c})\) of the original true octets and is simultaneously sparse on *every* such chart, including charts chosen after the deletion. This gives an actual chart-poor residual without a presupposed global cover, but only at the stated excess, not at all \(T_8>n^{5+\delta}\).

[Higher-degree exact regression](https://github.com/Su-long-ai/math/actions/runs/48836127567/job/150163261271) unfolded two true degree-six charts including a half-index raw quadratic, whose Fourier leading slope was \(45/4\), not an integer. Each produced 512 nondegenerate physical 64-vertex cubes; the test verifies that every occupied alternating sum has the cleared integer period and subsequently checks its contraction with original four-slot weights. A separate integer-valued quadratic row gave slope \(90\). It also reran the exact pure/nonpure cubic-row tests above.


## Incomplete differencing for longer polynomial rows

The degree of the available row need not dictate the number of differencings. Let \(2\le k<D\) be fixed, the actual degree of each scalar polynomial being \(D\), and use the ordinary *one-dimensional* parameter rows of (2). In addition to (2) one has
\[
 T_8\ll_{D}L n^2 N_0^4
   \left(H^{-1}+n^2/H^{k+1}\right)^{4/2^k}.\tag{3}
\]
This version does not require localization of the high-order derivative in a short ordinary progression. It uses integral **divisibility**, and consequently is not an automatic bound on arbitrary wrapped digit charts.

For a row polynomial \(P(j)\) with at least \(D+1\) actual integer-valued samples, Vandermonde interpolation gives a positive integer \(b\le H^{O_D(1)}\) with \(bP\in\mathbb Z[j]\). Rows with at most \(D\) hits instead have total \(U^k\) mass \(O_D(1/H)\) and may be charged at the zero-term price; for example the whole cube sum is bounded by its fraction of supported bases. In the other rows, for nonzero shifts \(h_1,\ldots,h_k\), a true frequency \(v=\Delta_{h_1}\cdots\Delta_{h_k}P(j)\ne0\) forces \(\prod h_i\mid b v\), by the elementary factor theorem for integer polynomial differences, applied successively. There are \(L_D\) possible signed shift tuples, since \(|v|\) is bounded by the true scalar height and \(H\) is polynomially bounded. For each tuple the remaining equation in \(j\) is nonconstant of exact degree \(D-k\), so at most \(D-k\) bases solve it. The normalized mass of every named nonzero atom is therefore \(O(L/H^{k+1})\). The actual zero frequency has at most \(O_D(1/H)\) total mass: charge the zero-shift faces directly and, for each other tuple, at most \(D-k\) zero-producing bases. The true fourth measure has coefficient \(V_0\ll Ln^2\) at zero and \(\sum_h V_h=n^4\) in absolute majorant over all frequencies. Thus \(T_{4+2^k}/N_0^{2^k}\ll L(n^2/H+n^4/H^{k+1})\). Interpolation proves (3). For instance at \(D=6,\ H\asymp n^{1/2},\ N_0=O(n)\), taking \(k=4\) gives \(T_8\ll L n^{6-1/8}\), a larger saving than the full sextic-difference estimate for that longer-row regime. This does not furnish the unknown physical rows on arbitrary \(A\).
