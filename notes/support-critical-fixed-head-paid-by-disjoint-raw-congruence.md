# One-root raw-congruence screen pays the nonpure critical single-head cubic

**Unrestricted scalar eighth moment OPEN.** This resolves the explicit single-head critical raw cubic in the [prime-late degree gate](https://github.com/Su-long-ai/math/blob/24d698a1e46ace47b620cd99bf3a6ac272262942/notes/support-prime-late-fixed-head-rational-degree-gate.md) on the actual affine-height/hereditary source with the original chord square-function gain. A different second head is not needed there. It does not assert a uniform absolute \(n^5\) bound for every critical chart without the underlying source estimate.

## 1. The raw modular relation need not match the E8 signs

Work with the actual integral arguments of an original phase \(S(\alpha)=\sum_{x\in A} e(\alpha F(x))\) and \(T=\int|S|^8\ge n^{5+\delta},\ M\le n^{C_0}\). Suppose the original extremal square-function bound (5) of [the affine-height primitive-chord reduction](https://github.com/Su-long-ai/math/blob/dd53d9b/notes/extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes) holds:
\[
 \left\| \sum_{m\ge n^\eta} U_{m,\mathrm{score}}^2\right\|_2^2
      \le L\big(T n^{-c_0}+n^4\big)
\tag{1}
\]
for the phase of the true nonzero ordinary chord differences divisible by \(m\), some fixed \(\eta,c_0>0\), and \(L=n^{o(1)}\). One uses the bound with a small subpower loss and any fixed \(n^\eta\) threshold covered there. No new arithmetic phase is substituted.

Select one true slot \(z\) and two **different disjoint** slots \(x,y\). For each actual \(z\) give a list of at most \(L\) moduli \(m\) and a prescribed residue \(c(z,m)\) if desired. In the application below \(c\) depends only on \(m\) and the fixed change of coordinates; this scope suffices. Count original eight-root rows where some \(m\ge n^\eta\) in the list satisfies a raw congruence
\[
                        \sigma x+\tau y\equiv c(m)\pmod m,\qquad \sigma,\tau\in\{1,-1\}.
\tag{2}
\]
Here \(\sigma,\tau\) are **not** necessarily the signs of these two slots in the original E8 relation. This case was not part of simply saying \(m\mid F(x)-F(y)\) for an original opposite-sign chord.

For each \(m\), let \(F_m(\alpha)=\sum_{z:\, m\text{ listed}}e(\varepsilon_z\alpha F(z))\), with the original sign \(\varepsilon_z=\pm1\). Write \(S(\alpha,\beta)=\sum_{x\in A} e(\alpha F(x)+\beta x)\). Expand (2) by its exact uniform \(\xi\bmod m\) additive average and use the actual eight-root equality at \(\alpha\). Take absolute value only after this expansion of the nonnegative count. The two marked factors have absolute values \(|S(\alpha,\pm\xi/m)|\), since changing the particular slot sign just conjugates that factor with the corresponding sign change of \(\beta\). By AM–GM and the symmetric full \(\xi\)-average their product is bounded, on average, by
\[
 \frac1m\sum_{\xi\bmod m}|S(\alpha,\xi/m)|^2
       =\sum_{\substack{x,y\in A\\m\mid x-y}}e(\alpha(F(x)-F(y))).
\tag{3}
\]
The modulation for \(c(m)\) has modulus one and is dropped. The right side is \(\nu_m+Z_m\), where \(\nu_m=O(n)\) comprises exactly the genuine **zero-score** terms, including the true diagonal, and \(Z_m\) is the real phase of the other ordinary raw-gap pairs. It is essential not to count the diagonal \(n\) once for every arbitrary modulus in the square function. The selector has \(\sum_m |F_m(\alpha)|\le Ln\) pointwise because a true \(z\) has only \(L\) names. Thus the total zero-score cost is bounded by
\[
 L n^2\int |S|^5\ \ll L n^{7/2}T^{1/4}
\]
using the original \(E_4=\int|S|^4\ll Ln^2\) by the nonzero cubic gap divisor and the zero-pair cap, and Hölder interpolation of powers 4 and 8. This saves a fixed power for \(T\ge n^{5+\delta}\).

For the other terms, \(m\mid x-y\) implies \(m\mid F(x)-F(y)\) on the same raw arguments, so the **nonnegative Fourier coefficients** of \(Z_m\) are bounded by those of \(U_{m,\mathrm{score}}\). Because both phases are real, this compares the \(L^2\)-squared norm of \(\sum_m |Z_m|^2\) with (1), even though it is not a pointwise comparison. The \(L^8\) norm of \((\sum_m |F_m|^2)^{1/2}\) is \(\ll L T^{1/8}\): after expansion any original ordered pair of selecting roots has at most \(L\) common listed moduli, so its nonnegative Fourier coefficients are at most \(L\) times those of \(|S|^2\). Cauchy in \(m\) and Hölder with the other five raw phases bound this part by
\[
 \|(\sum |F_m|^2)^{1/2}\|_8
 \|(\sum |Z_m|^2)^{1/2}\|_4\, T^{5/8}
 \le T n^{-c}
\]
for a fixed \(c>0\) after subpower factors. This proves the raw-congruence screen for any signs in (2), keeping the original exact true octets. It is not an arbitrary prescribed residue of a cubic chord, and does not require reflection of the alphabet.

### Two true selecting slots and arbitrary-sign raw gap gcd

The same lemma permits a list from two ordered disjoint physical slots \(z_1,z_2\), with \(c(m)\) still fixed at each modulus. Now \(F_m\) is their true two-sign phase, and \(\|(\sum |F_m|^2)^{1/2}\|_4\ll L T^{1/4}\) by the same coefficientwise argument on two-root tuples (\((|S|^4)^2=|S|^8\)). Four remaining root phases have \(L^2\) product norm \(T^{1/2}\). So the off-diagonal argument is unchanged in its \(T\) exponent. The zero-score term is bounded by \(Ln^3\int|S|^4\ll Ln^5\), since the two-root selector menu gives \(\sum_m|F_m|\le Ln^2\). In particular one can take the divisors of any nonzero polynomial-height exact integer function of two other roots. Thus two **disjoint** actual raw gaps/sums with any fixed auxiliary signs may be required to share no power-sized divisor even when neither auxiliary orientation matches its original E8 signs. This conclusion does not cover overlapping roots, selectors using three or more slots, or arbitrary residue predictors that change with the selector. If a tested selector gap is exactly zero, that case is a separate actual raw alias, not an infinite modulus menu.

## 2. Apply to the actual single-head critical chart

For fixed \(\kappa=-3a^2\ne0\), \(a\in\mathbf Z\setminus\{0\}\), the remaining critical normalization for three actual signed roots \(A,B,C\) is
\[
 r=A+B\ne0,\quad W=A-B,\quad
 C=-2a-\frac{3r}{4}Y^2,\quad W=(C-a)Y,\quad Y=u/b,\quad (u,b)=1,\ b>0 .
\]
These are exact identities of the actual physical root differences, not tests of an unrelated chart. At \(C=a\) or \(Y=0\) the root \(C\) has one fixed value; remove those values by the ordinary one-root bound. Otherwise integrality of \(W\) gives \(b\mid C-a\); integrality in \(4(C+2a)b^2=-3ru^2\) gives \(b^2\mid 3r\) and hence **\(b\mid r\)**, including at 3 where \(2e-1\ge e\) for \(e\ge1\). Therefore
\[
 \gcd(W,C-a)=|C-a|/b,\qquad \gcd(r,C-a)\ge b .
\]
At least one is \(\ge \sqrt{|C-a|}\). In the range \(|C-a|\ge n^{2\eta}\) a modulus in the divisor menu of the one other actual root \(C\) imposes the raw congruence on the two real \(A,B\) slots. These are disjoint slots, regardless of their original signs. In the remaining short interval for \(C\) there are \(O(n^{2\eta}+1)\) true values; each contributes \(\ll T^{7/8}\) by Hölder on the other seven phases. Choose fixed \(\eta>0\) small. This is again negligible with a fixed power.

For a fixed affine change from original root variables to the integral depressed ones, say \(A=\sigma_1(Dx+c)\), \(B=\sigma_2(Dy+c)\) with fixed nonzero \(D\), each of the raw congruences on \(r,W\) gives (2) in the original lattice modulo \(m/\gcd(m,D)\), with a constant depending only on the modulus and shift, and the forbidden modulus loses at most the fixed \(|D|\). One may place all such modulus images from divisors of the actual \(C-a\) in the subpower list. If the affine coefficients are permitted to drift with the input height, a large common content must **not** be silently spent in this transfer; the displayed \(\kappa\) and affine change are fixed, or the argument starts in the already-normalized lattice where (1) holds. The raw critical condition depends only on the actual single quartet, so the removal is unary on that shore.

## 3. The inherited old weights and scope

On the [same shallow prime bank](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-pooled-wholly-shallow-literal-sidon-bank.md) the retained positive mass is \(\gg T/(LQ)\) and the old witness is \(\gg W/(LQ)\). The above original \(T n^{-c}\) payment is negligible on both those scales when \(Q=n^{a+o(1)}\) is chosen sufficiently small after \(c\), as allowed there. On the [same bihead board](https://github.com/Su-long-ai/math/blob/c5b24ffb/checkpoints/original-bihead-private-prime-shifted-cubic-board.md), the probability loss of any one distinguished edge in the checkerboard is \(\ll LQ n^{-c}\) after normalization by \(NU^2w_0^2\gg T/(LQ)\). With bounded \(r,t\) before \(Q\), the union of its \(rt\) edges is negligible against the signed floor \((LQ)^{-rt}\). These are positive mass screens before any later fresh phase; there is no assertion that deleting that mass would preserve a near-self new-prime signed lower of unspecified scale. The extensions can be formed on the cleaned stock by the same marginal-degree pruning.

Combined with the [nonpure rank-one and degree-six price](https://github.com/Su-long-ai/math/blob/f94a727d3414a318abc68d4def31203b468eca69/notes/support-nonpure-degree-six-head-rational-carriers-paid.md), this pays all supplied fixed-head rational curves through raw degree 8 by a **single head** on this hereditary input even for rational critical \(\kappa\). This does not yield an unconditional absolute single-critical-head version without (1), nor supply any menu on the original excess. It is not a new signed lower.

[Regression](../experiments/check_support_critical_head_disjoint_raw_congruence.js): 20,912 exact critical signed rows, 20,896 with all raw absolute values distinct, both large-divisor outcomes, and 280 finite tests of (3). The regression does not stand in for (1) or the weighted lower-transfer ledger.
