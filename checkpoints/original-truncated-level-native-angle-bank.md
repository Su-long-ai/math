# True high-angle banks from a truncated level, above any fixed excess

**Proved unconditional bank supply at the actual amplitude scale.** It uses a positive finite-bandwidth approximation to one true amplitude level, not a small-doubling hypothesis on the whole score set. It gives a dense projection to the native lower digits using a genuine common real center. It does **not** localize the actual teeth in a short real arithmetic band, make their higher digits interchangeable, or prove the sparse cubic eighth-moment bound.

Let \(f\) be fixed, \(A\subset[-M,M]\) literal integers, \(M\le n^C\), \(n=|A|\), \(F(v)=\sum_{x\in A}e(v f(x))\), \(T=T_8(A)\ge n^{5+\delta}\) for fixed \(\delta>0\). All \(L\)'s below are subpower. The fourth moment is \(\le Ln^2\) by the binary cubic divisor bound. In the original circle, choose a dyadic \(V\) for which
\[
 G(v)=|F(v)|^8\,1_{\{V\le |F(v)|<2V\}},\qquad
                  T_V=\int G\ge T/L .
\]
By first omitting \(|F|^4<T/(2T_4)\), which costs at most \(T/2\), one may assume \(V^4\gg T/T_4\), with fixed harmless constants at endpoints of dyadic bins. Thus \(V^4\gg T/(Ln^2)\) and \(V\le n\). Set
\[
       C_V=V^8/T_V,\qquad
       n^{1+\delta-o(1)}\ll C_V\ll n^{3-\delta+o(1)} .
\]
Fix \(p\asymp n^\beta\) prime with \(0<\beta<\min(\delta,1/2)\) and a fixed integer \(r\ge1\); put \(P=p^r\). For almost all such primes \(p\), and almost all primes \(Q\asymp C_V/p\), put \(C_0=pQ\) and \(D=P C_0\). Then there is one **actual real center** \(\theta\), and at least \(P/L\) different \(b\bmod P\), such that for some \(j\bmod C_0\),
\[
                   \left|F\!\left(\theta+\frac{b+Pj}{D}\right)\right|
                                       \ge V/2 .                \tag{1}
\]
All frequencies in (1) are genuine exact points of the circle; in particular the smoothing below does not force one to change the selected displacement.

## 1. Positive polynomial-height cutoff and a divisor square mean

The function \(G\) is bounded by \(O(V^8)\), has mass \(T_V\), and \(\|G\|_2^2\le O(V^8 T_V)\). Take \(g=G*K_R\) for the nonnegative normalized Fejér kernel, with \(R=n^{C_1}\) an integer and \(C_1\) a sufficiently large fixed constant depending only on \(C\) and \(f\). Then \(g\ge0\), its mass is unchanged, its squared norm is no larger than that of \(G\), and its Fourier support lies in \(|z|<R\).

The smoothing can be chosen uniformly so that at any point with \(|F(v)|<V/2\), one has \(g(v)\le n^{-A_0}\) for any desired fixed \(A_0\). Indeed \(\|F'\|_\infty\ll_f nM^3\), so a true radius \(c_f V/(nM^3)\) around such a point misses the support of \(G\). The normalized Fejér tail outside radius \(\tau\) is \(O(1/(R\tau))\). A fixed sufficiently large \(C_1\) suffices since the input height is polynomial. This uses only a positive approximation for a local support implication, not an assumption that \(G\) is an exact low-frequency polynomial.

For any modulus \(m\), write \(C_m g(v)=m^{-1}\sum_{a\bmod m}g(v+a/m)\). Exact Parseval gives
\[
          \|C_m g\|_2^2=T_V^2+
                         \sum_{\substack{0\ne z\\m\mid z}}|\widehat g(z)|^2 .
\]
First average the nonzero coefficient sum over \(p\); each nonzero \(z\) of polynomial height has \(O(1)\) prime divisors in the fixed \(p\)-dyad. Then for a typical \(p\) average over the \(Q\)-dyad, which is at a fixed positive polynomial scale. Allowing subpower factors in the two Markov selections gives
\[
         \|C_{C_0}g\|_2^2\le T_V^2+
               \frac{L}{pQ}\|g\|_2^2\le L T_V^2.
\]
No small support cardinality, small doubling, or cancellation of absolute Fourier weights is needed. The same upper holds for \(C_D\), since it keeps a subset of the same nonnegative squared coefficients.

## 2. One common center and genuine occupied lower digits

Let \(Z_b(\theta)= C_{C_0}g(\theta+b/D)\). Then
\(C_Dg(\theta)=P^{-1}\sum_b Z_b(\theta)\). Its mean in \(\theta\) is \(T_V\); Paley–Zygmund using the squared bound above finds \(C_Dg\ge T_V/2\) on a set of measure \(\ge1/L\). Meanwhile
\[
           \int_{\mathbb T}\sum_b Z_b(\theta)^2\,d\theta
                   =P\|C_{C_0}g\|_2^2\le L P T_V^2.
\]
Markov with an adjusted subpower loss therefore allows a choice of \(\theta\) on the high set for which \(\sum_b Z_b^2\le L P T_V^2\).

Discard from each comb \(Z_b\) the individual teeth with \(|F|<V/2\), without moving any tooth. The trimmed part loses at most \(n^{-A_0}\) per normalized comb by the smoothing support implication; squared sums can only decrease since \(g\ge0\). The remaining total over \(b\) is then \(\gg P T_V\). Cauchy's inequality shows it is supported on \(\ge P/L\) different \(b\)'s, proving (1).

## 3. What it does and does not feed

These genuine reduced numerators can be selected after \(p,Q,\theta\), and their powers of \(V\) are the same for every selected root sum. Sending \(\eta=(b+Pj)/D\) to \(p\eta\) gives frequencies modulo \(P Q\) with the same distinct low \(b\) scale (multiplication by a unit in the low block merely relabels). The high band veto can be used at this **variable coarse size** \(C_V\): in its true-shell calculation the small-physical-chord tail ratio is \(pQ\,m^3/(R_{\rm shell}^2 V^4)\ll L n V^4/T_V\ll L n^{-\delta}\), since \(pQ\asymp V^8/T_V\). The diagonal and main kernel ratios are unchanged. Choose \(1-\delta<r\beta\le 1\), so \(Q\gg P\) with fixed power slack (absorbing subpower losses in the exponent of the amplitude threshold) for a dense \(P\)-position short-band veto. This yields actual banks at arbitrary fixed excess and excludes their concentration in any one of the stated short arithmetic bands.

The argument distinguishes **bottom-digit density** from **ordinary short-band density**. There is no implication that many of the selected high \(j\)'s share the same real coarse cell or form a low-complexity true \(Q\)-graph. It also does not assert \(q\)-independent \(H\)-peaks or source-adaptive genuine nonlinear phase supply. The remaining structural step is to relate the supplied high graph to a receiver that tolerates its actual high digits, or to derive a stronger localization or incompatibility from the true cubic input.

The [finite companion regression](../experiments/original_truncated_level_bank.py) checks the positive cutoff, exact discrete Parseval/grouping, and one common center on actual cubic samples; no asymptotic level supply is inferred from the test.


## 4. Joint high bank at a real displacement selected after the primes

The truncated-level method has a uniform-exact-\(d\) variant for \(H(d)\ge T/L_0\), where \(H(d)=\int |F(v)|^4|F(v+d)|^4\). Use soft dyadic cutoffs \(A(v)=|F(v)|^4\rho_{V_1}(|F(v)|)\), \(B(v)=|F(v)|^4\rho_{V_2}(|F(v)|)\), with \(\rho\in[0,1]\), support in \([V_i/2,2V_i]\), polynomial Lipschitz norm, and an overlapping partition of unity on the relevant amplitudes. By omitting either slot with amplitude fourth power below \(H(d)/(LT_4)\), and pigeonholing levels, the two levels may be selected with
\[
            H_{12}(d)=\int A(v)B(v+d)\,dv\ge H(d)/L,\qquad
                       V_i^4\ge H(d)/(Ln^2).
\]
The two heights necessarily differ by a subpower factor: with \(V=\max(V_1,V_2)\), the overlap has measure \(\ll T/V^8\), so \(H_{12}(d)\ll T(\min(V_1,V_2)/V)^4\). Hence a substantial pair has common amplitude scale \(V\) up to \(L\) and its support has measure \(\asymp_L T/V^8\). All possible dyadic pairs constitute a predetermined polylogarithmic menu. For each pair choose the coarse dyad
\[
                             pQ\asymp \max(V_1,V_2)^8/T .       \tag{2}
\]
The result is simultaneous for **all** real \(d\) whose selected pair has the stated substantial integral, at typical primes for the chosen pair's dyad. This is not a claim that the same \(Q\)-dyad works at every pair.

Smooth \(A,B\) separately by the positive polynomial-height Fejér kernel to \(A_R,B_R\). The soft cutoffs and \(\|F'\|_\infty\ll nM^3\) give uniform \(n^{-A_0}\) approximation for large enough fixed \(R\) (use \(\int_{\mathbb T}\|u\|K_R(u)\,du\ll \log R/R\)). For \(g_d=A_R(v)B_R(v+d)\) the integral is \(H_{12}(d)+O(n^{-A_0+O(1)})\). If \(g_d\) is not negligibly small at a tooth, both terms there have magnitude at least \(V_i/3\) in their respective slots, simply by the cutoff support and uniform approximation.

Jensen with the positive smoothing and grid Cauchy give pointwise
\[
  C_{C_0}g_d(v)
   \le \big[C_{C_0}(A^2*K_R)(v)\big]^{1/2}
        \big[C_{C_0}(B^2*K_R)(v+d)\big]^{1/2}.
\]
Taking the squared \(L^2\) norm and using Cauchy on the two factors yields a bound by the product of their respective \(L^2\) norms, **uniformly in \(d\)**. The typical-prime Parseval selection now concerns the two fixed functions \(A^2*K_R,B^2*K_R\), not a level mask that secretly depends on \(d\) and \(p\). Each has mean at most \(T\) and squared \(L^2\) norm at most \(L V_i^8 T\). Thus the product is \(\le L T^2\) by (2). As before fine squared norm is at most the coarse one by exact Fourier divisibility, even though the cutoff functions depend on the chosen real levels.

Apply Paley–Zygmund and the same \(P\)-bin Cauchy to \(g_d\). The good-center quantities are invariant under shifting the center by one fine grid tooth: the mean is unchanged and this merely permutes the \(P\) coarse-bin values. Thus after choosing a good center, shift it to **one genuine bright tooth** of the common bank. The center itself then has the true high pair \(|F(\theta)|\ge V_1/3,\ |F(\theta+d)|\ge V_2/3\), and the \(P/L\) genuinely high lower digits have the same bounds at \((\theta+\eta,\theta+d+\eta)\). This makes a common true four-angle witness \(\{0,d,\eta,d+\eta\}\) relative to \(\theta\), without an assumption that the high graph itself is closed under additions.

The [short-band veto](original-real-native-high-bank-short-band-veto.md#4-conditional-short-band-veto-without-the-near-sixth-low-fold-model) continues to apply using the higher-amplitude slot, because the physical small-chord tail ratio is then at most \(L C_0 n/\max(V_i)^4\le Ln^{-\delta}\) with (2). No inference that the true angular correlation integral of each new common shift is automatically near \(T\) is made here. A single joint high point and its selected dense lower-digit bank are weaker than that assertion; the near-sixth true score comb can sometimes supply the latter separately.


## 5. Measurable selection on many real cosets

The preceding argument actually gives a measurable set of good \(D\)-grid cosets of normalized measure at least \(1/L\). Indeed the lower fine-mean event from Paley–Zygmund has measure at least \(1/L\), and increasing the Markov threshold by a further subpower factor leaves at least half of that measure while bounding the square sum of the coarse bins. Both tests are constant under translation by \(1/D\). On each such coset write its representative as \(0\le\tau<1/D\). For each occupied lower digit \(b\) select the least index \(a_b\equiv b\bmod P\), \(0\le a_b<D\), that satisfies both genuine amplitude bounds with the original displacement. Ties are measurable as there are finitely many tests. Write \(B_\tau\) for these occupied digits. The union of the selected teeth \(\tau+a_b/D\) has measure at least \(1/(L C_0)\) by integration, not merely a finite grid of measure zero.

For any \(k\bmod P\) the map \(\tau+a_b/D\mapsto\tau+a_{b+k}/D\) on its natural domain is measure preserving and injective there (partition by the two selected indices, then translate). It keeps the same \(d\). On each good coset the sum of the domain sizes over \(k\) equals \(|B_\tau|^2\), so the mean domain measure over the selected space is at least \(1/(LC_0)\). This is an exact partial permutation, not a common translation: the full physical difference \(a_{b+k}-a_b\) can depend on \(\tau,b\) as well as on \(k\). No conclusion about \(I(\eta)\) for a single shift follows. See the [physical Fourier gap](original-level-physical-fourier-gap.md) for what these actual sets cannot do.
