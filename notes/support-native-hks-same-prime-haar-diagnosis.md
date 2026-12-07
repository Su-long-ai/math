# The literal same-prime Hks box: exact fourth-Haar obstruction and sharp-scale unary-gauged lower

**Unrestricted scalar E8 OPEN.** Keep the same prime \(p\mid t\), the *genuine exact crossed lag* \(C\), the actual common old box \(a=G\bmod p=h\bmod p\), and the same literal \(e_p(\xi H)\chi(Hks)\) of [the native crossed Jacobi note](https://github.com/Su-long-ai/math/blob/cec6df5bd4271d2e2a0f34f825e049a89cbbc03b/notes/support-native-h-gap-crossed-jacobi.md). On this very stock there is a nonprincipal signed lower with a common legal unary Mellin twist, but it reaches only the natural Jacobi upper scale, not an excess over it. Furthermore a complete nonprincipal fourth-Haar average is **strictly negative on every live rectangle with distinct folded ratios on both shores**. Any positivity of that exact Haar average comes entirely from old ratio collisions. None of these statements concerns the corrected-discriminant or cofactor-detector kernels.

## 1. Same box and units

Let the four original chords on an actual octet have gaps \(j,r\) on the upper crossed shore and \(k,s\) on the lower one. Their exact score differences within the two crossed shores are both \(C\). Denote the first upper score by \(G\) and the first lower one by \(h\), so the original exact scalar is the common \(t=G-h\) on both old rows; \(p\mid t\) means precisely the crossed common box \(a\). Fix \(p,C,a\), with \(p\nmid C\), and use the true unit punctures \(j,r,k,s,j-r,k-s\). On the genuine crossed shores let \(A=r/j,\ B=s/k\bmod p\), both nonzero and not 1. Then
\[
      \frac{H}{C}=\frac{1}{1-A}+\frac{1}{1-B}-1,\qquad
      Hks=C\,\frac{k^2B}{(1-A)(1-B)}(1-AB).
\tag{1}
\]
All weights below belong to the symmetric absolute co-bin of [the actual same-prime folded alternative](https://github.com/Su-long-ai/math/blob/e4e97de9586efdad05824795ee20c7578b436786/notes/support-crossed-score-ratio-integral-quadric.md#4-what-a-typical-same-native-prime-must-either-supply-or-evade), for which the original two crossed shores really are unilateral after conditioning on \(p,C,a\). Their absolute weights are retained. An arbitrary product of old E/F weights in the other partition need not be crossed-unilateral; no factorization of that type is assumed. The edge \(AB=1\) has \(\chi(0)=0\) and is not part of the live measure. The constituent \(\chi(k^2)\) for nonquadratic \(\chi\) is included in the lower crossed unary gauge, not discarded.

## 2. The fourth-corner word: exact subtraction, not a lower bound

For any fixed \(\xi\), the \(H\) phase has zero alternating sum on every crossed four-corner rectangle, and all other unary gauges cancel from its cycle product. After (1) the sole remaining multiplicative word is
\[
      Z=\frac{(1-AB)(1-A'B')}{(1-A'B)(1-AB')}.
\tag{2}
\]
On the live four-corner domain the denominator is nonzero, and expanding the two products gives
\[
      Z=1\quad\Longleftrightarrow\quad (A-A')(B-B')=0.
\tag{3}
\]
Here \(A=A'\) or \(B=B'\) means a *folded ratio collision*, even if the corresponding physical roots are genuinely distinct. This is not the same as a repeated old row.

Give each live rectangle its actual nonnegative product mass, or further multiply by a fixed nonnegative product of edge masks. The phase mask is independent of \(\chi,\xi\). Such a mask can be arbitrary for this identity, though the Jacobi operator estimate does not allow arbitrary edge masks. Let \(W_\square\) denote the total live rectangle mass and \(Z_\square\) its folded-collision part. Orthogonality of all \(p-1\) multiplicative characters, and subtracting the principal, gives exactly
\[
 \frac{1}{p-2}\sum_{\chi\ne1} \ \sum_{\text{live rectangles}}\mathrm{wt}\,\chi(Z)
     = \frac{p-1}{p-2}Z_\square-\frac{1}{p-2}W_\square .
\tag{4}
\]
In particular the contribution of any individual live off-collision rectangle is \(-1/(p-2)\) times its weight, not zero and not positive. The same equality holds at every additive \(\xi\), even if one excludes its principal mode, since (1) makes the additive fourth-corner word identically zero. The untrimmed left side is the actual Schatten fourth identity for the matrix of (1) with square-root row weights. Removing physical diagonals, chosen old primes, or static repeat masks cannot make its off-*ratio*-alias part positive under this full Haar law. Individual \(\chi\) and averages over a smaller character family are not covered by (4).

## 3. A common unary Mellin calibration reaches the natural lower exponent

For each actual box \(\mathcal B=(C,a)\) at fixed \(p\), let \(\mu_\mathcal B(A)\) be the folded absolute mass of original crossed rows of ratio \(A\). Allowing different left/right unary masks just gives separate \(\mu,\nu\); for clarity use the symmetric box of the cited lower. Fix **any** nonprincipal \(\chi\) and **any** additive \(\xi\), and undo the actual unary factors of (1) by replacing only the permitted unilateral phases. Then twist each row by \(\rho(A)\) and each column by \(\rho(B)\), using one common multiplicative character \(\rho\) at \(p\) for all original boxes. The resulting box sum, up to a unit scalar, is exactly
\[
 S_\mathcal B(\rho)=
       \sum_{z\ne0,1}\rho(z)\chi(1-z)(\mu_\mathcal B*\mu_\mathcal B)(z)
\tag{5}
\]
for multiplicative convolution with counting measure. Write \(W_\mathcal B\) for the live unmasked absolute mass, \(W=\sum_\mathcal B W_\mathcal B\) in this section only, and \(B_\mathcal B=\sqrt p\,\sum_A\mu_\mathcal B(A)^2\). Parseval over \(\rho\) (all characters) gives
\[
 \mathbb E_\rho |S_\mathcal B(\rho)|^2
   =\sum_{z\ne0,1}|(\mu_\mathcal B*\mu_\mathcal B)(z)|^2
   \ge W_\mathcal B^2/(p-2).
\]
The actual complete Jacobi norm gives \(|S_\mathcal B(\rho)|\le B_\mathcal B\) for every \(\rho\). Taking the ratio of these bounds and applying Cauchy over the original boxes proves
\[
       \mathbb E_\rho \sum_\mathcal B |S_\mathcal B(\rho)|
         \ \ge\ \frac{W^2}{(p-2)\sum_\mathcal B B_\mathcal B}.               
\tag{6}
\]
Zero boxes are ignored. Thus one common \(\rho\) works. This is a lower for the sum of absolute box contributions, exactly the aggregation used by the Jacobi upper. If desired they can be made real positive by a constant permissible unary gauge within each box, not by a coupled edge sign. This is not an assertion of a large **ungauged** fixed-frequency sum.

On the diffuse branch of the cited same-prime folded alternative, \(W\gg T/p\) on the actual original stock and \(\sum B_\mathcal B\ll T p^{-3/2+\eta}\). Consequently (6) yields a genuinely nonprincipal \(\gg T p^{-3/2-\eta}\), with the same names \(p,C,a\), axes, actual absolute weights, jointly allowed frequencies and original calibration masks. Any paid post-spectral cut of absolute cost \(Ln^5\) remains negligible if \(p\asymp n^\beta\), \(\beta(3/2+\eta)<\delta\) with slack. On the other hand the matching upper is \(O(Tp^{-3/2+\eta})\). Thus (6) meets the natural scale of that bound as \(\eta\) tends to zero; it gives no excess. It is derived from positive live mass and admissible unary phase flexibility alone, with no additive energy hypothesis on the multiplicative product \(z\).

## 4. A flat comparison and actual fixed-mode examples

For the nontrivial **quadratic** \(\chi\), on the flat test with unit weight at every \(A,B\in\mathbb F_p^\times\setminus\{1\}\), retain all the literal unary factors of (1) instead of calibrating them. The sum is explicitly
\[
     \chi(C)
       \left[1+\chi(-1)-(1+e_p(\lambda)+e_p(-\lambda))\,\mathcal G_\chi(\lambda)\right],
 \quad
   \lambda=\xi C,\quad \mathcal G_\chi(\lambda)=\sum_z\chi(z)e_p(\lambda z).
\tag{7}
\]
Indeed set \(x=(1-A)^{-1},y=(1-B)^{-1}\), both in \(\mathbb F_p\setminus\{0,1\}\). The remaining literal factor is \(\chi((x+y-1)y(y-1))\). Sum the full \(x\)-line first, whose Gauss sum is independent of \(y\), multiply by \(\sum_y\chi(y(y-1))=-1\), then subtract \(x=0,1\). Those two missing terms have sums \(e_p(-\lambda)\mathcal G_\chi(\lambda)-1\) and \(e_p(\lambda)\mathcal G_\chi(\lambda)-\chi(-1)\), respectively. This proves (7) for all \(\xi\), including \(\xi=0\). The flat ungauged sum is only \(O(\sqrt p)\) against a \(\asymp p^2\) live absolute scale. It is a calculation of the local model, not an assertion that the actual sparse physical weights are flat.

Even on actual rows, reversing both directed chords and exchanging their order in **both** crossed shores preserves \(C\), sends \(a\) to \(C-a\), replaces \(A,B\) by \(A^{-1},B^{-1}\), and sends \(H\) to \(-H\) with \(ks\) unchanged. Thus at a self-complementary box, or on the union with its reflected box, if the actual weights and masks are preserved by this involution, the ungauged sum at \(\xi=0\) is exactly zero whenever \(\chi(-1)=-1\). This does not claim an involution for arbitrary one-orientation selected masks.

At a **fixed** quadratic mode, the off-ratio collision character value of (2) can be either sign on genuine private boxes; a flat-model analogue is not needed. For example the true affine family
\[
 (x,y,X,Y)=(m,9m,10m+36,12m+25),\quad f(z)=z^3-2730z
\]
is a crossed shore of exact lag \(-1001\), \(G=-728m^3+21840m,\ A=(2m-11)/(8m)\). Take distinct residues \(m,m'\) with the same \(G\bmod p\), unit \(A,A'\notin\{0,1\}\), \(A^2,AA',(A')^2\ne1\). Use two disjoint actual integer lifts of those residues on each crossed side, so all 16 actual roots can be taken distinct. The four edges keep the same \(p,C,a\), the actual old scalar equality \(p\mid t\) with \(t\ne0\), and the actual live native words. Formula (2) is then a true off-ratio collision value; both quadratic signs occur. These are finite private fixtures and not a positive-density construction on an excess stock.

[Exact and Fourier regression](https://github.com/Su-long-ai/math/blob/112971987fc3bc9f08b665dc8db12a48b6fe09b3/experiments/native-hks-same-prime-haar-diagnosis-check.js): 39 distinct true common-box fixtures, 156 original octuples, 20 positive and 19 negative fixed quadratic off-ratio words, 3,987 exact flat additive coefficients, and 341,026 finite Fourier checks for the genuine folded weights in (5). Nothing here replaces or supplies an excess-sensitive nonprincipal law for a chosen character or a restricted family on the original excess.
