# Complete native-residue benchmark for the center-conditioned Möbius baseline

**This is a local finite-field obstruction, not a construction of large exact integer rosters.** At the actual native residue \(t=0\) of a nonzero exact level with \(p\mid t\), for the pure cubic and the same genuine calibrated Möbius map, the complete true residue geometry already attains the \(1/p\) baseline at fixed two centers. Its Fourier excess over that baseline is small uniformly over every prescribed residual value. This does not assume a random model or replace the calibrated line/planes with arbitrary affine coordinates. It also gives no new lower on the original integer **weighted** sample.

## 1. Model and conclusion

Work over \(\mathbb F_p\), \(p>3\) sufficiently large, with \((x,y;u,v)\) on the genuine pure cubic level
\[
                    x^3-y^3-u^3+v^3=0.
\]
For either shore use the physical coordinates \((B,S,a,b,P=ab,X=a^2+b^2,K)\) and their genuine calibration from [the bilateral note](support-three-bilateral-mobius-forecasts.md). Restrict rowwise to the open chart with four distinct nonzero roots, \(B,S,a,b,K,P+3SB\ne0\). Define \(\Theta=K/16,\ A=\Theta J\), and the true dual target coordinates
\[
 D=B,\quad Z=\frac{K P}{2P+6SB},\quad H=D^2+Z,\quad
    S_{\rm dual}=\frac K{32}(X+P^2/Z+Z).
\]
Let \(\Omega_{\theta}\) be the complete left roster with \(\Theta=\theta\ne0\), and \(\Lambda_h\) the complete right roster with \(H=h\). Write \(S_0=|\Omega_{\theta}|\,|\Lambda_h|\). The literal residual on this product is
\[
      R_{EF}=2\theta B_E D_F-\theta h-A_E+S_{\rm dual}(F).
\]
Uniformly for all such \(\theta,h,r\),
\[
    \#\{(E,F)\in\Omega_\theta\times\Lambda_h:R_{EF}=r\}
                    =\frac{S_0}{p}+O(p^{5/2}).                     \tag{1}
\]
In particular for **thick complete** center bins \(S_0\asymp p^4\) this is a relative \(O(p^{-1/2})\) error for every value, not just mean-square cancellation. On the native residue shell it is not possible to obtain a proportionately large surplus just from same-level identity and the two genuine prescribed centers.

## 2. The two complete vertical Fourier sums

On the source fix both \(B\ne0\) and \(K=16\theta\), and put \(C_0=B(8B^2-3K)/6\). By the actual cubic identity and the exact line formula,
\[
 P=BS+C_0/S,\quad X=K-3S^2-3B^2,\quad
 A=\frac{B^2S^2}{2}+\frac{C_0^2}{8S^2}
      +\frac{2BC_0-B^2K+4B^4}{8}.
\]
Given \(S\), the physical quadruples are reconstructed by the two square roots of \(X+2P,\ X-2P\) (these are \((a+b)^2,\ (a-b)^2\)); a possible collision or zero is removed by the open chart. For each fixed \(B,K\), their normalization is therefore a union of bounded-degree finite covers of the \(S\)-line, with at most \(O(1)\) components. There is no live vertical component at a constant \(S\). The additive rational function \(A\) has a nonzero pole of order two at \(S=\infty\), whose orders after pullback are bounded and positive. In characteristic larger than the uniform degree bound it cannot be an additive Artin–Schreier function up to a constant. Summing over the smooth normalizations, and handling finitely many removed or singular points, the standard Weil bound gives
\[
  \left|\sum_{E\in \Omega_\theta:\, B_E=B} e_p(-\xi A_E)\right|
                      \ll\sqrt p,\qquad \xi\ne0.                   \tag{2}
\]
If a component lies entirely in a removed divisor discard it; otherwise the omitted preimages cost only \(O(1)\) by bounded degree. The same reasoning permits any fixed-degree **unary rational Kummer factor** in these sums; the additive pole is not canceled by multiplication by a tame rank-one sheaf.

On the target fix \(D\ne0,h\), and \(Z=h-D^2\ne0,\ c_0=8D^2\). For \(K\ne 2Z,8Z\), the genuine relation
\[
  S^2=\frac{(c_0-3K)(K-2Z)}{6(8Z-K)},\qquad
  P=\frac{6ZSD}{K-2Z}
\]
gives again bounded-degree normalized covers, now of the \(K\)-line. The target dual intercept is the following rational function of \(K\):
\[
 S_{\rm dual}=\frac K{32}
 \left(K+Z-3D^2
 +\frac{(c_0-3K)(K-2Z)}{6(8Z-K)}
       \left(-3+\frac{36ZD^2}{(K-2Z)^2}\right)\right).
\]
At \(K=\infty\) its leading term is \(-K^2/64\), nonzero independently of \(D,h\). Consequently the same Weil bound \(O(\sqrt p)\) holds for the generic vertical target score. The \(K=2Z\) value would force \(SD=0\), excluded. At \(K=8Z\) only the case \(c_0=24Z\) is possible, and it gives \(P=DS\); then \(S_{\rm dual}\) is a quadratic in \(S\) with coefficient \(K(-3+D^2/Z)/32\). If this vanishes we use a trivial \(O(p)\) bound for that vertical; it requires \(Z=D^2/3\), hence \(D^2=3h/4\), at most two \(D\)'s for fixed \(h\). In total
\[
 \left(\sum_D
  \left|\sum_{F\in\Lambda_h:\,D_F=D}e_p(\xi S_{\rm dual}(F))\right|^2
    \right)^{1/2}\ll p,\qquad \xi\ne0.                            \tag{3}
\]
The source norm is also \(O(p)\) by (2). These proofs do not use any real sign hypothesis, and explicitly retain the extra characteristic-\(p\) \(K=8Z\) component not allowed on the strict real chart.

Finally the paired term \(e_p(2\xi\theta BD)\) is one-dimensional finite Fourier of counting-operator norm \(\sqrt p\). Thus each nonzero additive coefficient of the cardinality in (1) is \(O(p^{5/2})\), by (2)–(3). Fourier inversion introduces a factor \(1/p\), so the error in (1) is still \(O(p^{5/2})\). The argument uses pure unary rational Kummer factors if needed, not an arbitrary genuine pairwise native Mellin interaction.

## 3. Physical chart holes and existence of thick bins

For clarity one can impose the eight-root-private cross comparisons and the live horizontal **raw denominators** of the underlying source/target recuts and still get the same one-sided relative upper for generic centers. For all but \(O(1)\) target center values \(h\), each fixed source row forbids only \(O(p)\) target rows in \(\Lambda_h\) by these tests. Indeed each such comparison fixes an actual target root or one of the actual directed gaps of its recuts (equivalently its negative in the opposite orientation). One can also exclude equality of the actual directed scores or exact nonzero two-gap product in the same way. Here are the finite-algebraic details.

The raw affine cone is geometrically irreducible, since the projective Fermat cubic surface is smooth. For each listed target label \(\rho\), the map \((H,\rho)\) is dominant. For a fixed head \(x\), the real fixed-head rational formulas also hold here; with \(B\ne0\) fixed they give \(H=-S^2+O(S)\) as formal \(S\to\infty\), proving nonconstancy at any generic \(x\). The physical plus/minus pair swaps preserve \(H\) at this signed level, so this holds for each literal root. At two fixed generic gaps \(r,s\) with \(r,s,r+s,r-s\ne0\), write the midpoints doubled as \(X_1,Y_1\). The actual score-level equation makes \(Y_1^2=(r/s)X_1^2+O(1)\). At a generic infinity branch \(Y_1\sim\lambda X_1\), \(\lambda^2=r/s\), the linear forms defining \(P\) and \(P+3SB\) both have nonzero leading coefficients, and \(K\) has leading \(4(1+\lambda+\lambda^2)X_1^2\ne0\). Thus \(H\) is nonconstant on a generic fixed \((r,s)\) slice. This proves generic independence for a fixed single gap or a fixed generic nonzero product. At fixed nonzero directed score \(G\) and fixed generic upper gap \(r\), keep its midpoint fixed and let the other gap \(s\to0\); its doubled midpoint \(Y_1\) has a pole because \(Y_1^2=(4G/s-s^2)/3\). Now \(B\sim r,\ P\sim-rY_1,\ P+3SB\sim2rY_1,\ K\sim4Y_1^2\), hence \(H\sim-Y_1^2\). This proves independence for a prescribed score. Both actual recut orientations have the same relation and the same \(H\) (indeed their \(a,b\) exchange), so the checks are for the named real charts.

For any of these bounded-degree maps, the rank-drop locus on the true open chart is a proper algebraic set of dimension at most two, uniformly for sufficiently large \(p\); the displayed nonconstant expansions have bounded separable degrees and give rank two generically. Any fibre of dimension two is contained in the rank-drop set and is one of its surface components, so there are only \(O(1)\) values \((h,\rho)\) with this extra dimension. This follows also directly from elimination with fixed degree, and the degree of the locus bounds the number of its components. Away from their first coordinates \(h\), every fibre has dimension at most one, hence at most \(O(p)\) points by fixed-degree point counting (e.g. a bounded-degree affine curve with a generic nonconstant linear coordinate has finite fibres bounded by its degree, with the constant fibres handled componentwise). For the generic \(h\)'s, the genuine cross-hole mass in the center product is therefore \(O(p^3)\). After such a deletion write \(S_{0,\mathrm{live}}\) for the actual surviving count. Equation (1) then gives the honest one-sided bound
\[
    \#\{\mathrm{live}\ R=r\} \le S_{0,\mathrm{live}}/p+O(p^{5/2}).
\]
At thick centers it follows by averaging in \(r\) that almost all \(r\) are also within \(o(1)\) relatively **below** their live baseline. We make no claim of a corresponding pointwise lower on every rare live value after arbitrary edge deletions.

There are plenty of thick complete bins in this model. For \(p\equiv2\bmod3\), the cube map is a bijection and three genuine roots read the fourth at level zero, so the raw complete level has exactly \(p^3\) rows. Its excluded rowwise divisors contribute \(O(p^2)\) by the same fixed-degree point counting; none vanishes identically. Vertical reconstruction above also proves every center bin is \(O(p^2)\), even when one uses a trivial field-point bound instead of Fourier. Summing over all \(p\) center values, a positive proportion of \(\Theta\) and \(H\) centers each have at least \(c p^2\) rows for a fixed \(c>0\), so one can avoid the bounded exceptional \(h\)'s. This is a **true local residue benchmark at the native \(t=0\) marking**, not an assertion that these complete modular rows lift to a single nonzero exact integer level at polynomial height, or that a given input's \((p,t)\) roster is comparable to a complete residue level.

[Finite regression](../experiments/check_support_mobius_center_shell_baseline.js) enumerates the genuine level for six primes \(29\) to \(101\), verifies the vertical identities, and counts all target \(R\)-residues on thick center bins. At \(p=101\) the native complete chart has 892,000 rows; the two tested genuine center bins have 9,104 and 9,168 rows, conditional mean 826,391, and observed maximum absolute deviation 34,921 before the optional cross-hole deletions. This numerical check is not the source of (1).
