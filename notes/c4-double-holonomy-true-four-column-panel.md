# The joint short holonomy: an actual polarised 2-by-4 reduction, not two free spectra

Use the original bank-first high short-C4 family at a fixed \(p,t\), as in [the common-character marginal theorem](c4-original-common-character-gauge-dispersion.md). Denote its two literal opposite-pair holonomies by \(H_1,H_2\); the marginal theorem does not control \(D=H_1/H_2\). There is a physical higher-moment test for that missing correlation which removes all four vertical factors exactly, keeps the true integer witness choices, and costs only one collision ledger. A genuine 27-root test below shows that the resulting product is not identically 1 even on a real full 2-by-5 complete star roster with all four-face holes. No upper on all such products is claimed.

**True stars.** Fix two ordered distinct left roots \(i,k\). At a right root \(j\), a star \(J\) stores the two actual witnesses \(e_{ij},e_{kj}\) for these two edges, with \(c_{ij}=(i,j),\,c_{kj}=(k,j)\). All scores, exact increments and native marks are kept. Per fixed \(j\) there are at most \(L=M^{o(1)}\) choices, by the nonzero binary-score divisor bound; with the already canonical working graph there is only one. The two physical witness chords in this star have exact score difference \(P(k)-P(i)\) in the forward convention \(d(x,y)=P(y)-P(x)\), because \(d(e_{ij})=t+P(j)-P(i)\). This is not a second independent score mark. Use the original whole-pool cleanups from [the marked extraction §2](https://github.com/Su-long-ai/math/blob/48b08a75d92dfddb53725ddeaffc78c6fcf1a57d/notes/support-high-marked-c4-holonomy-anti-concentration.md).

One ordered original rectangle with anchors \(i,k;j,l\) is now a **pair of true stars** \(J,L'\) in the same row-pair roster. Give the corresponding entry \(w(J,L')\) its original nonnegative counting weight (zero for any original failed mask). We state the normalization \(0\le w\le1\), \(S=\sum_{i,k,J,L'}w(J,L')\); bounded multiplicities may be treated as separate lifts or divided by their \(M^{o(1)}\) cap. No change to a previously imposed relative weight, no post-hoc stochastic sampling. Define
\[
 V_J=\phi(c_{ij},e_{ij})/\phi(c_{kj},e_{kj}),\quad
 B_{JL'}=\phi(c_{ij},c_{kl})\,\phi(e_{ij},e_{kl}).
\]
On any live face, with the first pairing \(ij|kl\) and second \(il|kj\),
\[
 \boxed{D(J,L')=(V_J/V_{L'})(B_{L'J}/B_{JL'}).} \tag{1}
\]
Keep both independent witness chords in each genuine star. Formula (1) is just expansion of the literal fractions, not a Hermitian/transpose-invariance assumption.

**Exact transfer.** A panel consists of four stars \(J_1,J_2,L_1,L_2\) on that **same** left anchor pair, with all four actual face entries \(w(J_a,L_b)>0\). Its weight is their product. Let its original multiplicative contrast be
\[
 \Pi=\frac{D(J_1,L_1)D(J_2,L_2)}{D(J_1,L_2)D(J_2,L_1)}.
\]
All \(V\)'s cancel in this expression; it is precisely the same cross product formed from \(B_{L_bJ_a}/B_{J_aL_b}\). Two whole field labels on each original C4 have been retained until this algebraic cancellation.

At a fixed \(\chi\), write \(C_\chi\) for the supremum of the absolute summed signal \(\sum w\,\chi(D(J,L'))u_{ik}(J)v_{ik}(L')\) over independent unit-modulus *star* gauges on each row-pair. Then the **signed** panel sum over all fully private admissible panels satisfies
\[
 \Re\sum_{\rm private\ panels} w_\square\,\chi(\Pi)
 \ \ge\ L^{-1}\frac{C_\chi^4}{n^{10}}-L nS. \tag{2}
\]
Indeed on each row-pair the matrix is \(M_{JL'}=w(J,L')\chi(D(J,L'))\). Its gauged linear sum is at most \(Ln\|M\|_{S_4}\), since both star rosters have at most \(Ln\) entries. There are at most \(n^2\) row-pairs. Hölder gives \(\sum_{ik}\|M\|_{S_4}^4\ge L^{-1} C_\chi^4/n^{10}\). The Schatten expansion is exactly the complete panel sum; no independence across faces or replacement of their four weights was used.

For privacy, each of the four original faces already passes its raw/witness/whole-support restrictions, so only conflicts **within** the \(J\) pair or within the \(L'\) pair remain. With \(i,k,J\) fixed there are only \(L\) conflicting \(J'\). Repeated or incompatible roots at the right anchor cost \(L\) choices including exact lifts. The two full binary witness pools in \(J\) have \(L\) roots; at either fixed left anchor only \(L\) true edges have any specified score in a whole pool, by the nonzero/nonreflection shadow-line cleaning of the cited §2. A new column anchor in an old pool costs \(L\) choices; a new pool containing the old column anchor costs \(L\) by the same local bound. This also accounts for the old signed bank aliases. Any new mixed translated triple on the two same-side columns together with a left position would put the common translated left root in the whole pools of both incident edge marks, so it too is excluded. Three **right** positions already lie in \(t+P(A)\); no absent translate is incorrectly claimed for that triple. Keep one original face, choose its \(L\) conflicting same-side star, and the other free star in at most \(Ln\) ways. The other three weights are at most one. Thus all forbidden-panel mass is at most \(LnS\), as used in (2). The remaining panel has six globally distinct anchor roots plus sixteen globally distinct witness roots and all four required original faces on the unchanged graph.

Averaging (2) over the **one actual** \(\chi\), the real left side simply counts fully private panels with \(\Pi=1\). In particular with the unrotated \(D\)-law under the same weight and \(\eta=\sum_d\Pr[D=d]^2\),
\[
 \#_{w_\square}\{\text{private panels with }\Pi=1\}
 \ \ge\ L^{-1}\frac{\eta^2 S^4}{n^{10}}-LnS . \tag{3}
\]
Use Parseval for \(\mathbb E_\chi|\sum w\chi(D)|^2=\eta S^2\), then Jensen. The more flexible lower with \(\mathbb E_\chi C_\chi^4\) also holds. For an independently proved large fixed-mode correlation \(C_\chi\ge\tau S\), (2) survives bad-panel deletion if \(\tau^4S^3\gg L n^{11}\). For a field collision \(\eta\) use \(\eta^2S^3\gg Ln^{11}\). On the marked lower \(S\gg L^{-1}(U/n)^4\) this is a real power margin above \(U=n^{23/12+\epsilon}\) for subpower \(\tau^{-1}\) or \(\eta^{-1}\). At the widest level a constant field collision would force \(n^{6-o(1)}\) genuine balanced panels. No subpower inverse density of the two-label ratio has been presumed.

**Genuine nonidentity.** Take \(P(x)=x^3\), \(p=521\), \(t=9899=19p\), left roots \(11,35\), and the five physical stars (right root; ordered forward witnesses at the two actual left roots)
\[
\begin{array}{c|cc}
17&(7,24)&(31,12)\\
22&(38,42)&(62,60)\\
32&(82,84)&(6,2)\\
43&(21,46)&(5,36)\\
74&(49,81)&(10,72).
\end{array}
\]
The dictionary consists of exactly the 27 displayed roots. All signed raw and signed score addresses are globally injective, each of the ten witness pools has exactly the indicated ordered representation **in the full dictionary**, and there is no mixed triple in a translate of either \(P(A)\) or \(-P(A)\). For \(J=(17,22)\), \(L=(32,43)\) the four label pairs are \((345,325),(459,491),(375,310),(364,436)\); \(\Pi=440/265\ne1\bmod521\). In fact all 30 choices of ordered disjoint two-column groups (increasing order inside each group) give nonunit contrasts, all 30 different. [Exact replay of every root, pool, translated hole, chart factor, holonomy and panel](../experiments/c4-true-twenty-seven-root-ratio-panel.js). This excludes automatic transpose/gauge cancellation of the residual; it is neither a lower nor an upper for its density on general input.

**Next inequality**: bound the genuine balanced 22-root panels in (3) materially below \(S^4/n^{10}\) on a widest bad dyad, or bound the same-mode signed panel sum in (2). The new reduced phases are the two *crossed* \(\phi\) kernels on the same-star roster; neither fixed-score one-port estimates, nor arbitrary-edge sharpening of a single marginal, proves such an upper. A global comparison with the original scalar counterexample would still be needed outside this dyad.
