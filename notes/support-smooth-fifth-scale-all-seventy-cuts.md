# The 70-cut calibrated sunflower survives on genuine fifth-scale cubic stock

**Scope.** The [all-70 calibrated four-root cuts](https://github.com/Su-long-ai/math/blob/ec6b54614aaade4d4c6b2fc7b509563c360ad8fc/notes/original-simultaneous-five-raw-chord-phase-calibration.md) by themselves cannot distinguish a fixed-power eighth-moment excess from the fifth-power scale. There are actual sets of positive integers \(A\subset[1,M]\), with \(M\asymp |A|=n\) and \(E_8(A)\asymp n^5\) for \(f(x)=x^3\), a single genuine large-order progression, and a simultaneous calibrated, raw-private marked stock of \(n^5/(\log n)^{O(1)}\) positive original incidences. At each of the 70 ways to hold four actual positions fixed, each live marked octet has \(> n^{1/8}\) pairwise raw-disjoint complementary petals in the same stock at its same prime. In addition, for any predeclared \(\varepsilon>0\), all calibration offsets can be chosen so that each actual octet has at most \(n^\varepsilon\) possible measuring primes in the chosen progression. The stock then projects onto \(\gg n^{5-\varepsilon}/(\log n)^{O(1)}\) distinct actual octets.

This is not a counterexample to the scalar estimate, nor to a further reduction that retains a quantitative high-excess hypothesis. It rules out a strict power-saving bound on this stock from the calibrated 70-cut property alone. No claimed six-oriented large-neighbor result at the borderline is needed or included.

## 1. The benchmark and its genuine five-prefix second moment

Let \(X\to\infty\), fix an adequately small positive constant \(\upsilon\), and set \(A=\{x\in [1,X]\cap\mathbb Z:P^+(x)\le X^\upsilon\}\). The [Dickman fixed-parameter density formula](https://doi.org/10.1016%2Fj.jnt.2017.08.039), recalled as (1.1) there, gives \(n\sim \rho(1/\upsilon)X\). In particular the height is truly linear in \(n\). Put \(F(\alpha)=\sum_{x\in A}e(\alpha x^3)\), \(E_s=\int_0^1|F|^s\). [Wooley, Sums of three cubes, II, Theorems 1.2, 1.4 and 1.5/Table 1](https://www.math.purdue.edu/~twooley/publ/20150506sum3cub2.pdf#page=2) give the following, after making this one constant \(\upsilon\) sufficiently small:
\[
 E_5\ll n^{2.58780854},\qquad E_6\ll n^{3.24871567},\qquad E_8\ll n^5 .
\]
For Theorem 1.2 in its mixed classical/smooth formulation, the all-smooth sixth moment is a subset of the mixed orthogonality count, not a pointwise substitution of one Weyl sum for the other. Cauchy over at most \(4X^3+1\) four-fold sums gives \(T=E_8\gg n^5\). Equivalently, the weaker \(E_5\le (E_4 E_6)^{1/2}\), \(E_4\ll n^{2+o(1)}\), \(E_6\ll n^{13/4}\) already give all the arguments below with \(1/32\) in place of \(1/8\).

For any specified choice of five of the original eight signed raw positions, let \(R(u)\) count the genuine unrestricted three-root completions of an actual five-prefix \(u\). No model for the three roots is introduced. Group by the required exact sum \(c\) of the three remaining signed cubes. The five-prefix count \(r_5(c)\) has pointwise bound \(E_5\) from the Fourier coefficient integral, for any mixture of the five signs. The remaining signed three-root count \(r_3(c)\) has \(\sum_c r_3(c)^2=E_6\) by Parseval, irrespective of its signs. Therefore
\[
 \sum_u R(u)^2=\sum_c r_5(c)r_3(c)^2
 \le E_5 E_6\ll n^{B},\qquad B=5.83652421. \tag{1}
\]
Here \(r_5(c)\) counts prefixes with *negative* signed sum \(c\) and \(r_3(c)\) counts complements with their signed sum \(c\). This second-moment estimate is across all actual physical prefixes, not a typical-prefix assumption. Passing to any of the original filters only reduces \(R(u)\).

## 2. Rebuilding positive supply at the borderline

Take \(Q=n^{1.01}\). Use only the [shifted-prime progression construction](https://github.com/Su-long-ai/math/blob/2e11cdc6693f4903b2235c7a618839060a48489b/notes/original-large-order-hereditary-field-dispersion.md) to find \(H\gg Q^{0.60}\). Average over the full dyadic prime interval \(H\le P\le2H\), retaining \(q\asymp Q,\ q\equiv1\bmod P\) in its bank \(\mathcal Q_P\). Each \(q\) belongs to \(O(1)\) eligible banks, and
\[
 \mathbb E_P\sum_{q\in\mathcal Q_P}\frac P{q-1}\gg(\log n)^{-O(1)},\qquad
 |\mathcal Q_P|\ll 1+Q/H,\qquad
 \sum_{q\in\mathcal Q_P}\frac P{q-1}\ll1. \tag{2}
\]
One does **not** reuse that note's large-width or hereditary conclusions. Large-width pruning at \(Q\) would not be justified on this stock.

Use the actual fixed four-chord grouping \(a+e=b+c\) and the same rational phase \(V=\prod_{j=0}^r V_{K_j}\) as in the 70-cut note. The \(K_j\) are one global draw from the specified far polynomial-height intervals, with \(K_0\) fixed. They can be taken far enough to retain the same numerical separator and each interval can have any sufficiently large fixed polynomial length. Put \(D=a-b=c-e\). The unfiltered stock at \(D\ne0\) is a union of full products of the literal two-chord rows at level \(D\): if \(J_D(a)=\prod_j\rho_{K_j}(a)/\rho_{K_j}(a-D)\), then \(V=J_D(a)/J_D(c)\). Exactly the same unary function occurs on each side, with the usual orientation (first scores \(a,c\)). Discard zero chord scores in each row before taking the products; removing them costs \(O(nE_6)\) in the original scalar count. The exact \(D=0\) contribution on the nonzero-score stock is \(n^{4+o(1)}\) by the two-root divisor bound. In particular, the resulting full-product mass is \(T-O(n^{17/4+o(1)}+n^{4+o(1)})\).

For each \(q\), restrict each complete shore's rows by the *same* unary rule: raw \(f\)-value uniqueness in \(f(A)\bmod q\), and \(q\)-units at all \(\rho_{K_j}\) inputs. At fixed \(D,q\), power-bucket Cauchy then marks at least \(P/(q-1)\) of that complete product, with the literal meaning \(V\in\mu_P\). Summing this bound is legitimate before the following pairwise cleanup:
- At each actual raw endpoint, at most \(O(n)\) of the broad primes \(q\) destroy uniqueness, by the nonzero cube-score differences. The weighted loss in (2) is \(O(T n\log n/Q)\), since \(\mathbb E_P[P\,1_{\{q\in\mathcal Q_P\}}]\ll\log n\). The \(K_0\) unit failures and the other \(K\)-unit failures (or \(K_i\equiv0,\ \pm K_j\bmod q\) offset coincidences) also cost only \(O(1)\) broad primes per fixed complete tuple for each draw. All relevant integer numerators have fixed polynomial height and the actual offsets are chosen disjoint and positive, with \(K_j>|a|,|b|,|c|,|e|\).
- Pairwise repeat of any raw value costs \(O(nE_6)\) scalar octets. For opposite signs, fixing the repeated value leaves the ordinary sixth count; for same signs, use \(|F(2\alpha)|\le n\) in the absolute integral over the other six factors. Multiply by \(1+Q/H\) to bound marked incidence loss, still \(o(T/(\log n)^A)\) for every fixed \(A\).
- Exact equality of two of the four nonzero signed chord scores up to sign costs \(n^{4+o(1)}\) scalar octets: choose one from the coincident pair and one of the other two actual chords, then use the linear scalar equation and the nonzero two-root divisor bound on the remaining two. The same bank factor is harmless. Every nonexact residue alias has \(O(1)\) possible broad prime divisors and is charged on the progression average by \(O(T\log H/H)\). On the remaining pair, all eight raw integers are distinct and all four chord score classes are nonzero and pairwise distinct up to sign.
- With these score classes private, the \(K\)-rational phase for a fixed pair has a simple divisor at each of the eight \(\pm\) scores. One-variable multiplicative Weil for every nonprincipal character, plus independent interval offsets, shows \(\Pr[V=1\bmod q]\le 1/(q-1)+O_r(q^{-r/2}+q/n^{B_0})\), where the offset interval length is at least \(n^{B_0}\). The zero-extended characters exclude nonunits. This also holds with fixed \(K_0\) as a unit prefactor; a bad prefactor is already excluded. The sum over the bank costs \(o(T/(\log n)^A)\) in expectation (take \(r,B_0\) large). Removing these pairs leaves exact order \(P\), not just a weak power identity.

All preceding costs are per actual original record (with a measuring prime attached), and no arbitrary static pair mask is treated as a full product. The lower after cleanup is \(\gg T/(\log n)^{O(1)}\) in the joint \(P,K\) average.

## 3. One calibration, sparse prediction budgets, and the common 70-core

Apply (1) and, if wanted, (2) of the cited [70-cut calibration note](https://github.com/Su-long-ai/math/blob/ec6b54614aaade4d4c6b2fc7b509563c360ad8fc/notes/original-simultaneous-five-raw-chord-phase-calibration.md): those local estimates have no energy-excess hypothesis. Its moment proof allows failure \(O(n^{-A_0})\) for any predeclared constant \(A_0\), by increasing the fixed number of moments and then offsets. On that good draw,
\[
 \#\{\text{marked completions of actual }u\text{ at }q\}
   \ll n^{\epsilon+o(1)}\left(1+\frac P{q-1}R(u)\right).
\]
Fix one of the 70 cuts, and at each four-root source and fixed \(q\) allow four arbitrary (even retrospective) coordinate menus, each of size \(O(n^\theta)\). The hit is supported on \(O(n^{4+\theta})\) actual five-prefixes of each of the four extended position types. Cauchy with (1) thus bounds the marked hits, over the whole bank using (2), by
\[
 \ll n^{\epsilon+o(1)}
 \left(n^{4+\theta}(1+Q/H)+n^{(4+\theta+B)/2}\right). \tag{3}
\]
The case \(\theta=1/8,\epsilon=1/256\) has a fixed power saving from \(n^5\): the two exponents are at most \(4.533\) and \(4.985\) respectively, before \(o(1)\).

More generally (3) applies to **any** lists of at most \(O(n^{4+\theta})\) actual five-prefixes, separately for each \(q\) and each extension type; the lists need not be coordinate menus. For example, a palette of at most \(n^\theta\) nonzero bounded-degree polynomial equations in five specified raw values (even if different palettes are chosen after seeing \(q\) and the global offsets) hits no more prefixes than this, by the standard grid zero bound. This is a genuinely paid pre-projected five-root restriction, not a guarantee that a record-dependent equation will have such a short palette.

Choose role colors by averaging if desired (independent uniform eight colors for raw values, hold the role-color assignment fixed after maximizing mass). Then iteratively erase vertices \((q,\text{cut},\text{actual four roots})\) whose remaining complements have no family of more than \(n^\theta\) pairwise disjoint actual raw value sets. A maximal matching supplies at most \(4n^\theta\) values hitting every remaining complement, hence four coordinate menus. Each vertex is deleted at most once, so the final menus of all erased vertices fit (3) in a single charge per cut, independent of erasure order. The 70 cuts cost only a constant. After if necessary discarding at most four petals that meet the central octet off its held coordinates, the replacement count is still \(\gg n^\theta\) on the common surviving stock. This is the same integer eight-coordinate structure and the same measuring \(q\) as in the high-excess calibration, not a residual-label cycle.

## 4. The count need not come from heavily repeated prime names

Here is a supplemental bound that also applies to any input of the 70-cut note, not just the smooth example. Fix an actual ordered original octet \(E\), and fix a candidate \(P\). For a good \(q\) with the score-privacy gate, the same Weil/character expansion gives
\[
 \Pr[V(E)\in\mu_P\bmod q]\ll P/(q-1)
\]
uniformly, when enough offsets are averaged. For any fixed \(\ell\) distinct \(q_1,\ldots,q_\ell\) in this bank we can approximate the law of each \(K_j\) modulo \(\prod_i q_i\) by the uniform law within \(O(Q^\ell/n^{B_0})\) in total variation; under that uniform law the individual prime coordinates are independent by CRT. This is an independence of interval probes, not an assertion of independence for prime divisors of the final exact phase. Summing over ordered prime tuples gives a uniform falling-factorial moment bound
\[
 \mathbb E_K (N_{E,P})_\ell\ll_\ell\left(\sum_{q\in\mathcal Q_P}P/(q-1)\right)^\ell
        +O_{r,\ell}(Q^{2\ell}/n^{B_0})\ll_\ell 1
\]
for the hit count with all masks (dropping the additional masks can only increase it). Fix \(B_0\) large after \(\ell,r\). For \(N_{E,P}>n^\varepsilon\) this bounds the exceptional probability by \(O_\ell(n^{-\ell\varepsilon})\). Union over \(\le n^8\) octets and \(O(Q)\) candidate \(P\)'s; choose \(\ell\) after \(\varepsilon\). Both this event and the calibration failure may be made \(O(n^{-A_0})\) for arbitrary fixed \(A_0\). Since the total possible incidences are polynomially bounded, they remove negligible expectation from §2. Some single draw of \(P,K_j\) therefore has both the good events and the true positive supply. The raw sunflower erasure may then be applied on that draw, and projecting away its mark loses no more than \(n^\varepsilon\).

This cap is **per complete octet** and does not price the possible names at a proper subset of the octet. The fixed height exponent of the auxiliary offsets depends on the requested slack; the physical height stays \(M=X\asymp n\). No step forces a nonprincipal old signed mode. To exploit a power excess, a new argument must connect the sunflower or its actual numerical labels to a restriction not enjoyed by this fifth-scale model, or give a genuinely sharp \(n^5\)-scale payment.

The [finite integer regression](../experiments/support-smooth-fifth-five-prefix.js) checks the exact five-prefix identity for all 56 position choices, the 70-by-4 cut/extension count, and the exponents in (3). It is not used for the analytic estimate or to certify an asymptotic prime bank.
