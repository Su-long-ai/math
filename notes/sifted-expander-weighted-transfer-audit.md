# What the thin differenced-cube expander gives for actual ternary weights

Read [Brüdern–Rydin Myerson, *Expander estimates for cubes*, v2](https://arxiv.org/abs/2409.16795), especially Theorems 1.2–1.3 and §8, against the current unrestricted cubic eighth-moment problem. The transfer below is a valid weighted inequality on genuine score distributions. It does not improve the actual sparsity-scale bound at \(M\asymp n^2\).

## Weighted finite transfer

Let \(X\ge2\), \(H=\lfloor\sqrt X\rfloor\), \(N_0=HX^2\), and \(\varpi=\prod_{p\le X^{1/4}}p\). Let \(B\subset(X,2X]\cap\mathbb Z\) be **any** actual root subset of population \(m\), and let \(w:\mathbb Z\to[0,\infty)\) be finitely supported with polynomially bounded score height in \(M\). Set \(R_w(h)=\sum_t w(t)w(t+h)\). Then
\[
\begin{split}
Q(B,w)
&=\sum_{\substack{x,y\in B,\ 0<|x-y|\le H\\ (x,y,\varpi)=1}}
  R_w(x^3-y^3)\\
&\ll_\epsilon M^\epsilon
 \left(X\|w\|_2^2+X^{-1}\|w\|_1^2\right).
\end{split} \tag{1}
\]
There is no assumption that the support of \(w\) lies in a short score window.

To see this, use \(\widehat w(\alpha)=\sum_t w(t)e(\alpha t)\). Coefficientwise positivity lets us replace the actual oriented root pairs by the complete sifted thin bank from Theorem 1.3, then double for the other orientation. The bound from that theorem leaves
\[
 M^\epsilon X\|w\|_2^2+
 M^\epsilon HX\int_{\mathfrak N}\Xi(\alpha)|\widehat w(\alpha)|^2\,d\alpha .
\]
Here an arc about a reduced \(a/q\), \(q\le X^{3/4}\), has the common envelope for that \(q\)
\[
4^{\omega(q)}q^{-1}(1+N_0|\alpha-a/q|)^{-1}.
\]
After expansion the sum over \(a\) is the Ramanujan sum \(c_q(h)\), including for torus end-arcs by wrapping. The absolute integral of the envelope without \(4^{\omega(q)}/q\) is \(O(N_0^{-1}\log(2X))\). At nonzero \(h\),
\[
 \sum_{q\le X^{3/4}}\frac{4^{\omega(q)}|c_q(h)|}{q}
 \ll M^\epsilon,
\]
by \(|c_q(h)|\le(q,h)\), the divisor bound for \(|h|\) of polynomial height, and \(\sum_{q\le Y}(q,h)/q\le \tau(|h|)(1+\log Y)\). At \(h=0\) the same sum is \(O(X^{3/4+\epsilon})\). Thus the major contribution is
\(O(M^\epsilon(X^{-1/4}\|w\|_2^2+X^{-1}\|w\|_1^2))\), using \(HX/N_0=1/X\). This proves (1). For the argument, the only use of a short score difference is in restricting the *physical root pair* through the published kernel. A score-window hypothesis on \(w\) is not needed.

## Comparison with the true eighth and with sparsity

For the same true pairs, the unconditional elementary pair bound is
\[
 Q(B,w)\le m(m-1)\|w\|_2^2,
 \qquad
 Q(B,w)\ll M^\epsilon\|w\|_1^2
\]
by Cauchy at each actual shift, or by the divisor cap for actual distinct cube differences. Thus at \(m\le n\asymp\sqrt X\) the first term of (1) is already as large as the entire elementary estimate. This comparison applies equally to signed Fourier representations after absolute domination; dropping positive weights does not recover a density factor.

For \(w=r_3\) on true triple scores, \(\|w\|_1=n^3\), and the known sparse \(E_6=\|w\|_2^2\) is \(O(M^\epsilon n^4)\) at critical height (the divisor \(E_4\) and [Hughes–Wooley's \(E_8\)](https://arxiv.org/abs/1911.12262) already give this). At \(X\asymp n^2\), (1) therefore gives \(n^6+n^4\), not the required \(n^5\). For a band capped by \(U\), the first term is at best \(O(M^\epsilon U n^5)\) from its mass; imposing \(U\ll M^\epsilon\) was already enough elementarily, by the pointwise cap of the fourfold convolution. If instead \(E_6\ll M^\epsilon n^3\) is supplied, the first term pays, but the original whole eighth followed already by \(E_8\le n^2 E_6\).

The Cauchy expansion interpretation is just as restricted. In a short window and when all relevant actual pairs are sieve-admissible, (1) lower-bounds the support of \(B^3+\operatorname{supp}(w)\) by roughly
\[
 \frac{m^2\|w\|_1^2}
 { X\|w\|_2^2+X^{-1}\|w\|_1^2 }.
\]
The potential gain over the effective support \(\|w\|_1^2/\|w\|_2^2\) is at most \(m^2/X\le O(1)\) for sparse roots. In the source paper the bank is the full interval of prime cubes, \(m\asymp X/\log X\), which is precisely why this ratio is powerful there. One cannot substitute the complete bank in the numerator of the Cauchy step for an arbitrary sparse \(A\).

Moreover the theorem covers neither long chords nor the short pairs for which both roots share a small prime. An input entirely in one small prime class can make the sifted bank empty; a single exceptional element can prevent factoring a global common divisor. Separate previously established geometric and arithmetic cuts are needed for such situations. The local majority of small raw root gaps is also not implied by a scalar collision, so the dyadic chord decomposition cannot make all banks eligible.

The transfer supplies a real high-density expansion tool for arbitrary positive score weights when a genuinely dense admissible root bank is given. It does not yield an improvement on the unrestricted arbitrary-\(A\) signed defect, or an improved sparse heavy ternary-score graph from the hypotheses alone.
