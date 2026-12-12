# A dense physical peak inventory forces a same-winner compact set of actual lag labels

**PROVED — conditional inverse, not the scalar upper.** The input is a genuine bank of many high physical numerators, not the existence of one numerator. The conclusion is a small-doubling integer host for **one part of the original Fourier ledger with positive signal at many of those same numerators**. No hypothesis on the amplitude of an individual raw root sum is required for the inverse lemma. Neither a small-doubling host nor many strong peaks in the missing middle-amplitude range is automatic.

## 1. Exact compact-host inverse

Fix positive constants \(C,C',\tau\), let \(L=n^{o(1)}\) (it can increase by fixed powers), and let \(\mu\) be a probability on true integer labels in \([-n^C,n^C]\). Permit asymmetric \(\mu\), but its coefficients must be nonnegative. Fix \(1\le W\le n^{C'}\). Let \(\mathcal J\subset[Q,2Q]\) be a bank of \(K\) distinct actual moduli. For each modulus choose a real offset \(\xi_q\); all numerators at that modulus use that offset, which can vary arbitrarily between moduli. Assume \(Q\gg W n^\tau\). For every fixed \(m\) let \(D_m\) bound the number of bank moduli dividing any nonzero integer of magnitude at most \(2m n^C\). The ordinary dense squarefree example is a product of a fixed number of distinct primes from disjoint polynomial dyads: then \(D_m=O_{C,m}(1)\) and \(K\ge Q/L\). More generally assume \(K/D_m\ge W n^\tau\) for every fixed \(m\) used.

Suppose there are at least \(KQ/(WL)\) pairs \((q,a)\), \(a\bmod q\), where
\[
       \operatorname{Re}\widehat\mu(\xi_q+a/q)\ge 1/L.
\tag{1}
\]
Unit numerators may be imposed in this hypothesis and remain the same units in the conclusion. Same physical shifts occurring at different moduli may retain their original index labels; no assumption on their distinctness in the real circle is needed. For every fixed \(\varepsilon>0\) there exist a set \(Y\) of integers, a translate \(z+Y\), and a subset \(D\subset \operatorname{supp}\mu\cap(z+Y)\) such that
\[
 |Y|\ll W L_\varepsilon,\quad
 |Y-Y|\ll n^{4\varepsilon}L_\varepsilon |Y|,\qquad
 \operatorname{Re}\widehat{\mu1_D}(\xi_q+a/q)
       \ \ge\ n^{-\varepsilon}/L_\varepsilon                 
\tag{2}
\]
on at least \(KQ/(W n^\varepsilon L_\varepsilon)\) of the **original winning pairs**. Here \(L_\varepsilon=n^{o(1)}\) with \(\varepsilon\) fixed, and constants can depend on \(C,C',\tau,\varepsilon\). The same unnormalized original weights are used in (2); not all labels in \(z+Y\) have to be retained.

**A moment upper valid for arbitrary residual measures and arbitrary offsets.** If \(\nu\) is a probability obtained by normalizing any submeasure of \(\mu\), put \(S_m(\nu)=\|\nu^{*m}\|_2^{-2}\), \(\widetilde\nu(t)=\nu(-t)\). For each \(q\),
\[
 \sum_{a\bmod q}|\widehat\nu(\xi_q+a/q)|^{2m}
 =q\sum_{q\mid v}(\nu^{*m}*\widetilde\nu^{*m})(v)e(v\xi_q).
\]
The exact \(v=0\) term is \(q/S_m(\nu)\). The other coefficients are nonnegative but their phases may be signed: triangle inequality followed by the actual divisor multiplicity gives
\[
 \sum_{q\in\mathcal J}\sum_{a\bmod q}|\widehat\nu(\xi_q+a/q)|^{2m}
       \ \le\ 2KQ/S_m(\nu)+2QD_m .
\tag{3}
\]
No diagonal from numerical equality modulo \(q\) is treated as a true integer zero. If a residual retains at least half the original winning indices at half their original threshold, its normalized probability has \(S_m(\nu)\ll W L^{2m+1}\) by (3), for every fixed \(m\) and with the given fixed bank margin. This also holds when (1) was restricted to units before applying the upper.

**A real convolution plateau gives a true integer host.** For such a \(\nu\), \(S_m\) is nondecreasing. Choose \(j\) among a fixed finite list \(1,4,\dots,4^J\), \(J>(C'+2)/\varepsilon\). Since \(S_1\ge1\) and \(S_{4^{J+1}}\le W n^{o(1)}\), some \(S_{4j}/S_j\le n^\varepsilon\). Put \(\rho=\nu^{*2j}\); by Cauchy \(\|\rho\|_\infty\le 1/S_j\), and \(\|\widehat\rho\|_4^4=1/S_{4j}\). Dyadically partition the **actual integer** weights of \(\rho\), ignoring a negligible \(\ell^1\) tail (the height is polynomial and \(j\) is fixed). By Minkowski and positive-coefficient expansion, some weight layer \(\rho(t)\asymp u\) on \(X\) satisfies
\[
 u^4 E_+(X)\gg\frac1{L_\varepsilon S_{4j}}.
\]
For \(K_X=|X|^3/E_+(X)\) this yields \(K_X\ll L_\varepsilon n^\varepsilon\), since \(u|X|\le1\) and \(u\le1/S_j\). Also
\[
 u|X|\gg n^{-\varepsilon/3}/L_\varepsilon,\qquad
 u\gg 1/(L_\varepsilon S_{4j}).
\]
Indeed \(u^4E_+(X)\le u(u|X|)^3\le (u|X|)^3/S_j\) for the first, and \(\le u\) for the second. The [Reiher–Schoen theorem, Theorem 1.2](https://arxiv.org/pdf/2308.10245#page=2), used at a fixed e.g. \(1/4\) parameter, gives \(Y\subset X\) with \(|Y|\gg K_X^{-1/2}|X|\) and \(|Y-Y|\ll K_X^4 |Y|\). Thus \(|Y|\ll W L_\varepsilon\) and \(\rho(Y)\gg n^{-5\varepsilon/6}/L_\varepsilon\). From \(\rho=\nu^{*(2j-1)}*\nu\), some translate of \(Y\) contains at least this much **true \(\nu\)** mass. This last passage is a plain weighted average over true integer shifts, not a lift out of a model group.

**Recover the original signed winner instead of assuming it survives BSG.** Start with the original list of winning indices and residual \(\mu\). If at least half of the list still has real residual amplitude at least \(1/(2L)\), apply the plateau extraction to the normalized residual and remove its part in the resulting translate. Such a residual has mass at least \(1/(2L)\), so the removed mass is \(\gg n^{-5\varepsilon/6}/L_\varepsilon\) in original units. In at most \(n^{5\varepsilon/6+o(1)}\) iterations fewer than half of the old winners still pass the residual test. Each lost winner then has at least \(1/(2L)\) real signed contribution summed over the removed pieces, because its original amplitude was at least \(1/L\). Pigeonhole both over pieces and over lost winners. One fixed removed piece inside one translate has the required positive amplitude at the required number of old winners. This makes no intermediate assertion that the first BSG subset automatically retains a positive sign. The set \(Y\) is the containing low-doubling set; the retained label set \(D\) is only asserted to lie in its translate.

## 2. Apply to a true four-root-lag layer or one existing native quotient

For the original \(F\), let \(r(t)\) be its true four-slot signed-difference multiplicity, \(T=\sum_t r(t)^2\), \(H(d)=\sum_t r(t)^2e(dt)\), \(W=n^8/T\), all at polynomial height. If \(H\) reaches \(T/L\) on the peak inventory (1), one true dyadic \(r(t)\asymp U\) layer has mass at least \(T/L'\) and supplies positive amplitude \(\ge T/L'\) on at least \(KQ/(W L')\) of those actual same shifts: partition the **signed** value, then pigeonhole. Here \(L'=n^{o(1)}\), since only \(O(\log n)\) true positive multiplicity layers occur. Apply the inverse to that normalized layer, with the original \(W\), not the square-root size of the layer. This gives an actual compact label host retaining at least \(T n^{-\varepsilon}/L_\varepsilon\) true octet weight, including that much real contribution at its same winners. Those labels admit \(\gg T n^{-\varepsilon}/(L_\varepsilon U)\) quadruple occurrences. Fix three raw slots by averaging: there are at least
\[
   \frac{T}{L_\varepsilon n^{3+\varepsilon}U}
\]
different actual fourth roots with \(f(x)\) in a translate or reflection of \(Y\). Thus at \(T=n^{5+\delta}\), on a contributing layer \(U\le n^{1+\delta+\eta}\), the rooted population has size at least \(n^{1-\eta-\varepsilon}/L_\varepsilon\), without requiring a near-full Fourier band. For general \(U\) one only gets the displayed smaller bound. This last pinning keeps actual score membership; it does not claim that the pinned root subset reproduces the eighth moment or the previous sign.

For one fixed physical old prime \(p\), a genuine frozen positive proper weight on the integer quotient \(t/p\) can be the input law instead. If its peak inventory has the smaller size parameter \(W/p\) in (1), the receiver produces a containing host on that scale. Multiplying back by \(p\) leaves its cardinality and doubling unchanged. A prime-cube bank with too few independent moduli cannot substitute for the bank hypothesis; it is exactly the nonzero aliases in (3) that are not then paid.

## 3. Pooled original crossed phase: the same compact host across the old primes

Assume the original excess and regular transversal window hypotheses of [the genuine signed Gram transfer, §§4–5](https://github.com/Su-long-ai/math/blob/7b925eb69af3a4897f1d367fe9afa92f384f816f/checkpoints/original-extremal-shore-expansion-and-physical-deficit.md). Further suppose the *original physical \(H\)* achieves the normalized peak inventory (1) in an independently available bank with \(W=n^8/T\). This section uses neither one numerator per old prime nor division by the size of an individual lift. Fix one original single slot or one crossed two-slot reading \(\ell_e\), and keep one dyadic old bank in its regular window. Write \(\rho(t)\) for the **positive count** of the actual proper records with \(\ell_e=t\), summing over the actual admissible old marks. All old raw/geometry pruning errors are absolute and the unmarked raw deletion is done before the Gram division; hence for every physical winner \(d\) in (1), the same old stock supplies \(\operatorname{Re}\widehat\rho(d)\gg T/L'\) by summing its uniform per-prime \(T/(pL)\) lower. The unweighted mass of this same stock is \(\ll L'T\); in fact each nonzero polynomial-height marked integer lag has only \(O(1)\) bank prime divisors. Apply the compact-host inverse to the resulting single pooled positive measure.

The outcome is **one** common integer host for the original single/crossed reading, preselected globally rather than after seeing each old prime or target. Its restricted true signed stock has amplitude \(\gg T n^{-\varepsilon}/L_\varepsilon\) at many of the same real winning shifts and consists of at least that many *distinct* original octets up to bounded mark multiplicity. On the single/crossed two-root reading this would be impossible if the extracted label set were covered by at most \(n^{\delta/10}\) ordinary score APs of length at most \(W n^{\delta/10}\), taking \(0<\varepsilon<\delta/10\). Indeed the [any-two original-octet receiver](../checkpoints/original-octet-pair-menus-before-spectral-selection.md) bounds that many APs by
\[
 L n^{\delta/10} T^{3/4}n(1+(W n^{\delta/10})^{1/3})^{1/4}
       \ \ll\ L T\, n^{-\delta/3+\delta/10+\delta/120}.
\]
This is a restriction on what a positive compact host from the pooled phase can look like, not a proof that it admits such an AP cover. Even constant doubling in the integers does not imply this short-AP cover. The existing weak middle-amplitude suppliers and isolated single winners alone do not imply (1), and the scalar proof stays open.


## 4. Pay the true retained labels in physical combs — a directly compatible receiver

Let \(A\) now be a legitimate ratio extremizer, so \(T(B)\le T(|B|/n)^s\) for every \(B\subset A\), \(s\ge5\). The preceding peak hypothesis must hold for this very \(A\) when combining the arguments. Abstractly, let \(C\) be a nonempty finite integer set with \(|C-C|\le K_0|C|\), and suppose every real translate of \(C-C\) contains scores of at most \(R\) original roots. For any original two distinct slots and either tested score sum or difference, the number of actual original octets with that pair score in a translate of \(C\) is
\[
  \boxed{\quad \ll T\,K_0^6 (R/n)^{(s-4)/4}.\quad}                 \tag{4}
\]
No relation between the tested sign and the equation's original sign is required. To see this, take a maximal pairwise disjoint collection of \(b_i+C\) with \(b_i\in f(A)\). The \(b_i+(C-C)\) cover \(f(A)\); assign every actual root to one such block \(B_i\), without duplication. For an eligible pair in two specified blocks, every potential counterpart translate \(b_j+C\) lies in one translated \(3C-3C\) or \(4C-2C\), according to the signs. These latter translates are disjoint, so each side has at most \(K_0^6\) neighbors by Plünnecke–Ruzsa. This covers either order and both coefficient pairs with unit magnitudes. (Extra masks on the eligible ordered pairs may only decrease their positive coefficients.) On one block pair the fourth norm of its true two-slot polynomial is at most
\[
 \|F_{B_i}\|_8\|F_{B_j}\|_8
 \ \le\ T^{1/4} n^{-s/4}\,R^{(s-4)/4}\sqrt{|B_i||B_j|}.
\]
The first inequality is coefficientwise monotonicity of the signed-count Fourier expansion followed by Hölder. Sum by Minkowski and \(\sum_{(i,j)}\sqrt{|B_i||B_j|}\le K_0^6 n\) by Cauchy and the two degree bounds. Multiply the resulting fourth norm by the other six slots' \(T^{3/4}\) bound.

Even without extremality, the same proof with \(U=\max_i T(B_i)/|B_i|^4\) gives \(T_{\rm restricted}\le T^{3/4}K_0^6 n U^{1/4}\). In particular a retained mass \(T n^{-\varepsilon-o(1)}\) and \(R<n\) give an actual subalphabet \(B\) of size at most \(R\) with
\[
   \frac{T(B)}{|B|^5}\ \gg\
   \frac{T}{n^5}\frac{n}{R}\frac{n^{-4\varepsilon-o(1)}}{K_0^{24}}.
\]
This is a true ratio increment, but the smaller input need not preserve the peak hypothesis.

Now let only the **retained actual label set** lie in a real interval comb: \(Z\) rows of half-width \(w\ge1\) about \(a+Dz\), \(0\le z<Z\), with arbitrary real pitch \(D\). Take \(C\) to be the complete integer intersection of this comb. It has \(K_0=O(1)\) without assumptions on the BSG ambient host outside the comb. If \(|D|\le2w\) the union is a real interval; if \(|D|>2w\) it has at least \(Zw\) integer points and its differences lie in \(2Z-1\) intervals of width \(4w\). Thus \(C-C\) is a comb with at most \(2Z-1\) rows of half-width \(2w\). By [the actual cubic comb occupancy bound](https://github.com/Su-long-ai/math/commit/37f49376), on \(M\le n^{2+o(1)}\), \(Zw\le n^{3-\delta+o(1)}\), \(Z\le n^{5/3-\eta}\), one has \(R\le n^{1-\kappa+o(1)}\) with
\[
 \kappa=\min\{\delta/3,\ 1/36+7\eta/12,\ 1/45+4\eta/15,\ 3\eta/7\}>0 .
\]
Apply (4) to the whole comb. Such a compact-shaped output for §3 at \(\varepsilon<\kappa/8\) cannot carry its asserted same-winner amplitude. More generally a menu of \(O(n^{\kappa/8})\) such combs still costs \(T n^{-\kappa/8+o(1)}\). This includes physical widths and pitches that are not an ordinary score AP, and requires only a comb cover of the actually retained labels, not of every point of the containing small-doubling set. Conversely no step here manufactures that physical cover from compactness alone.

## Finite readback

[GitHub Actions 48979525480 / job 150648783716](https://github.com/Su-long-ai/math/actions/runs/48979525480/job/150648783716) passed on [392d2cdf](https://github.com/Su-long-ai/math/commit/392d2cdf2c06297e05a5b75b07629c7d845a47ff). The pure and nonpure cases checked 24 real-offset convolution fold identities (with 55,042 nonzero alias contributions). On the actual signed residuals a single finite interval piece retained 43 and 32 of the original winners respectively. The experiment also verifies the elementary two-slot block and Hölder bounds on three finite combs of real pitches, including an irrational and a negative pitch. It does not assert the asymptotic plateau or BSG decomposition by experiment.
