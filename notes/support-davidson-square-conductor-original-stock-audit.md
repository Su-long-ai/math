# Davidson's Gaussian \(p^2\) moments and the actual native cubic stock

Primary source: [Morley Davidson, *Linear bounds and restricted moments in Waring's problem*, arXiv:2611.38306v2 §§13.4–13.7, pp. 53–59](https://arxiv.org/pdf/2611.38306v2#page=53), especially (50), (51), Propositions 13.5–13.8 and the unconditional completion of Proposition 13.4. This note is an independent transfer audit, **not** a proof of the unrestricted cubic eighth moment, and not a certificate that Davidson resolves the square-divisor endpoint.

## 1. What the source estimates, and the exact finite transform for original weights

Write \(Q=p^2\), \(p>3\), \(H=Q/Z\), and let \(L\) be the dyadic **prime** scale. The source's \(Z\) is the height of a six-dimensional normal box, not the original raw height, and \(H\) is the *complete Gaussian raw* scale. The quantity \(M_{\rm Dav}=\lfloor Q^{1/1000}\rfloor\) in §13.6 (also denoted \(M\) there) counts small rational-approximation numerators; it is unrelated to the original raw \(M\). Section 13.7 reuses \(M\) for a separate dyadic prime scale \(\le Z\).

For arbitrary literal raw weights \(w\) on \(\mathbb Z/Q\), let \(\widehat w(v)=\sum_xw(x)e_Q(-vx)\). For a unit \(a=rt^2\bmod Q\), with \(r\) fixed in either of the two squareclasses and \(t\) a unit, the exact expression is
\[
 \sum_{p\nmid x}w(x)e_Q(ax^3)
   ={1\over p}\sum_{v\bmod Q}\widehat w(v)
       \sum_{3ry^2=-v\bmod Q} e_Q(-2rt^{-1}y^3),                              \tag{A}
\]
where \(v,y\) on the right must be units. Indeed finite Fourier inversion gives a complete \(x\) sum. Summing the \(p\) lifts of \(x\bmod p\) vanishes unless \(3ax^2+v=0\bmod p\). At a unit stationary residue the derivative \(6ax\) is a unit, the unique stationary lift gives the same summand as all its lifts, and its evaluation is \(e_Q(-2ax^3)\). Put \(y=tx\). This verifies the branch multiplicities and the signs in the source.

For \(w\) the periodization of \(\exp(-\pi x^2/H^2)\), its discrete transform is
\[
       \widehat w(v)=H\sum_{v'\equiv v\bmod Q}\exp(-\pi v'^2/Z^2).
\]
Thus the pairs \((v',y)\) in (50) have positive Gaussian weights, two stationary branches, and scalar tag \(y^3\). Summing over the unit original numerators \(a\) is equivalent to summing over unit frequencies \(-2rt^{-1}\) at each \(r\), then dividing by two. Therefore the Gaussian identity for \(j=2,3\) is
\[
 {Z^{2j}\over p^{2j+2}}\sum_{a\bmod p^2}^{*}|U(a)|^{2j}
     ={1\over2}\sum_r\left(E_j(p^2,r)-{1\over p}E_j(p,r)\right).
\]
For arbitrary \(w\), the same finite proof has complex \(\widehat w(v)\) and its conjugates in the dual products, not the source's positive short weights. The subtraction is essential. On physical score lags \(d\), the unit-character orthogonality weight is
\[
 c_{p^2}(d)=
 \begin{cases}p^2-p,&p^2\mid d,\\-p,&p\mid d,\ p^2\nmid d,\\0,&p\nmid d.\end{cases}
\]
Thus the unit moment is \(p^2 E_{j,p^2}(w)-pE_{j,p}(w)\), not a positive physical count to which an input cutoff can simply be majorized. Majorizing only at the all-numerator level adds \(pE_{j,p}\) of the Gaussian. In particular the \(a=0\) term in that majorant is of order \(H^{2j}\). This cannot be erased by an assumed monotonicity of unit moments.

There is even a literal positive-weight monotonicity counterexample inside the original raw-height range: take the distinct actual roots \(x=1,\ y=1+p\), both units. Then \(y^3-x^3\) has exact \(p\)-depth one. Starting from weight 1 at \(x\), adding weight \(\varepsilon>0\) at \(y\) changes \(\sum_a^*|F_w(a)|^{2j}\) by \(-2jp\varepsilon+O_j(p^2\varepsilon^2)\), directly by the Ramanujan formula. For sufficiently small \(\varepsilon<c_j/p\) the change is negative, including \(j=2,3\). This disproves the proposed monotonicity on nonnegative original root weights, without claiming the same phenomenon for every unweighted alphabet size.

There is a quantitative obstruction to inserting the actual sparse raw alphabet in (A) while keeping Davidson's short dual window. For \(w\) supported on at most \(n\) distinct residues modulo \(Q\), Parseval and Cauchy give, for *any* frequency set \(B\),
\[
 {\sum_{v\in B}|\widehat w(v)|^2\over\sum_v|\widehat w(v)|^2}
      \le {|B|n\over Q}.                                                     \tag{B}
\]
This holds for the actual weights with arbitrary phases, including a fixed original circle shift, without removing any roots. In particular any \(O(Z)\) window covers only \(O(n/M)\) of this actual transform's squared mass when \(H\asymp M\) and \(Z\asymp Q/M\). Even the logarithmically widened effective Gaussian window covers only \(n^{-1+o(1)}\) at \(M\asymp n^2\). Band-limited replacement preserving the raw support would require \(n\gg M\) up to the chosen effective logarithmic window. This does not prevent an independently controlled tail on a more specialized test, but such control is not equation (50).

## 2. Primary scale and TT* audit

With original alphabet size \(n\), raw height \(M\asymp n^2\), and original square bank \(p\asymp P=n^{1+\beta}\), covering the same raw inputs by a comparable Gaussian requires \(H\gtrsim M\), hence \(Z\lesssim P^2/M\asymp n^{2\beta}\). Taking \(H\asymp M\) is the favorable choice. The upper range \(P\lesssim Z^{3/2}\) of Proposition 13.5 forces \(\beta\ge1/2-o(1)\); at the critical equality, \(P\asymp n^{3/2}\), \(Z\asymp n\). It cannot be applied with the raw length \(n\) instead of \(M\) merely because the input has cardinality \(n\). It is a homogeneous pure-cube kernel; a general fixed nonpure cubic or translated AP with lower coefficients needs a different Fourier/stationary analysis.

Proposition 13.7 uses \(u=10^{-6}\), not the exponent \(10^{-5}\) of the exceptional numerator count. The factorable denominator approximation is for almost all units as a counting-measure statement. Its pointwise bound uses complete sharp initial intervals and partial summation into the Gaussian; the exact same proof does not apply to arbitrary \(1_A\). The denominator factors sum to exponent \(1-u\); reducing \(b/q\) only removes a divisor \(g\mid h\) of the small numerator difference, leaves both prime factors, and keeps the factor inequalities in [Heath-Brown's cited theorem, as applied in §13.6](https://arxiv.org/pdf/2611.38306v2#page=58). The uniform bound used after smoothing is \(p^{1-u/4}\). The \(O(Q^{1-10^{-5}})\) exceptional counting measure is not a bound on its actual fourth-power mass, and it does not control a native winner chosen from one phase per prime or all differences between true winning frequencies.

One can legally retain the actual \(A\) by a genuine TT* construction with a Gaussian full kernel: take raw weights \(1_A(x)/\sqrt{w(x)}\) with \(w(x)\gg1\) on the actual raw range, and use the complete \(\sqrt w\)-weighted extension matrix. The squared input norm is \(O(n)\); differences of the genuine frequencies are tested against the complete Gaussian kernel. To absorb the low kernel in this argument at original height \(V\), the cutoff is \(R\asymp V^2/n\le O(n)\). The available nonexceptional kernel bound \(P^{1-u/4}\) exceeds \(n\) throughout the range \(\beta\ge1/2-o(1)\). Even ignoring the raw range restriction, its exponent could only absorb at \(\beta\le u/(4-u)+o(1)\). Differences also include nonunits and zero and need their own conditions. Consequently Davidson's bound is not a saving in this same-stock TT* test. The unnormalized all-numerator Gaussian principal term \(H^{2j}\asymp n^{4j}\) also dominates the trivial sparse unit-moment upper \(p^2 n^{2j}\) for \(j=2,3\) in \(1/2\le\beta<1\).

The unconditional **all-unit** Gaussian sixth moment in the completion of Proposition 13.4 has the stated \(L^8 Z^\epsilon(L/Z^{3/2}+Z^{-1/2})\) scale in its near-top range. There is no uniform power saving at \(L\asymp Z^{3/2}\). Proposition 13.7's smaller sixth moment is for nonexceptional numerators only and is obtained by multiplying the all-unit fourth moment by the improved pointwise square. Section 13.7's Proposition 13.8 uses Gaussian majorization of a nonnegative complete outer norm on the entire six-dimensional normal box, with prime conductor trace functions and cross differences \(qh-pk\). It is not a square-conductor quote about original signed root weights, labels, or old native lags. Restricting its outer norm positively to any actual normal set would still pay the complete box and would need a verified map from the original stock to those trace functions.

**The two clocks must not be identified.** A native lag \(p^e\mid t\) tested at \(b\) active digits has phase \(e_{p^b}(a\,t/p^e)=e_{p^{e+b}}(at)\), i.e. its raw-score conductor is \(p^{e+b}\). Therefore Davidson's raw period \(p^2\) literally matches the old lag only for \(e=b=1\). A unit two-active-digit test on a native \(e\ge1\) is raw \(p^3\) or deeper, not the source's kernel. The separate raw external samples \(a/p^2\) are not thereby equal to such a quotient phase. Even at \(e=b=1\), the full positive untrimmed correlation can be written as an outer mean of \(|F_A(\theta+(a+pk)/p^2)|^4 |F_A(\theta)|^4\) over \(k\bmod p\) and the original \(\theta\) circle; the sum over \(k\) selects \(p\mid t\). This identity retains the original \(\theta\)-translation and the zero lag. Davidson's pure rational Gaussian sums alone control neither that arbitrary translated sparse input nor a later proper signed lag filter.

## 3. The degree-twelve divisor veto is legitimate, but sees the wrong labels

The genuine degree-twelve polynomial \(D_4(v)\) in Proposition 13.6 is the product of the eight signed sums of the \(\sqrt{v_i^3}\) with first sign fixed plus. Sign invariance makes it an integer polynomial; for stationary units with \(v_i=b y_i^2\bmod p^2\) (\(b=-3r\)), homogeneity multiplies \(D_4(y_i^2)\) by \(b^{12}\), and any true signed cube relation modulo \(p^2\) implies \(p^2\mid D_4(v)\). Each nonzero value at four *fixed known short integer labels* names \(O(1)\) primes in a polynomial-size comparable bank. Exact zeros split by the rational squareclasses of the \(v_i\), since the distinct square-root characters in the corresponding multiquadratic field are linearly independent. The resulting \(O(Z^{2+\epsilon})\) integer zero labels and the \(O(Z^{7/2+\epsilon})\) dependent-class contribution are as in the source. With all independent sign branches the fourth moment upper still costs \(Z^{4+\epsilon}\); below that is a separate unresolved joint-distribution request. Equation (51) is the exact receiver when the unit pair sum and the two short labels are already given: the two cubed roots are recovered by their sum and difference of squares, and their stationary roots are then uniquely \(bX_i/v_i\).

For the original pure-cube lag quartet, substituting the **actual integer squares** \(v_i=x_i^2\) instead gives simply
\[
           D_4(x_1^2,\ldots,x_4^2)=\prod_{\epsilon_2,\epsilon_3,\epsilon_4=\pm1}
                            (x_1^3+\epsilon_2x_2^3+\epsilon_3x_3^3+\epsilon_4x_4^3).
\]
The natural labels now have height \(O(M^2)\), not \(O(Z)\). On an old isolated mark where exactly the true lag sign pattern vanishes modulo \(p\), \(v_p(D_4)=v_p(t)\). No higher-depth mark is gained, even after multiplying the labels by any known unit and taking their representatives modulo \(p^2\). If two sign patterns vanish modulo \(p\), the product can be divisible by \(p^2\) while both factors are only shallow. Given \(p\) and a canonical short label one can at most read two original residue roots, but the candidate interval has \(\asymp Z\ge n^{1-o(1)}\) names within the relevant scale, and these labels are not free early data.

## 4. True same-stock short-normal prices, two different gauges

The following are actual obstructions to two possible attempted *physical* transfers, not upper bounds on \(E_j\) of the source's independently generated dual roots.

**Trying to declare dual \(y\) itself an original root.** For fixed integer \(r\) in a polylogarithmic fixed menu, let \(A_{p,r}=\{x\in A:\ p\nmid x,\ \|3rx^2\|_{p^2}\le Z\}\), where \(\|\cdot\|_{p^2}\) is least absolute residue. Sum over the original primes before selecting any row. For fixed actual \(x\) and integer \(|v|\le Z\), if \(3rx^2-v\ne0\) the bounded-height integer names only \(O(1)\) dyadic \(p\) with \(p^2\mid3rx^2-v\). The exact zeros occur only at \(|x|\ll\sqrt Z\). Thus for the union groomed set \(A_p=\bigcup_r A_{p,r}\),
\[
 \sum_{p\asymp P}|A_p|\ll n^{o(1)}(nZ+P\sqrt Z),\qquad
 |A_p|\le n^{\beta+\epsilon}
\]
except for \(P n^{-\epsilon+o(1)}\) primes when \(Z\asymp P^2/M\), \(M\asymp n^2\). The two squareclasses can be represented by a fixed polylogarithmic menu on all but \(P/(\log P)^B\) primes, for any fixed \(B\): take \(K\asymp_B\log\log P\) smallest distinct odd primes \(\ell_i\), and use quadratic reciprocity after fixing \(p\bmod4\). The condition that all are squares excludes at least half the residues modulo each \(\ell_i\); direct CRT counting of all integers in the dyad gives \(O((P+\prod_i\ell_i)2^{-K})\), and the product is \(P^{o(1)}\). Include \(1\) in the menu. This is an elementary fixed menu, not a Chebotarev substitute for native divisibility.

In the complete original eighth moment \(T=T_8(A)\), for any six specified physical slots forced into \(A_p\), the true signed equation still counts a positive unweighted population of size at most \(T^{1/4}T_8(A_p)^{3/4}\) by Hölder on the original circle. Use the ordinary cubic divisor fourth bound to get \(T_8(A_p)\ll n^{o(1)}|A_p|^6\). Thus for original excess \(T\ge n^{5+\delta}\), the resulting six-slot population is \(o(T/P)\) on the good primes whenever
\[
             \beta < 1/2+3\delta/22
\]
with slack for \(\epsilon\). At the Gaussian endpoint \(\beta=1/2\) this applies for every fixed \(\delta>0\). It also bounds the corresponding dyad-weighted absolute mass after restoring the same original fixed dyadic scalar factors. If **all eight** original roots must be in \(A_p\) and the actual upper four-root lag \(t\ne0\) is divisible by \(p\), choose the first three upper raw roots; the modular score of the fourth has at most \(3(1+O(M)/p)\) true raw lifts, and of course at most \(|A_p|\). On the other shore fixed \(t\ne0\) costs \(n^{o(1)}|A_p|^2\) by the ordinary binary diversity bound (the zero residual case forces the other binary score to equal nonzero \(t\)). Hence the all-eight count is
\[
 \ll n^{o(1)}|A_p|^5 \min(|A_p|,1+M/P)
       \ll n^{1+4\beta+O(\epsilon)}
\]
for \(1/2\le\beta<1\). It is \(o(T/P)\) when \(\beta<(3+\delta)/5\). This is a negative result about the requested physical identification, not a claim of few total original \(p^2\)-lags.

**Using the actual stationary rescaling \(y=tx\).** Its equation is \(v=-3a x^2\bmod p^2\), not \(v=-3r x^2\). If the genuinely admissible winning numerator \(a\) is drawn uniformly from any fixed actual stratum \(\Gamma_p\) of relative unit density \(\gamma\), then for each fixed actual unit root \(x\) the fraction with \(\|3a x^2\|_{p^2}\le Z\) is \(O(Z/(\gamma p^2))=O((\gamma M)^{-1})\), since multiplication by \(3x^2\) permutes the units. Consequently the expected absolute original weight on records containing any such short stationary slot is at most a constant times \((\gamma M)^{-1}\) of the same absolute stock. This remains true when \(\Gamma_p\) was defined using the whole original roster, but not when the choice depends on the particular tested record. In the previously verified winner strata with \(\gamma\gtrsim 1/(n^{o(1)}K)\) and \(K\le n^{2-2\delta}\), this costs \(n^{-2\delta+o(1)}\). No signed lower after dropping these rare edges is asserted without the original signed margin. No bound on an adversarial deterministic winner or arbitrary record-adaptive squareclass gauge follows.

**Exact old-phase lift at raw period \(p^2\).** On the literal overlap \(e=b=1\), the old numerator is a unit \(b_1\bmod p\). Every unit lift \(a=b_1+pk\bmod p^2\) produces exactly the same phase \(e_{p^2}(at)=e_p(b_1t/p)\) on *every* old physical lag in the marked stock. For each original unit root \(x\), the residues \(-3(b_1+pk)x^2\) run through one fixed coset modulo \(p\), so at most \(1+2Z/p\) lift digits \(k\) can put that root into the short stationary interval. Since \(Z<p\) at the relevant near-endpoint superlinear scales and \(p\gg n\), fewer than \(p\) lift digits are forbidden even by the entire alphabet. Pick any other lift. Now **no unit original root** belongs to the short stationary interval, while the full original signed observable and all its weights are unchanged. This deterministic gauge check shows physical short stationarity is not an invariant of the original lag phase; it does not say all lifts avoid it or limit the true Fourier superposition (A). Counting nonexceptional numerators in Proposition 13.7 by itself cannot choose a good member of one predetermined coset: its upper bound on the exceptional set is much larger than \(p\).

For clarity, the bounded-numerator-density estimate in §4 applied to a quotient-stratum unit \(a\bmod p^2\) is only a proposed numerical alignment for such an \(a\), and it is not Poisson for the actual deeper raw conductor. It does give a same-signed-ledger veto against that proposed alignment. In the [actual conditioned sign strata](https://github.com/Su-long-ai/math/blob/c7d1e6af/checkpoints/original-two-active-digits-or-deep-native-chord-bins.md), the signed response has fixed sign and magnitude at least \(v w_p\) throughout its stratum, total variation is \(\le Lw_p\), and \(\gamma_p\gtrsim g/(L K v^2)\), \(v\le L\), \(K\le LK_0\), \(K_0/m\le n^{-c}\), \(m\le n^2\). The expected absolute removal normalized by \(v w_p\) is at most \(L/(\gamma_p M v)\le L K v/(gM)=n^{-c+o(1)}\). Thus all but a power-small fraction of the same stratum still have half their true signed response after deleting all physical records that meet this *proposed* short stationary gate. The mask depends on the numerator, so this local signed retention does not automatically extend to the existing variance, trace, or whole-cycle proof.
