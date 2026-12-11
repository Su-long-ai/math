# Original excess forces early colorful repair dictionaries on the actual roots

**Unrestricted implication, not the desired upper.** Let \(f\) be a fixed integer cubic, \(A\subset[-M,M]\) with \(|A|=n\), \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(T=\int |F|^8=n^{5+\delta}\). Write \(L=M^{o(1)}\), using arbitrarily small divisor losses. The exponent formulations below concern \(M=n^{O(1)}\) (the explicit codegree inequalities below work at arbitrary height). It suffices to consider \(0<\delta\le1+o(1)\) since \(T\le n^4\int |F|^4\le Ln^6\). Given **any** mask of original ordered four-plus-four words with weights in \([0,1]\) and total \(U\ge T/L\), the following applies directly to that physical population. This statement does not require a ratio-extremal set, a high Fourier band, near-full amplitude, a pre-existing progression or random input.

There is an eight-partite subpopulation, with a fixed positive fraction of \(U\) and fixed disjoint physical raw-root rosters \(X_1,\ldots,X_8\), for which the following holds. For \(k\) in the table, one may split each roster **before** choosing any modulus, angular parameter, prefix or lookup into \(t=\lfloor n^a\rfloor\) bins of size \(O(n^{1-a})\). For every \(k\)-slot prefix that occurs in the subpopulation (the \(k\) slots need not be consecutive), and **every prescribed combination of the other \(8-k\) bin names**, there are actual completions in those exact bins, of total original mask weight
\[
           \gg_{a,\delta} (U/n^k)t^{-(8-k)} .
\]
Fix \(a\) with a fixed positive margin below the respective row:
\[
\begin{array}{c|c|c}
k & 8-k & a_{\max}\\ \hline
1&7& \min((1+\delta)/2,(4+\delta)/7)\\
2&6& \min((1+3\delta)/4,(3+\delta)/6)\\
3&5& \min(\delta,(2+\delta)/5)\\
4&4& \min(\delta,(1+\delta)/4)\\
5&3& \delta/3 .
\end{array}
\]
One can use separate partitions for different \(k\), simultaneously for the same physical population, or the same partition with the smallest applicable \(a\). Constants in the retained fraction are absolute, not a fraction raised to a power depending on \(n\). Prefixes of zero surviving degree make no assertion.

In particular, for any tiny fixed excess one can use a seed of size \(O(n^{1/2})\) for each of the seven still-free positions: **every retained actual root, in every role it plays, is recovered from seven different actual roots in the independently prescribed seed bins**, by the original signed equation. The same early bins work simultaneously for all the retained roots. All the other bins give disjoint repair dictionaries if desired. This is stronger than representing a root by some unrestricted seven roots; it also supplies the stated weighted multiplicity. Unlike a statement about an arbitrary high-energy hypergraph, the square-root scale at small excess uses the cubic binary divisor and the original scalar fourth/eighth Fourier interpolation. It does not bound raw height or the integer size/step of a bin's sumset.

## 1. Fixed genuine core before sampling

Subtract the cubic's value at the inflection point and clear a fixed denominator. In this signed centered normalization a noncentral sum/difference of two cubic scores has at most \(L\) integer representations: after the affine change of raw variable it factors as a linear factor times an integral quadratic, and a fixed nonzero target has divisor-many linear-factor choices; each leaves at most two solutions. A zero centered contribution from two signed slots costs \(O_f(n)\) choices times \(\int |F|^6\). Repeated raw roots anywhere (also equal signs) cost at most \(n\int |F|^6\), by taking the absolute Fourier integral after identifying the slots. In these comparisons \(F\) may be taken before the harmless fixed shift. Since \(\int |F|^4\ll L n^2\) and \(\int |F|^6\le(\int|F|^4)^{1/2}T^{1/2}\), the discarded mass is at most \(L n^2\sqrt T=o(U)\). The fourth bound follows from the same divisor bound off center and the \(O(n)\) pairs at center. More generally any two slots with the same uncentered exact score have only \(O_f(n)\) choices and cost at most \(O_f(n)\int |F|^6\), regardless of their two signs. Remove these too. Then retain one uniformly random original raw representative of each exact score: every remaining word survives with probability at least \(3^{-8}\) since its eight scores are distinct. Some choice keeps a constant fraction, with the score map injective on the retained raw roster. This optional fixed thinning makes recovery of the raw label from its exact score unambiguous. Work henceforth with eight distinct roots and scores and no two signed slot contributions summing to zero.

Color the original alphabet uniformly in eight colors and keep only words of color \(i\) at slot \(i\). Some deterministic coloring keeps at least \(8^{-8}\) of the proper mass. This one-time loss ensures disjoint slot rosters, even when different residual slots are later required to use independent large-bin names. Let the retained mass be \(U_0\asymp U\). In this hypergraph, repeatedly remove all edges through any currently nonempty specified \(k\)-slot prefix whose remaining degree (total weight) is less than \(U_0/(1024\,n^k)\), for any \(1\le k\le5\). At most \({8\choose k}n^k\) prefixes of each size can be charged and a deleted prefix never reappears. Consequently less than \(U_0/2\) is lost, and every prefix still occurring has weighted degree \(d\gg U/n^k\) in this one core. No random restriction has yet been made. The constants may be improved; only a constant, independent of all exponent slacks, is needed.

## 2. Codegrees in the **original** alphabet

After specifying a prefix and \(s\ge1\) further slots, put \(h=8-k-s\). The maximum weight of completions is bounded as follows, independently of the equalities of their fixed scores:
\[
\begin{array}{c|ccccccc}
h & 0&1&2&3&4&5&6\\ \hline
C_h &1& O_f(1)&L&Ln&Ln^2&L n^{3/2}T^{1/4}&L n T^{1/2}.
\end{array}
\]
For \(h=2,3,4\), fix all but two freely, then use the proper noncentral divisor bound. For \(h=5,6\) drop the mask and take the absolute Fourier integral for the signed fibre, interpolating at \(4,8\). This step does not replace the positive conditional mask by a signed lower. The maximum is an upper even if the specified roots are repeated between two different words.

## 3. All bin patterns, in one choice

Fix a surviving prefix, its degree \(d\), and one specified tuple of free-slot bin names. Randomly and independently color each member of each disjoint roster into \(t\) bins. For these specified names the relevant selections are independent Bernoulli trials on different raw roots of probability \(\rho=1/t\): even if the names differ from slot to slot, the rosters are disjoint. Let \(m=8-k\). The true selected degree \(Y\) has mean \(d\rho^m\). The second-moment expansion for pairs of actual weighted completions, organized by their exact overlap among the free slots, gives
\[
 \frac{\operatorname{Var}Y}{(\mathbb EY)^2}
       \ll \sum_{s=1}^{m}\binom{m}{s}\frac{C_{m-s}}{d\rho^s}.
\]
Indeed for each first word and its \(s\) named free entries the second-word weight is at most \(C_{m-s}\); disjoint free entries give independent indicators. Thus every summand is power-small for \(a\) below the listed row. Equivalently the general test with no polynomial-height shorthand is \(C_{m-s}t^s/d\le n^{-\gamma}\) for all \(s\), with fixed \(\gamma>0\). For example the seven thresholds when \(k=1\) are \((1+\delta)/2,(5+3\delta)/8,(2+\delta)/3,(3+\delta)/4,(4+\delta)/5,(4+\delta)/6,(4+\delta)/7\).

For clarity, polynomially many simultaneous prefixes and named bin patterns do not require independence between patterns or an unproved weighted concentration bound. For a *single* prescribed pattern, realize each successful Bernoulli root selection as the union of \(C\) independent trials of probability \(\rho'=1-(1-\rho)^{1/C}\ge\rho/C\). This is a coupling for that one pattern, not a simultaneous redefinition of the partitions. The \(C\) entire layers are independent. In each layer the same variance bound is \(O_{C}(n^{-\gamma})\); by Chebyshev its degree exceeds \(d(\rho')^m/2\) except with that probability. If the union has degree below \(d(\rho/C)^m/2\), every layer failed. The probability is therefore \(O_C(n^{-\gamma C})\). Choose a fixed sufficiently large \(C\), then union bound over at most \(2^8 n^k t^m\) patterns. Ordinary binomial tails ensure all actual rosters have bins of size \(O(n/t)\) at the same time, including short rosters (stochastically dominate by \(\mathrm{Bin}(n,1/t)\)). This proves the stated weighted conclusion.

## 4. Square-root seeds each have diagonal-scale moment and copy the same physical high phases

The Bernoulli bin partitions above may be defined on **all** of \(A\): color each actual root independently once, and intersect a global bin \(B_j\) with each disjoint role roster when reading its slot. This has exactly the independent distribution used in §3. Simultaneously, if \(s=n/t\), every global bin obeys the actual complex uniform estimate
\[
 \sup_\theta |F_{B_j}(\theta)-t^{-1}F_A(\theta)|
       \ll \sqrt{s\log(2M)}+\log(2M).
\]
Indeed scalar Bernstein applied to the real and imaginary parts costs polynomially small failure of arbitrarily high order in \(M\) at each frequency. A grid of \(M^{O_f(1)}\) equally spaced angles suffices: the derivative of either sum is \(O_f(n(1+M)^3)\). Union bound over all bins and this grid; the same favorable partition still satisfies §3. Thus
\[
 T_8(B_j)\ll t^{-8}T+(\sqrt{s\log(2M)}+\log(2M))^8 .
\]
For **every fixed excess** one may take \(t=\lfloor\sqrt n\rfloor\) in the one-head theorem with fixed slack. Every bin has size comparable to \(\sqrt n\) by the same binomial concentration and **whole** eighth moment \(O(Ln^2)\), which is diagonal scale for a bin, even if the original set violates the target. Each produces the seven true slot roles when its name is chosen everywhere; one can instead prescribe seven independent bin names. Since each root has fixed-role weighted degree at least \(U/(O(n))\), at least \(n^{1/2+\delta}/L\) weighted completions survive **every** such assignment. The score of each true binary pair drawn from two specified bins ranges in an early menu of size \(O(n)\); no arithmetic-progression structure of that menu is implied.

In addition, if \(|F_A(\theta)|\ge n^{(3+\delta)/4-o(1)}\) then, for **all** these same bins and for that same angle,
\[
 F_{B_j}(\theta)=t^{-1}F_A(\theta)\{1+O(n^{-\delta/4+o(1)})\}.
\]
The error is complex, so this retains the phase, not just the modulus. This includes every dyadic band carrying \(T/L\), because its mass is bounded by \(O(V^4\int|F|^4)\ll L V^4 n^2\) at amplitude \(V\). Thus one may first fix many disjoint diagonal-scale *actual* dictionaries and then read the same high-band angles or original high-angle pair in each. It does not make a late prime-specific marked word survive without the matching conditional degree, nor does it imply any individual bin violates the endpoint: its inherited dominant-band contribution is only of order \(t^{-8}T\). No sparse random model for \(A\) enters.

The [finite original seven-neighbor regression](https://github.com/Su-long-ai/math/actions/runs/48852072465/job/150219888823#step:40:1) checks 5,400 signed genuine words for \(x^3+5x\): three disjoint fixed seeds, each completing every one of 360 actual roots five times, including roots outside that seed. It tests the monochromatic repair and bounded weights, **not** the asymptotic exponents, the eight-role colorful conjunction, or every real angle.

## 5. Uniform short-score decoding, on the same true partition

For \(t=n^{a+o(1)}\) as in the one-head theorem, the partition can in addition be chosen so that *all* absolute signed scores and *all* prescribed ordered bin lists have small multiplicity for short proper words. Here proper means raw labels distinct and no pair of their signed centered cubic contributions cancels; these conditions hold in every subword of the retained mask. At \(a=1/2\), **four or fewer specified-bin roots** at any fixed signed integer score have at most \(L\) completions. They need not be from four different bins. Two further thresholds coexist with all seven-position repairs:
* If \(\delta>1/9\), choose \(a\) strictly between \((11+\delta)/20\) and the one-head cutoff. Now every specified-bin **five**-term score has multiplicity at most \(L\).
* If \(\delta>1/5\), choose \(a\) strictly between \((7+\delta)/12\) and the same cutoff. Now every specified-bin **six**-term score has multiplicity at most \(L\). In particular, all the polynomially many seven-term repairs of any one head with any chosen bin list admit polynomially many completions pairwise disjoint outside that head: a given previously used free root excludes at most \(O(L)\) more repairs at that list.

These are uniform over arbitrary new raw roots in the original bins and exact score targets chosen after the partition, not just among the initial source words. For these larger values of \(a\), the uniform complex phase approximation in §4 is still relative on the same dominant band: its error-to-signal ratio at minimum dominant \(V\) is \(O(n^{(a-(1+\delta)/2)/2+o(1)})=o(1)\). The individual bins still have diagonal-scale whole eighth moment since \(a>(1+\delta)/4\).

**Proof.** For a fixed target, sign pattern and \(h\le6\) ordered bin names count the proper selected words by \(Z\). In any product of \(\ell\) indicators, add the words one at a time. At step \(i\), choose which \(h-j\) positions already occurred and their values (at most \(O_h((1+i)^h)\) choices). With these fixed, there are at most \(C_j\) options for \(j\) new variables, by the exact same proper bounds in §2, including for \(j=h\). The extra bin constraints have conditional probability \(t^{-j}\), or zero if earlier specified colors conflict. Consequently
\[
 \mathbb E Z^\ell \le [C_h'(\ell+1)^h\max_{0\le j\le h} C_j t^{-j}]^\ell .
\]
The \(C'_h\) is an absolute combinatorial constant, different from the codegrees \(C_j\). With \(\ell\asymp\log(2M)\), Markov and a union bound over polynomially many integer target scores, bin names and signs give the above maximum times \(M^{o(1)}\) as a simultaneous upper. For \(h=4\), \(C_4t^{-4}\le L\) at \(t\asymp\sqrt n\), and the lower \(j\)'s cost no more. For \(h=5,6\), the active tests are exactly \(n^{(11+\delta)/4}t^{-5}\le1\) and \(n^{(7+\delta)/2}t^{-6}\le1\), respectively; their compatibility with the one-head supply gives the displayed strict excess thresholds. The pairwise-disjoint conclusion uses greedy deletion on the true weighted words with weights at most one. No bound at seven prescribed roots is claimed: at a genuine head the seven-slot weight is polynomially large, not divisor-small.

## 6. What does and does not transfer

The dictionaries are made from actual roots of the fixed input, not from random generator values or abstract labels. For each already retained prefix one may even name the remainder bins after seeing the prefix or a later modulus. But if a *completion* rather than just its prefix must also obey a new prime-specific test, the test must already be in a mask with the required degree, or be proved separately. The bin names are not residue classes; the cubic images or their sevenfold sums need not be in short progressions. No contradiction with the \(n^5\) endpoint follows. A next useful test is whether a prime/carry or Fourier receiver can consume these simultaneous independent slot choices rather than requiring an unsupplied absolute score window.
