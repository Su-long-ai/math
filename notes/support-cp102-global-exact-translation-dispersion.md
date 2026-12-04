# Global exact-translation dispersion in the original synchronized word sum

The local CP102 flat branch now has an aggregate payment **over the full original center-shift sum**, with the actual masked reciprocal-row word weights. On one common \(K\)-record synchronized strip, the genuine collision word, grouped by its two exact outer score changes \((U,V)\) *after* fixing the original \(\tau,e,f,a\) cell, obeys
\[
 \boxed{\quad
   \sum_{\tau,e,f,a}\|W_{\tau,e,f,a}(U,V)\|_{\ell^2_{U,V}}
       \ \ll\ L K^{11/2}G^{-16}.
 \quad}
 \tag{1}
\]
Keeping just one exact outer change gives \(L K^{23/4}G^{-16}\). Thus on an actual original word mass of size \(K^{6-o(1)}G^{-16}\), the surviving true joint translation distribution must have effective support \(K^{1-o(1)}\) at exponent scale (each marginal \(K^{1/2-o(1)}\)). In particular the concentrated exact-translation C01 BSG branch cannot dominate the original sum. This does **not** give a saving for the total broad translation branch, for one single fixed \(\tau\), or an original scalar-to-word lower. The main scalar eighth remains open.

Here \(L\) absorbs genuine fixed-degree/divisor and dyadic subpower losses. The proof uses the exact nonzero-level original strip, global signed raw and score injection, a finite genuine port-role palette, and the old one-port all-boundary fibre. It needs no common BSG subset across different center pairs and no replacement of independent outer leaves by one leaf.

## 1. Original physical variables, words and weights

The frozen definitions are in [C02 center-pair Young, §§1–5, (1)–(16)](https://github.com/Su-long-ai/math/blob/0201998857bce39cbeebf6c1a95eca0425052bcf/checkpoints/c02-crt-strip-center-pair-relative-young-saving.md), [C02 word-shift synthesis, §§3–6](https://github.com/Su-long-ai/math/blob/0201998857bce39cbeebf6c1a95eca0425052bcf/checkpoints/c02-word-level-native-shift-matching-criticality.md), and [C04 same-shift two-port correlation, §§2–3](https://github.com/Su-long-ai/math/blob/6368273a632b40fa7e0d2f5f3cff42ca0fd43214/notes/c04-fixed-tau-double-correspondence-inverse.md). In those definitions:
* \(e=(r,r')\) is an ordered pair of two original center records, not one center. Its genuine \(q\)-shift is \(\tau(e)=C_{r'}-C_r\). The original set \(\mathcal M_\tau\) of such pairs at any fixed \(\tau\) is a partial directed matching, hence has size at most \(K\).
* Real word leaves are independent \(s\in L_e,\ u\in R_e\), with \(s=u\) and other original invalid incidences removed. The true word label is \(\ell_e(s)\rho_e(u)\), in \(G_q=\mathbb F_q^+\times\mathbb F_q^\times\).
* Thus for an actual matching word in a second center pair \(f\) with the same \(\tau\), the four outer roles \(s,u,s',u'\) obey the **same** genuine shift
\[
 a=\ell_e(s)\ell_f(s')^{-1}
   =\rho_f(u')\rho_e(u)^{-1}.
\]
The actual two distinct exact score translations are \(U=S(s')-S(s)\), \(V=S(u')-S(u)\), with \(S\) the original exact upper pair score on the synchronized strip. This \(S\) is used even if the fixed native phase chart reads a cross-chord or other port orientation.
* For \(m_R=N_{g(R)}^{-1}\asymp G^{-1}\), the single original word's weight is exactly \(w_e(s,u)=m_r^2m_{r'}^2m_s^2m_u^2\), C02 (15). Thus the product of two actual word weights is at most \(L G^{-16}\). We use it as an entrywise bound, not as an equality for actual bin weights.

Define \(W_{\tau,e,f,a}(U,V)\) as the sum of these **actual original positive products** over words in the cell, after all old cross-code, endpoint and boundary exclusions. Its full \(\ell^1\) sum is the old weighted word collision sum (or any retained positive part, if further masks are imposed). No new scalar intertwiner is implicit.

We may first decompose the label occurrences by the finitely many genuinely used source/target role and orientation choices. In a fixed role-transition pattern the source and target raw slots of each port are fixed, the target is the same real chord in the two center evaluations of that port, and the orientation sign is constant. The latter only inverts a quotient and does not affect its flatness. This is the fixed native one-port chart of [C04 same-gap relative labels](https://github.com/Su-long-ai/math/blob/6368273a632b40fa7e0d2f5f3cff42ca0fd43214/notes/c04-same-gap-two-source-relative-label-fibre.md), not an identification of left and right leaves. The triangle inequality for the positive cell arrays over the bounded palette loses only a constant, without forcing the old mask to be Cartesian. The signed raw and score injectivity are the original [global bank masks](https://github.com/Su-long-ai/math/blob/cfdb17d3/notes/support-bank-equalized-global-root-injective-two-prime-supply.md).

## 2. Self-energy sum over all actual center pairs

On one fixed-role shore put \(A_e=\{(S(s),\ell_e(s)):s\in L_e\}\). It is an actual set because the original \(q\)-columns and therefore the exact scores are injective. Let \(d_e=E(A_e)\) be its additive group energy in \(\mathbb Z\times G_q\). There are \(O(K^2)\) contributions with a repeated outer record, by the determining fourth exact score. All others are true exact-score parallelograms of the same synchronized strip. They are flat for both genuine labels and hence for the literal one-port Mellin quotient alone.

The [reverse CP102 theorem](https://github.com/Su-long-ai/math/blob/a8c86612aabe3d081166b8199a293b9d1232d31e/notes/support-cp102-abundant-flat-rectangles.md) applies to these literal Mellin rectangles: fix the first actual center record \(r\), allow the second record \(r'\) to run over **all** original center shifts of this same strip, and use its original head privacy. For \(D\gg K^2\) it gives at most \(O(K^6/D^2)\) second centers with \(d_{(r,r')}\ge D\). Thus
\[
 \#\{e:d_e\ge D\}\ll\min(K^2,K^7/D^2)
 \quad(D\gg K^2).
 \tag{2}
\]
Each \(d_e\le K^3\) by score injectivity. Splitting the dyadic energy layers at \(D=K^{5/2}\) proves
\[
                         \sum_e d_e\ll K^{9/2}.
 \tag{3}
\]
This step is over the original all-\(\tau\) universe of at most \(K^2\) ordered center pairs, not just the CP73 matching with one fixed \(\tau\). Repeat independently for the actual right one-port code. No additive-voltage formula is used in the proof of (2)–(3): it suffices that the real original multiplicative quotient has the literal form on the indicated role chart.

## 3. Mixed energies and the genuinely masked joint and marginal arrays

For fixed \(e,f\) as in §1, let \(m_L(a,U)\) count actual one-port pairs \((s,s')\) realizing these labels. Let \(m_R(a^{-1},V)\) count right pairs \((u,u')\). These are the positive outer-pair envelopes on \(L_e,L_f\), and \(R_e,R_f\), before correlating the two pairs with the actual word mask. Their joint mixed energies satisfy
\[
 \sum_{a,U}m_L(a,U)^2
     = E(A_e,A_f)\le(d_e d_f)^{1/2}.
\]
This is Cauchy in the real difference-count formula, since the product group is abelian. The same holds on the right. It remains valid if \(e,f\) use two different fixed-role charts, with their own corresponding self-energy estimates. Summing over the actual directed \(\mathcal M_\tau\)'s, then using \(|\mathcal M_\tau|\le K\) and (3), yields on either shore
\[
             \sum_{\tau,e,f,a,U}m_L(a,U)^2\ll L K^{11/2}.
 \tag{4}
\]
For different fixed charts one uses the geometric mean of the corresponding two sums, still of the same size.

For the actual original array there is only the entrywise comparison
\[
 0\le W_{\tau,e,f,a}(U,V)
   \le L G^{-16}m_L(a,U)m_R(a^{-1},V).
 \tag{5}
\]
In particular the left and right pairs are not claimed to be sampled independently by \(W\). Its joint \(\ell^2\) norm is at most \(L G^{-16}\) times the product of the two slice \(\ell^2\) norms from (5). Cauchy over \(\tau,e,f,a\) and (4) give (1).

For a marginal \(W^L(U)=\sum_V W(U,V)\), replace the right \(\ell^2\) norm by \(B_{e,f}(a^{-1})=\sum_Vm_R(a^{-1},V)\) in (5). The original all-boundary one-port cap gives \(B\le LK\) and \(\sum_a B\le K^2\); there are at most \(K^3\) same-\(\tau\) center pairs. Thus \(\sum_{\tau,e,f,a} B^2\ll LK^6\) and
\[
                  \sum_{\tau,e,f,a}\|W^L(U)\|_2
                    \ll L K^{23/4}G^{-16},
 \tag{6}
\]
and likewise for \(V\). These inequalities have the exact original word-weight cap before \(\ell^2\), a single common \(\tau\) on each word pair, and no selection of a new frequency or prime.

For example, take any per-cell arbitrary menu of \(\le K^{1-\epsilon}\) ordered exact translation pairs. The original word mass on all those menus is at most \(K^{(1-\epsilon)/2}\) times (1), or \(L K^{6-\epsilon/2}G^{-16}\). Even when the actual bins are correlated/non-Cartesian, a near-critical \(K^{6-o}G^{-16}\) total must therefore be simultaneously broad: for a nonzero positive measure its effective support is \(\|W\|_1^2/\|W\|_2^2\), so all bins with support below \(K^{1-\epsilon}\), or a marginal below \(K^{1/2-\epsilon}\), carry at most \(L K^{6-\epsilon/2}G^{-16}\) by (1) or (6). The corresponding menu statements also follow without defining effective support.

C01's [joint exact-score/label BSG carrier](https://github.com/Su-long-ai/math/blob/988c7262f38643256e25993e94ddd31ca1d6afda/checkpoints/c01-joint-score-label-bsg-carrier.md) yields \(d_e,d_f=K^{3-o(1)}\) on both center pairs for its near-linear concentrated-shift branch. This follows even without BSG: its \(K^{2-o(1)}\) physical joint-code edges in only \(K^{1+o(1)}\) differences force \(E(A_e,A_f)\ge K^{3-o(1)}\) by Cauchy and hence both self-energies that large. From (2) there are only \(K^{1+o(1)}\) original center pairs of that kind in the **whole strip**, and each contributes at most \(K\) same-\(\tau\) partners times the old \(L K^3G^{-16}\) pointwise cross cap. So their aggregate original mass is \(\ll L K^{5+o(1)}G^{-16}\), including terms whose other center pair is not structured. Distinct per-pair BSG subcores within the original strip are harmless.

## 4. Further refinement for nondegenerate rectangles in the literal CP94 voltage chart

This refinement is deliberately not needed for (1). When the original additive port is exactly \(\zeta=(G-g)r/(j-r)\) as in the retained literal CP94 chart, write its absolute alternating sum on four fixed outer chords as
\[
 Z_R(x,y)=G A_R(j)-B_R(j),\quad
 A_R(j)=\sum_i\epsilon_i r_i/(j-r_i),\quad
 B_R(j)=\sum_i\epsilon_i g_i r_i/(j-r_i).
\]
For \(A_R\ne0\) it has at least two distinct actual nonzero gap poles: there is at least one gap with nonzero signed frequency and the total signed frequency is zero. On all but at most one vertical line \(x=c\), the rational function \(Z_R\) is nonconstant in \(y\). Indeed if it were constant on \(x=c,x=c'\) then their difference as a function of \(j\) would be \(3(c-c')j(c+c'-j)A_R(j)\), which cannot cancel both distinct nonzero poles. If \(A_R=0,B_R\ne0\), \(Z_R=-B_R(j)\) is nonconstant on every vertical line. The literal \(\Phi_R\) has a unilateral zero or pole on at least six geometric vertical score-conjugate lines, proved in the earlier reverse receiver. Thus \((Z_R,\Phi_R)\) is dominant by restriction to one such line with nonconstant \(Z_R\).

Each nondegenerate \(R\) has \(O(1)\) exceptional joint level values and bounded-degree exceptional curves; all other center fibres are bounded. The latter cost \(O(K)\) original center pairs per \(R\), hence \(O(K^4)\) in total. A vertical exceptional component contains only \(O(1)\) actual centers. For the nonvertical exceptional curves \(C\), let \(k_C\) be their actual center population. Curves with \(k_C\ll\sqrt K\) cost \(O(K)\) per \(R\). For a dyadic \(h\gg\sqrt K\), Bézout between distinct geometric curves and Cauchy show that at most \(O(K/h)\) distinct bounded-degree curves contain at least \(h\) of these centers: for \(N\) such curves their indicatrices give \((hN)^2\le K(O(hN)+O(N^2))\) on the dyad. Any one \(C\) is a live constant joint component for at most \(O(K^2)\) actual \(R\) by the earlier one-curve flatness theorem for \(\Phi_R\). Thus this dyad costs at most \(O(K^2(K/h)h^2)\ll K^4\). A joint exceptional fibre's total pair count is bounded by a constant times the sum of the squared component populations, even if its curves are different. This proves \(\sum_e d_e\ll L K^4\) **for its nondegenerate contribution**.

The sole remaining identically zero \(Z_R\) pattern on the literal signed-private chart is that all four actual target gaps agree and their signed four scores sum to zero natively. Indeed \(A_R=0\) balances each gap, and if there are two balanced two-occurrence gap groups, \(B_R=0\) would force the same score within each group. Same gap and native score fixes the signed raw chord up to reflection, excluded on the root-private chart. This genuine all-four equal-gap pattern is not silently discarded; (1) still covers it by (3). Neither does this refinement assert that every graph-voltage normalization elsewhere reduces to this exact \(Z_R\).

[Actual-array regression](../experiments/check_support_cp102_global_exact_translation_dispersion.py) uses 13 genuine globally private exact-level records at \(t=4024\), native \(q=503\), both literal ports, actual reciprocal-row weight numerators, and a deliberately non-Cartesian original-word submask. It checks the per-cell (5), both \(\ell^2\) inequalities before global summation, and the true mixed-energy ledger. The fixture verifies typing and inequalities, not a large lower or completion of the broad-translation branch.
