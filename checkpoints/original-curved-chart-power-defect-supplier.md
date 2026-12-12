# Actual power-divisible top cube differences on curved quotient charts

**Proved below, not the unrestricted eighth-moment upper.** These are two independent consequences on a specific genuine subclass, containing the classical Erdős–Turán alphabet. In the first, an affordable physical modulus can be chosen *before* the local chart: every candidate modulus in the scale gives equally legitimate true charts, including for an almost-full cardinality subalphabet. In the second, no additive-container or octet-dominance assumption is needed. An arbitrary sparse root alphabet is not assumed to have this geometry.

## 1. Actual input model and the receiver

Let \(N\to\infty\). The distinct true integer roots are assigned to distinct indices \(1\le j\le N\), partially occupied if desired, and have polynomial height in \(N\). On all occupied indices,
\[
 x_j=P(j)+\sum_{\nu=1}^m c_\nu\lfloor g_\nu(j)\rfloor.
\]
Here \(P\in\mathbb Z[J]\) has fixed degree \(d\ge2\) and nonzero leading coefficient \(a\); \(c_\nu\in\mathbb Z\), \(m\) is fixed, and the real \(C^2\) functions satisfy \(\|g_\nu''\|_\infty\le C/N\) on the parameter interval with fixed \(C\). Coefficients and first derivatives may move with \(N\). Let \(f\) be a fixed integral cubic with leading coefficient \(a_f\ne0\), \(k=3d\), and \(L=2^{k-1}\).

For any \(0<\xi<1/2\), **every integer** \(1\le q\le N^{1/2-\xi}\) and any actual subalphabet \(X\) of \(N^{1-o(1)}\) roots supply
\[
 \boxed{\ 
 \#\big((L f(X)-L f(X))\cap q^k\mathbb Z\setminus\{0\}\big)
     \ \ge (\sqrt N/q)^k N^{-o(1)}.
 \ }                                                               \tag{1}
\]
Each displayed value has an actual representation by \(L+L\) roots of \(X\) with **equal first and second raw power sums**. Repetitions within these multisets are allowed. The count is of distinct genuine integers, not weighted records or congruences.

### Partition after \(q\), with no graph density loss

First partition \(1,\ldots,N\) into consecutive blocks of length \(B=\lfloor\sqrt N\rfloor\) except possibly the last. Inside each take the \(q\) numerical residue classes of the original index. On a class write \(j=j_0+q b\) with \(0\le b<H=\lceil B/q\rceil\), allowing missing indices and padding the last block. The total slot capacity is \(O(qH(N/B+1))=O(N)\) uniformly. At least one chart has \(\ge HN^{-o(1)}\) occupied roots from the true \(X\). As functions of the local \(b\), the genuine integers \(v_\nu(b)=\lfloor g_\nu(j_0+q b)\rfloor\) stay within a fixed constant \(C'\) of a real affine function, by Taylor on the original \(B\)-block. The top coefficient of the raw polynomial in \(b\) is \(a q^d\). No congruences on \(j_0\) or on the derivative of any floor function are required.

For completeness the cube lift is the fixed finite-graph argument of the [Erdős–Turán checkpoint](https://github.com/Su-long-ai/math/blob/e47e4ed5/checkpoints/original-critical-erdos-turan-sidon-curved-row-supply.md), applied here **after any prescribed \(q\)**. Take a fixed integer \(K>2^d C'+1\) and use the graph of the actual vertices \((b,v_1(b),\ldots,v_m(b))\) in
\[
   G=(\mathbb Z/(4H+1))\times(\mathbb Z/K)^m.
\]
In a contributing affine \(k\)-cube of \(G\), each first-coordinate direction has a unique signed lift \(h_i\) in \((-H,H)\) and all actual vertices have these same genuine edge increments. This follows by subtracting the endpoint coordinates on every parallel edge, since their possible differences are in that interval; no unwrapping claim is made on unrestricted group elements. On every \(d\)-face the integer mixed difference of a floor digit is zero modulo \(K\). The affine approximation bounds its absolute value by \(2^d C'<K\), so the difference is exactly zero. Hence each digit on this Boolean cube has degree at most \(d-1\).

The two raw observables \(x,x^2\) have Boolean degrees at most \(d,2d\) respectively. The top degree of the actual \(f(x)\) comes only from cubing the top part of \(P(j_0+qb)\), with distinct Boolean directions. Consequently the same genuine cube satisfies
\[
 \Delta^k x=\Delta^k x^2=0,\qquad
 \Delta^k f(x)=a_f a^3 k!\,q^k\prod_{i=1}^k h_i.                     \tag{2}
\]
Here \(\Delta^k\) is the alternating sum over the actual \(2^k\) vertices. This also shows why recording digit classes without the actual-lift check would not suffice.

Let \(D_0\) be the indicator of the graph occupied by \(X\) in the chart, of density \(\alpha\). The number of true cubes is \(|G|^{k+1}\|D_0\|_{U^k}^{2^k}\), at least \(|G|^{k+1}\alpha^{2^k}\) by Cauchy. If any \(h_i=0\), uniqueness of the graph vertex above \(b\) implies the **whole group direction** is zero. For each such direction the count is \(|G|^k\|D_0\|_{U^{k-1}}^{2^{k-1}}\): the repeated pairs reduce to the same indicator. Using monotonicity of the Gowers norms, these zero-product cubes are a fraction at most \(k/(|G|\alpha^{2^{k-1}})\). This tends to zero when \(\alpha=N^{-o(1)}\), since \(H\ge N^{\xi+o(1)}\).

For each given nonzero integer in (2), the ordered signed \(h_i\)'s are bounded by the fixed-order divisor estimate \(N^{o(1)}\); the product is at most \(H^k\) in absolute value. There are \(O(H)\) bases and only constantly many higher digit directions. Dividing the lower cube count by this true multiplicity gives (1). More quantitatively, if \(|X|\ge N^{1-\eta}\), the same proof gives \(\gg H^k N^{-\eta 2^k-o(1)}\) distinct values whenever \(H N^{-\eta 2^{k-1}}\) is power-large. The formula is independent of the size or sign of \(a\), which only multiplies all differences by the same nonzero integer on a chart.

## 2. Discriminating any affordable integer score host

Let \(Y\subset[-N^{C_0},N^{C_0}]\cap\mathbb Z\) with \(|Y|=N^{b+o(1)}\) and \(|Y+Y|\le N^{o(1)}|Y|\) for some fixed \(0<b<k/2\). Suppose \(f(X)\subset t+Y\) or \(t-Y\) for actual roots in the model. The [optimal physical power modulus](https://github.com/Su-long-ai/math/blob/4beadcbca91d35538a0001db9ce9a0343ba31c78/checkpoints/original-entropy-interpolation-cheap-power-moduli.md), with \(h=k,\ \beta=b/k<1/2\), gives an integer \(q=N^{b/k+o(1)}\) such that
\[
  \#\big((LY-LY)\cap q^k\mathbb Z\big)\le N^{o(1)}.
\]
To see the last implication directly, add one representative of each class in \(Y\bmod q^k\) to every displayed difference. All sums are distinct and lie in \((L+1)Y-LY\), of size \(N^{b+o(1)}\). The chart in §1 is then made at that **same \(q\)**. At \(|X|=N^{1-o(1)}\) its lower bound gives \(N^{k/2-b-o(1)}\) genuine nonzero differences, a contradiction. The quantitative version even gives
\[
       |X|\le N^{1-(1/2-b/k)/2^{k-1}+o(1)} .
\]
Indeed for any fixed \(\eta<(1/2-b/k)/2^{k-1}\) both the diagonal-removal margin and the exponent \(k(1/2-b/k)-\eta2^k\) are positive. The case \(b=0\) already follows from the degree bound on score multiplicity.

In particular a subalphabet of \(N^{1-o(1)}\) in this model cannot have \(|j f(X)-j f(X)|\le N^{b+o(1)}\) for every fixed \(j\) with any fixed \(b<k/2\). To reduce this statement to a low-doubling \(Y\), pick \(j_N\to\infty\) sufficiently slowly that \(|j_N f(X)|\le N^{b+o(1)}\) and \(j_N\le N\); translate its root-score set to contain zero. Along the powers of two up to \(j_N\), there is a doubling step of multiplicative cost \(N^{o(1)}\) since the logarithmic growth telescopes and there are unboundedly many steps. Use that smaller sumset as \(Y\). Along a subsequence its exponent converges to \(b_0\le b\); it contains the translated original scores. The argument does not assume that \(f(X)\) itself doubles by a subpower.

One instance is \(x_j=2pj+(j^2\bmod p)=j^2+2pj-p\lfloor j^2/p\rfloor\) on \(j=1,\ldots,p-1\), \(N\asymp p\) and \(k/2=3\). The quantitative occupancy bound for \(b=2\) is \(|X|\le N^{1-1/192+o(1)}\). This is a prohibition on a nearly sixth-scale **integer container** for any large subalphabet of this specific array, not a parameter-menu supplier on generic native secants. The present bounded-curvature assumption does not automatically include the hard scalar rotations with growing curvature constant treated in the earlier checkpoint.

## 3. Standalone projected large-values bound with explicit losses

Let \(|w_j|\le1\) be fixed complex weights on the occupied indices and set
\[
 U(\gamma)=N^{-1}\sup_{\alpha,\beta\in\mathbb T}
      \left|\sum_j w_j e(\alpha x_j+\beta x_j^2+\gamma f(x_j))\right| .
\]
With \(H\asymp\sqrt N\), there is an absolute constant for this shape such that
\[
 \boxed{\quad
 |\{\gamma:U(\gamma)\ge u\}|
       \ll_\epsilon N^\epsilon H^{-k}u^{-2^{k+1}}
       \qquad (u^{2^k}\ge C_1/H).
 \quad}                                                            \tag{3}
\]
No octave of the global eighth moment is invoked. In particular \(U\ge N^{-o(1)}\) occupies at most \(N^{-3d/2+o(1)}\). For the classical quadratic chart \(d=2\), the ordinary eighth weight on \(|F|\ge N^{1-\sigma}\), \(0\le\sigma<1/128\), is \(\ll_\epsilon N^{5+120\sigma+\epsilon}\) by dyadic summation of (3). This spectrum estimate is valid even if the near-full band is not the dominant band. It is not a bound below that strip.

For (3) use the unmodulated partition \(q=1\) in §1. Place the genuine weighted phase on the graph and zero on padding. Let \(G_*(\gamma)\) be the uniform average over graph charts of the \(2^k\)-th power of their \(U^k\) norms. Each real nonnegative summand is independent of \(\alpha,\beta\) **by the true first- and second-moment cancellation (2)**. Jensen and the uniform \(O(N)\) capacity give \(G_*(\gamma)\ge c\,U(\gamma)^{2^k}\) despite chart cancellation in the scalar sum. All Fourier terms come from the genuine (2). The zero term has absolute size \(O(1/H)\), by counting all cube arrays with a zero direction. Each nonzero integer coefficient has absolute size \(O_\epsilon(N^\epsilon/H^k)\) by the same product-divisor count, divided by \(|G|^{k+1}\). The total absolute Fourier coefficient mass is at most one, since cube weights have modulus at most one; **no coefficient positivity is asserted for complex weights**. Parseval gives \(\|G_*-\widehat G_*(0)\|_2^2\ll_\epsilon N^\epsilon/H^k\). On the indicated large-values set the diagonal is less than half the lower, with \(C_1\) fixed large enough, proving (3).

## 4. A general true score-host extraction, independent of this model

For reuse elsewhere, let \(A\) be arbitrary integer roots of polynomial height in \(N\), \(|A|=N\), and suppose \(E\) is any actual scalar high set of measure \(\mu\ge N^{-C_2}\) on which \(|F|/N\ge N^{-o(1)}\). There is a genuine integer set \(B\), of size at most \(\mu^{-1}N^{o(1)}\), doubling \(N^{o(1)}\), such that a translate of \(B\) contains the scores of \(N^{1-o(1)}\) actual roots. This assertion does not require dominance of \(E\) in the full \(T_8\) or any moment inequality beyond positivity.

Write \(\nu\) for the raw uniform pushforward under \(f\), and \(a_j=\|\nu^{*j}\|_2^2=\int|F/N|^{2j}\). Monotonicity and the actual high set show that \(a_j\ge\mu N^{-o(1)}\) at all sufficiently slowly increasing orders. Along the orders \(2,8,32,\ldots\) up to a slowly growing cutoff, the logarithmic growth in \(1/a_j\) is \(O(\log N)\). One adjacent pair \(2j,8j\) hence has \(a_{2j}/a_{8j}=N^{o(1)}\). Choose the cutoff so the support of \(\nu^{*4j}\) remains polynomial height and \(a_{8j}\ge\mu N^{-o(1)}\). This uses the actual amplitude deficit times the largest order \(=o(\log N)\), not a uniform-in-order interpretation of the hypothesis.

Put \(p=\nu^{*4j}\). Its maximum is \(\le a_{2j}\) by Cauchy, and \(\int|\widehat p|^4=a_{8j}\). Polynomial support allows truncating very small masses at negligible total error. The usual \(O(\log N)\) dyadic decomposition and Minkowski give one integer level \(D\) at weight \(\tau\) with \(\tau^4 E_+(D)\ge a_{8j}N^{-o(1)}\). Since \(\tau|D|\le1\), \(E_+(D)\le |D|^3\) and \(\tau\le a_{2j}\), we obtain
\[
 |D|\le a_{8j}^{-1}N^{o(1)},\qquad
 |D|^3/E_+(D)\le N^{o(1)},\qquad
 \tau|D|\ge N^{-o(1)}.
\]
Apply ordinary polynomial Balog–Szemerédi–Gowers (as in the [original true chord extraction](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-unrotated-native-digit-on-the-frozen-high-band.md)) to obtain \(B\subset D\) retaining \(N^{-o(1)}\) of its elements and with doubling \(N^{o(1)}\). Thus \(p(B)\ge N^{-o(1)}\). Condition on the other \(4j-1\) **actual independent original scores** in that probability: one genuine sum of those scores translates \(B\) so it contains \(N^{1-o(1)}\) of the original raw roots with multiplicity. Neither the number of possible translates nor the order \(4j\) is charged to \(B\). This lemma also follows for an amplitude window not covering all near-full angles; it does not assert anything analogous with losses \(N^{o(1)}\) at a fixed power amplitude deficit.

## 5. Verification and boundary

The [exact regression](../experiments/astra63_curved_chart_power_defects.py) uses independently chosen moduli, genuine positive and negative directions, two simultaneous floor digits with nonconstant exact values, moving real affine digit approximants and both pure and nonpure cubic scores. It verifies the exact first-two and top-score identities; it does not test the asymptotic entropy projection, cube count or frequency bounds.

The main remaining issue is not the availability of such defects on a genuine curved chart. It is how to obtain an equally rich short true configuration, or any alternative fifth-scale charge, from a completely arbitrary sparse alphabet (high-rank/dispersed as well as middle amplitudes). No classification of arbitrary Sidon alphabets, nor any closed original scalar proof, follows.
