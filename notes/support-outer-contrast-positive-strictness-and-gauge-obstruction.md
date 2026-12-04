# Outer-contrast refinement: a genuine same-carrier strictness and a gauge/entropy obstruction

**Status: proved positive normalization, full-label strictness, and exact limitations of the newly defined contrast-retained word operator. The unrestricted scalar eighth remains OPEN.** No transfer from an already synthesized scalar operator to this refinement is asserted.

## 1. Count the genuine same-contrast positive words before using phases

Use one pretrimmed canonical live synchronized CRT book \(\mathcal B\) of \(K\) globally root-private physical records at exact nonzero \(h\), with injective native column set \(J=C(\mathcal B)\subset\mathbf F_q\). Work on the actual comparable reciprocal row dyad \(G\) and keep the real CP22/23 unequal-role support. An ordered relative word \(w=(r,r';s,u)\) compares the two true crossed walks with respective centers \(r,r'\) and the same literal outer leaves \(s,u\) on its two independent ports. The native center shift is \(\tau=C(r')-C(r)\); write the genuine q word phase as \((H,\nu)\). Define the word's **outer contrast**
\[
 \Omega(w)=C(s)-C(u)
\]
as a deterministic coordinate of this word *before* comparing or synthesizing words. This is a new explicitly labelled positive operator, not an identity that restores a dropped coordinate of \(\Sigma_{\tau,H,\nu}\).

Let
\[
 \mathcal A(J)=\sum_{\ell\in\mathbf F_q}\#\{(X,Y)\in J^2:Y-X=\ell\}^2
\]
be the true column additive energy. Before phase/role and distinctness deletions, the ordered pairs of words with matching \(\tau\) and \(\Omega\) number exactly \(\mathcal A(J)^2\): choose an actual ordered center quadruple sharing native shift and, independently, an actual outer quadruple sharing contrast. This does not identify either outer leaf with the other. Matching \(\Omega\) is exactly equality of the two native outer translations in the language of `support-native-translation-collision-word-energy.md\).

Only small quantities must be deleted on a high-column-energy book.

* Any repetition among the eight record slots (either within one quadruple or between them) costs \(O(K^5)\) in aggregate. Each native equation has coefficients \(\pm1\) and each one of the four records is read by the other three, up to at most one by column injection. Within one quadruple a paired repetition, even after cancellation, leaves \(O(K^2)\) choices; between the two quadruples fix the shared record and each equation leaves \(O(K^2)\) choices.
* A fixed bad actual source-target pair in the role cleaning fixes one center and one outer slot, leaving at most \(K^2\) choices in each quadruple. The total bad chart cost is therefore \(O(B_{\rm bad}K^4)\), where \(B_{\rm bad}\ll P_B+K^{3/2}+K\) by the companion role cut; original exact row weights stay untouched.
* If one of the real C04 wedges repeats its exact C02 turn code \((J_{\rm turn},\Delta\Sigma,\Delta\Tau)\) on its distinct two outer positions, the fixed-center and fixed-code fibre bound leaves only \(M^{o(1)}\) mates to a specified first outer leaf. The total is \(M^{o(1)}K^5\): choose the center quadruple (at most \(K^3\)), that first outer leaf (\(K\)), its code mate (\(M^{o(1)}\)), and one other outer leaf (\(K\)); the fourth is then read by the true column contrast. The exact fixed level is unchanged. Finite forbidden slot/orientation lists cost constants.
* If the implementation insists on one exclusive \(\chi_r(S)\in\{1,2\}\) for all Cartesian source-target edges, choose that old port split **before** measuring the retained norm. On eight record-private word pairs every required arm is a distinct physical source-target edge, so the independent two-port split preserves one fixed positive fraction in expectation. Take one actual split realizing this count. This is not a statement for an arbitrary previously fixed adversarial split.

Thus the original-weight coherent benchmark for the contrast-labelled operator satisfies
\[
 \mathfrak C
 =\sum_{\tau,\Omega}\left(\sum_{w:\,(\tau,\Omega)}w_{\rm orig}\right)^2
 \gg G^{-16}\left[\mathcal A(J)^2-M^{o(1)}(K^5+B_{\rm bad}K^4)\right]. \tag{1}
\]
The lower is a literal paired-word census with positive weights, not an inferred Fourier lower. In particular when \(\mathcal A(J)\ge K^{3-\xi}\) and \(2\xi<\theta:=\min(\gamma,1/2)\) with fixed margin, it is \(\gg K^{6-2\xi}G^{-16}\). If \(\mathcal A(J)<K^{3-\xi}\), the old unrefined word bound has a factor \(K^{-\xi}\) by rewiring the true matching length in each native \(\tau\): \(M^{o(1)}K^3\mathcal A(J)G^{-16}\). This treatment of low energy does not claim that (1) is then near \(K^6G^{-16}\).

The exact true phase collision bound is
\[
 \mathfrak A
 =\sum_{\tau,\Omega,H,\nu}\Lambda_{\tau,\Omega}(H,\nu)^2
 \ll M^{o(1)}K^{6-\theta}G^{-16}, \tag{2}
\]
where \(\Lambda_{\tau,\Omega}\) sums precisely the original positive weights of the retained physical words in this actual cell. This is (6) of the native-translation square note with a single allowed native curvature difference, \(J=1\). In particular
\[
 \mathfrak A/\mathfrak C\ \ll\ M^{o(1)}K^{-(\theta-2\xi)}. \tag{3}
\]
No pair voltage is identified with a word voltage, and both independent outer sets retain their actual separate physical positions. Equations (1) and (2) act on the **same contrast-labelled word source**.

## 2. Why the extra contrast must not be treated as a free boundary gauge

In a physical boundary-indexed matrix, \(e_q(\beta\,\Omega)\) is indeed a product of a row gauge and a column gauge: each outer column is determined by the original root-private leaf containing its boundary root. Such diagonal multiplication preserves matrix singular values. It does **not** preserve a sum over boundary pairs or undo that sum. In particular the unrefined word cell is
\[
 \Sigma_{\tau,H,\nu}=\sum_\Omega \Lambda_{\tau,\Omega}(H,\nu),
\]
so the difference of its squared norm and (2) is the genuine positive cross-\(\Omega\) mass
\[
 \sum_{\tau,H,\nu}\sum_{\Omega\ne\Omega'}
    \Lambda_{\tau,\Omega}(H,\nu)\Lambda_{\tau,\Omega'}(H,\nu).
\]
It is not an algebraic zero. An operator already summing over boundaries has a deletion/forgetting map here, not a diagonal unitary; a refinement cannot be claimed isometric solely from the earlier gauge.

In fact at the actual upstream path stage there is an even stronger cancellation of the proposed gauge. A native path matrix entry is a sum of crossed paths \(W_r(s,u)\) at one common boundary. Replacing it by its diagonal-gauged entry multiplies *each* \(W_r(s,u)\) by the same \(e_q(\beta\Omega(s,u))\), independent of the center. The relative word was obtained by pairing \(W_r(s,u)\overline{W_{r'}(s,u)}\); the boundary phases thus cancel **inside every genuine word**, before any synthesis. One can obtain a nontrivial \(\Omega\) phase by imposing *different* boundary gauges on the two path matrices in a cross inner product, but that is a changed bilinear form rather than diagonal-unitary invariance of one native norm. It is not the old \(\Sigma_{\tau,H,\nu}\) scalar selector unless an independent same-carrier identity supplies it.

A literal counterexample is in `experiments/support_outer_contrast_gauge_and_entropy.js`: take \(P(X)=X^3\), \(q=47\), literal row mark \(p=5\), and the following five actual records at exact \(h=3214988\):
\[
 (113,139;76,78),\quad (59,183;87,135),\quad (86,165;57,120),\quad
 (124,138;61,103),\quad (95,166;27,130).
\]
Their true q-columns are \((36,5,11,42,22)\); every signed q-root and q-score is injective. With zero-based leaf order the CP23 words \((1,0;4,2)\) and \((2,3;0,1)\) have exactly the same original \((\tau,H,\nu)=(31,9,17)\), but different \(\Omega=11,31\). Both words survive one physically genuine exclusive port assignment, and the distinct total root sums make their actual turn codes different between the two outer edges in each wedge. The unit-weight complete canonical word norm is 88 before the contrast refinement and 84 after it. This is a finite q-side counterexample to a purported identity, not a critical-height p-root-injective or asymptotic counterexample to the scalar theorem: \(p=5\) here verifies literal p-score rows, not whole-support p-root injection. The pair of example words is each internally root-private but they are not together eight different leaves. The schematic failure of a free-gauge inference is independent of this example's size.

## 3. Exactly what conditional entropy says about additive–Mellin concentration

For each genuine cell \(I=(\tau,\Omega)\), put \(M_I=\sum_{g}\Lambda_I(g)\) and normalize its positive law \(P_I(g)=\Lambda_I(g)/M_I\) when nonempty, with \(g=(H,\nu)\). Then \(\mathfrak C=\sum_I M_I^2\), and
\[
 \frac{\sum_I M_I^2\|P_I\|_2^2}{\sum_I M_I^2}=\frac{\mathfrak A}{\mathfrak C}.
\]
Thus with the original squared positive cell-mass weighting almost all of the genuinely aligned cells have polynomial effective full-label support. For example, if the RHS is at most \(K^{-\eta}\), then cells with conditional collision probability \(>K^{-\eta/2}\) carry at most \(K^{-\eta/2}\) of that mass. An arbitrary adapted menu \(A_I\) of at most \(L\) genuine joint labels satisfies
\[
 \sum_I\left(\sum_{g\in A_I}\Lambda_I(g)\right)^2\le L\,\mathfrak A;
\]
an adapted separable additive–Mellin test \(u_I(H)v_I(\nu)\) with both plain counting \(\ell^2\) norms \(\le1\) likewise costs at most \(\mathfrak A\) in the squared sum. These tests do not use a new Haar normalization. A phase character \(e_q(\xi H)\chi(\nu)\) is **not** such a test of plain counting norm one.

There is no implication from (3) that a fixed native nonprincipal character is small on the unnormalized scale. In the same literal fixture, the **entire** \((\tau,\Omega)=(16,31)\) cell of the displayed physical words comprises \((H,\nu)=(12,21)\) and \((38,36)\). Both marginal outputs really vary, yet both quotient phases are squares modulo 47. Hence the actual nonprincipal quadratic evaluation at additive frequency zero is exactly coherent, for every choice of nonnegative original weights on these two words. This is not a counterexample to (2): entropy of the exact output labels and entropy after a single character quotient are different.

A second full-cell literal fixture tests a **genuinely mixed** mode. Take \(q=47,p=5,h=1116297\) and rows \((36,170;95,144),(33,114;23,73),(51,100;9,25),(10,126;7,96)\), with q-columns \((28,39,45,22)\). The complete \((\tau,\Omega)=(41,6)\) cell has exactly the two real words \((0,3;2,1),(2,1;0,3)\), supported by one exclusive left/right assignment. They have \(H=19\) and respective genuine quotient values \(\nu=26,15\), both nonsquares, preserving the distinct full labels. Thus every additive frequency \(\xi\ne0\) combined with the nonprincipal quadratic Mellin character gives exactly the coherent amplitude \(e_q(19\xi)(-1)M_I\) with **all original positive weights retained**. The checked script is `experiments/support_outer_contrast_mixed_mode_coherence.js`. This explicitly tests mixed signs on the same actual outer-contrast-conditioned words, not merely on a single-port toy construction; it has the same finite/native p-mask limitations as the first fixture.

There is also an original-weight **structural obstruction** to upgrading entropy alone into a fixed-mode cancellation theorem for all physical sub-supports, even for mixed \(\xi\ne0,\chi\ne1\). Fix any one native \((\xi,\chi)\); in each actual \(I\), partition the local values of \(e_q(\xi H)\chi(\nu)\) into eight fixed angular arcs. Keep the largest original-mass arc in each cell, leaving each genuine \(\tau,\Omega\) cell and each kept weight unchanged. The coherent benchmark stays at least \(\mathfrak C/64\), its joint label collision norm only decreases, but the actual fixed-mode amplitude in every cell is at least \(\cos(\pi/8)\) times its retained cell mass. This deletion is legitimate to construct a counterexample to an entropy-only claim for arbitrary allowed supports; it is **not** a legal way to manufacture a signed lower on the untrimmed main source. Any mainline use must prove cancellation or coverage for its specific original coefficients or demonstrate a type-safe transfer to the contrast-retained operator.

Even requiring the two physical outer supports to remain independent after the filter does not cure this obstruction. Fix one genuine mode \((\xi,\chi)\) and instead label all words by the four small arcs of their **four absolute crossed arm phases** before taking their physical product/quotient. There are only \(32^4\) global boxes; their four arc widths sum to at most \(\pi/4\). Choose one fixed global box whose coherent squared-cell mass is at least \(32^{-8}\mathfrak C\), by Cauchy and averaging over boxes. For each fixed physical center pair its two left-arm arc tests depend only on its actual left leaf \(s\), and its two right-arm arc tests depend only on its independent right leaf \(u\); thus the box is precisely a factored pair of legitimate physical supports, with the original external cross-code/role conditions left in place. All kept weights and word labels are unchanged. Yet its chosen fixed-mode amplitude is at least \(\cos(\pi/8)\) times its own positive mass on each surviving cell, even while its exact joint label collisions have only decreased. This stronger negative control does not claim any constant gain/loss for an original preassigned untrimmed mode.

Hence the same-carrier strictness (3) is real; what remains is original scalar placement and control of actual fixed-character concentration beyond conditional counting entropy. No free extra projection has been asserted.

## 4. Converse entropy for the old genuinely unrefined norm

The conditioning can be reversed without changing any atom or weight. Let \(L=(\tau,H,\nu)\) be an **old unrefined** label, with true mass \(M_L=\sum_{\Omega}\Lambda_{\tau,\Omega}(H,\nu)\), and conditional law \(Q_L(\Omega)=\Lambda_{\tau,\Omega}(H,\nu)/M_L\) for \(M_L>0\). Then
\[
 \frac{\sum_L M_L^2\|Q_L\|_2^2}{\sum_L M_L^2}
 =\frac{\mathfrak A}{\|\Sigma\|_2^2}.
\]
If the original unrefined word norm is genuinely near \(K^6G^{-16}\), this is \(\ll M^{o(1)}K^{-\theta}\) by (2). Thus such a survivor is broad in **literal outer contrast conditional on the actual old exact group labels**, on its own original squared-mass weighting. Any per-old-cell menu of \(L_0\) actual contrasts captures squared mass at most \(L_0\mathfrak A\), and the full paired-word bound for a bounded relation between contrasts is (6) of the prior collision note. In particular any map that recovers the old unrefined norm from the refinement on such a genuinely critical input must amplify its \(\ell^2\) norm by \(K^{\theta/2-o(1)}\); a lossless contraction is impossible there. This is not the same conditional law as the full-group label entropy on new \((\tau,\Omega)\) cells above. Neither entropy assertion gives independent uniformity of an existing selected signed phase.


## 5. A positive mixed-phase entropy exit at genuinely high character order

The same on-carrier collision law does distinguish a literal **exact rank-one output phase** of high-order Mellin from the low-order fixture. Fix a nonzero native additive frequency \(\xi\) and an already supplied multiplicative character \(\chi\) of order \(d\). Equality of two observed values \(e_q(\xi H)\chi(\nu)\) forces equality of \(H\) and equality of \(\chi(\nu)\) separately: their two possible ratios have the coprime orders \(q\) and a divisor of \(d\mid q-1\). Conversely this pair fixes the observed value. Hence each **exact** phase value has only \((q-1)/d\) joint \((H,\nu)\) labels. Cauchy in the genuine original joint cells gives the absolute squared-mass bound
\[
 \sum_{\tau,\Omega}\ \sum_{\phi}
 \left(\sum_{(H,\nu):\,e_q(\xi H)\chi(\nu)=\phi}
       \Lambda_{\tau,\Omega}(H,\nu)\right)^2
 \ \le\ \frac{q-1}{d}\,\mathfrak A. \tag{4}
\]
In particular fully adaptive exact-phase rank-one concentration on the original \(\tau,\Omega\) cells is power-small if \(d/(q-1)\) exceeds \(K^{-(\theta-2\xi_0)+o(1)}\) with a fixed margin, where \(\xi_0\) is the column-energy loss exponent in (1). Several already supplied characters tested simultaneously give the same assertion with the least common multiple of their orders (and with at least one nonzero additive frequency to read \(H\)); this is a conditional support statement, not permission to add new tests. An arc of normalized circle length \(\omega\) contains only \(O(1+\omega qd)\) exact observed phases, hence its adaptive squared-mass bound is \(O((1+\omega qd)(q-1)\mathfrak A/d)\).

If the original q-native protocol already averages over its actual character bank, summing only (4) on those existing modes costs little. The average of \((q-1)/d\) over the full native \(\widehat{\mathbf F_q^\times}\) is exactly
\[
 \sum_{d\mid q-1}\frac{\varphi(d)}d\le\tau(q-1)=M^{o(1)}.
\]
On a uniform actual character subbank of size at least \((q-1)K^{-\rho}\) it is at most \(K^\rho M^{o(1)}\). All estimates keep the same original \(\tau,\Omega\) weights; no outer gauge or additional Haar variable is used. This treats *exact* output phase collisions (or very short arcs). It does not convert them into a small uniform complex Fourier coefficient at a fixed nonprincipal mode. The mixed physical fixture is of order two, exactly where (4) cannot force a saving.
