# Nonzero integer sieve leakage at true conditioned rank-two RMS scale

**Unrestricted eighth moment OPEN.** At the sharp \(T_8\asymp n^5\) endpoint, a fixed typical genuine superlinear primary prime and a full bank of ordinary auxiliary primes can attain the rank-two RMS scale on the unweighted exact-nonzero occurrence law, while its \(h\)-step **nonzero integer** congruence sum has no fixed-power saving. A separate scale gives the same phenomenon for the complete native proper matched law, at the nominal \(W/p\) scale; its own inverse fourth-multiplicity effective width is not assumed equal to that scale. At the very same primitive physical shifts the two full original proper crossed coefficients and the proper complementary coefficient are positive at their endpoint sizes, and an actual solid band overlaps. No octets or weights are planted. This rules out a power saving based solely on these hypotheses, not an excess-specific argument or a receiver that detects the two true cores.

## 1. One true alphabet, parameters, and ordinary conditioning

Fix \(1<\rho<4/3\) and a fixed small \(a>0\) with \(6a<\rho-1\) and \(9a<3-\rho\). Set
\[
 N_1=N,\quad N_2=\lfloor N^{1-a}\rfloor,\quad \eta=N_2/N,\quad
 m=\lceil 100N^{1+a}\rceil,\quad
 A=[1,N_1]\ \cup\ m[1,N_2],\qquad f(x)=x^3.
\]
The actual raw roots in the two cores are disjoint, \(n\asymp N\), \(M\asymp N^2\), and the actual score difference gcd is one (the first three roots suffice). Dense fourth/eighth estimates and Minkowski give \(T:=T_8(A)\asymp N^5\). In particular \(W=n^8/T\asymp N^3\). For the sharp dense eighth estimate see [Hughes–Wooley, after Thm. 4.1](https://arxiv.org/pdf/1911.12262) or [Shin, Lemma 4.7](https://arxiv.org/pdf/2609.01690). The fourth estimate is the cubic difference divisor bound.

Take genuine inert primes \(p\asymp P=N^\rho\), \(p\nmid m\), deleting a vanishing fraction as needed below. Fix one such \(p\) **for the entire argument**. Use \(U=N^3/P\) and \(U_i=N_i^3/P\). The true lag \(t\) is one ordered four-root \(+,+,-,-\) score. The occurrence law \(\lambda_p\) gives unit weight to every actual such \(p\mid t,\ t\ne0\) occurrence on \(A\), then records \(u=t/p\) and normalizes. Including the exact \(t=0\) occurrences does not change the RMS or alias lower derived here up to subpower factors, but it can change its \(\ell^2\) effective width: we keep exact-zero removal in the width assertion. The proper matched law \(\mu_p\) gives unit weight to every actual proper octet on \(A\) with \(p\mid t\), \(t\ne0\), normalized on the same quotient. Proper means eight distinct true roots and no nonempty proper vanishing exact signed subsum. Both laws are symmetric from the actual reversals. When using \(q\)-exclusive laws we say explicitly so; the summed large-sieve obstruction already works for a single fixed \(\lambda_p\) or \(\mu_p\), independently of \(q\).

For a law \(\nu=\lambda_p\) or \(\mu_p\), write \(R_q^2=\mathbb E_\nu |\langle u\rangle_q|^2\) for the mean-square centered representative mod \(q\), on the exact primitive test \(a_q=1\). With \(h\) independent physical occurrence or octet draws, let \(Z=\sum_{j\le h}u_j\), \(Z'\) an independent identically distributed sum. The actual off-diagonal quantity is
\[
 {\cal L}_{h,q}(\nu)=\Pr(Z\ne Z',\ q\mid Z-Z').
\]
It excludes exact integer coincidence, not just equality of the formal wave labels. Polynomial-height h-fold values justify integer prime divisor counting. For the two scales defined below, the conclusion is \(R_q^2\asymp_L qU\) at almost every ordinary \(q\asymp Q\), \(h\asymp Q/U\), and \({\cal L}_{h,q}(\nu)\gg1/(Lq)\) at every eligible \(q\). In particular \(\sum_q {\cal L}_{h,q}\gg 1/L\), ruling out a fixed-power bound on that actual summed nonzero sieve. For the occurrence law this is the true rank-two RMS scale because \(1/\sum_u\lambda_p(u)^2\asymp_L W/p\asymp U\).

## 2. Actual pure-core masses and one-component smoothing

On the unscaled interval \(I_i=[1,N_i]\), write \(r_i(t)\) for the genuine four-root histogram. The \(p\)-divisible occurrence mass is \(\ge N_i^4/p\) by Cauchy on true pair-score residues; exact zero costs \(L N_i^2=o(N_i^4/P)\). At typical primary \(p\),
\[
 \sum_{p\mid t,\ t\ne0}r_i(t)^2\ll L N_i^5/P,
\]
by the entire interval eighth upper and actual nonzero integer prime divisors. This also holds with the full \(A\) histogram and \(N\) in place of \(N_i\). We use the same typical prime for both cores since there are only two tests, and multiplication of the second core by \(m^3\) does not change its divisibility at \(p\nmid m\). Thus the normalized nonzero true single-core occurrence laws \(L_i\) on the **unscaled** labels \(t/p\) have
\[
 \|L_i\|_2^2\ll L/U_i .
\]
The unscaled labels are bounded by \(2U_i\) times a fixed dyadic constant. Cauchy on that many labels gives actual matched lower \(\gg N_i^5/P\).

For a positive submass with controlled matched atoms, first discard \(r_i(t)>L' N_i\), for \(L'\) a sufficiently large subpower threshold compared with the preceding \(L\). The discarded occurrence mass is at most \(L N_i^5/(P L'N_i)=o(N_i^4/P)\). In the retained window Cauchy gives matched mass \(\gg N_i^5/P\). True improper octets on the complete interval number at most \(L N_i^{9/2}\): physical repeats cost \(N_i I_6\), proper exact subsums split into shorter moments, and \(I_6\ll L N_i^{7/2}\) by interpolation, not an unweighted smooth-cubic sixth estimate. The improper nonzero \(p\)-marked population is \(o(N_i^5/P)\) at typical primary \(p\), by the same genuine lag divisors. Hence there are \(\gg N_i^5/P\) genuine proper octets in this moderate-rank-degree subset. Its own probability on unscaled quotient labels has atoms \(\le L/U_i\), and in particular squared \(\ell^2\) norm \(\le L/U_i\). The selection is used only as an event for the independent walk draws from the **entire** proper law; we do not make it the input law. Optional removal of true \(p^2\)-deep terms in this component loses \(o(N_i^4/P)\) occurrences by \(\sup r_i\ll L N_i^2\), the \(O(N_i^3/P^2)\) nonzero deep labels and \(P>N_i\). Thus shallow true components could also be used.

For the full centered occurrence probability, \(V_p\asymp_L N^4/P\) by the congruence Cauchy lower and the true nonzero occurrence divisor average. Its full squared count is \(\asymp_L N^5/P\), the lower from the first true core. This proves the claimed \(W/p\) effective width. Exact zero is not being hidden: its mass can dominate the square effective statistic at this endpoint when \(p>N\).

## 3. The original occurrence law: critical RMS, with a real one-upper cause

Uniform primary residue control here uses the actual dense raw \(I_i\) coordinate intervals, **not** an estimate on arbitrary sparse input. For each nonzero residue harmonic modulo inert \(p\), completion bounds the pure-core sum by \(O(\sqrt p\log p)\), because the complete cubic polynomial with nonzero leading coefficient and an arbitrary added linear term satisfies the [Weil additive curve bound](https://www.mathnet.ru/eng/mat462). Equivalently use the cubic polynomial additive Weil bound; all cubic degrees are less than \(p\). The normalized Parseval second moments are \(N_i\) on the separate intervals and \(O(n)\) on \(A\), since the two residue multiplicities are each at most one after cubing and scaling. Thus signed triple actual residue counts on \(I_1\) are
\[
 N^3/p+O(N\sqrt p\log p)=(1+o(1))N^3/p
\]
uniformly in the prescribed target. Triple counts on the whole \(A\) have the analogous asymptotic with \(n\). For example, bound one of the three nonprincipal Fourier factors by \(O(\sqrt p\log p)\) and sum the other two by Parseval. This is why \(\rho<4/3\) is imposed here. In particular \(V_p\asymp N^4/P\), and the full conditional probability of any tuple containing an upper raw root is \(O(\eta)\), by fixing its actual slot and value. Removing exact zero is subpower-smaller than this normalization.

For the auxiliary bank take \(Q\asymp U\eta^{-1}\), \(h=\lceil \eta^{-1}\rceil\) (any fixed comparable rounding is allowed). Two disjoint actual component events inside \(\lambda_p\) are the entire nonzero all-lower native component and the genuine component \(J\) with **one upper root in one specified positive slot**, upper index \(N_2/2<y\le N_2\), and all other roots lower. The first has probability bounded below, the second has probability \(\asymp\eta\) because each fixed actual \(y\) has \((1+o(1))N^3/p\) true lower triple completions. In \(J\) its upper index is distributed with maximal atom \(O(1/N_2)\), and
\[
 u=(m^3 y^3+v)/p,\qquad |v|\le2N^3
\]
with a true three-lower-root signed sum \(v\). This quantity is nonzero and \(|u|\gg Q\) on all of \(J\).

For the RMS upper, the all-lower part has \(|u|\ll U\), and the mixed physical occurrence proportion \(O(\eta)\) contributes at most \(O(\eta Q^2)\). For the lower discard a vanishing fraction of \(q\) as follows. For any one actual polynomial-height \(u\) in \(J\), if \(\|u/q\|\le\tau\), then some integer \(k\) with \(|k|\le2\tau Q\) has \(q\mid u-k\). All those integers are nonzero, hence have only \(O(1)\) such prime factors. The number of such \(q\) is \(O(1+\tau Q)\). Averaging with any genuine \(J\) weights and taking \(\tau=(\log Q)^{-3}\) shows that at almost every \(q\) a fixed fraction of \(J\) has \(|\langle u\rangle_q|\ge\tau q\). Hence \(R_q^2\gg \eta Q^2/L\). Together, \(R_q^2\asymp_L Q U\) for the full law, not just one component.

To pay the exact integer diagonal, condition each of the two walks independently on seeing both kinds of draws (an actual all-lower draw and an actual \(J\)-draw). Its probability is bounded below by a fixed constant, since \(h\asymp\eta^{-1}\). Condition further on the actual component positions, freeze all but one of each in each walk, then compare \(Z,Z'\). After multiplying by \(p\), a possible equality specifies
\[
    m^3(y^3-y'^3) + [p(u_{\rm lo}-u'_{\rm lo})+v-v'] = \text{fixed integer}.
\]
The bracket is \(O(N^3)\), so there is at most one candidate integer high-index cube difference. Its probability is \(O(1/N_2)\): at zero use the bounded maximal index atom, and at nonzero a fixed difference factors into raw gap times a quadratic and has at most \(L\) actual ordered pairs. Given high indexes and their low triple scores, the remaining low-quotient difference has maximal probability at most \(\|L_1\|_2^2\ll L/U\) by Cauchy. Thus the conditional exact collision is \(\ll L/(U N_2)=o(1/Q)\), since \(a<1/2\).

Return just to the common good event, without fixing the two walks' different component positions. Their conditional laws are independent and identical, so residue Cauchy gives conditional congruence probability at least \(1/q\). Subtracting the just bounded **exact integer** diagonal proves \({\cal L}_{h,q}(\lambda_p)\gg1/q\). All subcomponents used above are events inside the one fixed full law.

## 4. The full proper matched law: the same mechanism at its natural second time scale

No exact proper mixed octet exists for this \(A\). Indeed its true conserved scalar equality has the form \(L_0+m^3H_0=0\) with \(|L_0|<m^3\). Thus \(L_0=H_0=0\); if both cores occur these are genuine nonempty proper zero subsums. Consequently the full proper matched law, with no alphabet mask, is **exactly** the mixture of its two interval-core proper measures. The high weight is \(\omega\asymp_L\eta^5\) by §2, and the unscaled high proper labels are nonzero and bounded by \(O(U_2)\).

Use the distinct auxiliary scale \(Q\asymp U\eta^{-5}\) and \(h=\lceil \eta^{-5}\rceil\). The large core supplies squared residue width \(O(U^2)\); the high mixture contributes at most \(O(\omega Q^2)\). For every nonzero unscaled high label \(v\), \(m^3 |v|\gg Q\), so the divisor small-arc test from §3 applies to \(u=m^3v\) uniformly, without selecting a new component. It gives \(R_q^2\asymp_L Q U\) at almost every \(q\), for the **full actual matched proper** probability. This is its \(W/p\) nominal scale. The proof does not identify its own effective width \(1/\|\mu_p\|_2^2\) with \(W/p\), which would require a fourth multiplicity estimate.

At this time scale condition each walk on an actual draw from each of the two moderate-multiplicity core subcomponents of §2. The probability is \(\gg1/L\), since the low subcomponent has mass \(\gg1/L\), the high subcomponent \(\gg\eta^5/L\), and \(h\asymp\eta^{-5}\). Freeze all but one selected draw per core in each walk. The varying exact difference is \((u-u')+m^3(v-v')\), with \(|u-u'|\ll U\ll m^3\); therefore each desired value fixes both true integer coordinate differences. Their atom bounds yield conditional exact collision \(O(L/(U U_2))=o(1/Q)\) by \(9a<3-\rho\). After unfreezing component positions the two walks still have identical conditional laws. Subtract this bound from the universal \(1/q\) conditional congruence lower to get
\[
 {\cal L}_{h,q}(\mu_p)\gg 1/(L q).
\]
No moment or smoothing claim was made for mixed nonproper populations. The argument is also valid after the \(q\nmid t\) gate on this matched law: for both true cores, \(q>O(U)\) and \(q\nmid m\) mean that *every* nonzero native core quotient already survives. In fact this is the same fixed law for every \(q\) here. On the occurrence law an optional \(q\)-exclusive version deletes actual rows, and the transfer of its near-uniform one-upper component would require a separate check; the raw sieve counterexample did not perform that deletion.

## 5. Same physical signed winners, and what this refutes

Both scales have \(pq\gg N^3\) by a power and \(q<n^{2-\epsilon}\). Select typical \(q\) for low-octet marking as in §2. At the actual primitive \(d=1/(pq)\), every real lower-core lag phase is \(1+o(1)\) uniformly, since \(|t|\ll N^3\). Only the pure-core proper octets can enter the full \(A\) proper ledger. The entire high-core matched proper stock marked by \(p\), or by \(q\), is negligible respectively at scales \(N^5/p,N^5/q\): the first follows above and the second follows by its actual nonzero divisor average (even if \(q\) exceeds the high occurrence threshold). The lower p and q stocks have no nonzero \(pq\) overlap since \(pq>O(N^3)\); the whole lower complementary proper population has mass \(\gg N^5\) upon deleting the two rare nonzero marks. Thus the genuine full \(A\) p-only and q-only signed proper readings at the same unit attain \(\gg T/(Lp)\), \(\gg T/(Lq)\), and the neither-marked signed reading is \(\gg T\). On a fixed real band \(E\) about zero of width \(\asymp N^{-3}\), the leading true core has \(|F|\gg N\), the upper has only \(N_2=o(N)\) total amplitude, and \(d=o(N^{-3})\). Hence the actual band has fixed-fraction eighth mass, \(H_E(d)\gg T\), and separately \(|F_A(d)|=(1-o(1))n\). These are the actual paired physical and signed properties, not detuning or an eighth-moment excess.

A rare lifted second component of probability \(\asymp 1/h\) up to subpower factors is naturally present in these *unmodified* laws and remains visible at the real inverse-sieve time \(h\). This gives the displayed fixed-power obstruction to bounding the weighted nonzero-divisibility sum by \(n^{-c}\) at the critical RMS scale based only on cubic origin, near-unit phase deficit, full signed marked wins, polynomial height and typical primary primes. It neither refutes an excess-dependent receiver that excludes this payable two-core structure, nor says that trimming rare components is allowed free when a specific original statistic must be preserved. The occurrence-bank obstruction has the actual effective support \(W/p\); the matched-bank assertion keeps the nominal scale and marks its conditional \(\ell^2\) distinction.


## 6. Exact hereditary selection does remove this endpoint arm

Write the two actual cores as \(K,D\), with \(e=|D|/|A|\asymp\eta\). No exact eight-root equality uses just one upper score: as in §4 the lower subtotal cannot reach \(m^3\), while every nonzero upper score is a multiple of it. Thus for the original entire unweighted Haar moment, including repetitions,
\[
 0\le T_A-T_K\ll T_A\eta^{5/4}=o(\eta T_A).
\]
Indeed every contributing slot pattern with upper participation has at least two upper slots; its bound by physical Hölder is \(O(T_K^{(8-j)/8}T_D^{j/8})\) for \(j\ge2\), and \(T_D\asymp N_2^5\asymp\eta^5 T_A\). Therefore \(T_K/|K|^5>T_A/|A|^5\) by the missing linear \(5e\) term, and the particular two-core \(A\) is not a total ratio-extremizer.

This is not a failure of weak hereditary bounds alone. In fact for every nonempty actual \(C\subset A\), one of its two core intersections has at least half its roots. After the real dilation is undone on that part, four-score span is \(O(N^3)\). Cauchy on these exact scores implies \(T_C\gg |C|^8/N^3\), hence \(T_C\gg (|C|/n)^8T_A\) on **all** subsets. And on the solid band about zero actually used in §5 every macroscopic \(C\) retains a fixed relative amplitude and the corresponding fixed-band hereditary eighth lower because its upper-root fraction is negligible. It is the rare whole \(D\) that fails the stronger fixed-band lower. Indeed any fixed-fraction high set \(E\) for the constructed \(A\) lies where \(|F_K|\gg N\). By [Baker–Chen–Shparlinski Lemma 5.5](https://arxiv.org/html/2108.10439#S5.SS3) this complete lower cubic sum lies in \(L\) true arcs of lengths \(\ll L N^{-3}\). The true period \(1/m^3\) of \(|F_D|^8\) bounds its integral on an arc of length \(r\) by \((r+1/m^3)T_D\). Thus on **any such solid \(E\)**,
\[
  \int_E |F_D|^8\ll L N^{-3}T_D
       \ll L \eta^5 N^2
       =o(\eta^8 T_A).
\]
One cannot use this example unchanged after the genuine fixed-band hereditary extremizer either. For the actual interval \(E\) used in §5, the linear-in-\(F_D\) term in the restricted eighth integral is also \(o(\eta T_A)\): each word with precisely one upper root has nonzero physical frequency of size \(\gg m^3\) and integral \(O(m^{-3})\) over that interval, while terms with at least two upper roots use the full Haar Hölder bound above. Thus removal also improves that particular restricted ratio.

Two useful explicit discriminators survive in their stated scopes.

1. **A genuine separated arm in a total ratio-extremizer.** For any actual ratio-extremal \(A\), suppose every true octet touching \(D\) uses at least \(k\) \(D\)-slots. The loss on deleting \(D\) is at least \([1-(1-e)^5]T_A\gg eT_A\), and the genuine slot Hölder upper is \(O(T_A(T_D/T_A)^{k/8})\). Consequently \(T_D\gg e^{8/k}T_A\). In fact exact total maximality also gives the reverse pure bound \(T_D\le e^5 T_A\). Without assuming any initial slot exclusion, the genuine contribution of all patterns with at least two \(D\)-slots is therefore \(O(e^{5/4}T_A)\). Thus the true **exactly one-\(D\)** octets on an exact extremizer have mass at least \((5-O(e^{1/4}))eT_A\) for sufficiently small \(e\); this is Haar and does not automatically persist after a late primary mark. For \(k=2\) no sufficiently small separated arm can survive exact total maximality, and in particular a pure \(e^5\) core cannot be the rare arm. Combining \(T_D\ll L(en)^6\) excludes such an arm entirely when \(e\ll n^{-(1-\delta)/2}\) by a fixed power under \(T_A=n^{5+\delta}\). This is unconditional **given the exact ratio-extremality and true slot exclusion**, not given merely the much weaker \(e^8\) hereditary lower.

2. **True mixed proper participation on a solid fixed-band hereditary input.** Suppose \(T_E(D)\gg e^8 T_A\), \(E\) is an actual solid high band for \(A\), \(e\) is small so \(|F_{A\setminus D}|\gg n\) on \(E\), and define on the entire circle the two nonnegative physical profiles
\[
  G_{\rm mix}=|F_{A\setminus D}|^2 |F_D|^2,\qquad G_A=|F_A|^4 .
\]
Their Fourier coefficients count actual quartets. One \(D+\) and one \(D-\) root are in the specified first quartet of \(G_{\rm mix}\) and none needed in the opposite quartet. The \(p\)-average of the exact cross-correlation is at least its \(i=0\) term, because both profiles are nonnegative:
\[
 \sum_{p\mid t}\widehat G_{\rm mix}(t)\widehat G_A(-t)
  \ \ge\ \frac1p \int_{\mathbb T}|F_{A\setminus D}|^2|F_D|^2|F_A|^4
  \ \gg\ \frac{e^2 T_A}{p}.
\]
The final step uses \(|F_D|\le en\) and the fixed-band eighth lower to get \(\int_E|F_D|^2\gg e^2 T_A/n^6\). The exact self is at most \(L e n^4\), by the binary divisor bound and the actual cancelling pair. The usual total nonzero nonproper mark is \(\ll L n^5/p\) at typical primes, uniformly since the tagged counts are a subset of the full counts; optional \(q\mid t\) erasure costs at most \(L T_A/(pq)\) for typical pairs. If these are power-smaller than \(e^2 T_A/p\), there is the same **genuine proper mixed participation**. For example for \(p=n^{1+\sigma}\), \(T_A=n^{5+\delta}\), it suffices that \(e n^{\delta-\sigma}\), \(e^2 n^\delta\) and (if used) \(e^2q\) be power-large.

If all distinct \(D\) score gaps exceed the low-core score difference bound plus \(2pQ\), every proper first mixed quartet just counted has \(|t/p|>Q\) (by enlarging the fixed constant for \(q\in[Q,2Q]\)). The elementary \(u-k\) prime divisor average then forces, at *the original test \(a_q=1\)* and typical q, a contribution \(\gg e^2Q^2/L\) to squared RMS of the whole fixed proper law, normalized by the usual \(LT_A/p\) full mass upper. The tagged submeasure is fixed before q. Thus a rare branch consisting only of far pure \(D\) with effective weight \(e^5\) cannot explain RMS at time \(h\asymp e^{-5}\) on this hereditary mixed stock. An arbitrary late changing \(a_q\), or tagged mixed lags that are not actually large, do not satisfy the elementary divisor test; there is no general fixed-power RMS-sieve upgrade claimed. With the same score-gap separation and \(G_A\) replaced by \(|F_{A\setminus D}|^4\), the full unmarked cross lower \(\gg e^2 T_A\) is itself incompatible with separated scores if a distinct \(D\) pair cannot be balanced by six low roots and the remaining diagonal \(O(|D| I_6(A\setminus D))\) is smaller.

## 7. GitHub finite check

[GitHub Actions 48804601057, job 150051437440](https://github.com/Su-long-ai/math/actions/runs/48804601057/job/150051437440) passed at exact script [840ca5fb](https://github.com/Su-long-ai/math/commit/840ca5fb13deaef3fa3ebbc791e8ba8076fe5dd7). The regression enumerates 36 actual roots in separated scales with primary \(p=59\), 27,494 actual nonzero native occurrences, 1228 one-upper records and 13,504 plus 512 actual proper core records; it checks from the actual signed subsets that no mixed proper record survives. It independently computes exact integer and cyclic collisions after conditioning the walks on true component events. For example the conditional occurrence walk gives nonzero alias probability 0.003381 at \(q=277\), while the proper matched conditional walk of 28 steps gives 0.000137 at \(q=4549\) after its exact integer diagonal 0.000106 is removed. At the actual unit \(1/(59\cdot4591)\), the complete exact proper \(p\)-only and \(q\)-only transforms are approximately \(+13348.35,+63.64\). Finite values verify the identities and phase signs, not the asymptotic exponents, rare-weight scale, or hereditary exclusion.
