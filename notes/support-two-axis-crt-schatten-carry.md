# Support — exact Schatten/Fourier form of the real double-axis CRT carry array

**PROVED identity and its mandatory scalar term; no new main-theorem upper.** The entire mod-\(p\), mod-\(q\) four-corner array of actual pair sums has a two-dimensional Fourier matrix representation, with real-frequency integration selecting the literal mixed carry. The principal spectral diagonal already contains the scalar eighth with exactly the normalization of the direct positive supplier. Merely proving modular direction dispersion, Fourier-row normalization or absence of residue aliases cannot suppress that term.

## 1. Use the same true physical support and the same four corners

Fix two unequal actual native primes \(p,q\). Let \(B\) be their one common physical root subset, injective in its first and second score residues, such as the double-mask support in [the native supplier](https://github.com/Su-long-ai/math/commit/2fd3d0c8db04b2c226a504b5822635ef23462eea). Let \(m=pq\), and write ordinary scalar \(F_B(\alpha)=\sum_{x\in B}u_x e(\alpha P(x))\), \(|u_x|\le1\). Define \(X_\alpha\), a \(p\times q\) matrix with one physical monomial \(u_xe(\alpha P(x))\) at \((P(x)\bmod p,P(x)\bmod q)\); it is a weighted partial monomial contraction. Define the true pair-score matrix by convolution over the additive group \(\mathbb F_p\times\mathbb F_q\),
\[
 K_\alpha(C,D)=\!\!\sum_{\substack{x,y\in B\\ P(x)+P(y)\equiv C\ (p)\\
                          P(x)+P(y)\equiv D\ (q)}}
                   u_xu_y e(\alpha(P(x)+P(y))).
\]
Different actual pair scores in one CRT cell are distinct real frequencies in the same entry, not merged into an unsigned number before taking the integral.

The exact real carry count is
\[
 \int_0^1\!\|K_\alpha\|_{S_4}^4d\alpha
 =\int_0^1\!\sum_{C,C',D,D'}
      K_{C,D}\overline{K_{C,D'}}\overline{K_{C',D}}K_{C',D'}\,d\alpha . \tag{1}
\]
For \(u_x=1\) this is literally the positive actual four-score mixed-zero count; with general weights it retains their exact physical products. The integer Fourier constant coefficient imposes \(s_{00}-s_{01}-s_{10}+s_{11}=0\), where each \(s_{ij}\) is its actual integer cubic pair score. For the transverse supplier this is the exact equality of the two original \(t\)'s, equivalently of the two \(h\)'s. The nondegenerate double axes require \(C\ne C'\) and \(D\ne D'\), so \(p\nmid h,\ q\nmid t\) on the oriented surviving rectangle. A pointwise identity for this restricted subexpression subtracts the two same-row/column sums and adds back their common same-cell term \(\sum|K_{C,D}|^4\). The resulting restricted expression need not be nonnegative **before integration**. Its actual full real integral is a positive subcount for unit input weights. The present identity does not claim a substitution for any different signed row-weighted operator.

## 2. The exact Fourier matrix and a mandatory diagonal

Let \(A_\alpha\) be the two-dimensional additive unitary Fourier transform of \(X_\alpha\), with the convention that its \((r,s)\) entry is
\[
 A_\alpha(r,s)=(p q)^{-1/2}F_B(\alpha+r/p+s/q).
\]
Left and right unitary multiplication preserves all singular values. The convolution identity gives the **entrywise** square, not the operator square:
\[
 \widehat K_\alpha=\sqrt{p q}\,(A_\alpha\circ A_\alpha),\qquad
 \|K_\alpha\|_{S_4}^4=(p q)^2\|A_\alpha\circ A_\alpha\|_{S_4}^4 . \tag{2}
\]
Both axes genuinely come from the original root primes. The score injection also gives exact complete row and column \(\ell^2\) sums of \(A_\alpha\):
\[
 \sum_s |A_\alpha(r,s)|^2=\frac{\sum_{x\in B}|u_x|^2}{p},\qquad
 \sum_r |A_\alpha(r,s)|^2=\frac{\sum_{x\in B}|u_x|^2}{q}.
\]
Thus \(\|A_\alpha\circ A_\alpha\|_{\rm op}\le |B|/\sqrt{p q}\) by Schur, and
\(\|A_\alpha\circ A_\alpha\|_{\rm F}^2\) is the CRT pair-score count at \(\alpha=0\) up to its natural \((pq)^{-1}\) normalization for a positive majorant, with arbitrary real \(\alpha\) dominated by it. A simultaneous typical pair-of-primes second-moment condition bounds the latter by \(n^{o(1)}\). These estimates only give a raw \(n^{4+o(1)}\) per-label fourth scale at \(p,q\asymp n\), before the needed saving from actual real-frequency interference.

Every complex matrix \(M\) has \(\|M\|_{S_4}^4\ge\sum_{r,s}|M_{rs}|^4\), by keeping the Hilbert–Schmidt diagonal of \(MM^*\). For the untrimmed parent in (2), the sum of these literal Fourier diagonal terms is **exactly**
\[
 (pq)^2 \int_0^1 \sum_{r,s}|A_\alpha(r,s)|^8\,d\alpha
 =\frac{1}{p q}\int_0^1|F_B(\alpha)|^8d\alpha.                \tag{3}
\]
This is the original scalar eighth on the same physical support divided by the two-axis projector denominator, not a small diagonal error that can be bounded independently of the target. Its scale is that of the actual direct \(p\mid t,q\mid h\) positive supplier. Removing the physical same-row/column counts in (1) is not the same operation as deleting the Fourier diagonal (3). Changing either into the other would lose the residual. Fourier offdiagonal terms are real-frequency mixed products of the same \(F_B\) at distinct rational shifts; their cancellation cannot be read off from arbitrary pointwise Fourier row/column energy or modular profile bounds.

## 3. Scope and fixture

The open analytic question here is to control the real-frequency mixed interference in (1)/(2) for sparse **genuine cubic** inputs (or convert such interference to a short exact lift menu). The CRT injection and one-cell second moments alone are insufficient. In particular the standard integer Sidon score model \(a_i=A i+B(i^2\bmod n)\), \(0\le i<n\) with prime \(n\) and coprime large strides \(A,B>4n\), has at most a bounded number of exact binary lifts but only \(O(n^2)\) possible fourfold scores: sums first determine both \(i\) and residue sum coordinates thanks to the stride sizes, and pair uniqueness follows from the sum/product modulo \(n\). Its scalar eighth is \(\gg n^6\). This is a noncubic model, not an extremal obstruction on the actual polynomial roots.

Run [support-two-axis-crt-schatten-carry.js](../experiments/support-two-axis-crt-schatten-carry.js). It tests exact coefficient/count equality and the actual two-dimensional convolution identity on a score-clean \(p=29,q=1867\) pure-cubic fixture with 64 strict transverse ordered rectangles. A separate adjusted positive root has precisely the same local typed CRT rectangle as one of the true pairs but a nonzero real mixed carry, so its contribution is not a constant coefficient. The finite primes are used to check the identity, not an asymptotic bank estimate.
