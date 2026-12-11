# A fixed pair of true raw readings has uniform projective direction, conditionally on the original score

**Main estimate open.** This is a signed upper and two-sided distribution theorem at *every* fixed excess \(\delta>0\), at genuine superlinear primes, for the explicit pair of whole-word readings below. It does not substitute for an upper on an independently prescribed native face character or a lower forcing the same sign nonzero.

For \(T=T_8(A)\ge n^{5+\delta}\), let \(P=n^{1+\sigma}\), \(0<\sigma<\delta\), and \(B_0=16\lceil M\rceil+1\). For an original signed raw octet put
\[
       U=\Delta_1+B_0\Delta_2,\qquad V_c=\Delta_4+c\Delta_2 ,
\]
where \(\Delta_j\) is the signed \(j\)th raw power sum. Let \(K=\lceil(\log(2M))^3\rceil\). There is **one integer \(1\le c\le K\)** for which, at almost every prime \(p\asymp P\), the joint measure of the original common scalar score \(s\) of the two shores and the projective direction \([U:V_c]\in\mathbb P^1(\mathbb F_p)\) on **proper original octets** is within \(o(T)\) in total variation of
\[
       \sum_s r(s)^2\,\delta_s\otimes{\rm Unif}\big(\mathbb P^1(\mathbb F_p)\big).
\]
Here \(r(s)\) counts the original ordered four-root shore with score sum \(s\), and the zero vector has no direction. In fact all but \(o(K)\) choices of \(c\) work in this almost-every-prime sense with appropriate tending-to-zero losses. Integer \(c\) does not depend on the prime, any score level, tag, test set or word. This comparison is additive on the scale \(T\), not a relative asymptotic for each rare point of mass \(T/p\).

Consequently, after seeing \(p\) and \(s\) one may choose any nonsingular pair of linear forms on \((U,V_c)\) separately on each exact score level. Their product's Legendre character is \(+1\) or \(-1\) on \((1/2+o(1))T\) proper words each, and its signed whole-word sum is \(o(T)\). One may insert any score-dependent complex multiplier of modulus at most one. More generally the error is uniform over all bounded tests of \((s,[U:V_c])\) against the displayed reference. There is no assertion of total variation relative to an externally chosen non-product octet mask.

**Proof.** At each prime first retain \(A_p\) by deleting every root with a different raw root in the same residue class. For any fixed physical root the deleted proportion of the bank is \(O(n\log P/P)=o(1)\): every distinct difference has \(O(\log M/\log P)=O(1)\) prime divisors there. By averaging the eight actual heads of each original word, for almost every \(p\) the retained alphabet loses \(o(T)\) original words (no extremal assumption). The fixed cubic leading coefficient and small exceptional primes are excluded. If \((\Delta_1,\Delta_2,\Delta_4)=0\) modulo such \(p\), exact scalar cubic conservation also forces \(\Delta_3=0\bmod p\). Newton then identifies the two unordered quartets of raw residues; injectivity on \(A_p\) means their actual raw multisets coincide. This costs at most \(24n^4\), including repeats.

Write \(Z_{p,c}\) for the retained count at \((U,V_c)=(0,0)\bmod p\), and \(S_U(p)\) for the untrimmed original count at \(p\mid U\). For \(1\le c\le K<p\), a non-Newton-self record can be in at most one of the \(Z_{p,c}\): two choices would give \(\Delta_2=0\bmod p\), hence \(\Delta_1=\Delta_4=0\bmod p\). Therefore
\[
       \sum_{c=1}^K Z_{p,c}\le 24K n^4+ S_U(p).
\]
As an **integer**, \(U=0\) already forces \(\Delta_1=\Delta_2=\Delta_3=0\), since \(|\Delta_1|\le8M<B_0\). By the [four-root Hadamard decoder](original-full-word-raw-projection-lattice-and-tagged-supply.md), this costs \(Ln^4\), \(L=M^{o(1)}\). Each remaining \(U\) has polynomial height and \(O(1)\) divisors in the bank, giving
\[
  \mathbb E_{p,c}\ p Z_{p,c}/T
    \ \ll\ P n^4/T+\big(LP n^4/T+\log P\big)/K=o(1).
\]
Choose \(c\) and then discard a vanishing proportion of primes by two applications of Markov. The same \(c\) is used on the full remaining bank.

Here is the conditional geometry, with no Fourier restriction conjecture. For each *fixed true score* \(s\), map each actual retained ordered shore \(X\) to its two corresponding individual raw readings in \(\mathbb F_p^2\), so their difference is \((U,V_c)\). Let \(t_s=r_{A_p}(s)^2\), and \(z_s\) count coincident projected pairs on this same score. For each projective direction \(\ell\), the number of differences in the **whole line**, including zero, is the sum of squares of the sizes of the \(p\) quotient bins, hence at least \(t_s/p\). Subtract \(z_s\) to count just the nonzero direction, with mass \(u_\ell\ge t_s/p-z_s\). Since \(\sum_{\ell}u_\ell=t_s-z_s\),
\[
       \sum_{\ell\in\mathbb P^1(\mathbb F_p)}
            |u_\ell-t_s/(p+1)|\le (2p+1)z_s .
\]
This absolute estimate sums over the **actual score strata** with total right side \((2p+1)Z_{p,c}=o(T)\). Restore the discarded octets at cost \(o(T)\); remove the genuine nonproper words at the ordinary \(o(T)\) price (for a putative excess, one may use the representative ratio-extremal alphabet or the standard untagged repeated/zero-subsum bound). A nontrivial projective Möbius coordinate runs bijectively through all of \(\mathbb P^1\); the product character of two independent forms is zero at their two zeros and has mean zero on the rest. This proves the assertions.

For powersaving errors instead of a fixed polylog menu, use \(K=n^\kappa<p\) for any fixed \(\kappa>0\), retaining one coefficient across almost every prime. The sources of slack are explicit: \(P n^4/T\), \(n\log P/P\), \(\log P/K\), and the ordinary improper and subpower losses. A short list containing a good coefficient is not the assertion that every predetermined coefficient, in particular \(c=0\), is good.

## Independent whole-shore gauges and independent changes of labels

The estimate extends to separated weights \(a_s(X)\overline{b_s(Y)}\), with \(|a_s|,|b_s|\le1\), on the two actual quartets: it does not require them to depend only on the score. The same coefficient and primes work for **all** such gauges, including complex ones. In fact first apply two independently chosen bijections of \(\mathbb F_p^2\), possibly different on the two shores and at every score \(s\), before taking their difference and its direction. The signed cut still costs \(o(T)\). The reference with gauges is the product of their two score-layer sums times the uniform ray mean; allowing arbitrary functions of both quartets jointly would be false.

On the disjoint union of two copies of the quartet index set at fixed \(s\), equip each copy with its transformed label. Let \(J\) be the all-ones matrix, \(Z\) the matrix of **equal labels**, and \(L_\ell\) the matrix of equal labels after projecting onto the quotient by the line \(\ell\). Then \(D_\ell=L_\ell-J/p\) is positive semidefinite by Cauchy on the \(p\) bins, for arbitrary complex vectors, and
\[
       \sum_\ell D_\ell=p Z-J/p.
\]
For a centered ray test \(\phi_\ell\), \(\sum\phi_\ell=0,\ |\phi_\ell|\le1\), the actual nonzero-direction test matrix is \(\sum_\ell\phi_\ell(L_\ell-Z)=\sum_\ell\phi_\ell D_\ell\). Semidefinite Cauchy first at each \(\ell\), then over \(\ell\), bounds its separated weighted sum in absolute value by \(p\sqrt{(a^*Za)(b^*Zb)}\). Place the two weight vectors on their own copies: each diagonal block of \(Z\) has the same within-shore multiplicity squares as before its own bijection, so the bound is at most \(p z_s\). Uncentered tests may be centered with an absolute factor of two and their missing cross-zero weight costs at most \(z_s\) by ordinary Cauchy on the transformed label histograms. Summing over the true \(s\) and restoring/culling the same \(o(T)\) stock proves the claim. This is an upper for genuine signed original words with arbitrary separated shore masks, not a lower for a previously selected native-face phase.

## No invented coefficient is needed for two literal crossing chords

There is a different, physically simpler receiver, now with an **absolute target-scale signed bound** at typical \(p\asymp n\). At each true equality score let the plane label on either shore be any *two different named true raw heads*, reduced modulo \(p\) (the two slots may be selected separately by the score on each shore). Their difference on the two shores consists of two actual disjoint crossing chords \(j,k\), with signs reorderable. For a typical prime set \(K_p=\sum_a |A\cap(a+p\mathbb Z)|^2\le L(n+n^2/p)\). In this case the within-shore collision bound across all score layers is simply
\[
       Z^{\rm raw}_p\le L n^2 K_p^2 .
\]
Indeed two retained raw pairs, one for each named coordinate across two copies of the same shore, have at most \(K_p^2\) choices; on fixing these four actual roots, the remaining four score slots have a specified shifted two-versus-two subtotal and at most \(\int|F_A|^4\le Ln^2\) completions. The finite possible slot selections can be summed if they depend on the true score. This uses the full input, without requiring raw residue injectivity or deleting a rare tag. Distinct values of the two heads **within** a given quartet are not assumed in this upper.

The preceding two-shore matrix inequality gives, for every centered projective test \(\phi_{s,p}\) of \([j:k]\),
\[
 \left|\sum_{\text{original words},\,(j,k)\ne(0,0)}
 a_s(X)\overline{b_s(Y)}\,\phi_{s,p}([j:k])\right|
 \le Lp n^2(n+n^2/p)^2 .
\]
In particular at typical \(p\asymp n\) this is \(Ln^5\), and at \(p=n^{1+\sigma}\) it is power-small against any \(T\ge n^{5+\delta},\ \delta>\sigma\). Taking the Legendre symbol of \(jk\), or any projective ratio test after a score-dependent nonsingular Möbius transformation, gives concrete cases. Zero/undefined directions are excluded as stated; for an additive ratio phase the projective mean must be subtracted or separately added back. Arbitrary independent whole-quartet gauges and separate plane-label bijections continue to work. Restricting to proper original words changes any bounded signed sum by at most their ordinary improper price \(Ln^5\).

Likewise \(e_p(a_s jk)\) for any \(a_s\ne0\) has unnormalized convolution operator norm exactly \(p\) on \(\ell^2(\mathbb F_p^2)\): its Fourier transform at \((u,v)\) is \(p\,e_p(-uv/a_s)\). Cauchy against the two actual label histograms therefore gives the same displayed bound (now retaining all differences). These are bounds on the **whole original stock**. An extra native congruence of costs \(1/p\) changes the required upper scale to \(T/p\); an absolute \(Ln^5\) bound does not on its own pay that new normalization. Conversely a fixed extra matching equality between a label of one shore and a label of the other can be included by refining the common \(s\)-strata; its unnormalized signed bound does not get worse. To save relative to the conditioned population, that conditioning's actual size and its collision cost must both be checked.