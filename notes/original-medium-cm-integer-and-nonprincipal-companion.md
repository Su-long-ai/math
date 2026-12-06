# A true mixed signal for the full medium-prime elliptic integer, not just its marked factor

Use the [permutation window](https://github.com/Su-long-ai/math/blob/d14ba23dd85c7587d685c020e6b63805f002bdd5/notes/original-medium-prime-cm-permutation-and-single-integer.md) with its *same fixed* multiplier \(m=\ell^j>1\), actual polynomial interval, unary prime masks and original symmetric same-score weights. For each actual pair put \(Z=L_m(N_E/s)=a/b\), \(W=-N_F/s\), \(S=bs,\ U=as,\ V=-bN_F\) and \(I=2(U+V)(UV-S^2)\). At an ordinary measured prime all of these coordinates and the row label \(b\) have their literal original meanings. Allow a prime-dependent character chosen before reading a particular pair.

There exist one common nonzero integer \(\lambda\) of polynomial height, characters \(\chi_p\) with \(\chi_p^2\ne1\), and a **single** branch index \(i=1\) or 2, for which the sum over this same prime bank of \(\log p\) times the original weighted real part of
\[
  1_{p\nmid\lambda}\ e_p(\lambda I)\,
       \chi_p(K^2+1)\overline{\chi_p}^{\,2}(L_i(Z)),
 \qquad K=(ZW+1)/(Z-W),\quad
 L_1=(Z^2+1)/(2Z),\quad L_2=(Z^2+1)/(Z^2-1)
\]
is \(\gg_{\delta,\eta,C}T\log n\). Extend by zero at \(Z=W\), nonunit gates and missing unary factors. The upper corrections depend only on the true original source row and \(p\); the *additive argument is the full actual integer* \(I\), not its factor \(as-bN_F\) or the denominator-free approximation to it. The chosen character and \(\lambda\) do not depend on particular pairs. This lower is not a contradiction to the actual conditional finite-field law.

**Proof.** On the whole good chart
\[
 K^2+1=(Z^2+1)(W^2+1)/(Z-W)^2.
\]
At \(p\mid I\) the two possible branches are \(W=-Z\) and \(W=1/Z\); their respective companion values are exactly \(L_1(Z)^2\) and \(L_2(Z)^2\). The original unary reductions of large order exclude \(Z,W=0,\pm1\) and \(Z^2+1=0\) or \(W^2+1=0\) (the last implies order four); this holds on both twists. The matched CM-multiple primes occur in the first branch with no loss to these gates. The pole \(Z=W\) cannot occur on either live zero branch.

Average the two corrections with weight \(1/2\). On either zero the real part is \((1+\Re\chi_p^2(L_1/L_2))/2\), hence nonnegative, so an unwanted second zero branch never cancels the actual one. Averaging over all characters except the principal and quadratic ones makes this at least a fixed positive constant for large \(p\): off the two ratio classes \(\pm1\) the averaged extra term is \(-2/(p-3)\); at either it is one. Thus, for each \(p\), one character makes the full \(I=0\bmod p\) weighted sum at least a constant times the measured first-branch mass there.

The \(\lambda=0\bmod p\) term now has a genuinely nonprincipal bound. After source and lower unary factors the pure character matrix is \(\overline\chi_p^{\,2}(Z-W)\), a difference convolution of norm \(\sqrt p\) by the ordinary multiplicative Gauss sums. Its zero at \(Z=W\) implements the indicated extension; no extra pair restriction is inserted into this norm. Multiplication \(L_m\) permutes the entire projective line on this bank, so folding the source there has exactly the same collision cost as the actual \(N_E/s\bmod p\); the lower map changes only sign. If \(C_p\) denotes the sum of per-level squared folded positive weights before unary pruning, then
\[
 \sum_{p}\log p\, C_p\ll L n^{4+\gamma}+O_C(T\log n)
\]
by the actual distinct-integer divisor count in the preceding note. The omitted or exact-weighted baseline after averaging \(\lambda\) therefore costs at most \(\sum_p(\log p) C_p/\sqrt p=o(T\log n)\), since \(p\ge n^\epsilon,\ 4+\gamma<5+\delta\), and \(M\le n^C\).

Indeed the average over all residues, extending the term by zero when \(\lambda=0\bmod p\), is \({\bf1}_{p\mid I}-1/p\). This identity holds for each **unreduced original integer** even when the reduced denominator \(b\) differs between two source rows in the same residue. One common polynomial-size integer interval \([1,n^A]\), \(A>2\gamma+2\), simulates these separate averages: the per-prime bounded-function error is at most \(O(pn^{-A})\) times the full original mass. No exponential CRT choice for \(\lambda\) is needed. Apply the actual window's log-mass bound for the true first branch, then average over the integer interval and select one of the two upper corrections. This proves the assertion.

**What an upper would still have to beat.** In the complete ordinary abscissa plane, two graph branches already occupy about \(2/p\) of all pairs and the above gauged character is coherently positive there, with first-branch density about \(1/p\). This creates the same order of signed signal under the correct field law. One must not compare to a baseline in which the companion signs and the zero branch are independent. Likewise a bilinear completing the *mixed* entry must retain each true \(b\) in \(\lambda I\); distinct original sources at the same local abscissa can have different reduced denominators. The standalone pure companion bound is not a mixed contradiction. [Complete branch/arithmetic regression](https://github.com/Su-long-ai/math/blob/a444ec56a3dbeaef97c9f64e109b8f6ad399f3a9/experiments/original-cm-permutation-full-integer-mixed.py) and [original positive-roster window tests](https://github.com/Su-long-ai/math/blob/7120e9cd9f0343a14560257988139fd34c3cb451/experiments/original-cm-permutation-fejer-check.py) are separate checks. **Main proof open.**
