# Old-pad prime-square refinement of the true two-colour trace

This concerns the actual original [weighted two-colour trace](support-weighted-two-colour-trace.md), with exact native and switched levels \(t=a-b=c-d\ne0,\ u=a-c=b-d\ne0\), and distinct primes \(p\sim P,\ q\sim Q\). We do not replace an original q pad by a square-modulus pad. There are two separate gains: an all-height reduction to a **four-root** modular square-prime estimate, and an unconditional short true score-window cut. Neither settles the full square-prime branch nor the depth-one branch.

## 1. Full-height reduction from eight roots to four

Write \(r(v)\) for the positive multiplicity of any **nonzero exact true binary score** \(v=F(x)-F(y)\) on the common actual input, including both orientations. Then \(r(v)\le D=O_{F,\eta}(M^\eta)\) by the binary divisor argument. Let \(N_{m,z}=\sum_{v\equiv z\pmod m}r(v)\), and keep the original pads \(H_{p,g}=\max(N_{p,g},\lceil n^2/P\rceil)\), \(H_{q,s}=\max(N_{q,s},\lceil n^2/Q\rceil)\).

For a refinement of the q column to \(z\bmod q^2\), use
\[
 K_{g,z}(\theta)=
 \frac{\sum_{v\equiv g\ (p),\ v\equiv z\ (q^2)}r(v)e(\theta v)}
      {\sqrt{H_{p,g} H_{q,z\bmod q}}},\qquad
 \Lambda_{z,z}=\frac{N_{q^2,z}}{H_{q,z\bmod q}}.
\]
For any complex vector \(h\) on the refined columns, Cauchy inside a p row gives
\[
 \sum_g |(K h)_g|^2\le
 \sum_g\frac{N_{p,g}}{H_{p,g}}
    \sum_{v\equiv g\ (p)}
       \frac{r(v)|h_{v\bmod q^2}|^2}{H_{q,v\bmod q}}
 \le \langle h,\Lambda h\rangle .
\]
Thus \(A_\theta=K^*K\preceq\Lambda\) and 
\(\operatorname{tr}(A_\theta^2)\le\operatorname{tr}(A_\theta\Lambda)\):
the trace of \(A_\theta(\Lambda-A_\theta)\) is nonnegative by inserting \(A_\theta^{1/2}\). Expansion and full-circle orthogonality on the left count actual old-pad rectangles with \(q^2\mid u\), including the diagonal harmlessly for this estimate. Every desired frozen or endpoint-private original atom is a nonnegative subsum **after** integration. The q pads remain those at \(a\bmod q\) and \(b\bmod q\), in particular \(b\bmod q=a-t\bmod q\). Orthogonality on the right compares equal **exact** scores only:
\[
 \begin{split}
 \mathcal W^{(2)}_{p,q}
 &\le
 \sum_z\frac{N_{q^2,z}}{H_{q,z\bmod q}^{2}}
       \sum_{v\equiv z\ (q^2)}\frac{r(v)^2}{H_{p,v\bmod p}}\\
 &\le D\,\frac{P Q^2}{n^6}\sum_zN_{q^2,z}^2.                 
 \end{split}
\]
This is in the original pre-exterior-\(n^{-4}\) normalization. Summing p at cost \(O(P)\), the full-height square-prime branch is **paid** against the original lower \((P Q)^2 T n^{-8-o(1)}\), \(T\ge n^{5+\delta}\), if
\[
 \sum_{q\sim Q}\sum_zN_{q^2,z}^{2}\ll n^{3+\delta-c}
\]
for fixed margin \(c>0\) larger than the arbitrary subpower losses. Exact-score diagonal on the left costs \(O(D Q n^2)\), permissible when \(Q\le n^{1+\mu}\), \(\mu<\delta\). The remaining four-root requirement is exactly collision of unequal signed cubic scores of one fixed actual root set across many prime-square moduli. Ordinary chord divisor multiplicity controls exact scores but not these residue cells. Per-pair attachment alone gives \(O(n^4)\), insufficient. A fixed modulus can have genuinely crowded second digits, as in the [low-digit obstruction](prime-square-low-digit-modular-obstruction.md); no such obstruction is assumed widespread. A putative bound for shared moduli dividing two *individual chord scores* does not apply merely because \(q^2\) divides \(a-c\).

## 2. Short actual switched difference without assuming local q² sparsity

For fixed \(p,t\), take all original true physical four-root records \(e\) with \(t=a_e-b_e\) and \(p\mid t\). Set \(w_e=1/H_{p,a_e\bmod p}\), \(B_{p,t}=\sum_e w_e\), \(L_{p,t}=\sum_e w_e^2\). There is a global squared-padding bound
\[
 \sum_{p,t} L_{p,t}\le \sum_{p,g}\frac{N_{p,g}^2}{H_{p,g}^2}\ll P^2.
\]
No factor for the number of exact t values is needed: the pad is squared because one record uses two actual chords in its p row. This is valid unthinned; the true sources after nonnegative indicator restrictions are smaller.

To count \(0<|u|\le B\), \(B\) an integer at least one, cover both actual exact scores \(a_e,a_f\) by the same member of the half-open intervals \([jB,(j+2)B)\), \(j\in\mathbb Z\). Each score belongs to only two intervals. Let \(S_I(h)=\sum_{e:a_e\in I}w_e e(h a_e)\) for each cell and each interval, and let \(K_m^{\ne}(I)\) be its sum of weights \(w_e w_f\) over \(a_e\ne a_f\), \(a_e\equiv a_f\bmod m\). The exact primitive identity, with \(L_0(I)=\sum_v(\sum_{e:a_e=v\in I}w_e)^2\), is
\[
 K_{q^2}^{\ne}(I)=
 \frac1{q^2}\sum_{h\bmod q^2,\,q\nmid h}|S_I(h/q^2)|^2
   +\frac1q K_q^{\ne}(I) -(1-q^{-1}) L_0(I).
\]
In particular the nonprimitive part beyond the exact diagonal is not a fresh whole large-sieve problem. Its contribution over q, windows, p and t is \(O(Q^{-1}(P/n^2)^2 T)\) before the q pads: the true \(u\ne0\) attaches \(O(1)\) q in a fixed positive polynomial band, two windows suffice, \(t\ne0\) attaches \(O(1)\) p, and \(w_e w_f\ll(P/n^2)^2\). The total physical multiplicity at any fixed exact \(p,t,a_e\) is at most \(D^2\), as both exact scores \(a_e,b_e\) are given. Hence \(\sum_I L_0(I)\le 2D^2 L_{p,t}\).

[Baier–Zhao, Theorem 1, arXiv:math/0512271v3](https://arxiv.org/pdf/math/0512271v3), is an unconditional additive large sieve over reduced fractions with square denominators for arbitrary complex integer-frequency vectors on a translated interval of length \(N\). Take \(N=2B\), delete the composite moduli on its nonnegative side and divide by \(Q^2\) for the primitive term. The translate of \(I\) itself is immaterial to absolute values. Together with the squared-padding estimate and both original q pads \(\ll Q^2/n^4\), this gives
\[
 \boxed{\quad
 \mathcal W^{(2)}_{\,0<|u|\le B}
 \ll \frac{P^2Q^2}{n^4}\,M^{o(1)}
       \left[Q+\frac{B}{Q^2}
                    +\min\!\left(\frac{B}{Q^{3/2}},\sqrt B\right)\right]
      +O\!\left(Q^{-1}\frac{P^2Q^2 T}{n^8}\right).
 \quad}
\]
Only after counting positive actual atoms was \(1/(H_{q,a}H_{q,b})\) upper-bounded by its original pad floor. No assertion of a **signed** inequality after replacing that denominator is used. The estimate also works with q-dependent masks and cycle choices since the exact numerator upper uses the common unthinned bank. Locally for a fixed p,t cell on one edge dyadic, the corresponding criterion is that the bracket be \(o(E)\) with power slack: the primitive bound is \(M^{o(1)}Q^2n^{-4}L_{p,t}\) times the bracket, and \(L_{p,t}\ll M^{o(1)}B_{p,t}^2/E\) there.

Globally \(\mu<\delta\) ensures the first term in the bracket pays. For example \(B\le n^{1+\delta-c}Q^{3/2}\), with the auxiliary \(B/Q^2\) term then automatic, or \(B\le n^{2+2\delta-c}\) when that branch is stronger and \(B/Q^2\) also has slack. The ordinary interval-and-attachment Schur bound in the same normalization has \(B/Q\) in place of this improvement: for any actual exact a and any q there are \(O(B/Q^2)\) possible unequal \(c\equiv a\bmod q^2\) in the window, and the symmetric row sum over q is \(O(B/Q)\). Neither criterion supplies concentration of the original \(u\) in the required true window.

The more recent [Baier 2609.21195v4](https://arxiv.org/html/2609.21195v4) improves the excess \(Q^{1/2}\) at square-sieve interval length \(Q^3\) only under a short Salié-sum hypothesis; no such hypothesis is used here. Even the conjectural ideal \(Q+B/Q^2\) would be too large at critical macro \(B\asymp M^3\), \(M\asymp n^2\), \(Q=n^{1+\mu}\) with \(\mu\) small. The missing useful full-height route is an average bound for the **actual cubic** four-root residue energy in §1 (or a genuinely coupled bound exploiting both old p rows), not a different large sieve applied to an arbitrary macro score vector.

[Exact regression](../experiments/support_original_pad_prime_square.js) checks all true rectangles of a fixed actual eight-root support, the old-pad refined trace upper, the primitive versus nonprimitive decomposition, and a nondegenerate atom with \(p=53,q=23\), \((t,u)=(110664,26979)\). Its four true score pairs use eight distinct roots, all root cubic scores and derivatives are clean at both primes, \(p\nmid u,\ q\nmid t,\ q^2\mid u,\ q^3\nmid u\). The exact finite regression is a non-vacuity and normalization check, not an asymptotic source or obstruction.
