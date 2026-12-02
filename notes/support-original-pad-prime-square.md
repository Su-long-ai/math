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

[Baier–Zhao, Theorem 1, arXiv:math/0512271v3](https://arxiv.org/pdf/math/0512271v3), is an unconditional additive large sieve over reduced fractions with square denominators for arbitrary complex integer-frequency vectors on a translated interval of length \(N\). [Baier–Corrigan–Lynch–Zhao, Theorem 5, arXiv:2611.38704v1](https://arxiv.org/html/2611.38704v1) now gives the additional unconditional term \(Q^{8/5}N^{3/5}\) in place of the two alternatives of Baier–Zhao, with the same \(Q^3+N\) base. It also allows arbitrary translated coefficient support. Take \(N=2B\), delete the composite moduli on its nonnegative side and divide by \(Q^2\) for the primitive term. The translate of \(I\) itself is immaterial to absolute values. Together with the squared-padding estimate and both original q pads \(\ll Q^2/n^4\), this gives
\[
 \boxed{\quad
 \mathcal W^{(2)}_{\,0<|u|\le B}
 \ll \frac{P^2Q^2}{n^4}\,M^{o(1)}
       \left[Q+\frac{B}{Q^2}
                    +\min\!\left(\frac{B}{Q^{3/2}},\sqrt B,Q^{-2/5}B^{3/5}\right)\right]
      +O\!\left(Q^{-1}\frac{P^2Q^2 T}{n^8}\right).
 \quad}
\]
Only after counting positive actual atoms was \(1/(H_{q,a}H_{q,b})\) upper-bounded by its original pad floor. No assertion of a **signed** inequality after replacing that denominator is used. The estimate also works with q-dependent masks and cycle choices since the exact numerator upper uses the common unthinned bank. Locally for a fixed p,t cell on one edge dyadic, the corresponding criterion is that the bracket be \(o(E)\) with power slack: the primitive bound is \(M^{o(1)}Q^2n^{-4}L_{p,t}\) times the bracket, and \(L_{p,t}\ll M^{o(1)}B_{p,t}^2/E\) there.

Globally \(\mu<\delta\) ensures the first term in the bracket pays. For example \(B\le n^{1+\delta-c}Q^{3/2}\), with the auxiliary \(B/Q^2\) term then automatic, or \(B\le n^{2+2\delta-c}\) when that branch is stronger and \(B/Q^2\) also has slack. The ordinary interval-and-attachment Schur bound in the same normalization has \(B/Q\) in place of this improvement: for any actual exact a and any q there are \(O(B/Q^2)\) possible unequal \(c\equiv a\bmod q^2\) in the window, and the symmetric row sum over q is \(O(B/Q)\). Writing \(n^{1+\delta}=Q^\sigma\), \(\sigma=(1+\delta)/(1+\mu)>1\), and suppressing the strict power margin at an endpoint, the old transition gives width exponent \(\max(\sigma+3/2,2\sigma)\) as long as the baseline \(B/Q^2\) permits it. The new branch gives \((5\sigma+2)/3\), with the same constraint \(B\ll Q^{\sigma+2}\). For \(1<\sigma<2\) this enlarges the actually payable window **only** for \(5/4<\sigma<2\); at \(\sigma=3/2\) the exponent grows from \(3\) to \(19/6\). For arbitrarily small target excess \(\delta\), in particular \(\delta\le1/4\), the actual payable window lies at or below \(Q^{11/4}\) and there is **no improvement of that target window**. Both the \(Q^{11/4}\) and \(Q^4\) transitions agree with the stated scope of Theorem 5. For a localized dyadic cell replace \(n^{1+\delta}\) by its actual \(E\) in the same comparison. No criterion supplies concentration of the original \(u\) in the required true window.

Separately [Baier 2609.21195v4](https://arxiv.org/html/2609.21195v4) improves the excess \(Q^{1/2}\) at square-sieve interval length \(Q^3\) only under a short Salié-sum hypothesis; no such hypothesis is used here. Even the conjectural ideal \(Q+B/Q^2\) would be too large at critical macro \(B\asymp M^3\), \(M\asymp n^2\), \(Q=n^{1+\mu}\) with \(\mu\) small. The missing useful full-height route is an average bound for the **actual cubic** four-root residue energy in §1 (or a genuinely coupled bound exploiting both old p rows), not a different large sieve applied to an arbitrary macro score vector.

[Exact regression](../experiments/support_original_pad_prime_square.js) checks all true rectangles of a fixed actual eight-root support, the old-pad refined trace upper, the primitive versus nonprimitive decomposition, and a nondegenerate atom with \(p=53,q=23\), \((t,u)=(110664,26979)\). Its four true score pairs use eight distinct roots, all root cubic scores and derivatives are clean at both primes, \(p\nmid u,\ q\nmid t,\ q^2\mid u,\ q^3\nmid u\). The exact finite regression is a non-vacuity and normalization check, not an asymptotic source or obstruction.

## 3. Adaptive first digits and off-centre archimedean windows

There is a direct positive formulation that also allows forecasts of a nonzero switched digit. At each actual \((p,q,t,s)\) let \(z=s-t\bmod q\), and let \(F(j)\) be the total native weight \(w_e\) of the genuine records with \(a_e\equiv s+qj\bmod q^2\), \(j\in\mathbb Z/q\). Use a common enlarged bank on both sides. The actual requested digit \(c=u/q\bmod q\) has exact covariance
\[
  [H_{q,s}H_{q,z}]^{-1}\sum_j F(j)F(j-c)
  \le [H_{q,s}H_{q,z}]^{-1}\sum_j F(j)^2.
\]
The equality on the left includes any diagonal permitted by the digit; removal only decreases it. Thus a menu of at most \(J\) digits depending on the **entire** \((p,q,t,s,z)\) is bounded by \(J\) times the full q² refined trace of §1, including the harmless exact diagonal. The menu can be chosen differently in every such cell. This does not allow reading the individual p-row of the first block, much less the partner. All constants claim a whole identical positive bank, not a cancellation of a signed trace.

There is also an off-centre variant of §2. Partition exact scores into disjoint intervals \(I\) of integer width at most \(B\), fixed across q (but they may depend on \(p,t\)). At each \((p,q,t,s)\), let \(R\) be any nonnegative \(0\)-\(1\) relation operator on the occupied **score-interval** pairs \((I,I')\) allowed for \(a_e,a_f\); suppose uniformly \(\|R\|_{\ell^2\to\ell^2}\le K\). Each interval pair can have its own forecast menu of at most \(J\) digits. Group \(F_I(j)\) in that interval. For any chosen digit,
\[
   \sum_j F_I(j)F_{I'}(j-c)\le\|F_I\|_2\|F_{I'}\|_2.
\]
Summing eligible interval pairs gives \(J K\sum_I\|F_I\|_2^2\). Now the q² diagonal in this last expression can be summed by exactly the primitive projection in §2, **even when the original allowed \(u\) is macro-size**. Regrouping over \(s\) just counts each fine column once. For the nonprimitive bound now include the exact-score diagonal: it adds at most \(M^{o(1)}\sum_{p,t}L_{p,t}\) before q-pads, using \(\sum_{q\sim Q}1/q=O(1)\), and is absorbed by \(Q\) in the bracket. Both original q pads can first be replaced by their upper reciprocal product \(O(Q^2/n^4)\), or left attached through the Cauchy inequalities. The resulting estimate is that of §2 multiplied by \(J K\). In particular one arbitrary width-\(B\) interval for the real \(u\), with its location depending on \((p,q,t,s)\), gives \(K=O(1)\) on the regular partition. If each side of the more general interval relation has degree limits \(D_1,D_2\), then \(K\le\sqrt{D_1D_2}\). No assumption on the signed Fourier phase or the archimedean centre is being averaged here. The cost does not apply to an unconstrained many-to-many score-interval relation.

## 4. Genuine surviving structure of a target-large q² sector

For a whole-q-clean actual bank let \(N_{q^2,z}^{\rm cl}\) count only clean nonzero physical chords. Each fine cell is an actual matching between two copies of the root input, since the scores of actual clean roots are injective already mod q. Form \(K\) using only the clean chords but keep all original \(H\) denominators. The argument of §1 then has \(N^{\rm cl}\) in \(\Lambda\) and its final bound.

Split its columns into light with \(N_{q^2,z}^{\rm cl}\le L\) and the rest. Then \(K_{\rm light}K_{\rm light}^*\preceq O(LQ/n^2)I\). The integrated exact trace with either fine column light is bounded, up to the two order choices, by
\[
 \int\operatorname{tr}\big(K_{\rm light}K_{\rm light}^*KK^*\big)
 \le O(LQ/n^2)\int\|K\|_{\rm HS}^2.
\]
All coefficients after integration are nonnegative. As originally \(\int\|K\|_{\rm HS}^2\ll D P Q/n^2\). Summing p,q costs relative \(M^{o(1)}LQ n^4/T\) at the old trace scale. Thus at \(Q=n^{1+\mu}\) it pays to remove both possibilities of a light fine column for \(L=n^{\delta-\mu-c}\) with fixed margin. The remaining original atoms have two truly populated q² matchings, not enlarged coarse denominators.

Independently, if the frozen square sector itself carries at least \(n^{-o(1)}(P Q)^2T/n^8\) old positive weight, §1 implies
\(\sum_{q,z}(N_{q^2,z}^{\rm cl})^2\ge n^{3+\delta-o(1)}\).
Remove equal exact scores at cost \(O(DQ n^2)\). Averaging the remaining marked physical chord pairs over the at most \(n^2\) possible actual first chords gives one literal chord of nonzero score \(a\) supplying at least \(n^{1+\delta-o(1)}\) actual marked edges
\[
(x,y,q):\qquad F(x)-F(y)\ne a,\quad q^2\mid F(x)-F(y)-a
\]
with roots in the corresponding actual clean banks. Each color is a matching, and each physical edge has only \(O(1)\) actual prime marks by nonzero exact attachment. This is a fixed-literal-score, superlinear physical graph consequence of the original q² branch, not the fixed-four-root-level native A05 graph. In particular an appropriate square-prime bound for this graph would close the q² branch.

Three distinct square-prime colors supporting three perfect matchings on the same constant-size left/right root subsets \(X,Y\) would yield a further exact identity: \(q_i^2\) divides \(\sum_{x\in X}F(x)-\sum_{y\in Y}F(y)-|X|a\) for each of the three colors. At \(M\asymp n^2,\ Q=n^{1+\mu}\), their product exceeds its \(O_F(M^3)\) height, forcing zero. A rainbow cycle by itself provides no such three aligned matchings, so this observation does not prove the needed global bound.

## 5. Off-centre interval cut with no digit forecast (ordinary q)

The interval relation of §3 can also be used on **all q digits**, so long as the width supported by the ordinary prime large sieve is respected. This is a true depth-one estimate in particular; it is not inferred by summing \(q\) copies of the q² bound. For each \((p,t,q,s)\), group the same true native records by \(I\) and their coarse residue \(s\), total \(F_I(s)\). Allow the relation \(R\), \(\|R\|\le K\), to depend arbitrarily on this full cell. Then
\[
 \sum_{I,I'}R_{I,I'} F_I(s)F_{I'}(s)\le K\sum_I F_I(s)^2 .
\]
Reciprocal original q pads are the same across this interval sum. With them upper-bounded by \(O(Q^2/n^4)\) after this nonnegative step, the fixed-\(I\) right hand side now uses the **coarse** q projection
\[
 \sum_s F_I(s)^2=q^{-1}\sum_{h=1}^{q-1}|S_I(h/q)|^2+q^{-1} B_{p,t,I}^2,
 \qquad B_{p,t,I}=\sum_{e:a_e\in I}w_e .
\]
Here the \(h=0\) term is genuine and has not been discarded. Distinct positive reduced fractions \(h/q\) with primes \(q\sim Q\) are separated by \(\gg Q^{-2}\), so the classical additive large sieve (e.g. [the stated sharp form, Eq. (1.1)](https://arxiv.org/html/2611.38704v1)) handles the primitive part with factor \(Q+B/Q\) after \(q^{-1}\). The same \(\sum_{p,t,I}L_0(I)\ll D^2P^2\) applies. Thus without additional hypotheses the bound is
\[
 \mathcal W^{(1)}_R
 \ll \frac{KQ^2}{n^4}
   \left[D^2P^2(Q+B/Q)+\sum_{p,t,I}B_{p,t,I}^2\right].
\]

For an unconditional useful case work on the actual macro-height bank: a designated root \(Y\) of the first chord \(a=F(X)-F(Y)\) satisfies \(|Y|\ge M^{1-\rho}\) for a fixed \(0<\rho<1\), in integral depressed coordinates if needed. Use the corresponding common bank on both sides; a fixed number of one-sign monotone branches is harmless. For sufficiently large M the derivative on each such branch has magnitude \(\gg_F M^{2-2\rho}\). For each actual \(X\) a true score interval of width \(B\) admits \(O_F(1+B/M^{2-2\rho})\) choices of \(Y\). Once \(a\) is given the companion exact score \(b=a-t\) has \(D\) physical choices. Therefore uniformly
\[
 B_{p,t,I}\ll D\,\frac Pn(1+B/M^{2-2\rho}),\qquad
 \sum_{p,t,I} B_{p,t,I}
 \le\sum_{p,g}\frac{N_{p,g}^2}{H_{p,g}}\ll P n^2 .
\]
The upper uses the fixed original common pad, not a new q-conditioned prior. In the original pre-exterior-\(n^{-4}\) scale, the ratio to the two-colour lower is at most
\[
 M^{o(1)}K\,\frac{n^4}{T}
      \left[Q+B/Q+n(1+B/M^{2-2\rho})\right].
\]
For example \(K=O(1)\) and \(B\le n^{1+\delta-c}Q\) pay under \(Q=n^{1+\mu}\), \(\mu<\delta\), at critical height for small \(\rho,\delta\) and with power slack. More generally the displayed terms give the individual restrictions. A single arbitrary off-centre interval of width \(B\) for \(u\) in each true \((p,t,q,s,z)\) gives \(K=O(1)\), as in §3; its center may depend on q even though the exact score partition for each p,t does not. A simple divisor bound reading the centre after q would lose a fresh prime factor. This estimate does **not** assert that the complete ordinary two-colour source obeys a bounded-degree interval relation.

The additional actual regression uses the independently located non-square atom \(p=53,\ q=23,\ t=181207,\ u=765693\), with eight different globally clean roots, \(q\mid u,\ q^2\nmid u\). It verifies positive old-pad capture in a prescribed interval around this macro difference, by a bounded-degree window relation and the exact coarse projection. No number in this finite support is intended as an asymptotic threshold.
