# A true same-level angular cascade on one-chord frequencies

**Unconditional inequalities and a necessary lower-endpoint structure, not a scalar eighth-moment upper bound.** Both the sampled angles and the frequency labels below are physical. The returns are averaged over three independent genuine angles; no native-angle graph is presumed to be closed under addition. This complements the [fixed near-invariance veto](original-level-physical-fourier-gap.md); it supplies some additive returns, rules out too many in the lower-amplitude range, and leaves a gap between them for general excess.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^{C_*}\), and \(f\) be a fixed integral cubic. Write \(F(\theta)=\sum_{x\in A} e(f(x)\theta)\), \(T=T_8\), and assume \(T\ge n^{5+\delta}\), \(\delta>0\) fixed. Factors \(L\) are subpower in \(n\), and their value may grow a bounded number of times. By discarding \(|F|^4<T/(2T_4)\) and making a dyadic selection, there is an actual level \(E\) with
\[
 V\le |F(\theta)|<2V,\qquad |E|\asymp_L C^{-1},\qquad
 C=V^8/T,\qquad V^4\ge T/(Ln^2).
\]
Put \(\mu=1_E/|E|\). Let \(R(d)=\#\{(x,y)\in A^2:f(x)-f(y)=d\}\) and \(\mathcal D=\{d\ne0:R(d)>0\}\). For \(d\ne0\), the nonzero integer \(x-y\) divides \(d\); after fixing it the remaining equation is quadratic. Thus \(R(d)\le L\), \(R(0)\le3n\), \(|\mathcal D|\le n^2\), and \(T_4=\sum_dR(d)^2\le Ln^2\). This argument does not require \(f\) to be injective on the input.

## 1. Actual returns, with chord ancestry

Use \(\widehat\mu(d)=\int e(-d\theta)\,d\mu(\theta)\), and define
\[
 B=\sum_{k\in\mathbb Z}|\widehat\mu(k)|^4,\quad
 B_1=\sum_{d\in\mathcal D}|\widehat\mu(d)|^4,\quad
 P=\Pr_{\theta_1,\theta_2,\theta_3\sim\mu}
       [\theta_1+\theta_2-\theta_3\in E] .
\]
The angles are independent, and \(P=|E| B\) exactly, by convolution and Parseval. Let \(\xi(\theta)=(e(f(x)\theta))_{x\in A}\), \(G=\mathbb E_\mu\xi\xi^*\), and \(v=\mathbb E_\mu(\overline{F}/|F|)\xi\). The matrix inequality \(G\succeq vv^*\) is Cauchy–Schwarz against an arbitrary test vector. Also \(\sum_x v_x=\mathbb E_\mu|F|\ge V\). It follows that
\[
 \sum_{d}R(d)|\widehat\mu(d)|^2=\|G\|_{\mathrm{HS}}^2
   \ge\|v\|_2^4\ge V^4/n^2.
\]
The zero term is \(O(n)\), power smaller under the stated lower bound on \(V\). Removing it and applying the divisor bound and Cauchy over the true \(\mathcal D\) gives
\[
 \sum_{d\in\mathcal D}|\widehat\mu(d)|^2\ge V^4/(Ln^2),\qquad
 B\ge B_1\ge V^8/(Ln^6),\qquad
 P\ge T/(Ln^6).                                                    \tag{1}
\]
Thus the same-level return probability is at least \(n^{2\delta}/L\) times the flat probability \(|E|\). In particular this statement is not an assumption of generic random behavior in the bank.

## 2. Dispersion and a sharper self-consistent upper

For any independent probability densities \(\mu_1,\mu_2\) with \(\|\mu_i\|_2^2\le LC\), any fixed real shift \(\alpha\), and either sign, expand the actual squared exponential sum. The zero term is \(O(n)\); the others are bounded by the divisor cap times \(\sum_k|\widehat{\mu_1}(k)\widehat{\mu_2}(k)|\), which is \(O(LC)\) by Parseval. Consequently
\[
 \mathbb E\big|F(\theta_1\pm\theta_2+\alpha)\big|^2\ll L(n+C),
 \qquad
 \Pr\big[|F(\theta_1\pm\theta_2+\alpha)|\ge V/L\big]
       \ll L(n/V^2+V^6/T).                                         \tag{2}
\]
In particular throughout \(V^6\le T n^{-\eta}\) for fixed \(\eta>0\), the probability in (2) is power small, uniformly in the shift. The same statement holds for probability vectors on translates of a common \(D\)-grid with \(D\sum_j\mu_{i,j}^2\le LC\), provided \(D>2\operatorname{diam} f(A)\). This modulus makes the whole true difference interval inject into residues, including the zero term; then the same Parseval proof uses the discrete grid.

For the same-level return a better upper results from integrating the third real angle before taking absolute values. With the transform convention above,
\[
 \begin{aligned}
 |E|B
 &\le V^{-2}\mathbb E|F(\theta_1+\theta_2-\theta_3)|^2\\
 &=V^{-2}\left(R(0)+\operatorname{Re}\sum_{d\in\mathcal D}
                   R(d)|\widehat\mu(d)|^2\widehat\mu(d)\right)\\
 &\le (L/V^2)(n+\sqrt{C B_1}).
 \end{aligned}                                                     \tag{3}
\]
The complex conjugate could equally be inserted in the sum, since \(R\) is even. Here \(\sum_{\mathcal D}|\widehat\mu|^2\le LC\) by Parseval. Since \(B_1\le B\), either the diagonal pays half the left or the square-root term does, giving
\[
                 B\ll L(nC/V^2+C^3/V^4).                           \tag{4}
\]
This is stronger than conditioning on the third angle in (2) at the lower endpoint.

Suppose specifically \(T=n^{5+\delta+o(1)}\) and \(V^4\asymp_L T/n^2\). Then \(C\asymp_L n^{1+\delta}\), and (1), (4) become
\[
             n^{2\delta}/L\le B_1\le B\ll
                              L(n^{(1+\delta)/2}+n^{2\delta}).
\]
For \(\delta>1/3\) the tag on genuine chords has the full order \(B_1\asymp_L B\asymp_L n^{2\delta}\). In this range (3) also forces
\(\operatorname{Re}\sum_{\mathcal D}R(d)|\widehat\mu(d)|^2\widehat\mu(d)
\gg C^{3/2}/(Ln)\), since \(V^2 B/C\) exceeds the zero term by a power. The exponent \(\delta>1/3\) is needed for this cubic-sum argument, but not for a dense signed second-order band. Put \(\sigma=\sqrt C/n\). For every fixed \(\delta>0\) at the lower endpoint there are at least \(n^2/L\) actual distinct \(d\in\mathcal D\) with
\[
             \operatorname{Re}\widehat\mu(d)\ge \sigma/L,
                    \qquad|\widehat\mu(d)|\le L\sigma.                \tag{5}
\]
In fact \(\sum_{\mathcal D}R(d)\operatorname{Re}\widehat\mu(d)
=\mathbb E_\mu|F|^2-R(0)\gg V^2\asymp_L n^2\sigma\). Removing
\(\operatorname{Re}\widehat\mu<\sigma/L'\) costs at most \(O(Ln^2\sigma/L')\) in the upper estimate for this signed sum. Removing \(|\widehat\mu|>L'\sigma\) costs at most \(L\sum |\widehat\mu|^2/(L'\sigma)\ll L^2 C/(L'\sigma)\); \(L'\) a sufficiently larger subpower leaves the claim by the per-term cap. This is a polynomially small phase bias, not near-unit phase concentration.


## 3. A positive original autocorrelation marked by one genuine chord

Let \(C_4(d)=\widehat{|F|^4}(d)\ge0\) be the exact signed two-plus-two count, and \(H(t)=\int |F(\theta)|^4|F(\theta+t)|^4\,d\theta\). Its Fourier coefficients are \(C_4(d)^2\). The selected level gives \(T_6\ge T/(LV^2)\), while \(T_6=\sum_d R(d) C_4(d)\). The zero term is at most \(Ln^3\), again smaller by a power since \(V\le n\) and \(T\ge n^{5+\delta}\). Cauchy on \(\mathcal D\) yields
\[
            \sum_{d\in\mathcal D} C_4(d)^2
                       \ge T^2/(Ln^2 V^4).                         \tag{6}
\]
In particular at the lower endpoint this is a subpower fraction of the whole actual \(T=H(0)\). To retain positivity, do not take an arbitrary hard frequency mask. The actual positive wave
\[
 \mathcal W(t)=(H*|F|^2)(t)
             =\sum_{d} R(d)C_4(d)^2 e(dt)\ge0
\]
has constant term \(R(0)T_4^2\ll Ln^5\), and all of its nonzero frequencies come from the true single cubic differences \(f(x)-f(y)\). Its central value has the same lower bound (6), which exceeds the diagonal by a fixed power at the lower endpoint. Equivalently its Gram matrix on the actual roots is \((C_4(f(x)-f(y))^2)_{x,y}\), positive semidefinite by the nonnegative physical \(H\). The two-root ancestry therefore does not come at the cost of arbitrary signed Fourier multipliers.


## 4. The signed graph cannot avoid any large subset of a suitable true root family

Still at the lower endpoint, \(\|v\|_2^2\le\|G\|_{\mathrm{HS}}\ll L\sqrt C\asymp_L LV^2/n\) and \(\sum_x\operatorname{Re}v_x\ge V\). Trimming the low real parts and high moduli as above gives a genuine \(X_0\subset A\) of size \(n^{1-o(1)}\) on which \(\operatorname{Re}v_x\ge V/(Ln)\). For every \(U\subset X_0\) of size \(n^{1-o(1)}\), test \(G\succeq vv^*\) against \(1_U\). Its off-diagonal signed Fourier sum is at least \(V^2/L\), so the band (5), with losses enlarged for \(|U|\), occurs on \(n^{2-o(1)}\) distinct *true* chords having both endpoints in \(U\). This conclusion for each prescribed \(U\) needs no assertion that the same edges work for every \(U\).

There is also joint positive information from the original \(C_4\) and the selected level. Set \(A_4=(C_4(f(x)-f(y)))_{x,y}\) and \(t=V^4|E|\asymp_L n^2\). The pointwise lower bound \(|F|^4\ge V^4 1_E\) gives \(A_4\succeq tG\), as a quadratic-form identity on the physical root vectors. Since \(G\succeq vv^*\), the Schur product theorem twice gives
\[
        A_4\circ\overline G\succeq tG\circ\overline G
                                    \succeq t(|v|^2)(|v|^2)^T .
\]
Testing against \(1_U\) implies that
\[
       \sum_{x,y\in U} C_4(f(x)-f(y))
                      \operatorname{Re}\widehat\mu(f(x)-f(y))
                         \gg n^2 C/L .                             \tag{7}
\]
Equal-score pairs contribute \(\ll Ln^3\), power smaller here. For \(\delta>1/3\), the upper in (4) also gives \(B\ll LC^2/n^2\). Therefore the absolute contribution to (7) from \(|\widehat\mu|>L'\sigma\) is \(\ll L\sqrt{T}\sqrt{B/(L'\sigma)^2}\ll L^2\sqrt{TC}/L'\), including the divisor cap for the multiplicity of nonzero scores. This removes that tail. With \(|\widehat\mu|\le L'\sigma\) kept, remove the tail \(C_4>L''\sqrt T/n\) using \(\sum C_4^2=T\) and the tail bound on its cardinality, choosing \(L''\) a sufficiently larger subpower than \(L'\). The low \(C_4\) terms and the terms with small real part contribute at most the applicable cutoff times the first norm of the other coefficient on \(\mathcal D\), bounded by Cauchy on at most \(n^2\) integers. Since \(\sqrt{TC}\asymp_L n^2 C\), the remaining terms carry (7). This gives \(n^{2-o(1)}\) actual chords of \(U\) satisfying (5) and \(C_4(d)\asymp_L \sqrt T/n\) **simultaneously**. For smaller \(\delta\), (7) and the separate dense signed band remain valid, but this argument does not pay all joint tails.



## 5. Joint selection with every fixed excess, by permitting another true dominant level

If a possibly different dominant amplitude is allowed, both phase and \(C_4\) can be made simultaneously large on the same actual chords for all fixed \(\delta>0\) at the original lower endpoint. Indeed \(T_6\gg\sqrt{T T_4}/L\) there, while \(\sum C_4^2=T\), \(T_4\asymp_L n^2\) and \(R(d)\le L\). Trim \(C_4\ll\sqrt T/(Ln)\) using \(\sum R=n^2\), and trim \(C_4\gg L\sqrt T/n\) by the second norm. After omitting the zero term we get a set \(\mathcal D_*\subset\mathcal D\) of at least \(n^2/L\) true frequencies with \(C_4(d)\asymp_L\sqrt T/n\).

Make a complete dyadic partition \(G_i=|F|^4 1_{E_i}\) of the actual waves, with any amplitudes below a fixed inverse polynomial combined in one negligible class. Write \(a_i=\|G_i\|_2^2\), \(b_i=\int G_i\), \(u_i=\widehat G_i/T_4\), and \(\sigma_*=\sqrt T/(nT_4)\). Thus \(\sum_i a_i=T\) and \(\sum_i u_i(d)=C_4(d)/T_4\). In particular
\[
  \sum_{d\in\mathcal D_*}\operatorname{Re}\sum_i u_i(d)
                    \gg n^2\sigma_*/L.
\]
Each \(i\) costs at most \(n\sqrt{a_i}/T_4\) in absolute value by Parseval. Therefore all \(a_i<T/L'\), for \(L'\) a sufficiently larger subpower, are negligible in total, and some truly dominant \(i\) has \(\sum_{\mathcal D_*}\operatorname{Re}u_i(d)\gg n^2\sigma_*/L\). The second norm \(\|u_i\|_2^2\le T/T_4^2\) trims the high-modulus tail \(|u_i|>L\sigma_*\), and the per-entry cutoff trims the low real parts. There remain \(n^{2-o(1)}\) frequencies in the **same** \(\mathcal D_*\) with
\[
     \operatorname{Re}\widehat{\mu_i}(d)\ge
          \frac{\sqrt{a_i/b_i^2}}{Ln},\qquad
     |\widehat{\mu_i}(d)|\le
          \frac{L\sqrt{a_i/b_i^2}}n,\qquad
     \mu_i=G_i/b_i.
\]
Here \(a_i\asymp_L T\); \(\mu_i\) is a real probability on the original \(E_i\), with \(L^2\)-density squared exactly \(a_i/b_i^2\). This uses the weight \(G_i/b_i\), not the uniform measure on \(E_i\). The selected \(E_i\) need not itself be at the minimum possible amplitude; the original minimum scale was used to supply \(\mathcal D_*\). The Fourier sum from the low endpoint and the new one agree on actual frequencies and their physical chord labels, not on any chosen real displacement.


**Frontier.** A genuinely arithmetic bound \(\sum_{d\in\mathcal D}R(d)C_4(d)^2\ll L n^5\) would eliminate the excess at the lower endpoint. Formula (5) and the subset-stable paired restrictions in §4 are necessary weighted restrictions in that range, but neither (5) nor the subpower density of its actual root-pair graph supplies a narrow phase menu. For general \(V\) the lower-return exponent in (1) does not exceed (2) or (4). The unsigned unrestricted moment remains open.
