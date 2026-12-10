# Physical high moments carry the positive-dyad walk past the quadratic support threshold

**Scope.** Independent audit/extension of [the positive-spectrum and physical-walk checkpoint](https://github.com/Su-long-ai/math/blob/aec59c882016f95dfc1dedd7ba61e5a5313162a5/checkpoints/original-positive-dyad-excess-and-physical-walk-flattening.md). The unrestricted scalar eighth moment is OPEN. Keep the *same* extremal physical alphabet, dominant band and symmetric first-mass dyad there. Let \(T=T_8(A)\), \(t=\log_n T\), \(\sigma=(1+\gamma)/4\), \(W=\sum_Dr_dc_d\), \(P(d)=r_dc_d/W\), \(a_j=\|P^{*j}\|_2^2\), \(e_j=-\log_n a_j\), \(m=\sum_D r_d=n^\alpha\), and \(L=n^{o(1)}\). All convolutions below are on the integers; all circle integrals are normalized Haar.

## Verified starting point

The signed first-mass argument only discards nonpositive readings and tiny positive readings: their contribution in absolute value need not be small for the former, but discarding them increases the remaining sum. The dyad selected by the resulting first mass has \(W\gg V^2/L\); the four true positive gap weights \(r_d\) give \(T_D\ge\mu W^4\) by Jensen, and coefficientwise domination gives \(T_D\le T\). The filter does not restrict the entire circle integration for \(T_D\). The translate interpolation in the checkpoint uses the extremal exponent \((5+\gamma)/4=1+\sigma\) *after* the square root across the two sides. Its two truncations at \(a_{j+1}/4\) cost at most half the exact physical overlap; no cyclic orthogonality or no-alias assumption is needed for that identity. These steps check in their stated hereditary scope. The finite samples below alone do not prove an asymptotic excess or the extreme-subalphabet normalization.

## An improved two-set overlap on the same genuine measurements

For \(X\subset\mathbb Z\) finite nonempty let \(b_u=|f(A)\cap(u+X)|\); injectivity identifies this with the number of true physical roots. Write \(E(X)=\|1_X*1_X\|_2^2\), \(T_{2k}=\int|F|^{2k}\). Plancherel and Hölder give, for every integer \(k\ge2\),
\[
 \sum_u b_u^2=\int |F|^2|\widehat{1_X}|^2
 \le T_{2k}^{1/k}|X|^{1+1/k}.
\]
Here interpolate \(\widehat{1_X}\) between \(L^2\) and \(L^\infty\). For \(k=4\), interpolating between \(L^2\) and \(L^4\) instead saves the actual additive-energy defect:
\[
 \sum_u b_u^2\le T^{1/4}|X|^{1/2}E(X)^{1/4}.
\]
Indeed \(\int|\widehat{1_X}|^{8/3}\le |X|^{2/3}E(X)^{1/3}\). Even the first \(k=4\) bound improves the quadratic support wall to \(8-t\) when \(t<6\); the higher-\(k\) formula allows \(2k-\log_n T_{2k}\), but does **not** on its own supply a power improvement for every near-sixth-power eighth moment.

Write \(R_X=\sum b_u^2/(n^2|X|)\). Since \(\sum b_u=n|X|\), exact interpolation gives \(\sum(b_u/n)^{1+\sigma}\le |X|R_X^\sigma\). In particular in the original two-set inequality the two factors normalize separately:
\[
 {1\over W}\sum_D r_dc_d |X\cap(Y-d)|
 \ \le L\sqrt{|X||Y|}\,(R_XR_Y)^{\sigma/2},\qquad
 R_X \le \min\{1,(n+L|X|)/n^2,
       (T E(X)/(n^8 |X|^2))^{1/4}\}.                 \tag{1}
\]
Neither translate set has to be the same, and neither is an auxiliary residue group.

## Doubled-time feedback, not just a bound on the number of labels

For dyadic level \(X=\{u\le P_j<2u\}\) above the genuine truncation, positivity gives \(u^4 E(X)\le a_{2j}\) by convolution and squaring. The contribution of its side of (1), apart from the common \(T/n^8\), is at most
\[
 u |X|^{1/2-\sigma/4} E(X)^{\sigma/8}
 \le (u\sqrt{|X|})^{1-\sigma/2}a_{2j}^{\sigma/8}.
\]
Sum over \(O(\log n)\) levels, using \(\sum u^2|X|\le a_j\). For \(P_{j+1}\) use its own levels and \(a_{2j+2}\). The two truncation errors are absorbed exactly as before. Thus for each fixed \(j\)
\[
 \sqrt{a_{j+1}/a_j}
 \le L (T/n^8)^{\sigma/4}
 \left({a_{2j}a_{2j+2}\over a_j^2 a_{j+1}^2}\right)^{\sigma/8}.
                                                               \tag{2}
\]
Because \(2j,2j+2\ge j+1\), both corresponding energies are at most \(a_{j+1}\). In particular
\[
 {a_{j+1}\over a_j}\le L\,[T/(n^8 a_j)]^{\sigma/2},
 \qquad
 e_j\ge (8-t)-(8-t-\alpha)(1-\sigma/2)^{j-1}-o(1).        \tag{3}
\]
This makes the improvement explicit with no level-set conjecture. If \(t=5+\delta+o(1)\), the barrier is \(3-\delta\); for a mere lower bound \(T\ge n^{5+\delta}\) it is **not** legitimate to replace the actually measured \(t\) by \(5+\delta\) in this barrier. When \(\mu^{-1}\le n^{8-t-\rho}\), (3) and \(a_j\ge\mu\tau^{2j}\) force \(\tau\le n^{-c\rho/\log(2/\rho)+o(1)}\) for \(0<\rho<1\). Equivalently, for this first-mass dyad a band amplitude \(V\le n^{1-\rho/8}\) with fixed power slack already forces a power-small coefficient, since \(\mu^{-1}\asymp_L V^8/T\).

At \(j=2\), the true first convolution still has \(a_2\gg T/(Lm^4)\). Combining its exponent upper \(4\alpha-t+o(1)\) with (3) gives
\[
  \alpha\ge { (1-\sigma/2)t+4\sigma \over 3+\sigma/2}-o(1)
     \ \ge\ {7t+8\over25}-o(1).
\]
Use \(t\le6+o(1)\) from the true fourth-moment divisor bound and \(|F|\le n\) to pass to \(\sigma\ge1/4\). For actual \(t=5+\delta\), this is \(43/25+7\delta/25\), an improvement of \((1-\delta)/50\) over \((17+3\delta)/10\). This is a **lower** bound on one real full-excess repertoire. A wide low-coefficient repertoire still permits the known estimates; it does not prove that the original eighth count is at most the target.

## Reproducible checks

[Raw Node regression](https://github.com/Su-long-ai/math/blob/70086c20fd0ee494813f01638080932b4b689089/experiments/check_true_cubic_positive_dyad_walk.js); [independent GitHub Actions run](https://github.com/Su-long-ai/math/actions/runs/48516594928). The output emits roots, polynomial, true scores, band, modulus, alias flag, every chosen gap, occurrence count, folded and integer octets, per-step common-overlap and truncation data. The \(2^{18}\)-cell continuous-band check uses the centered Fourier sum's Lipschitz bound, exact full-cell cosine integration, a boundary-union allowance and an explicit floating-point safety margin (numerical, not formal directed rounding). Only comfortably interior dyadic readings are retained in that check; the discrete calibration separately uses its full winning dyad. One must not read the aliased cyclic walk as an integer walk.

| roots, polynomial | true integer eighth | no-alias clock / eighth | clock 31 eighth | continuous positive gap subset: true fourth / upper on Jensen RHS |
|---|---:|---|---:|---|
| \(1,\ldots,5;\ x^3\) | 7885 | 512 / 7885 | 25235 | 1350 / 244.58 |
| \(2,\ldots,6;\ x^3-7x\) | 12289 | 1024 / 12289 | 14785 | 96 / 26.56 |

At clock 31 the first example's *same chosen* true \(T_D=168\) becomes \(576\) when folded. The second example has a genuine repeated nonzero difference of 84; its chosen \(T_D=96\) happens to remain 96 despite aliasing of the full count. This is why distinct labels, physical multiplicity, full eighth and filtered fourth are recorded separately.
