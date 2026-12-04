# Full old mixed-phase angular patterns on the same actual auxiliary packets

This extends the [statistical same-bin boundary and fixed head-factor pattern result](original-small-state-statistical-conductor-boundary.md) in a **different** direction: prescribe arcs for the **full literal old additive–Mellin edge phase**, on an arbitrary fixed genuine physical graph in the same auxiliary bins, with all original positive weights kept. The word includes the actual coupled \(N,D\) factors. It holds at a **typical common primitive mixed mode**, not at the prescribed old quadratic character. It is not a correlation lower with a static test in that mode, and does not prove the unrestricted scalar eighth moment.

## 1. The genuine source and allowable tests

Use the actual positive one-key auxiliary bins of the preceding old-conductor result. Their real states \(d_q(E)=(j(E),k(E))\bmod q\) give at most \(q^2\) classes, with the unchanged actual \((p,t,q,\Lambda)\), dyadic original normalized row weights \(\mu\), and physical \(b\)-row stock. Let the true old \(p\mid t\ne0\), \(p\asymp n^{1+\beta}\), be the measuring prime of the literal labels \(H_p,V_p\). A mode \(m=(\xi,\chi)\) has \(\xi\ne0\) and a primitive multiplicative character \(\chi\) in the native old field. There is one common \(m\) per p, used for all levels, all q bins, and every edge. Write \(Z_{ab}(m)=e_p(\xi H_p(E_a,E_b))\,\chi(V_p(E_a,E_b))\) for the literal nonzero phase on an actual live old edge. Here \(a,b\) are positions of **original full physical rows**, not independent raw-slot pairings.

Take a fixed simple graph \(G\) on \(h=O(1)\) positions and prescribe a circular arc \(I_e\subset\mathbb R/\mathbb Z\) for each of its edges. Sample \(E_1,\ldots,E_h\) independently from the original \(\mu\) on that bin, retaining any fixed static physical pair masks \(A_{ab}\in[0,1]\) before seeing the native mode. On phase edges the mask is zero on the old dead chart. Masks on other physical pairs, such as all-raw-distinctness, may also be included. Write \(A=\prod_{a<b}A_{ab}\). Let \(F\), bounded by one, be any test of the entire genuine tuple of auxiliary states, with additional unit-bounded arbitrary true unary factors if desired. \(F\) and these unary calibrations may depend on the observed old \(m\); the physical pair masks may not.

For a fixed original bin one has, in expectation over primitive old \(m\), the uniform comparison
\[
 \begin{split}
 \mathbb E_m \sup_{F,\{I_e\}}\bigg|
  \mathbb E_{\mu^h}\!\left[A F
          \prod_{e\in G}1_{\arg Z_e(m)/(2\pi)\in I_e}\right]
  -\left(\prod_{e\in G}|I_e|\right)\mathbb E_{\mu^h}[A F]
                              \bigg|
 \ \ll_h\ K^{-1/4}
    + L\,K^{1/4}(\log(2K))^{|G|}
               \left(\frac{q^2(p+n)}{b}\right)^{1/4} ,
                                                        \tag{1}
 \end{split}
\]
for \(2\le K<p\) and the fixed actual masks of that comparison. The minor endpoint convention on any arc is covered by the smoothing below. The scalar \(A F\) can retain the genuine small-q pattern or its complex loop word. On the retained hard dyads \(b\ge n^{-\varepsilon_1}U/Q,\ U\ge n^{1+\delta-o(1)}\), suppose \(\gamma=\delta-\beta-3\sigma-\varepsilon_1>0\), \(Q=n^\sigma\). Taking \(K\asymp n^{\gamma/2}\) gives \(n^{-\gamma/8+o(1)}\) (one may reduce \(K\) below p if necessary, or weaken the exponent). Thus any fixed positive genuine auxiliary pattern with mass above this error sees the asymptotic shares of all such prescribed full old mixed-phase arc patterns. Shrinking arcs are allowed if their product length times that pattern mass stays above the error.

The average and bound hold after summing with any fixed nonnegative original bin weights; Markov yields the corresponding typical common-mode result, summed over all t and auxiliary bins for a given p, or across p with one mode at each. This does not replace the old modes by independent draws across edges or t.

## 2. The old upper on each nonconstant mixed Fourier word

A nonconstant graph Fourier word has an exponent \(k_e\ne0\) on at least one edge \(e=\{a,b\}\), with \(|k_e|\le K\). Freeze all other actual row positions. In a simple graph every other edge oscillatory factor is now unary in the two remaining records, or constant; their true frequencies and arbitrary calibrations are not required independent of \(m\). All other pair masks similarly become unary. The auxiliary test leaves a matrix in at most \(q^2\) native states on each side, hence a table of rank at most \(q^2\) on the true original row list. The fixed physical mask of \(\{a,b\}\) itself remains the fixed static mask in the [old joint Schatten upper](original-fixed-orientation-whole-record-mixed-operator.md); it is **not** folded into an arbitrary low-rank predictor.

For the selected edge the oscillation is precisely the original kernel at \(m^{k_e}\). The \(k_e\)-power map on old modes is bijective on the additive component since \(0<|k_e|<p\), and has multiplicative fibres of size at most \(|k_e|\). Restricting the input mode to nonzero additive and primitive multiplicative has inverse density \(L\). Thus its induced mode distribution has density \(\le L|k_e|\) relative to full old Haar. The original \(S_4^4\) upper and Schatten duality of [the same-bin boundary, equation (1)](original-small-state-statistical-conductor-boundary.md) apply with a further factor \(L|k_e|^{1/4}\). This bounds the expected absolute value of the normalized Fourier word by
\[
                    L |k_e|^{1/4}
                     \left(\frac{q^2(p+n)}{b}\right)^{1/4}.
\]
In particular no independent old frequency was assigned to the frozen edges. A bounded-rank test is permitted even after \(m\) is observed, so the same estimate holds for the needed calibrated supremum.

## 3. Approximation of real angular patterns

For any arc I, first enlarge/contract it by \(O(K^{-1/4})\) and use a Lipschitz transition of this width to majorize/minorize its indicator. At a degenerate width use the constant zero or one envelope on the appropriate side. The resulting functions have uniformly bounded variation, \(\ll K^{1/4}\) Lipschitz constant, and means \(|I|+O(K^{-1/4})\). Convolution by the degree-K Fejér kernel changes each by \(O(K^{-3/4}\log(2K))\) uniformly: its first absolute moment is \(O(\log(2K)/K)\), by the bound \(\min(K+1,1/[4(K+1)|x|^2])\) on \([-1/2,1/2]\). Adding/subtracting this uniform error gives sandwich polynomials \(P_\pm\). Each coefficient is \(O(1/(1+|k|))\) at \(k\ne0\) by variation, so each coefficient \(\ell^1\) norm is \(O(\log(2K))\), independently of endpoints or any mode chosen for those endpoints.

Use the midpoint \(P=(P_++P_-)/2\) for each edge. The product telescoping error is pointwise dominated by \(O_h(1)\) times the sum of the nonnegative errors \(Q_e=P_+-P_-\), since all factors have bounded absolute size. In this error bound one can drop \(|F|\) and any masks except the chosen live edge, using the actual positive row measure and nonnegative \(Q_e\). Its constant term costs \(O(K^{-1/4})\); its other Fourier terms are paid by the same old bound on a single edge. Expanding the main polynomial product gives the product of its constant means times the **actual unchanged** \(\mathbb E[A F]\); all other words are bounded by §2. Summing the coefficient bounds yields (1), including the supremum over arcs because all Fourier coefficients have the same majorants even when selected after \(m\).

This describes positive old **full phase** patterns on the same true weighted configurations, and keeps the current normalization and conductor. Picking the event in (1) as a new **pair mask dependent on the tested old mode** cannot then be used inside the original static-mask Schatten upper to infer a contradiction. That remains precisely the missing signed-lower issue. Also, the same reasoning cannot replace the product phase by a prescribed bare quadratic Mellin character: then some Fourier words have no additive component and the joint orthogonality comparison used here is not available. The exact fixed quadratic head-score result remains complementary.

[Reproducible physical phase check](../experiments/support-native-full-angular-pattern.py): uses the original true \(p=30029\), \(q=37\), \(t=-43992485\), \(\Lambda=20\) nongauge fixture, with original q-alternation \(30\). It rebuilds the actual old H and V entries from its same sixteen roots, then checks common primitive old phases and the simultaneous arc approximation at those literal corners. This is a finite check of phase and approximation roles, not evidence of the asymptotic equidistribution rate at four rows.
