# What a common physical band can (and cannot) pay after prime dilation

**Unrestricted eighth moment OPEN.** This note compares the same original amplitude band under several actual prime maps on one circle. It gives (i) an all-amplitude obstruction to paying the full four two-slot reciprocal diagonal from even one original high-band lift, (ii) an exact still-open overlap threshold for *two four-slot* blocks, (iii) a true solid-band endpoint where large centered image covariance is separated from high original intensity on the common image, and (iv) the actual common-anchor spatial identity. No physical roots or prime names are replaced in the example.

## 1. True image densities and the four-two-slot ceiling

Write \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(T=\int|F|^8\), \(r_d=\#\{(x,y):f(x)-f(y)=d\}\), and \(L=M^{o(1)}\). On the fixed band \(\Omega\) of measure \(\mu\), assume \(V\le |F|\le 2V\). For the actual original circle map put
\[
 b_p(u)=p^{-1}\sum_{p\theta=u}1_\Omega(\theta),\qquad
 A_p^{(k)}(u)=p^{-1}\sum_{p\theta=u}|F(\theta)|^k,\qquad
 C_p(u)=p^{-1}\sum_{p\theta=u}|F(\theta)|^2 1_\Omega(\theta).
\]
Thus \(\widehat b_p(s)=\widehat{1_\Omega}(ps)\) and \(\int b_p=\mu\). In general \(b_p\ne1_{p\Omega}\), and their units must not be exchanged.

For a true good \(p\asymp P\ge n\), \(\|A_p^{(2)}\|_\infty\le L n\). This is immediate under full score injection; without injection the triangle bound is \(\sum_{p\mid d}r_d\), with \(r_0\le3n\) and a typical-prime bound \(Ln^2/P\) for its nonzero part by genuine divisor charging. Here one may restrict to typical primes of a sufficiently large dyadic bank, or assume the displayed bound on the particular primes used. This by itself does not prove that an adaptive marked subpopulation supplies most of its weight on those primes. Similarly one may require the typical fourth bound \(\|A_p^{(4)}\|_\infty\le L(n^2+n^4/P)\). This gives on a common good bank
\[
           B:=\max_p\|b_p\|_\infty
            \le L\min\left(\frac n{V^2},\,\frac{n^2+n^4/P}{V^4}\right).       \tag{1}
\]

For distinct actual primes \(p_1,\ldots,p_k\), \(D=\prod p_i\), condition on \(u=D\theta\). The \(k\) reciprocal arguments \(D\theta/p_i\) then have exactly the independent uniform choices in \(p_i^{-1}(u)\), by CRT on the single index modulo \(D\). In particular the physical condition that all four arguments lie in \(\Omega\) has measure \(\int\prod_{i=1}^4 b_{p_i}\).

There is a stronger ceiling than counting that one intersection. In the genuine **four two-slot** reciprocal moment, require just the first lift in the very same original band and leave all three other inputs unfiltered. For the other three good primes the resulting contribution is
\[
 \begin{split}
 \int |F((D/p_1)\theta)|^2 1_\Omega((D/p_1)\theta)
            \prod_{i=2}^4|F((D/p_i)\theta)|^2\,d\theta
   &=\int C_{p_1}(u)\prod_{i=2}^4 A_{p_i}^{(2)}(u)\,du\\
   &\le L n^3\mu V^2\le L n^5/V^2 .                                          \tag{2}
 \end{split}
\]
The last inequality uses \(\mu V^4\le\int|F|^4\le Ln^2\). If the band carries \(T/L\) and \(T\ge n^{5+\delta}\), then \(V\ge n^{(3+\delta)/4}/L\), so (2) is at most \(Ln^{7/2-\delta/2}\), below the true \(n^4\) constant four-leg diagonal **per prime tuple**. It remains below after summing those tuples. No assumption on \(\Omega\) being an interval, or on positivity of its Fourier coefficients, is needed. Outside-band terms or a more selective signed null are not covered. For example, the full four-two-slot upper in the [actual linear prime-chord theorem](https://github.com/Su-long-ai/math/blob/2cc7e46252b75c1a573b149cd911c4b9506e5fd0/checkpoints/original-first-power-prime-chord-gram-and-octet-cost.md) is a whole-circle count; its diagonal cannot be beaten by merely forcing a hit in this same high band.

## 2. Two four-slot blocks are different

For \(p\ne q\) the exact same-circle identity is
\[
  \int |F(q\theta)|^4 |F(p\theta)|^4\,d\theta
       =\int A_p^{(4)}(u)A_q^{(4)}(u)\,du
       \ \ge\ V^8\langle b_p,b_q\rangle .                                  \tag{3}
\]
The natural diagonal is \(T_4^2=(\int|F|^4)^2\le Ln^4\). Thus the sufficient relative overlap level is an actual
\[
 \langle b_p,b_q\rangle\gg Ln^4/V^8
       \asymp (\mu/P)\,\frac{Ln^4P}{T}
\]
on a dominant band, with the necessary \(L\) slack made explicit. At \(P=n^{1+\beta}\), \(\beta<\delta\), this is a small but prescribed power relative to the ideal separated-lift self scale \(\mu/P\). Merely beating a pooled geometric self by any power is not this condition.

If \(K\) prime names have actual image supports with union measure \(U\), positivity and Cauchy give
\[
 \sum_{p\ne q}\langle b_p,b_q\rangle
       \ge K^2\mu^2/U-K\mu B.
\]
Equations (1) and (3) therefore give a robust sufficient criterion \(U\ll\min(\mu T/(Ln^4), K\mu/B)\), with a strict surplus margin, for this *two-four-slot* Gram to beat the complete diagonal in aggregate. Neither such a small union nor the needed signed excess over the actual unanchored background is established for a general dominant band. In the near-full \(V\asymp n\) regime the first volume cutoff is of order \(n^{-2+2\delta}\) when \(T\asymp n^{5+\delta}\). No exact anchor identification follows from (3).

## 3. Eccentric solid band: large overlap but no inherited high intensity

Take the actual endpoint alphabet \(m[1,N]\cup(m+1)[1,N]\) with \(m=N+1\), \(f(x)=x^3\), and the same bank of inert ordinary primes \(p\in[P,2P]\), \(P=N^{1+\beta}\), \(0<\beta<1\), as in the [original private sixteen-root endpoint construction](https://github.com/Su-long-ai/math/blob/2cc7e46252b75c1a573b149cd911c4b9506e5fd0/checkpoints/original-four-root-prime-quotient-dense-endpoint.md). Fix small absolute \(0<a<b\ll1\) with \(b>2a\). Instead of its central solid band use the true eccentric subband
\[
  \Omega=\{\theta:aN^{-3}\le\|m^3\theta\|\le bN^{-3},
                     \quad |F_2(\theta)|\le N/4\},
\]
where \(F_2\) is the actual second-slab sum. At fixed normalized phase \(\alpha=m^3\theta\bmod1\), the exact average of \(|F_2|^2\) over the \(m^3\) aliases is \(N\). Indeed \((m+1)^3\) is a unit modulo \(m^3\) and the differences \(i^3-j^3\) are nonzero of size \(<m^3\) for \(i\ne j\). Thus only \(O(1/N)\) of the aliases are deleted at each phase. On the rest \(|F|\asymp N\), \(\mu\asymp N^{-3}\), and \(T\asymp N^5\) by the same endpoint interval eighth bound. All actual bounded signed sums of first-slab scores still have the original positive band readings, since their phases are bounded by \(O(b)\) on this subband. The original sixteen-root selection and its separated native numerators depend on the physical lag labels, not the omitted central interval, and are therefore unchanged.

For \(p\nmid m\), the map from this narrow phase band has at most one preimage in \(\Omega\) at any \(u\). On \(p\Omega\), \(b_p=1/p\). Its candidate normalized phase interval is \(J_p=\{ap/N^3\le\|m^3u\|\le bp/N^3\}\). The map bijects the \(m^3\) aliases in each phase, so the \(O(1/N)\) deletion remains pointwise in the normalized phase. Consequently, uniformly **for every distinct pair** in the dyad,
\[
 \langle b_p,b_q\rangle
    =\frac{\operatorname{meas}(J_p\cap J_q)}{pq}(1+O(1/N))
    \asymp\mu/P,\qquad
 \langle b_p-\mu,b_q-\mu\rangle\asymp\mu/P.
\]
Here the interval measure is physical Haar, equivalently its normalized phase measure. The two projection self terms are \(\mu/p\) and \(\mu/q\), before centering. The full off-diagonal therefore exceeds pooled self by order \(K\), with true private original records and solid band, but at the \(T\asymp N^5\) endpoint. In fact the common normalized correlation is diffusely present and not any evidence of a high-rank excess.

Even with this large geometric overlap there is **no direct inheritance of the original high amplitude on the common image**. First \(\Omega\cap p\Omega=\varnothing\) exactly for \(p>b/a\). Further, on every \(J_p\), the first slab is uniformly \(O(NP^{-1/3}+\sqrt P)=o(N)\). To check it use the second-derivative estimate \(O(X\sqrt{|\alpha|X}+(|\alpha|X)^{-1/2})\) on true index dyads \(X\), splitting at \(X=|\alpha|^{-1/3}\) and summing geometric tails; \(|\alpha|\asymp P/N^3\). For every fixed \(c>0\), the exact second-slab alias mean square now implies
\[
  \int b_p b_q\,1_{\{|F(u)|\ge cN\}}\,du\ll_c \frac{\mu}{PN}.
\]
The eighth weight version follows from \(|F_2|\le N\) and that same exact alias mean square:
\[
 \int b_p b_q |F(u)|^8\,du
       \ll \frac{\mu N^8}{P}
                    \left(P^{-8/3}+P^4/N^8+N^{-1}\right).
\]
These are power savings relative to genuine same-image overlap at the original band intensity. They are not a claim about the intensity at the two independent *lifts*, which is indeed large. This distinguishes proposed receivers that use the original spectrum at the joined circle coordinate from (3), which uses actual lifts.


## 4. Exact failure of the signed image transfer for the already used primitive probes

This example can be made stronger **on the same selected true sixteen-root pairs and the same nonprincipal numerators**, not by testing a fresh unrelated frequency. Reduce the fixed eccentric band constant further, for example \(b=1/1024\) and \(0<a<b/2\). In the cited endpoint construction the true common divided integer is \(m^3s\) with \(0<S\le s<2S\) and \(S\le 2N^3/P\), and its two prime colours use the actual unit probes
\[
 k_p/p^2=1/(12S)+O(P^{-2}),\qquad
 k_q/q^2=1/(48S)+O(P^{-2}),\qquad
 a_j\equiv k_j(m^3)^{-1}\pmod {j^2}.
\]
They were chosen once per prime on each colour. Denote \(\tau_j=a_j/j^2\) and \(b_j^\sharp(u)=b_j(u+\tau_j)\). This is the precise signed circle transport: the Fourier coefficient at physical quotient \(m^3s\) is
\[
 \widehat{b_j^\sharp}(m^3s)
   =\widehat {1_\Omega}(j m^3s)\, e_{j^2}(a_j m^3s)
   =\widehat {1_\Omega}(j m^3s)\,e(k_j s/j^2).
\]
No new sign is introduced. On the selected true match the two phase values and their actual phase difference stay in the separate positive arcs of the cited proof, so its real positive count and \(16\) private slots persist. The original solid high intensity and actual positive old Fourier readings on the smaller eccentric band are still at fixed-fraction scale.

Nevertheless, the two translated images in normalized phase \(m^3u\bmod1\) are **disjoint** for every pair of these opposite colours. Their centers are \(-k_p/p^2\) and \(-k_q/q^2\), at ordinary distance \(1/(16S)+O(P^{-2})\ge P/(32N^3)+O(P^{-2})\), while their candidate half-widths sum to at most \(4bP/N^3\). The rounding error is \(o(P/N^3)\), since \(P/N\) grows as a fixed power. The centers are inside a short common lift of the circle, so the distance is also the circular one. Therefore
\[
 \int b_p^\sharp(u)b_q^\sharp(u)\,du=0,\qquad
 \langle b_p^\sharp-\mu,b_q^\sharp-\mu\rangle=-\mu^2,
\]
and the first equality remains exact after multiplication by **any** nonnegative original spectral intensity at \(u\). This is the same selected positive family of actual quotient coefficients, but the unfiltered spatial overlap has complete cancellation. In Fourier language the positive weighted actual frequencies on that dyad are not all the coefficients of the circle inner product; the rest cannot be discarded when translating it into geometry. This is an arithmetic endpoint obstruction, not a proof against an excess-only receiver with genuinely controlled complementary frequencies.


The cancellation can occur at the geometric main scale, up to logarithms, still on a dyad supporting the true sixteen-root count. In the original endpoint remove whole native bins with \(|D_0|\le N^3/(\log N)^C\), where \(D_0=D/m^3\) and fixed \(C>3\). Three fixed normalized roots leave an interval of length \(O(N^3/(\log N)^C)\) for the fourth cube; its number of actual positive integer roots is \(O(1+N/(\log N)^{C/3})\), by the cubic gap bound. Each nonzero actual \(D_0\) has \(O(1)\) superlinear prime divisors. The deleted native mass is therefore \(o(N^4/\log P)\); since these are whole bins, the retained binwise root caps and same-level completions are unchanged. Run the existing total-support Cauchy, dyadic selection and two-colour step on the remaining genuine bins. The chosen dyad then has \(S\gg N^3/[P(\log N)^C]\), and the earlier private sixteen-root count keeps its logarithmic scale.

For **every integer** \(s\in[S,2S)\) (not just actual surviving scores), the two symmetric-band coefficients \(\widehat{1_\Omega}(p m^3s)\) and \(\widehat{1_\Omega}(q m^3s)\) are real and comparable to \(\mu\): the first-slab normalized phase is at most \(O(b)\), and the alias deletion defining \(\Omega\) is symmetric. The actual probe phase difference has cosine uniformly bounded positively here. Thus the real contribution to the true shifted circle pairing from this whole frequency dyad is \(\gg S\mu^2\gg \mu/[P(\log N)^C]\). Its complement, however, cancels it exactly by the disjoint support computation. A positive projected packet on the exact original circle is still not a positive spatial overlap.

## 5. The exact shared-anchor spatial observable

For a genuine binary score \(c\) define
\[
      W_{p,c}(u)=p^{-1}\sum_{p\theta=u} e(-c\theta)|F(\theta)|^2 .
\]
Its \(s\)-coefficient is \(r_{c+ps}\), including \(s=0\). Summing both sides with the actual anchor multiplicity, one obtains the pointwise identity
\[
 \sum_c r_c W_{p,c}(u)\overline{W_{q,c}(u)}
  =\mathbb E_{p\theta=q\phi=u}
         |F(\theta)|^2|F(\phi)|^2 |F(\phi-\theta)|^2 .                    \tag{4}
\]
The expectation means independent uniform lifts at the fixed point \(u\). This is exactly the same-anchor arithmetic coefficient expansion in the [paid anchored Gram](https://github.com/Su-long-ai/math/blob/326f12e1/notes/support-original-ordinary-prime-quotient-anchored-gram.md), once \(s=0\) is subtracted. It uses an actual common two-root score; two disjoint original octets cannot be assumed to share the same physical root pair. Giving each octet a different genuine pair of the same score still requires that equality, and its distinct physical choices and completions must be paid.

In (4) the unweighted complete \(s=0\) term is \(\sum_c r_c^3\) per prime pair. For **nonzero** \(c\) it is \(O(Ln^2)\); \(c=0\) can be of order \(n^3\) and must be treated separately. Deleting zero anchors replaces the third spatial factor by \(|F(\phi-\theta)|^2-r_0\), which is signed. In particular positive mass on a band restriction cannot simply be lower bounded in the full centered anchor Gram. Restricting the two lift factors to \(\Omega\) would also convolve their Fourier coefficients, so their unfiltered same-score arithmetic upper then needs a separate proof.

For scale only: if two original angles each have \(|F|\ge c n\) with \(c>1/\sqrt2\), Cauchy after removing their constant means gives \(|F(\phi-\theta)|\ge (2c^2-1)n\). Thus a genuine overlap at \(\mu/P\) could produce inside this near-unit band a positive local shared-anchor contribution at scale \(V^6\mu/P=T/(PV^2)\) per pair. At \(V\asymp n\), even \(T=n^{5+\delta}\) gives only \(P n^{3+\delta}\) after pooling \(K\asymp P\) names, below the known \(Ln^4P\) unpruned same-anchor cap for \(0<\delta<1\). This does not rule out an improved shell-specific or signed receiver. It identifies exactly why neither solid geometric overlap nor an automatically near-unit difference angle, by itself, defeats the known physical count.


The \(n^2\) coalescence loss is sharp for the **same-band spatial model** even with nonzero genuine anchors. In the eccentric endpoint let \(r_c^{(1)}\) count first-slab physical chords and insert \(1_\Omega|F_1|^2\) in the lift averages defining \(W^\Omega_{p,c}\). On the unshifted common image there are unique retained lifts \(\theta,\phi\), and all first-slab phases at \(\theta,\phi,\phi-\theta\) are uniformly close to \(1\). Thus each \(\sum_{c\ne0}r_c^{(1)}W^\Omega_{p,c}\) is comparable to \(N^4/p\): the extra anchor sum is exactly \(|F_1(\theta)|^2-N\). The same-anchor product \(\sum_{c\ne0}r_c^{(1)}W^\Omega_{p,c}\overline{W^\Omega_{q,c}}\) is instead comparable to \(N^6/(pq)\), since the anchor sum is \(|F_1(\phi-\theta)|^2-N\). Integrating on the same actual common image leaves a ratio \(\asymp N^2\) between the coalesced product and the genuine common-anchor product. Both have the physical nonzero anchors; phase coherence alone does not supply anchor coincidence or improve this loss. As already noted, the restricted lift averages are not the unrestricted integer anchored Gram.


## Verification

[Immutable original-root and circle regression](https://github.com/Su-long-ai/math/blob/0b05a32a42d688a192c5adc6312f612d2c0738f8/experiments/support_native_prime_image_eccentric_band.js), PASS in [GitHub Actions run 48569324182, job 149232694048](https://github.com/Su-long-ai/math/actions/runs/48569324182/job/149232694048). It verifies the exact positive primitive-phase macros and exact rational translated-image disjointness on all seven previous sixteen-private-root fixtures, after rederiving the 41 proper isolated real octets and sampling 189 genuinely coherent eccentric aliases. An additional three actual prime pairs enumerate all 29,791 aliases: the unshifted common preimage high-band count is 21,298–21,407, but the count at original image intensity at least \(0.8N\) is only 4–5. Six direct finite CRT and shared-anchor identities agree with their actual Fourier expansions. The asymptotic lower and ceilings above are separate uniform arguments, not extrapolations from this experiment.
