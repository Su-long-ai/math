# Every nontrivial Mellin character of the genuine four-root resultant at the original prime

**Proved.** Let \(R=(x-a)(x-b)(u-a)(u-b)\) on two genuine unordered distinct binary pairs. At an odd prime, the matrix \(\rho(R)\) for **every nonprincipal multiplicative character**, extended by zero, is an \(O(p)\)-norm operator plus one vertex-separable kernel of entrywise magnitude at most \(p^{-1/2}\). The rank-one term really occurs for characters of order \(>2\). It stays power-small on the *original sparse weighted corpus*: its contribution scales with the actual masses, not the size of the ambient plane. The theorem holds regardless of the two raw binary scores. This is a uniform raw multiplicative result; it does not identify the original signed \(H,Q\) lower with one of these tests.

## 1. Normal form, boundary rows, and the one rank-one term

Use \(v=((x-u)/2)^2,w=((a-b)/2)^2\) and centers \(s=(x+u)/2,t=(a+b)/2\). Their original resultant equals \(d^4-2d^2(v+w)+(v-w)^2,\ d=s-t\). For the quadratic character \(\chi\) the [Paley compression](support-raw-quadric-resultant-paley-compression.md) already proves the sharper \(p\)-norm estimate without a remainder. Assume now \(\rho^2\ne1\), put \(\mu=\bar\rho\chi\), let \(G(\theta)=\sum_{x\ne0}\theta(x)\psi(x)\), and \(c=G(\chi)\mu(1/4)/G(\bar\rho)\), \(|c|=1\). Both \(\mu,\mu^2\) are nontrivial.

Expand \(\rho(R)=G(\bar\rho)^{-1}\sum_{\zeta\ne0}\bar\rho(\zeta)\psi(\zeta R)\) and use the [bare additive normal form](support-true-raw-resultant-additive-spectral-normal-form.md). In center frequency \(\xi\) and normalized gap frequency \(\eta\to\nu\), at \(\eta\nu\ne0\) the answer is
\[
 M_\xi(\nu,\eta)=c\,\mu(\nu)\mu(\eta) g_\xi(1/\nu-1/\eta).
\]
Writing the inverse-frequency difference as \(z\), the convolution kernel is
\[
 g_\xi(z)=\mu(z)\sum_{d\ne0}\bar\mu^2(d)\psi(-d^2/z+\xi d)\quad (z\ne0),
 \qquad g_\xi(0)=\mu(-1)G(\bar\mu).
\]
Indeed for \(\eta\ne\nu\), substitute \(\zeta=(\eta-\nu)/(4d^2)\), and note \(\eta-\nu=\eta\nu z\). At \(\eta=\nu\ne0\) only \(d=0\) survives the original frequency constraint; changing \(\zeta\) to \(-\eta^2/(4\zeta)\) gives exactly the stated diagonal.

For the Fourier transform with sign \(+\), change \(b=d^2/z\), and then complete the quadratic sum in \(d\). For \(\tau\ne0\) this gives exactly
\[
 \widehat g_\xi(\tau)=G(\chi)\chi(\tau)
     \sum_{b\ne0}\rho(b)\psi\!\left(-(1+\xi^2/(4\tau))b\right).
\]
The subtracted \(d=0\) contribution cancels \(g_\xi(0)\). This is at most \(p\), and it is **zero**, not larger, if the last additive coefficient vanishes. At \(\tau=0\),
\(\widehat g_\xi(0)=p\,{\bf1}_{\xi=0}g_\xi(0)\). Inverse indexing on the nonzero line is a permutation and the two outer multiplicative factors are gauges. Therefore all nonzero-by-nonzero gap-frequency blocks, after removing that one constant-frequency eigenspace, have operator norm at most \(p\). This only uses complete one-dimensional Gauss sums.

At precisely one zero among \(\eta,\nu\), the entry equals
\(c\mu(\eta-\nu)\sum_{d\ne0}\bar\mu^2(d)\psi(\xi d)\). Its magnitude is at most \(\sqrt p\), and it vanishes when \(\xi=0\). Such a row and column each have operator norm at most \(p\). At \(\eta=\nu=0\) the entry is zero because \(\mu\ne1\). Thus the entire regular part, including these boundary rows, has norm at most \(3p\).

Track the remaining exceptional term rather than claiming a false \(3p\) bound for the full uncentered kernel. It occurs only at \(\xi=0\) and is \(c g_0(0)\mu(\nu)\mu(\eta)\) on \(\eta,\nu\ne0\). Undo both normalized gap transforms and the center transform. The resulting physical kernel is
\[
 {c g_0(0)G(\mu)^2\bar\mu(-1)\over p^2}\ \bar\mu(v)\bar\mu(w)
 \quad(vw\ne0).
\]
Its coefficient has magnitude exactly \(p^{-1/2}\), the factor \(p^{-1}\) from the constant center projector included. On the *actual square gaps* its vertex gauges are simply \(\rho(v)\rho(w)\). Consequently after dividing \(R\) by \(vw\) the remainder is an honest constant. The argument above never normalizes a zero gap. Ordered physical presentations count each unordered pair at most twice; if kept as distinct rows they must be absorbed in the fold weights (or incur the factor two on the complete ordered-pair norm).

## 2. Original weights, cosets, and what is not supplied

Apply the actual old first-prime dictionary and nonzero opposite exact-score divisor bound from the additive result. Let \(W_S,W_T\) be the total old weights and \(B_S,B_T\) the largest sums at a genuine unordered binary pair. Without any average over \(p\), \(\rho\), either score, or any artificial shift,
\[
 \|\big(\sqrt{b_i b_j}\rho(R_{ij})\big)\|_{\rm op}
 \le 3p\sqrt{B_SB_T}+p^{-1/2}\sqrt{W_S W_T}.                         \tag{1}
\]
The second term vanishes from this estimate in the separate quadratic case (where \(p\) replaces \(3p\)). For any positive dyadic subsets with comparable per-vertex weights, old \(p\asymp n\), \(N_S,N_T\ge n^{1+\eta}\) and \(B_S/W_S\le n^{o(1)}/N_S\) (likewise \(T\)), (1) saves a fixed power over the original positive scale. Multiplication of each entry by a separately chosen unit row and column factor preserves the bound. An arbitrary later edge character does not.

In particular for **any** subgroup \(H\le\mathbf F_p^\times\), of any index, and arbitrary source and target scalars \(a_i,b'_j\ne0\), the true positive mass of
\[
 R_{ij}\in a_i b'_j H
\]
is \(1/[\mathbf F_p^\times:H]\) times the total nonzero mass, with absolute error at most
\(3p\sqrt{B_SB_TW_SW_T}+p^{-1/2}W_S W_T\). Expand the indicator in characters trivial on \(H\); the sum of absolute Fourier coefficients is one. This is **additive** accuracy for very rare cosets, not a relative estimate when the main term is smaller than the error. It allows endpoint-adaptive cosets because each character contributes actual vertex gauges. More generally any supplied test in the multiplicative group is paid at its normalized Fourier \(\ell^1\)-cost. For instance intervals in any fixed discrete-log coordinate cost \(O(\log p)\) by the finite geometric progression formula. The zero resultant cannot be in a multiplicative coset and is treated separately by literal common-root counting.

None of this changes the arity or kind of the original old operator: its actual \(\Delta C\), Mellin \(W_\square\), changing \(\Sigma\)-difference denominator, independent polarized leaves and their physical pads must still be respected. A fixed suitably thick *Cartesian* receiver for one bare resultant phase is now available for all its characters. A main-proof transfer to such a receiver has not been proved.

[Regression](../experiments/check_support_true_raw_resultant_all_mellin.js) independently evaluates the raw physical kernel, both gap Fourier transforms including all zero cases, the inverse-frequency Gauss reductions and the exact phase of the single surviving bias on actual square gaps. It uses finite complex arithmetic to test the derivation, not to replace it.
