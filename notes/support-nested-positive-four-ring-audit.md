# Independent audit of the nested positive genuine four-ring supplier

Audited against [the main checkpoint at 9e6c62e7](https://github.com/Su-long-ai/math/blob/9e6c62e770e618b3f1a11754d0a8fd55e7d4873c/checkpoints/original-signed-nested-levels-and-translated-octet-cycles.md). This proves and checks physical realizability, not the unrestricted scalar upper or the existence of a power-excess alphabet. \(L\) denotes a subpower factor which may change.

## Landing both dyads on the unchanged actual band

On the original even band \(V\le |F|<2V\), with measure \(\mu\) and normalized coefficients \(c_d\), the first positive chord layer \(D\) has \(G=\sum_D r(d)e(d\theta)\) real and \(\mathbb E_\Omega G=W\gg V^2/L\). Take \(a(C)=[e(C\theta)]G^2\), counting actual ordered pairs of directed \(D\)-chords. Then \(\sum_C a(C)c_C\ge W^2\), \(\sum_C a(C)^2\le T\), and \(\sum|c_C|^2=1/\mu\). In particular \(C=0\) costs only \(\sum_D r(d)^2\le Ln^2\), negligible since \(V^4\gg T/(Ln^2)\). Nonpositive coefficients need not be majorized by a positive contribution. Discard negligible positive \(c_C\) using \(\sum a\le n^4\), then use a double dyad over \(a(C),c_C\) to get \(K\kappa N\gg V^4/L\), where \(N=|S|\). The product of its two squared budgets therefore meets the product of their global bounds up to \(L\), so each budget does too:
\[
K^2 N\asymp_L T,\qquad \kappa^2 N\asymp_L\mu^{-1}.
\]
The floors \(K\gg T/(Ln^4)\) and \(\kappa\gg V^4/(Ln^4)\) follow directly from \(KN\le_L n^4\). The two vertex labels \(C,C'\), their difference, and any true lag in the resulting projected octet play different roles.

## Signed edges and a slightly stronger scale accounting

Set \(P_S(\theta)=\sum_{C\in S}e(C\theta)\) and \(r_{S-S}(d)=|S\cap(S-d)|\). The signed identity is exact on the real circle:
\[
\sum_d r(d)c_dr_{S-S}(d)
 =\int_{\mathbb T} |P_S(\theta)|^2\,\mathbb E_{\gamma\in\Omega}|F(\theta+\gamma)|^2\,d\theta.
\]
Use \(\alpha=\theta+\gamma\) and restrict \(\alpha\in\Omega\). The same-band two-shift mean is \(\sum_{C,C'}|c_{C-C'}|^2\ge N^2\kappa^4\), by Cauchy on \(\sum_{C,C'} c_{C-C'}=\mathbb E_\Omega|P_S|^2\ge N^2\kappa^2\). Thus the left side is \(\gg\mu V^2N^2\kappa^4\). When \(V^2\kappa^2\gg Ln\), remove \(r(0)N\le3nN\) and the insignificant tiny positive- and all negative-coefficient frequencies, and choose a symmetric positive dyad \(D'\). If its scale \(\tau'\) is retained, the physical graph has mean degree
\[
                    d_*\gg V^2\kappa^2/(L\tau').
\]
Here the adjacency weights are counts of actual ordered pairs, not normalized circle coefficients and not merely ones. \(D'\) need not be \(D\).

More generally a fixed odd integer \(j\) allows \(c_d^j\) in the signed left side: average \(|F(\theta+\sum_{\ell=1}^j\gamma_\ell)|^2\) over \(j\) independent \(\Omega\) angles, then restrict its argument to \(\Omega\). The even \(j+1\) shift average of \(|P_S|^2\) is \(\sum_{C,C'}|c_{C-C'}|^{j+1}\), at least \(N^2\kappa^{2j+2}\) by Jensen. Thus for fixed \(j\) with \(V^2\kappa^{2j}\gg Ln\), a single positive dyad has degree \(\gg V^2\kappa^{2j}/(L(\tau')^j)\). This statement reuses the same original band; it does not manufacture an independent arithmetic sign.

## Trimming and disjoint true roots

Let \(B\) denote the symmetric adjacency with physical multiplicities. Rayleigh against the constant vector gives \(\mathrm{tr}(B^4)=\|B^2\|_{\rm HS}^2\ge d_*^4\). Its expansion counts ordered original link octets with a starting integer in \(S\). There is at most one marked walk at each starting integer for a prescribed ordered rooted octet, so at most \(N\) per octet. A globally bad original stock of \(L n^5\) octets deletes \(\le L n^5 N\) marks. Independently one can remove all octets with fewer than \(d_*^4/(4T)\) starting integers, losing at most \(d_*^4/4\) marks since the entire original stock is at most \(T\). If \(d_*^4/N\) beats \(Ln^5\) by a power, the **same surviving subset** consequently projects onto \(\gg d_*^4/N\) proper octets, each with \(\gg d_*^4/T\) starting integers. With \(\tau'\) retained the \(j=1\) bounds become \(\gg T\kappa^{10}/(L(\tau')^4)\) and \(\gg V^8\kappa^8/(LT(\tau')^4)\). Conversely \(\mathrm{tr}(B^4)\le TN\), so even the marked lower bound implies \(\tau'\gg \kappa^{5/2}/L\) for \(j=1\), or \(\tau'\gg \kappa^{2+1/(2j)}/L\) in the fixed odd variant.

The bad cap may exclude even a proper zero subsum of arbitrary **individual** signed root slots, not just a sum of whole link chords. Complement first so the proposed subsum uses at most four slots and expand the two independent equalities. Use \(\int|F|^k\int|F|^{8-k}\) for \(k=2,3,4\); Hölder, \(T_4\le Ln^2\), \(T_6\le n^2T_4\) give \(\ll Ln^5\). A singleton zero fixes a bounded number of roots and costs \(\int|F|^7\le n^3T_4\). Repeated roots and centered pairs are paid by \(O(n)\) pairs and the corresponding signed six-slot fibre, \(\le T_6\). In particular repeated level vertices are excluded, because an intermediate repeated vertex is a contiguous proper zero sum of links.

At a fixed nonzero \(C\), a named one of the four roots costs \(O(Ln)\) presentations: choose the other root in its original \(D\)-chord and use the other nonzero chord divisor bound. For an internal opposition-signed repeat, the remaining true binary difference is the nonzero \(C\); for a same-sign repeat, fix the shared root and use the binary-sum bound, with only a bounded number of choices for the shared root giving the exceptional centered score. The analogous centered-antipode deletion follows from \(f(x)+f(x^*-x)\) being constant when \(x^*\) is twice the inflection coordinate (and only rational pairs that are integral are used). Hence a veto of \(o(K/(Ln))\) named roots and \(O(Ln)\) internally exceptional rows still leaves \(\gg K\) physical ordered choices per vertex. Take the four vertices successively to get \(\gg K^4\) decorations per marked walk of eight distinct link roots, using 24 distinct actual roots in total. No identification of the projected link octet with the octets that produced \(a(C)\) or \(\sum a(C)^2\) was made.

## What the finite calculation verifies

The [standalone integer/ordinary-band regression](../experiments/support_nested_positive_four_ring.py) uses \(A=[42]\), one true continuous high band, the full \(128\le a(C)<256\) positive level (642 vertices), the literal integer-convolution eighth moment, and the complete physical weighted Rayleigh/trace count. Eight different roots give the Prouhet link octet with positive shore \((1,5,8,12)\) and matched negative shore \((2,3,11,10)\); no proper signed subsum vanishes. It has exactly four starting integers in the selected level. One origin admits four vertex quartets whose raw roots are jointly disjoint from all eight link roots. The induced 16-point subgraph enumerates every projected ordered actual octet and its distinct integer origins, then checks the same-subset properness and translation cut directly.

A separate genuinely continuous symmetric three-interval band for \(5[1,12]\cup\{2,6,11,17\}\) contains a same-dyad physical graph with negative linking coefficients as well as positive ones. It verifies the signed one- and three-shift moment inequalities on that unchanged real band, so replacing the signed expression by an absolute value would change the check. These are small physical calibrations of the identities and removals. Neither fixture is asserted to meet a hypothetical fixed-power excess or the asymptotic loop-deletion margins.
