# A same-prime whole-lag compression test above the original four-spectral diagonal

**Unrestricted cubic eighth moment OPEN.** This test keeps the four original chord coefficients **as weights**, and measures the actual fifth coefficient \(c_t\) for the exact integer lag at its genuine prime. It gives a quantitative alternative in terms of the measured lag spectrum on one positive dyad. There is no theorem forcing that spectrum to meet the compression criterion, and no asserted finite-field character bias.

This is different from the [four-spectral-leg supplier](../checkpoints/original-four-signed-chords-in-one-physical-colour.md) (no whole-lag coefficient) and the [balanced unit-weight whole-lag choice](https://github.com/Su-long-ai/math/blob/441143c72ca9453bb973d68bc33a59dfd71efa03/notes/support-original-band-native-whole-lag.md) (its unconditional scale does not dominate the complete four-chord diagonal). The refolding below preserves the exact four-chord weight and can beat that genuine full reference on a broader measured branch than \(\mu S_D^2\tau^2\gg P\).

## 1. Actual band, positive dyad, and native weighted four-root population

Use the original even dominant band \(\Omega=\{V\le |F|<2V\}\), of mass \(\mu>0\), from a fixed integral cubic on the usual score-injective positive tail \(A\), \(n=|A|\), \(M\le n^{O(1)}\). Write \(T=T_8\ge n^{5+\delta}\), \(T_B=\int_\Omega|F|^8\asymp \mu V^8\gg T/L\), \(c_d=\widehat{{\bf1}_\Omega/\mu}(d)\in[-1,1]\), and \(r(d)\) for the actual directed chord multiplicity. Here \(L=n^{o(1)}\); every subpower comparison below is used with a fixed positive power margin.

Choose one **positive** physical difference dyad
\[
 D=\{d\ne0:\tau\le c_d<2\tau\}\cap\operatorname{supp} r,\quad
 N_D=\sum_{d\in D}r(d),\quad S_D=\sum_{d\in D}r(d)c_d^2.
\]
It can be chosen with \(S_D/\tau\gg V^2/L\): the total positive measured chord contraction is at least the signed contraction \(\mu^{-1}\int_\Omega |F|^2-n\gg V^2\); a positive dyadic band carries a logarithmic share. Coefficients below \(n^{-30}\) are negligible. Then \(S_D\asymp\tau^2N_D\), and
\[
 S_D\gg V^4/(Ln^2)\gg T_B/(Ln^4)\gg n^{1+\delta}/L .
\]
A separately supplied \(D\) can be used if it satisfies the same size hypotheses; positivity alone does not supply them.

Take genuine primes \(p\in[P,2P]\) with \(P=n^{1+\beta}\), \(0<\beta<\delta\) with slack. At each such prime keep the original signed raw and signed score-isolated roots. A true chord loses \(O(n)\) prime names, so the lost positive contraction in \(S_D\) is \(o(S_D)\) at density-one primes. For each actual chord residue bin define \(Z(\theta)=\sum_{\text{chords in bin}}c_d e(d\theta)\). Then
\[
 \sum_{\rm bins}\int_\Omega |Z|^2\,\frac{d\theta}{\mu}
 \ge S_{D,p}^2/p .
\]
The expansion is the actual signed sum with weight \(w_U c_t\) for an ordered two-chord tuple \(U\), \(w_U=c_d c_{d'}\in[\tau^2,4\tau^2]\), \(t=d-d'\). The exact \(t=0\) diagonal and root contacts cost \(LS_D\): exact score ties are divisor fibres, and a specified shared endpoint of its co-bin mate reads that mate's other endpoint modulo \(p\) by score isolation. Thus at density-one \(p\) the true four-distinct-root, nonzero-true-\(t\) weighted signed sum is \(\gg S_D^2/p\). The benchmark in this preliminary four-root step is not the final reference.

The following deletions are permissible **before** the selection below:
* Each nonzero true \(t\) has \(O(1)\) native prime names. Hence the total number of true ordered pairs of chords across all primes after excluding \(t=0\) is \(LN_D^2\). The pooled loss from \(|c_t|<a_0=\tau^2 n^{-\epsilon_0}\), with any sufficiently small fixed \(\epsilon_0>0\), is at most \(L a_0\tau^2 N_D^2=o(S_D^2/L)\).
* Use the [true lag-class thin/hub and graph pruning](https://github.com/Su-long-ai/math/blob/441143c72ca9453bb973d68bc33a59dfd71efa03/notes/support-original-band-native-whole-lag.md#3-an-all-band-signed-native-octet-supplier-through-the-true-four-root-lag-classes), with \(\ell=1\). Its losses are absolute unweighted signed-measure losses \(o(V^4/L)\). Here each source weight is at most \(4\tau^2\), so these losses are \(o(S_D^2/L)\) since \(S_D/\tau\gg V^2/L\). In particular actual rosters at the same \((p,t)\) can be assumed large (\(m_{p,t}\gg n^{\epsilon_1}\)) and without raw-root hubs. Thus between two copies of the roster there is a proper compatibility graph whose degrees are \((1-o(1))m_{p,t}\) on **both** shores. A pair is allowed only if the two tuples use eight distinct original roots and the true refolded level \(C\ne0\). Optional fixed-degree unary and genuine chart masks can be included by the cited \(\S4\) density peeling, with \(\beta+2u<\delta\) and small \(u>0\). Those optional masks can supply a live signed physical re-presentation, not necessarily the old measured chord cut.

After these deletions, absorbed over actual primes, each remaining density-one prime still has \(\gg S_D^2/p\) of raw signed weight \(w_U c_t\).

## 2. Exact four-spectral weighted refolding, with no selection by lag sign inside one roster

At a particular such \(p\), put
\[
 \mathcal L_p = \sum_{0\ne t \in D-D,\ p\mid t,\ |c_t|\ge a_0}|c_t|.
\]
It may be replaced by the corresponding sum only over actual surviving rosters. Dyad the genuine roster sizes \(m_{p,t}\). One size dyad \(K\le m_{p,t}<2K\) carries signed top mass \(\gg S_D^2/(Lp)\); because \(w_U\le4\tau^2\), its \(K\) obeys
\[
 K\gg S_D^2/(Lp\tau^2\mathcal L_p).
\]
The existence of this dyad follows by summing the actual signed masses over a logarithmic number of size dyads. One may prepare all candidate size dyads before inspecting their signed totals.

For each lag in that size dyad use the same \(d_*=\lfloor K/16\rfloor\). There is a **fractional** choice of actual compatible edges \(0\le h(U,W)\le1\) which fixes the exact weighted margins at both sides:
\[
 \sum_W h(U,W)w_W=d_*\tau^2,\qquad
 \sum_U h(U,W)w_U=d_*\tau^2 .
\]
To verify, put \(\lambda_U=w_U/\tau^2\in[1,4]\) and place capacity \(\lambda_U\lambda_W\) on each allowed edge, with demand \(d_*\lambda_U\) at each row and the same at each column. The two shores are copies of one fixed actual roster; their total \(\lambda\)-mass \(\Lambda\) is identical. A max-flow cut with subsets \(A_0,B_0\) of the two shores asks for
\[
 d_*(\lambda(A_0)+\lambda(B_0)-\Lambda)
 \le \sum_{(U,W)\in A_0\times B_0\ {\rm allowed}}\lambda_U\lambda_W .
\]
It is automatic if the left is nonpositive. Otherwise one shore subset, say \(A_0\), has \(\lambda(A_0)\ge\Lambda/2\ge m/2\). Every vertex in \(B_0\) has allowed \(\lambda\)-mass at least \(m/4\) in \(A_0\), by the static \(o(m)\) degree loss and \(\lambda\le4\). The right side is at least \((m/4)\lambda(B_0)\), enough since \(d_*\le m/16\). The other direction is symmetric. This proves the exact margin for real coefficients as well as rational ones. This argument uses no integer replication of roots, no independent completion, and no knowledge of the sign of \(c_t\) to choose the flow in a fixed roster.

Upon pairing two true tuples \(U=(d,d')\), \(W=(D_1,D_1')\) at the same true lag \(t\), the row pair is an actual original octet with \(C=d-D_1=d'-D_1'\) and true \(p\mid t\). Its four separate measured chord coefficients have product \(w_Uw_W\). Consequently the signed original contribution in the size dyad is exactly
\[
 \sum_{\text{allowed }(U,W)}h(U,W)\,w_Uw_W c_t
 =d_*\tau^2\sum_U w_U c_t
 \gg S_D^4/(L p^2\mathcal L_p).
\]
All four actual chord coefficients and the whole-lag coefficient are those from the originally fixed \(\Omega\). No averaging of independent finite characters appears.

There is also an actual **integer substock** with the same lower whenever the displayed RHS dominates the original diagonal by a power. Keep each allowed edge independently with probability \(h\). Its expectation is the exact sum above. Its variance is at most \(L\tau^8 d_*N_D^2\): the \(|c_t|\) are at most one, and \(\sum_W h(U,W)\le d_*\); all surviving upper tuples number at most \(N_D^2\). At a fixed exact \(t\), \(m_{p,t}\le LN_D\) by the exact nonzero score mate divisor fibre, so \(d_*\le LN_D\). Thus the variance divided by \((\tau^4 N_D^2)^2\) is \(O(L/N_D)=o(1)\). Chebyshev makes the rounding error \(o(\tau^4 N_D^2)\) with high probability. The retained octets have unit selection and carry their original exact four-coefficient weighting, not rounded observation weights. Different ordered allowed pairs give different ordered physical octets.

## 3. Comparison with the complete original diagonal and measurable sufficient tests

On the **untrimmed** positive dyad ledger at a fixed \(p\), the actual \(t=0\) four-spectral contribution, before any screens, is exactly
\[
 \mathcal D_D
 =\sum_{C,d} r(d)^2r(d-C)^2 c_d^2c_{d-C}^2
 =\left(\sum_{d\in D}r(d)^2c_d^2\right)^2
 \asymp_L S_D^2 ,
\]
with the first sum running over \(d,d-C\in D\). It includes physical contacts and is an upper benchmark for a screened ledger's diagonal. The nonzero-\(t\) selected signed sum is strictly above this complete reference if
\[
 p^2\mathcal L_p\ll S_D^2/L
\]
with a fixed power margin. The subset's signed lower does not assert that omitted nonzero-\(t\) octets all have nonnegative contribution, and hence is not a claim of the same lower for the total untouched signed sum.

For a data-level certificate set \(D_*= \{t\in(D-D)\setminus\{0\}: |c_t|\ge a_0\}\), \(G_*=\sum_{t\in D_*}c_t^2\) and \(B_*=\sum_{t\in D_*}|c_t|\). Prime divisor accounting gives at density-one \(p\)
\[
 \mathcal L_p\ll LB_*/P
 \le \frac{L}{P}\min\!\left( \sqrt{|D_*|G_*},\,G_*/a_0\right).
\]
In particular it suffices that \(P B_*\ll S_D^2/L\). The previous high-coefficient test \(\mu S_D^2\tau^2\gg P\) follows by \(G_*\le1/\mu\) and \(a_0=\tau^2n^{-\epsilon_0}\). A genuine power reduction in the **measured** spectral energy \(G_*\) on the actual difference set improves it. Alternatively, no cutoff calculation is needed for the sufficient geometric condition
\[
 |D-D|\ll \mu S_D^4/(L P^2).
\]
Indeed \(B_*\le\sqrt{|D-D|/\mu}\). Writing \(|D-D|\asymp K_D N_D\) up to divisor multiplicity, this is
\[
 \tau\sqrt{S_D H_D/K_D}\gg P,\qquad H_D=\mu S_D^2.
\]
If \(\mu S_D\asymp_L1\), it becomes \(\tau H_D/\sqrt{K_D}\gg P\), which can hold when the old \(\tau^2 H_D\gg P\) test fails (for small true doubling \(K_D\)). One does not get the needed small doubling from the usual energy-to-BSG implication alone: \(\mu\tau^4 |D|^4\) only supplies relative energy of order at least \(\mu S_D\tau^2\), not the stronger quantitative bound on \(K_D\) needed here. The alternative is expressed in already measurable quantities; no interpolation substitutes a freely chosen difference sequence for the real one.

## 4. A complementary level-local projection

Independently of lag-spectrum compression, at fixed true \(C\) and actual native bin use \(Z=\sum_E b(E)e(U(E)\theta)\), \(b(E)=c_Uc_R\) and \(R=U-C\). The two functions \(1+e(C\theta)\) and \(1-e(C\theta)\) are orthogonal in \(L^2({\bf1}_\Omega/\mu)\) because the true band is even. Their squared norms are \(2(1+c_C)\) and \(2(1-c_C)\) respectively; for nonzero \(C\) each is positive. Their exact two projections give
\[
 \sum_{\rm bins}\|Z\|^2
 \ \ge\ \frac1p\left[
 \frac{|\sum_E b(E)(c_U+c_R)|^2}{2(1+c_C)}
 +\frac{|\sum_E b(E)(c_U-c_R)|^2}{2(1-c_C)}
 \right].
\]
This can remove the extra \(\tau^2\) suppression at real levels with \(1+c_C\asymp\tau^2\) and positive \(c_U,c_R\). The second channel similarly uses \(|c_U-c_R|\asymp\tau\) if all such differences have the same direction and \(1-c_C\asymp\tau^2\). This is only a weighted-level criterion: it does not show that enough of the ordinary ancestral energy lies at either type of level.

The regression exercises an actual common native lag/refold graph, the full original weighted diagonal identity, exact nonuniform capacitated cuts, the signed preservation of both margins, and both level-local projections. Finite evidence tests these identities rather than showing a power-excess instance.
