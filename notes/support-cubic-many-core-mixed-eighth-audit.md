# Independent multicore eighth-moment audit and exact physical regressions

Support for the main multicore theorem. This is an all-amplitude statement for supplied true root partitions or randomly selected dilation dictionaries; it does not assert any such partition for an arbitrary hypothetical eighth-moment excess.

## 1. Pairwise mixed fourth moments

Let \(A=\bigsqcup_{i=1}^k A_i\) be a real disjoint partition with \(m_i=|A_i|\), \(n=\sum_i m_i\), and \(F_i(\theta)=\sum_{x\in A_i}e(f(x)\theta)\). Assume \(T_i=\int|F_i|^8\ll Lm_i^5\), and write \(K_{ij}=\int|F_i|^4|F_j|^4/(m_i^2m_j^2)\) for nonempty \(i,j\). Then
\[
 T_8(A)\ll \sum_i T_i+
       \left(\sum_{i\ne j}\sqrt{m_i m_j}\,K_{ij}^{1/4}\right)^4 .
\]
Indeed with \(s=|\sum z_i|\) and \(B=\sum|z_i|\), a term \(\max |z_i|\ge s/2\) gives \(s^8\le2^8\sum|z_i|^8\); otherwise \(\sum|z_i|^2\le(\max|z_i|)B\le B^2/2\), so \(\sum_{i\ne j}|z_i z_j|\ge s^2/2\). Integrate and apply Minkowski in \(L^4\) of that true nonnegative cross expression. In particular universally \(K_{ij}\ll L\min(\text{a supplied mixed price},(m_i m_j)^{1/2})\) where the second bound is actual Hölder using \(T_i,T_j\). For \(K_{ij}\le L\) one gets \(L(n^5+k^4n^4)\); more precisely it suffices that \((\sum_i\sqrt{m_i})^8\le Ln^5\). With equal sizes \(m_i=m\), at most \(Lk^{5/4}\) ordered exceptional pairs are harmless in the range \(k\le n^{1/4}\), by the independent cap \(\|F_iF_j\|_4\ll Lm^{5/4}\).

The macro-cluster [weighted sixth–twelfth theorem](https://github.com/Su-long-ai/math/blob/396c0020e852fffcb00508307fff6dc1d485265d/checkpoints/physical-macro-cluster-and-two-face-mixing.md) uses different, separated four-block score windows. The [prime-square intensity Bessel result](https://github.com/Su-long-ai/math/blob/2f37675429a6535f49a9f058ce6e5ea7288338b5/checkpoints/original-cubic-intensity-prime-square-bessel.md) is also distinct. Neither was used here.

## 2. Literal disjoint dilates already have few fourth aliases

For pure \(f(x)=x^3\), let two cores be \(d_i[1,m_i]\) and \(d_j[1,m_j]\), with no common physical root. Put \(g=\gcd(d_i,d_j)\), \(\alpha=d_i/g,\ \beta=d_j/g\). Their raw disjointness means exactly \(\beta>m_i\) or \(\alpha>m_j\), by comparing the first positive least common multiple to both endpoints. Their actual mixed moment reads
\[
 \sum_{\ell\in\mathbb Z} R_i(\beta^3\ell)R_j(\alpha^3\ell),
 \qquad
 R_i(v)=\#\{x_1^3+x_2^3-y_1^3-y_2^3=v:\ x_s,y_s\in[1,m_i]\}.
\]
Here \(|\ell|\le2\min((m_i/\beta)^3,(m_j/\alpha)^3)<2\), so besides the zero term only \(\pm1\) are possible, despite possible large common factors of the two original dilations. Every \(R_i(v)\le R_i(0)\ll Lm_i^2\) by genuine binary divisors and Cauchy. Hence the mixed bound is automatic on **every** disjoint family of literal zero-anchored positive pure dilates; no prime/coprimality condition is needed. The conclusion about *at most two nonzero aliases* is sharp at finite literal lengths, as the regression attempts to exhibit.

The fixed-shape extension \(A_i=d_i B_i,\ B_i\subset[1,H_i]\) has at most \(O((1+J_{ij})^3)\) possible alias indices, where \(J_{ij}=|d_i[1,H_i]\cap d_j[1,H_j]|\) is actual intersection of the enclosing *raw* cores. Thus \(L\)-small envelope overlaps suffice for near-dense index sets or whenever the separate own eighth moments are paid. Mere disjointness between arbitrary translated or holey raw cores is not equivalent to small envelope overlaps; the regression has a true counterexample with disjoint raw roots and many nonzero mixed aliases on a shifted pair.

A quantitative conditional converse follows from §1. If equal-size paid cores of size \(m=n/k\), \(k\le n^{(1+\delta)/4-\varepsilon}\), covered a true \(T\ge n^{5+\delta}\), then at least \(k^{5/4}n^{\delta/4}/L\) ordered pairs must have a mixed moment exceeding the \(Lm^4\) good benchmark. The good pairs contribute only \(L k^2m\) to the cross norm; each remaining pair contributes at most \(Lm^{5/4}\). For nearly dense pure dilation charts \(d_iB_i\) with \(d_i\asymp nk\) and \(B_i\subset[1,O(m)]\), every such exceptional pair requires a shared raw divisor \(g\gtrsim k^2\), by the exact mixed alias formula. Choose a high-degree core and pigeonhole among its \(L\) divisors: there is one common \(g\) shared by a real subalphabet of size at least \(n^{1-3\gamma/4+\delta/4-o(1)}\), \(k=n^\gamma\). If \(\gamma<7\delta/15\), this reaches the \(n^{1-\delta/10}\) large-core cutoff for testing the primitive score lattice (at least \(g^3\) divides all its scores). This is a tangible partition-to-lattice implication, **not** a claim that near-full BSG already supplies the raw partition. BSG supplies a compact score container and can supply overlapping raw subalphabets; it gives neither these exact raw dilations nor their pairwise orthogonality.

## 3. A random multiplier dictionary need not be pairwise orthogonal

Freeze \(D+1\) actual scale labels \(d\in[D,2D]\) with fixed prescribed dense subsets \(B_d\subset[1,m]\), then choose \(k\) of the labels uniformly without replacement. The physical set is \(A_S=\bigcup_{d\in S} dB_d\). Divisor multiplicity gives \(|A_S|\ge km/L\) deterministically. For any fixed cubic \(f\), the expected true eighth moment is at most \(L(km)^5\).

To see this, count with labeled root certificates \((d,b)\) (an upper for counting the physical union). Fix a pattern with \(r\) distinct multiplier names among the actual eight slots. If \(r\le5\), for each ordered list of \(r\) selected names Hölder costs \(Lm^5\), using the separate full interval \(f(d[1,m])\) eighth moments. Summing over at most \(k^r\) lists and the finitely many slot partitions costs \(L(km)^5\), for each actual sample. If \(r\ge6\), bound all possible labeled octuples by the genuine full interval \([1,2Dm]\) eighth count \(L(Dm)^5\) times at most \(L\) choices of labels (one divisor choice per raw root). The inclusion probability of any fixed \(r\) names is \((k)_r/(D+1)_r\le (k/(D+1))^r\) (zero if \(k<r\)). The expected contribution is thus \(\ll L(km)^5(k/D)^{r-5}\). This is a real physical conditional expectation, not a generic independence heuristic, and covers all amplitudes for any number of selected scales. Markov gives power-small probability for fixed-power excess. It does not make a data-selected set of multipliers random.

Uniformity of the dense cubic Hua bound here can be checked directly in the [Weyl–Hua induction, §4](https://www.math.purdue.edu/~twooley/2023ant/2023antnotes.pdf). For an integral cubic \(P(x)\) of polynomial height coefficients, after two differences multiply the \(|F|^4\) inequality by the other \(|F|^4\) and integrate. Its auxiliary equation with the latter four slots of score defect \(u\) reads \(u=h_1h_2(6a x+\cdots)\). For nonzero \(u\), the divisor bound controls \(h_1,h_2\) by \(L\) and the nonzero cubic leading coefficient fixes at most one \(x\). For \(u=0\), the two difference gaps and \(x\) have \(O(m^2)\) choices (zero shift or one linear root) and the separate fourth moment is \(\ll Lm^2\). With the external \(m\) factor this is \(Lm^5\), uniformly over \(P(x)=f(dx)\) in this physical range. The same argument supplies the dense ambient bound. No complete-interval minor-arc estimate is being transferred to arbitrary sparse inputs.

## 4. Finite regression

The accompanying exact integer regression tests disjoint noncoprime literal cores, true disjoint shifted cores with a bad pair, exact cross fourth moments by two independent convolution indexings, and actual scalar pointwise splits. For the random claim it enumerates every six-element sample from a fixed eight-scale dictionary, with pure and nonpure fixed dense-subset fixtures. It separately counts physical unions and labeled tuples, and checks exact hypergeometric summation by the number of distinct names in the eight original slots (including \(r=6,7,8\) when present). The fixtures test the ledger and the alias geometry, not the asymptotic moment bounds.
