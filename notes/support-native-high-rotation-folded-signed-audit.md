# Independent audit: one genuine high rotation on an original native quotient

This checks [the main note at 0a671f85](https://github.com/Su-long-ai/math/blob/0a671f850c90642261eb989432eea8bbb94d5766/checkpoints/original-native-nonprincipal-with-one-true-high-rotation.md) on its actual signed octets, with a separate finite regression. The result is a native nonprincipal lower **after one more real angle from the very same high band**. This audit does not turn it into an unrotated result at the exponent-only near-full threshold.

## 1. Exact signed identity and the original physical budget

The selected ordered row is \(E=(x,y,z,w)\) with actual scores \(U=f(x)-f(y)\), \(R=f(z)-f(w)\), and \(C=U-R\), with unchanged \(C\) in its mate \(E'\). Retain one static four-colouring, giving each ordered slot a different colour. After true score injection modulo the chosen prime \(p\), an equality of a raw root across the two rows can occur only in the same slot. From \(U\equiv U'\), \(R\equiv R'\) the other root of its chord must also coincide by injection, hence \(t=U-U'=R-R'=0\). Thus all \(t\ne0\) matches have genuinely eight distinct raw roots. This does not deduce any depth-one valuation or require that every original prime be score-injective before the stated screening. That screening and the later typical-prime bound on the extra large spectrum each exclude only a power-small part of the same bank, so can be made simultaneously.

Use the genuine real symmetric band \(\Omega\) with probability \(\nu=1_\Omega/\mu\) and real even \(c_t=\mathbb E_\nu e(t\theta)\). At fixed \(p\) use each original matching block \(b=(C,U\bmod p)\), with nonnegative own-row weight \(b_E=c_Uc_R\) and positive \(c_C\), and let
\[
 u(t)=\sum_{b}\sum_{\substack{E,E'\in b\\U_E-U_{E'}=t}}c_C b_E b_{E'},\qquad W=\sum_tu(t).
\]
Then \(\widehat u(s)=\sum_b c_C|\sum_{E\in b}b_Ee(U_Es)|^2\ge0\) exactly. At each block Jensen gives \(\sum_tu(t)c_t\ge\tau^2W\) from the individual *positive* \(c_{U_E}\), not from a sign restriction on \(c_t\).

The two relevant transforms are distinct:
\[
 J(s)=\sum_tu(t)c_t e(ts)=\mathbb E_{\theta\in\Omega}\widehat u(s+\theta),
 \qquad
 \widehat v(s)=\sum_tu(t)c_t^2 e(ts)=\mathbb E_{\gamma\in\Omega}J(s+\gamma).
\]
The first is the full original signed reading on the chosen physical board. The second is a **positive-coefficient** smoothing of that first reading using one further real angle. The equality in the second formula uses the original signed \(c_t\) once already in \(J\), and then the additional *same* symmetric law contributes \(c_t\) again. It neither retains just the positive edges nor substitutes \(\lvert c_t\rvert\) for \(c_t\) in \(J\). Equivalently \(c_t^2=\mathbb E_{\theta,\gamma}e(t(\theta-\gamma))\), so \(\widehat v\ge0\) pointwise. Here two angles certify positivity of the intermediate coefficient sequence, but the final additional evaluation uses **one** new \(\gamma\); the integration inside the original coefficient remains part of \(J\).

At \(s=a/p^{j+1}\), the native factor is exactly \(e_{p^j}(a(t/p))\), since \(p\mid t\) on the original board. After selecting \(\gamma\), the factor \(e(\gamma t)\) is the common real diagonal row gauge \(e(\gamma U_E)\overline{e(\gamma U_{E'})}\). No new modulus or per-edge angle has been selected. As \(0\le J\le W\), an average \(\ge\lambda W\) implies a proportion \(\ge\lambda/2\) of the very same \(\Omega\) reaches at least \(\lambda W/2\). The exact zero lag contributes the same fixed \(u(0)\), because \(c_0=1\). Nonzero lags with trivial digit are still different physical records; no claim that the digit-zero fiber is exactly the \(t=0\) fiber follows.

## 2. The exact place of folding and the exponent check

Put \(W_2=\sum_t v(t)\) and \(\eta=\tau^4\). Weighted Cauchy gives \(W_2\ge\eta W\), then
\[
 \sum_tu(t)c_t^4\ge W_2^2/W\ge\eta W_2.
\]
With the actual difference law \(\Delta=\theta-\gamma\), \(\mathbb E_\Delta\widehat v=\sum_tu(t)c_t^4\), so Jensen gives \(\sum_z v^{*k}(z)c_z^2\ge\eta^k W_2^k\). The literal integer convolution is nonnegative, and at least half this bound survives after retaining the actual frequencies with \(c_z^2\ge\eta^k/2\). These frequencies have count \(\le4/(\mu\eta^{2k})\) by Parseval on the original circle using \(\sum c_z^4\le\sum c_z^2=1/\mu\). Their nonzero bounded-height integer values have only \(O(1)\) prime divisors in the superlinear bank; divide by the bank size and pay a subpower Markov loss. This step does not assume that the **whole** integer convolution support has small size, nor that different retained \(z\) remain different modulo the digit conductor.

For \(q=p^j\), put \(A_q(d)=\sum_{z/p\equiv d\bmod q}v^{*k}(z)\) on the finite digit group. Then
\[
 \frac1q\sum_{a\bmod q}\widehat v(a/p^{j+1})^{2k}
       =\sum_{d\bmod q}A_q(d)^2
       \ge \frac{\eta^{2k}W_2^{2k}}{4B},
 \qquad B=1+L/(P\mu\eta^{2k}).
\]
The equality uses the **folded convolution** (which is the convolution of the folded nonnegative kernel), not the square sum of the literal \(v^{*k}(z)\) before folding. The lower retains a subset of **positive** convolution units, so aliases preserve it. Folding \(u(t)c_t\) instead can combine opposite true signs in a single residue; a nonnegative continuous transform does not imply its Fourier coefficients are nonnegative.

The principal term is exactly \(W_2^{2k}/q\). The two strict margin conditions in the main note ensure this is at most half the displayed lower, giving the stated nonzero \(a\) by a maximum over the remaining points. With \(\rho=1+\delta/2,\ V=n^{1-b},\ j=2,\ k=\lceil4/\delta\rceil\), the two exponents are \(2\rho-16kb\) and \(3\rho-3+\delta+8b-32kb\). Both are positive for \(b<\delta^2/1000\) with fixed margin. The weight costs are \(12b\) in \(W\), another \(8b\) in \(W_2\), and at most \(16b+1/k\) in the nonprincipal extraction. Thus the lower exponent \(4+\delta/2-36b-1/k>4\) is valid, and the \(Ln^4\) absolute \(t=0\) upper cannot carry this signal under those hypotheses. Standard divisor-counting remains uniform for slowly growing \(k\le\log n\), because literal scores in the \(k\)-fold convolution still have polynomial height. A nonzero \(a\bmod p^j\) need not have full order \(p^j\); the finite fixture below happens to show primitive examples at both depths.

## 3. Actual regression, including signed alias cancellation

[GitHub Actions run 48626172557, job 149437371877](https://github.com/Su-long-ai/math/actions/runs/48626172557/job/149437371877) ran the [full exact-root fixture at 43511d0f](https://github.com/Su-long-ai/math/blob/43511d0fe24531449bc0bda13e8914a8d1edf900/experiments/support-original-four-weighted-spectral-chords.js). It found and fixed a single static colour assignment and then enumerated **every** matching physical pair for that fixed board, without selecting signs of \(c_t\). The input is \(f(x)=x^3\), \(A=[1,28]\cap\mathbb Z\), \(p=29\), and \(\Omega=[-h,h]\) on the real circle with \(h=0.56/28^3\). Cubing is injective on the actual score residues at this \(p\). A direct 513-point sample of the actual \(F\), with Lipschitz error at most half the mesh times \(2\pi\sum_{x\in A}x^3\), certifies \(\min_{\Omega}|F|>16.46>n/2\). The true Fourier coefficients are \(c_t=\sin(2\pi th)/(2\pi th)\) for \(t\ne0\) (and exactly \(1\) at zero).

The positive inner chord and level ranges \([1/2,1)\) give 1,152 physical rows and 1,152 exact-zero matches. All six nonzero matches have eight distinct actual roots; four have positive \(c_t\) and two have negative \(c_t\). At digit \(24\bmod29\) two **different** exact lags, with mutually disjoint physical lifts, contribute opposite signs:
\[
 \begin{array}{c|c|c|c}
 t&t/p\bmod p&c_t& (E;E')\\ \hline
 5742&24&0.864683\ldots&(1,4,16,10;\ 3,18,9,15)\\
 20880&24&-0.0608735\ldots&(21,2,26,20;\ 13,24,22,28).
 \end{array}
\]
The difference is \(18p^2\), so this is actual alias cancellation in the same first digit of the same native \(p\), not a sign mismatch on two unrelated banks. In contrast the \(v(t)\) version has both coefficients positive.

The fixture checks literal integer convolution versus convolution after folding and the full finite Parseval identity at \(j=1,2\). It checks the unchanged \(J\) average on the **same real arc** against \(\widehat v\) by separate Gauss-free quadrature, with certified second-derivative error below \(3\times10^{-8}\), at the nonprincipal unit choices \(a=6\bmod29\) and \(a=327\bmod29^2\). It evaluates one actual \(\gamma\) in the band realizing the signed reading in each case, and separately retains the unrotated value. In this finite example the exact-zero lag remains numerically dominant, and the full selected convolution's good part happens to occupy all its digit names at the proof cutoff. The finite run tests the physical identities and the difference between signed cancellation and nonnegative folding. It is neither a counterexample nor an empirical claim of the asymptotic excess or principal-term separation.
